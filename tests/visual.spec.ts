/**
 * Visual-regression suite.
 *
 * For every admin/work route, wait until the page is settled (no in-flight
 * network, all fonts loaded), then compare a full-page screenshot to the
 * committed baseline under `tests/visual.spec.ts-snapshots/`.
 *
 * Regenerate baselines after an intentional visual change:
 *   bun run test:visual:update
 */
import { test, expect } from "@playwright/test";

const ROUTES = [
  "/admin",
  "/work",
  "/work/propease",
  "/work/orderuk",
  "/work/luxehaven",
  "/work/airshipsend",
  "/work/aurora",
  "/work/ecom",
  "/work/fastpay",
  "/work/flavorize",
  "/work/healthcare",
  "/work/realestate",
  "/work/snapbuzz",
  "/work/visionhub",
  "/work/advatek",
  "/work/chaufer",
];

/** Slug used for the baseline filename — `/work/propease` → `work-propease.png`. */
function slug(route: string): string {
  return route.replace(/^\//, "").replace(/\//g, "-") || "root";
}

test.describe("visual regression", () => {
  for (const route of ROUTES) {
    test(`renders ${route}`, async ({ page }) => {
      // Force a stable reduced-motion so infinite animations (Browser
      // compact pan, ambient rotations) don't move between runs.
      await page.emulateMedia({ reducedMotion: "reduce" });

      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response, `expected a response for ${route}`).not.toBeNull();
      expect(response!.status(), `HTTP for ${route}`).toBeLessThan(400);

      // Wait for web fonts to finish loading so text glyphs are stable.
      await page.evaluate(() => document.fonts.ready);

      await expect(page).toHaveScreenshot(`${slug(route)}.png`, {
        fullPage: true,
      });
    });
  }
});
