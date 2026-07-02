/**
 * Per-component visual regression.
 *
 * Full-page snapshots (see `visual.spec.ts`) catch broad layout drift, but
 * small changes inside a single admin/work UI section — filter chips,
 * meta grid, stats row — can be lost in the noise of a multi-thousand-px
 * screenshot. This suite screenshots each key section in isolation at
 * mobile / tablet / desktop viewports so any spacing, typography, or
 * color drift shows up as a targeted diff on the exact affected component.
 *
 * Sections covered:
 *   /admin              → admin-login (unauthenticated LoginForm)
 *   /work               → work-hero, work-filters, work-grid
 *   /work/propease      → case-hero, case-meta, case-stats
 *     (Propease uses the standard case-study primitives, so it acts as
 *      the canary for every /work/* page.)
 *
 * Regenerate baselines after an intentional change:
 *   bun run test:visual:update -- components.spec.ts
 */
import { test, expect } from "@playwright/test";
import { stabilize, resettle } from "./helpers/stabilize";

const VIEWPORTS = [
  { name: "mobile", width: 390, height: 900 },
  { name: "tablet", width: 820, height: 1180 },
  { name: "desktop", width: 1280, height: 900 },
] as const;

type Target = {
  /** URL to navigate to. */
  route: string;
  /** `data-testid` of the element to screenshot. */
  testid: string;
  /** Baseline filename prefix. */
  name: string;
};

const TARGETS: Target[] = [
  { route: "/admin", testid: "admin-login", name: "admin-login" },
  { route: "/work", testid: "work-hero", name: "work-hero" },
  { route: "/work", testid: "work-filters", name: "work-filters" },
  { route: "/work", testid: "work-grid", name: "work-grid" },
  { route: "/work/propease", testid: "case-hero", name: "case-hero" },
  { route: "/work/propease", testid: "case-meta", name: "case-meta" },
  { route: "/work/propease", testid: "case-stats", name: "case-stats" },
];

async function settle(page: Page, route: string) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const response = await page.goto(route, { waitUntil: "networkidle" });
  expect(response, `expected a response for ${route}`).not.toBeNull();
  expect(response!.status(), `HTTP for ${route}`).toBeLessThan(400);
  await page.evaluate(() => document.fonts.ready);
}

test.describe("component visual regression", () => {
  for (const t of TARGETS) {
    for (const vp of VIEWPORTS) {
      test(`${t.name} @ ${vp.name}`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await settle(page, t.route);

        const el = page.getByTestId(t.testid);
        await el.waitFor({ state: "visible" });
        await el.scrollIntoViewIfNeeded();
        // Reveal + framer-motion reduced-motion still runs the opening
        // transition once; give it a tick to settle before snapping.
        await page.waitForTimeout(300);

        await expect(el).toHaveScreenshot(`${t.name}-${vp.name}.png`);
      });
    }
  }
});
