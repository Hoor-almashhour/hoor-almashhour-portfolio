import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ar } from "@/content/ar";
import { experience } from "@/content/experience";
import { getContent } from "@/content";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { stack } from "@/content/stack";
import { CONTACT_LIMITS, validateContact } from "@/lib/contact/schema";
import { localizeFieldError } from "@/lib/i18n/contact-errors";
import { messages } from "@/lib/i18n/messages";
import { localeDirection, preferencesScript } from "@/lib/preferences";

describe("portfolio content", () => {
  it("has no placeholder entries or template mode left", () => {
    expect(site.templateMode).toBe(false);
    for (const item of [...projects, ...experience, ...profile.education, ...profile.certifications]) {
      expect(item.sample, JSON.stringify(item).slice(0, 60)).toBeFalsy();
    }
  });

  it("gives every project unique slugs, https links and existing images", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    for (const p of projects) {
      if (p.github) expect(p.github).toMatch(/^https:\/\/github\.com\/Hoor-almashhour\/[\w.-]+$/);
      if (p.live) expect(p.live).toMatch(/^https:\/\//);
      for (const img of [p.image, p.screenshot]) {
        if (img) expect(existsSync(join(process.cwd(), "public", img)), img).toBe(true);
      }
      if (p.date) expect(p.date).toMatch(/^\d{4}-\d{2}(-\d{2})?$/);
    }
    expect(projects.filter((p) => p.featured).length).toBeGreaterThan(0);
  });

  it("ships the portrait it points to", () => {
    if (site.portrait) expect(existsSync(join(process.cwd(), "public", site.portrait))).toBe(true);
  });
});

describe("Arabic content translation", () => {
  it("only references projects and stack groups that exist", () => {
    const slugs = new Set(projects.map((p) => p.slug));
    for (const slug of Object.keys(ar.projects ?? {})) expect(slugs, `project "${slug}"`).toContain(slug);

    const groups = new Set(stack.map((g) => g.id));
    for (const id of Object.keys(ar.stack ?? {})) expect(groups, `stack group "${id}"`).toContain(id);


    expect((ar.experience ?? []).length).toBeLessThanOrEqual(experience.length);
  });

  it("translates text but shares structure with English", () => {
    const en = getContent("en");
    const tr = getContent("ar");

    expect(tr.projects.map((p) => p.slug)).toEqual(en.projects.map((p) => p.slug));
    expect(tr.projects.map((p) => p.tech)).toEqual(en.projects.map((p) => p.tech));
    expect(tr.site.contact).toEqual(en.site.contact);
    expect(tr.navItems.map((n) => n.id)).toEqual(en.navItems.map((n) => n.id));

    expect(tr.site.role).not.toBe(en.site.role);
    // Project names are often brand names and may stay the same; descriptions must not.
    expect(tr.projects[0]!.description).not.toBe(en.projects[0]!.description);
  });

  it("translates every project's text, keeping feature lists aligned", () => {
    for (const project of projects) {
      const t = ar.projects?.[project.slug];
      expect(t, `Arabic for ${project.slug}`).toBeDefined();
      expect(t!.description, `${project.slug} description`).toBeTruthy();
      expect(t!.longDescription, `${project.slug} longDescription`).toBeTruthy();
      expect(t!.features?.length, `${project.slug} features`).toBe(project.features.length);
    }
    expect(ar.profile?.education?.length).toBe(profile.education.length);
    expect(ar.experience?.length).toBe(experience.length);
  });

  it("keeps the current-role flag when 'Present' is translated", () => {
    const tr = getContent("ar").experience;
    const en = getContent("en").experience;
    expect(tr.map((j) => j.current)).toEqual(en.map((j) => j.current));
    const current = tr.find((j) => j.current);
    if (current) expect(current.end).toBe(ar.present);
  });
});

describe("contact form error translation", () => {
  const { name, message } = CONTACT_LIMITS;
  const invalidInputs = [
    { name: "", email: "", message: "" },
    { name: "A", email: "nope", message: "short" },
    { name: "x".repeat(name.max + 1), email: `${"a".repeat(250)}@b.co`, message: "y".repeat(message.max + 1) },
    {},
    { name: 1, email: 2, message: 3 },
  ];

  it("has an Arabic translation for every message the shared schema produces", () => {
    let checked = 0;
    for (const input of invalidInputs) {
      const result = validateContact(input);
      expect(result.success).toBe(false);
      if (result.success) continue;
      for (const english of Object.values(result.fieldErrors)) {
        const arabic = localizeFieldError(english, messages.ar);
        expect(arabic, `untranslated: "${english}"`).not.toBe(english);
        expect(localizeFieldError(english, messages.en)).toBe(english);
        checked++;
      }
    }
    expect(checked).toBeGreaterThan(6);
  });

  it("passes unknown messages through unchanged", () => {
    expect(localizeFieldError("Something new", messages.ar)).toBe("Something new");
    expect(localizeFieldError(undefined, messages.ar)).toBeUndefined();
  });

  it("uses correct Arabic number agreement", () => {
    const f = messages.ar.form.fieldErrors;
    expect(f.nameMin(2)).toContain("حرفين");
    expect(f.messageMin(10)).toContain("10 أحرف");
    expect(f.nameMax(80)).toContain("80 حرفًا");
    expect(f.messageMax(2000)).toContain("2000 حرف");
  });
});

describe("preferences", () => {
  it("maps locales to text direction", () => {
    expect(localeDirection("ar")).toBe("rtl");
    expect(localeDirection("en")).toBe("ltr");
  });

  it("head script is valid JavaScript and applies stored values", () => {
    const attrs: Record<string, string> = {};
    const root = {
      lang: "en",
      dir: "",
      setAttribute: (k: string, v: string) => (attrs[k] = v),
    };
    const store: Record<string, string> = { theme: "light", locale: "ar" };
    const run = new Function("document", "localStorage", preferencesScript);
    run({ documentElement: root }, { getItem: (k: string) => store[k] ?? null });
    expect(attrs["data-theme"]).toBe("light");
    expect(attrs["data-locale-pending"]).toBe("");
    expect(root).toMatchObject({ lang: "ar", dir: "rtl" });

    // Garbage values fall back to the defaults.
    const attrs2: Record<string, string> = {};
    const root2 = { lang: "en", dir: "", setAttribute: (k: string, v: string) => (attrs2[k] = v) };
    run({ documentElement: root2 }, { getItem: () => "<script>" });
    expect(attrs2["data-theme"]).toBe("dark");
    expect(root2.lang).toBe("en");
  });
});
