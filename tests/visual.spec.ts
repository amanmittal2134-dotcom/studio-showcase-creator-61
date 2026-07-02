/**
 * Visual-regression suite.
 *
 * For every admin/work route, wait until the page is settled (no in-flight
 * network, all fonts loaded), then compare a full-page screenshot to the
 * committed baseline under `tests/visual.spec.ts-snapshots/`.
 *
 * Each route is captured at desktop, tablet, and mobile viewports so
 * responsive spacing / typography drift is caught alongside the
 * desktop layout.
 *
 * Regenerate baselines after an intentional visual change:
 *   bun run test:visual:update
 */
import { test, expect } from "@playwright/test";
import { stabilize } from "./helpers/stabilize";

const ROUTES = [
  "/",
  "/admin",
  "/design-system",
  "/blog",
  "/blog/designer-developer-handoff",
  "/blog/figma-design-system-guide",
  "/blog/how-to-write-ui-ux-case-study",
  "/blog/ux-case-study-template",
  "/blog/ux-portfolio-mistakes",
  "/blog/ux-research-on-a-budget",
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

const VIEWPORTS = [
  { name: "desktop", width: 1280, height: 900 },
  { name: "tablet", width: 820, height: 1180 },
  { name: "mobile", width: 390, height: 900 },
] as const;

/** Slug used for the baseline filename — `/work/propease` → `work-propease`. */
function slug(route: string): string {
  return route.replace(/^\//, "").replace(/\//g, "-") || "root";
}

test.describe("visual regression", () => {
  for (const route of ROUTES) {
    for (const vp of VIEWPORTS) {
      test(`renders ${route} @ ${vp.name}`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        // Force a stable reduced-motion so infinite animations (Browser
        // compact pan, ambient rotations) don't move between runs.
        await page.emulateMedia({ reducedMotion: "reduce" });

        const response = await page.goto(route, { waitUntil: "networkidle" });
        expect(response, `expected a response for ${route}`).not.toBeNull();
        expect(response!.status(), `HTTP for ${route}`).toBeLessThan(400);

        // Wait for web fonts to finish loading so text glyphs are stable.
        await page.evaluate(() => document.fonts.ready);

        await expect(page).toHaveScreenshot(`${slug(route)}-${vp.name}.png`, {
          fullPage: true,
        });
      });
    }
  }
});
