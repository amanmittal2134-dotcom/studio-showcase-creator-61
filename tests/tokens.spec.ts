/**
 * Token-drift visual regression.
 *
 * Full-page snapshots (see `visual.spec.ts`) catch large layout
 * regressions, but a font-size or padding drift inside HeroCopy or a
 * Reveal block can hide under the noise of a 5000px screenshot. This
 * suite screenshots those primitives in isolation at three viewports
 * so any change to `TYPO.*` / `SPACING.*` / hero clamp scales shows up
 * as a targeted diff.
 *
 * Regenerate baselines after an intentional change:
 *   bun run test:visual:update -- tokens.spec.ts
 */
import { test, expect } from "@playwright/test";
import { stabilize, resettle } from "./helpers/stabilize";

const VIEWPORTS = [
  { name: "mobile", width: 390, height: 900 },
  { name: "tablet", width: 820, height: 1180 },
  { name: "desktop", width: 1280, height: 900 },
] as const;

test.describe("token drift — HeroCopy", () => {
  for (const vp of VIEWPORTS) {
    test(`HeroCopy @ ${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto("/", { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);

      const hero = page.getByTestId("hero-copy");
      await hero.waitFor({ state: "visible" });
      // Reduced-motion mode still runs the framer stagger's opening
      // transition; give it a tick to settle before snapping.
      await page.waitForTimeout(200);

      await expect(hero).toHaveScreenshot(`hero-copy-${vp.name}.png`);
    });
  }
});

test.describe("token drift — case-study Reveal", () => {
  // Propease uses the standard <Section> / <Reveal> / <SectionLabel>
  // primitives, so its first few reveal blocks are a good canary for
  // typography + spacing tokens shared across every /work/* page.
  for (const vp of VIEWPORTS) {
    test(`first Reveal @ ${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto("/work/propease", { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);

      // Scroll the first Reveal into view so its `whileInView` show
      // state is applied (a no-op under reduced motion, but keeps the
      // element in the viewport for the element screenshot).
      const first = page.getByTestId("reveal").first();
      await first.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);

      await expect(first).toHaveScreenshot(`reveal-first-${vp.name}.png`);
    });

    test(`second Reveal @ ${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto("/work/propease", { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);

      const second = page.getByTestId("reveal").nth(1);
      await second.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);

      await expect(second).toHaveScreenshot(`reveal-second-${vp.name}.png`);
    });
  }
});
