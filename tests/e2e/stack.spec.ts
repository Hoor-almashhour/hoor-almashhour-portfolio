import { expect, test, type Page } from "@playwright/test";

const SHOTS = process.env.SCREENSHOT_DIR;

async function prepare(page: Page, prefs: { locale?: "en" | "ar"; theme?: "dark" | "light" } = {}) {
  await page.addInitScript((p) => {
    sessionStorage.setItem("intro-seen", "1");
    if (p.locale) localStorage.setItem("locale", p.locale);
    if (p.theme) localStorage.setItem("theme", p.theme);
  }, prefs);
}

const trackX = (page: Page) =>
  page.locator(".logo-marquee-track").first().evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);

test.describe("stack logo marquee", () => {
  for (const locale of ["en", "ar"] as const) {
    test(`moves right-to-left seamlessly and pauses on hover (${locale})`, async ({ page }) => {
      await prepare(page, { locale });
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto("/");
      await page.locator("#stack").scrollIntoViewIfNeeded();
      await page.waitForTimeout(1500);

      // Both copies are exactly the same width, so the -50% loop has no seam.
      const widths = await page.locator(".logo-marquee").first().evaluate((m) => {
        const track = m.querySelector<HTMLElement>(".logo-marquee-track")!;
        const groups = [...track.querySelectorAll<HTMLElement>(".logo-marquee-group")];
        // Sub-pixel widths: integer offsetWidth/scrollWidth can disagree by a rounding pixel.
        const w = (el: Element) => el.getBoundingClientRect().width;
        return { track: w(track), a: w(groups[0]!), b: w(groups[1]!), view: m.clientWidth };
      });
      expect(Math.abs(widths.a - widths.b)).toBeLessThan(0.01);
      expect(Math.abs(widths.track - widths.a * 2)).toBeLessThan(0.01);
      expect(widths.a, "one copy is wider than the viewport, so no gap ever shows").toBeGreaterThan(widths.view);

      const x1 = await trackX(page);
      await page.waitForTimeout(600);
      const x2 = await trackX(page);
      expect(x2, "track moves left").toBeLessThan(x1);

      await page.locator(".logo-marquee").first().hover();
      await page.waitForTimeout(400);
      const h1 = await trackX(page);
      await page.waitForTimeout(500);
      expect(await trackX(page)).toBe(h1);
    });
  }

  test("pause button stops the strip; only one copy is exposed to assistive tech", async ({ page }) => {
    await prepare(page);
    await page.goto("/");
    await page.waitForTimeout(1500);
    const stack = page.locator("#stack");
    await stack.scrollIntoViewIfNeeded();
    await expect(stack.getByRole("list", { name: "Technologies I work with" })).toHaveCount(2);
    await expect(stack.locator(".logo-marquee-clone").first()).toHaveAttribute("aria-hidden", "true");
    await stack.getByRole("button", { name: "Pause" }).click();
    await page.mouse.move(0, 0);
    const p = await trackX(page);
    await page.waitForTimeout(500);
    expect(await trackX(page)).toBe(p);
    await expect(stack.getByRole("button", { name: "Play" })).toHaveAttribute("aria-pressed", "true");
  });

  test("reduced motion shows a static, wrapped strip", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await prepare(page);
    await page.goto("/");
    await page.waitForTimeout(1500);
    await page.locator("#stack").scrollIntoViewIfNeeded();
    expect(await trackX(page)).toBe(0);
    await expect(page.locator(".logo-marquee-clone").first()).toBeHidden();
  });
});

test.describe("visual snapshots", () => {
  test.skip(!SHOTS, "set SCREENSHOT_DIR to capture");
  for (const locale of ["en", "ar"] as const)
    for (const theme of ["dark", "light"] as const)
      for (const [name, w, h] of [
        ["desktop", 1366, 900],
        ["mobile", 390, 844],
      ] as const) {
        test(`${locale} ${theme} ${name}`, async ({ page }) => {
          await prepare(page, { locale, theme });
          await page.setViewportSize({ width: w, height: h });
          await page.goto("/");
          for (const id of ["stack"]) {
            await page.locator(`#${id}`).scrollIntoViewIfNeeded();
            await page.waitForTimeout(1200);
            await page.locator(`#${id}`).screenshot({ path: `${SHOTS}/${id}-${locale}-${theme}-${name}.png` });
          }
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          expect(overflow, "no horizontal page overflow").toBeLessThanOrEqual(0);
        });
      }
});
