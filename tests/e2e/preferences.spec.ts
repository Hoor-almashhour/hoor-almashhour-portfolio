import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const SHOTS = process.env.SCREENSHOT_DIR;

/** Start on the homepage itself (intro already seen this session). */
async function skipIntro(page: Page) {
  await page.addInitScript(() => sessionStorage.setItem("intro-seen", "1"));
}

/** Pre-seed stored preferences, as if chosen on an earlier visit. */
async function storePreferences(page: Page, prefs: { theme?: string; locale?: string }) {
  await page.addInitScript((p) => {
    if (p.theme) localStorage.setItem("theme", p.theme);
    if (p.locale) localStorage.setItem("locale", p.locale);
  }, prefs);
}

async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(700);
}

async function seriousAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  if (serious.length) {
    console.log(JSON.stringify(serious.map((v) => ({ id: v.id, nodes: v.nodes.slice(0, 4).map((n) => n.target) })), null, 2));
  }
  return serious;
}

/* ──────────────────────────────────────────────────────────────── */

test.describe("language", () => {
  test.beforeEach(({ page }) => skipIntro(page));

  test("switches to Arabic instantly, flips to RTL and persists", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("lang", "en");

    const navigationRequests: string[] = [];
    page.on("request", (r) => r.isNavigationRequest() && navigationRequests.push(r.url()));

    await page.getByRole("group", { name: "Language" }).getByRole("button", { name: /^AR/ }).click();

    await expect(html).toHaveAttribute("lang", "ar");
    await expect(html).toHaveAttribute("dir", "rtl");
    expect(navigationRequests, "no page reload").toEqual([]);
    await expect(page.locator("h1")).toContainText("حور المشهور");
    await expect(page.getByRole("navigation", { name: "التنقل الرئيسي" })).toContainText("المشاريع");
    expect(await page.evaluate(() => localStorage.getItem("locale"))).toBe("ar");

    // Navigating between sections keeps the language.
    await page.getByRole("navigation", { name: "التنقل الرئيسي" }).getByRole("link", { name: /المشاريع/ }).first().click();
    await expect(page.locator("#projects")).toBeInViewport();
    await expect(html).toHaveAttribute("lang", "ar");

    // A reload restores Arabic.
    await page.reload();
    await expect(html).toHaveAttribute("dir", "rtl");
    await expect(page.locator("h1")).toContainText("حور المشهور");

    // And back to English.
    await page.getByRole("button", { name: /^EN/ }).click();
    await expect(html).toHaveAttribute("dir", "ltr");
    await expect(page.locator("h1")).toContainText("Hoor Almashhour");
  });

  test("never flashes English text for a returning Arabic visitor", async ({ page }) => {
    await storePreferences(page, { locale: "ar" });
    // Record what the very first paintable state looked like, before React hydrates.
    await page.addInitScript(() => {
      document.addEventListener("DOMContentLoaded", () => {
        const root = document.documentElement;
        (window as unknown as { __first: object }).__first = {
          lang: root.lang,
          dir: root.dir,
          hidden: getComputedStyle(document.body).visibility === "hidden",
        };
      });
    });
    await page.goto("/");
    const first = await page.evaluate(() => (window as unknown as { __first: object }).__first);
    expect(first).toEqual({ lang: "ar", dir: "rtl", hidden: true });

    await expect(page.locator("html")).not.toHaveAttribute("data-locale-pending");
    expect(await page.evaluate(() => getComputedStyle(document.body).visibility)).toBe("visible");
    await expect(page.locator("h1")).toContainText("حور المشهور");
    await expect(page).toHaveTitle("حور المشهور — مطوّرة ويب متكاملة (Full-Stack)");
  });

  test("every section is translated", async ({ page }) => {
    await storePreferences(page, { locale: "ar" });
    await page.goto("/");
    const expectations: Record<string, string> = {
      education: "المسيرة التعليمية",
      experience: "المسيرة المهنية",
      stack: "حزمة التقنيات",
      projects: "أبرز الأعمال",
      "all-projects": "كل الأعمال",
      contact: "لنبدأ الحديث",
    };
    for (const [id, heading] of Object.entries(expectations)) {
      await expect(page.locator(`#${id} h2`)).toContainText(heading);
    }
    await expect(page.locator("#home")).toContainText("استعرض المشاريع");
    await expect(page.locator("#experience")).toContainText("حتى الآن");
    await expect(page.locator("#education")).toContainText("جامعة الجزيرة الخاصة");
    await expect(page.locator("#all-projects")).toContainText("منصّة تدوين حديثة");
    await expect(page.locator("#contact")).toContainText("جرّبني دون أي مخاطرة!");
    await expect(page.getByRole("button", { name: /^الكل/ })).toBeVisible();
    await expect(page.locator("footer")).toContainText("العودة للأعلى");
  });

  test("RTL layout mirrors the navbar and timeline without overflow", async ({ page }) => {
    await storePreferences(page, { locale: "ar" });
    for (const [w, h] of [
      [375, 812],
      [768, 1024],
      [1280, 800],
    ] as const) {
      await page.setViewportSize({ width: w, height: h });
      await page.goto("/");
      await scrollThrough(page);

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `overflow at ${w}px`).toBeLessThanOrEqual(0);

      // Logo sits on the right, menu/controls on the left.
      const logo = await page.locator("header a[href='#home']").first().boundingBox();
      expect(logo!.x + logo!.width / 2).toBeGreaterThan(w / 2);
      const theme = await page.getByRole("button", { name: /الوضع/ }).boundingBox();
      expect(theme!.x).toBeLessThan(w / 2);

      if (SHOTS) {
        await page.screenshot({ path: `${SHOTS}/ar-hero-${w}.png` });
        await page.screenshot({ path: `${SHOTS}/ar-full-${w}.png`, fullPage: true });
      }
    }
  });

  test("contact form validates in Arabic", async ({ page }) => {
    await storePreferences(page, { locale: "ar" });
    await page.goto("/");
    const form = page.locator("#contact form");
    await form.getByRole("button", { name: /إرسال الرسالة/ }).click();
    await expect(form.locator("[aria-invalid=true]")).toHaveCount(3);
    await expect(form.getByText("يجب أن يتكوّن الاسم من حرفين على الأقل.")).toBeVisible();

    await form.getByLabel(/البريد الإلكتروني/).fill("not-an-email");
    await form.getByLabel(/البريد الإلكتروني/).blur();
    await expect(form.getByText("يُرجى إدخال عنوان بريد إلكتروني صالح.")).toBeVisible();

    // Errors follow a language switch instantly.
    await page.getByRole("button", { name: /^EN/ }).click();
    await expect(form.getByText("Please enter a valid email address.")).toBeVisible();
  });

  test("intro screen is translated", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await storePreferences(page, { locale: "ar" });
    await page.goto("/");
    const intro = page.locator(".intro-screen");
    await expect(intro).toBeVisible();
    await expect(intro).toContainText("إطلاق التجربة");
    await expect(intro.getByRole("button", { name: "تخطّي المقدمة" })).toBeVisible();
    if (SHOTS) {
      await page.waitForTimeout(1600);
      await page.screenshot({ path: `${SHOTS}/ar-intro.png` });
    }
    await context.close();
  });

  test("no serious accessibility violations in Arabic", async ({ page }) => {
    await storePreferences(page, { locale: "ar" });
    await page.goto("/");
    await scrollThrough(page);
    expect(await seriousAxeViolations(page)).toEqual([]);
  });
});

/* ──────────────────────────────────────────────────────────────── */

test.describe("theme", () => {
  test.beforeEach(({ page }) => skipIntro(page));

  test("toggles light/dark, persists, and updates the whole page", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-theme", "dark");
    const darkBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);

    await page.getByRole("button", { name: "Switch to light theme" }).click();
    await expect(html).toHaveAttribute("data-theme", "light");
    await expect(page.getByRole("button", { name: "Switch to dark theme" })).toBeVisible();
    await page.waitForTimeout(800); // let the reveal finish
    const lightBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(lightBg).not.toBe(darkBg);
    expect(lightBg).toBe("rgb(244, 247, 245)");
    expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("light");
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#f4f7f5");

    await page.reload();
    await expect(html).toHaveAttribute("data-theme", "light");

    await page.getByRole("button", { name: "Switch to dark theme" }).click();
    await expect(html).toHaveAttribute("data-theme", "dark");
  });

  test("a stored light theme is applied before first paint (no flash)", async ({ page }) => {
    await storePreferences(page, { theme: "light" });
    await page.addInitScript(() => {
      document.addEventListener("DOMContentLoaded", () => {
        (window as unknown as { __bg: string }).__bg = getComputedStyle(document.body).backgroundColor;
      });
    });
    await page.goto("/");
    expect(await page.evaluate(() => (window as unknown as { __bg: string }).__bg)).toBe("rgb(244, 247, 245)");
  });

  test("intro screen follows the theme", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await storePreferences(page, { theme: "light" });
    await page.goto("/");
    const intro = page.locator(".intro-screen");
    await expect(intro).toBeVisible();
    expect(await intro.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(242, 247, 243)");
    if (SHOTS) {
      await page.waitForTimeout(1600);
      await page.screenshot({ path: `${SHOTS}/light-intro.png` });
    }
    await context.close();
  });

  test("no serious accessibility violations in light mode", async ({ page }) => {
    await storePreferences(page, { theme: "light" });
    await page.goto("/");
    await scrollThrough(page);
    expect(await seriousAxeViolations(page)).toEqual([]);
    if (SHOTS) {
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.screenshot({ path: `${SHOTS}/light-hero-1280.png` });
      await page.screenshot({ path: `${SHOTS}/light-full-1280.png`, fullPage: true });
    }
  });
});

/* ──────────────────────────────────────────────────────────────── */

/** Count of non-transparent pixels on the page's rain canvas, plus a cheap checksum. */
async function rainSnapshot(page: Page, selector = "body > canvas[data-binary-rain]") {
  return page.locator(selector).evaluate((el) => {
    const canvas = el as HTMLCanvasElement;
    const data = canvas.getContext("2d")!.getImageData(0, 0, canvas.width, canvas.height).data;
    let painted = 0;
    let sum = 0;
    for (let i = 3; i < data.length; i += 4) {
      if (data[i]! > 0) {
        painted++;
        sum = (sum + data[i]! * (i % 9973)) % 1_000_000_007;
      }
    }
    return { painted, sum };
  });
}

test.describe("binary rain background", () => {
  test.beforeEach(({ page }) => skipIntro(page));

  test("covers the viewport behind content and never blocks input", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    const canvas = page.locator("body > canvas[data-binary-rain]");
    await expect(canvas).toHaveCount(1);
    await expect(canvas).toHaveAttribute("aria-hidden", "true");

    const style = await canvas.evaluate((el) => {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return { position: cs.position, pointer: cs.pointerEvents, z: cs.zIndex, w: r.width, h: r.height };
    });
    expect(style).toMatchObject({ position: "fixed", pointer: "none", z: "-10", w: 1280 });
    expect(style.h).toBeGreaterThanOrEqual(800);

    // Nothing at the centre of the screen resolves to the canvas.
    const hit = await page.evaluate(() => document.elementFromPoint(640, 400)?.tagName);
    expect(hit).not.toBe("CANVAS");
  });

  test("animates, and draws digits in both themes", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(600);
    const a = await rainSnapshot(page);
    await page.waitForTimeout(400);
    const b = await rainSnapshot(page);
    expect(a.painted).toBeGreaterThan(5000);
    expect(b.sum).not.toBe(a.sum);

    await page.getByRole("button", { name: "Switch to light theme" }).click();
    await page.waitForTimeout(900);
    expect((await rainSnapshot(page)).painted).toBeGreaterThan(5000);
  });

  test("is a single static frame with reduced motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await skipIntro(page);
    await page.goto("/");
    await page.waitForTimeout(600);
    const a = await rainSnapshot(page);
    await page.waitForTimeout(700);
    const b = await rainSnapshot(page);
    expect(a.painted).toBeGreaterThan(5000);
    expect(b).toEqual(a);
    await context.close();
  });

  test("intro has its own rain and the page rain pauses beneath it", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator(".intro-screen canvas[data-binary-rain]")).toHaveCount(1);
    await expect(page.locator("html")).toHaveAttribute("data-intro-active", "");
    await page.getByRole("button", { name: "Skip intro" }).click();
    await expect(page.locator(".intro-screen")).toHaveCount(0, { timeout: 2000 });
    await expect(page.locator("html")).not.toHaveAttribute("data-intro-active");
    await context.close();
  });
});
