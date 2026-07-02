/**
 * Spacing / alignment regression.
 *
 * Full-page screenshots catch obvious visual regressions but a 1-2 px
 * gutter or line-height shift often hides under font anti-aliasing. This
 * spec adds two targeted checks per breakpoint for /work and /blog:
 *
 *   1. **Numeric snapshot** (`toMatchSnapshot` on JSON) — measures the
 *      exact computed values that drive layout:
 *        - `header` height + top offset (top-bar alignment)
 *        - `<main>` container horizontal gutter (left / right padding
 *          plus the viewport-to-container inset — i.e. actual gutter to
 *          content edge)
 *        - `h1` and first paragraph `line-height` and `font-size`
 *      A 1 px drift fails the diff with the offending number visible in
 *      the report, no pixel-hunting required.
 *
 *   2. **Element screenshot** of the fixed `<header>` — catches the
 *      top-bar's inner alignment (logo ↔ nav links ↔ CTAs) which a
 *      numeric snapshot can't express.
 *
 * Baselines: `bun run test:visual:update -- spacing.spec.ts`.
 */
import { test, expect, type Page } from "@playwright/test";
import { stabilize } from "./helpers/stabilize";

const ROUTES = ["/work", "/blog"] as const;

const VIEWPORTS = [
  { name: "mobile", width: 390, height: 900 },
  { name: "tablet", width: 820, height: 1180 },
  { name: "desktop", width: 1280, height: 900 },
] as const;

/**
 * Measure the spacing tokens actually painted for this route + viewport.
 * Everything is rounded to 1 decimal so sub-pixel jitter from Chromium's
 * layout engine doesn't flap the snapshot.
 */
async function measure(page: Page) {
  return page.evaluate(() => {
    const r = (n: number) => Math.round(n * 10) / 10;

    const header = document.querySelector("header");
    const main = document.querySelector("main");
    const h1 = document.querySelector("h1");
    // First non-empty paragraph — body copy line-height canary.
    const paragraph = Array.from(document.querySelectorAll("p")).find(
      (p) => (p.textContent ?? "").trim().length > 20,
    );

    function box(el: Element | null) {
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return {
        top: r(rect.top),
        height: r(rect.height),
        paddingLeft: r(parseFloat(cs.paddingLeft)),
        paddingRight: r(parseFloat(cs.paddingRight)),
        // Actual gutter to content: distance from viewport edge to the
        // element's content-box left edge.
        gutterLeft: r(rect.left + parseFloat(cs.paddingLeft)),
      };
    }

    function type(el: Element | null) {
      if (!el) return null;
      const cs = getComputedStyle(el);
      return {
        fontSize: r(parseFloat(cs.fontSize)),
        lineHeight: r(parseFloat(cs.lineHeight)),
      };
    }

    return {
      header: box(header),
      main: box(main),
      h1: type(h1),
      paragraph: type(paragraph ?? null),
    };
  });
}

test.describe("spacing regression", () => {
  for (const route of ROUTES) {
    for (const vp of VIEWPORTS) {
      const slug = route.replace(/^\//, "") || "root";

      test(`${route} spacing @ ${vp.name}`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await stabilize(page, route);

        const metrics = await measure(page);
        expect(JSON.stringify(metrics, null, 2)).toMatchSnapshot(
          `${slug}-metrics-${vp.name}.json`,
        );
      });

      test(`${route} top-bar @ ${vp.name}`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await stabilize(page, route);

        const header = page.locator("header").first();
        await header.waitFor({ state: "visible" });

        await expect(header).toHaveScreenshot(
          `${slug}-header-${vp.name}.png`,
        );
      });
    }
  }
});
