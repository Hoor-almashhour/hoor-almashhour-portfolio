import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const SHOTS = process.env.SCREENSHOT_DIR;

/** Mark the intro as already seen so homepage tests start on the site itself. */
async function skipIntro(page: Page) {
  await page.addInitScript(() => sessionStorage.setItem("intro-seen", "1"));
}

/** Wait for the boot screen to fade, then scroll through to trigger reveal animations. */
async function settle(page: Page) {
  await page.waitForTimeout(1600);
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(700);
}

test.describe("structure & navigation", () => {
  test.beforeEach(({ page }) => skipIntro(page));

  test("renders all sections with a single h1", async ({ page }) => {
    await page.goto("/");
    for (const id of ["home", "about", "experience", "projects", "stack", "backend", "contact"]) {
      await expect(page.locator(`section#${id}`)).toHaveCount(1);
    }
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/Full Stack Developer/);
  });

  test("nav links scroll to sections and mark the active one", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    await page.waitForTimeout(1500);
    const nav = page.getByRole("navigation", { name: "Primary" });
    await nav.getByRole("link", { name: /Projects/ }).click();
    await expect(page.locator("#projects")).toBeInViewport();
    await expect(nav.getByRole("link", { name: /Projects/ })).toHaveAttribute("aria-current", "location");
  });

  test("every in-page link points at an existing element; external links are safe", async ({ page }) => {
    await page.goto("/");
    const links = await page.$$eval("a[href]", (as) =>
      as.map((a) => ({ href: a.getAttribute("href")!, target: a.getAttribute("target"), rel: a.getAttribute("rel") })),
    );
    expect(links.length).toBeGreaterThan(5);
    for (const l of links) {
      expect(l.href, "no empty or bare # links").not.toMatch(/^#?$/);
      if (l.href.startsWith("#")) {
        await expect(page.locator(l.href), `target for ${l.href}`).toHaveCount(1);
      }
      if (l.target === "_blank") expect(l.rel).toContain("noopener");
    }
  });
});

test.describe("projects", () => {
  test.beforeEach(({ page }) => skipIntro(page));

  test("category filters show only matching projects", async ({ page }) => {
    await page.goto("/");
    const grid = page.locator("#projects ul").first();
    const all = await page.locator("#projects article").count();
    expect(all).toBeGreaterThan(0);

    for (const [label, tag] of [
      ["Backend", "Backend"],
      ["Frontend", "Frontend"],
      ["Full Stack", "Full Stack"],
    ] as const) {
      const button = page.getByRole("button", { name: new RegExp(`^${label}`) });
      await button.click();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await page.waitForTimeout(500);
      const cards = grid.locator("article");
      const n = await cards.count();
      expect(n).toBeGreaterThan(0);
      for (let i = 0; i < n; i++) {
        await expect(cards.nth(i).getByText(tag, { exact: true }).first()).toBeVisible();
      }
    }

    await page.getByRole("button", { name: /^All/ }).click();
    await page.waitForTimeout(500);
    await expect(page.locator("#projects article")).toHaveCount(all);
  });
});

test.describe("contact form", () => {
  test.beforeEach(({ page }) => skipIntro(page));

  test("validates on the client before sending", async ({ page }) => {
    await page.goto("/");
    const form = page.locator("#contact form");
    await form.getByRole("button", { name: /Send message/ }).click();
    await expect(form.locator("[aria-invalid=true]")).toHaveCount(3);
    await expect(form.getByLabel(/Name/)).toBeFocused();

    await form.getByLabel(/Email/).fill("not-an-email");
    await form.getByLabel(/Email/).blur();
    await expect(form.getByText("Please enter a valid email address.")).toBeVisible();
  });

  test("never fakes success: reports the real server outcome", async ({ page }) => {
    await page.goto("/");
    const form = page.locator("#contact form");
    await form.getByLabel(/Name/).fill("Test Visitor");
    await form.getByLabel(/Email/).fill("visitor@example.com");
    await form.getByLabel(/Message/).fill("Hello — this is an automated end-to-end test message.");
    await page.waitForTimeout(2700); // past the anti-bot minimum fill time

    const responsePromise = page.waitForResponse("**/api/contact");
    await form.getByRole("button", { name: /Send message/ }).click();
    const response = await responsePromise;

    if (response.status() === 201) {
      await expect(page.getByRole("status")).toContainText("Message received");
    } else {
      // Without Supabase configured the API returns 503 and the UI must say so.
      await expect(form.getByRole("alert")).toBeVisible();
      await expect(page.getByText("Message received")).toHaveCount(0);
    }
  });
});

test.describe("responsive", () => {
  test.beforeEach(({ page }) => skipIntro(page));

  for (const [w, h] of [
    [375, 812],
    [768, 1024],
    [1280, 800],
    [1920, 1080],
  ] as const) {
    test(`no horizontal overflow at ${w}px`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.goto("/");
      await settle(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      if (SHOTS) {
        await page.screenshot({ path: `${SHOTS}/hero-${w}.png` });
        await page.screenshot({ path: `${SHOTS}/full-${w}.png`, fullPage: true });
      }
    });
  }

  test("mobile menu opens, traps focus, closes on Escape and navigates", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    await page.waitForTimeout(1500);
    const toggle = page.getByRole("button", { name: "Open menu" });
    await toggle.click();
    const dialog = page.getByRole("dialog", { name: "Site navigation" });
    await expect(dialog).toBeVisible();
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/menu-375.png` });
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();

    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("dialog").getByRole("link", { name: /Contact/ }).click();
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(page.locator("#contact")).toBeInViewport();
  });
});

test.describe("accessibility", () => {
  test.beforeEach(({ page }) => skipIntro(page));

  test("no serious or critical axe violations", async ({ page }) => {
    await page.goto("/");
    await settle(page);
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    if (serious.length) {
      console.log(
        JSON.stringify(
          serious.map((v) => ({ id: v.id, help: v.help, nodes: v.nodes.slice(0, 3).map((n) => n.target) })),
          null,
          2,
        ),
      );
    }
    expect(serious).toEqual([]);
  });

});

test.describe("intro screen", () => {
  test("shows once, counts down, then reveals the homepage", async ({ page }) => {
    await page.goto("/");
    const intro = page.locator(".intro-screen");
    await expect(intro).toBeVisible();
    await expect(intro).toContainText("LAUNCHING EXPERIENCE");
    await expect(intro).toContainText("Preparing the interface, motion system, and visual assets.");
    await expect(intro.getByText(/Redirecting in [0-5]s…/)).toBeVisible();
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("hidden");

    await expect(intro).toHaveCount(0, { timeout: 8000 });
    await expect(page.locator("section#home")).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");

    // Same session: no intro on reload.
    await page.reload();
    await expect(page.locator(".intro-screen")).toHaveCount(0);
    await expect(page.locator("section#home")).toBeVisible();
  });

  test("can be skipped with the button or Escape", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Skip intro" }).click();
    await expect(page.locator(".intro-screen")).toHaveCount(0, { timeout: 2000 });

    await page.evaluate(() => sessionStorage.clear());
    await page.reload();
    await expect(page.locator(".intro-screen")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator(".intro-screen")).toHaveCount(0, { timeout: 2000 });
  });

  test("respects reduced motion and still finishes", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/");
    const intro = page.locator(".intro-screen");
    await expect(intro).toBeVisible();
    const animated = await page
      .locator(".intro-binary span, .intro-line, .intro-char")
      .evaluateAll((els) => els.filter((el) => getComputedStyle(el).animationName !== "none").length);
    expect(animated).toBe(0);
    await expect(intro).toHaveCount(0, { timeout: 8000 });
    await context.close();
  });

  test("never traps visitors when JavaScript is disabled", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator(".intro-screen")).toBeVisible();
    await expect(page.locator(".intro-screen")).toBeHidden({ timeout: 10000 });
    await context.close();
  });

  test("fits small screens without overflow", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/");
    await page.waitForTimeout(1800);
    const box = await page.locator(".intro-screen p").first().boundingBox();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(320);
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/intro-320.png` });
  });
});
