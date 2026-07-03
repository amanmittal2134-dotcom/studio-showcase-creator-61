/**
 * Shared screenshot stabilization for visual-regression specs.
 *
 * Pixel diffs go flaky when *anything* between two runs is non-deterministic:
 * CSS transitions mid-flight, framer-motion opening states, web fonts
 * swapping in after the first paint, a blinking text caret, images that
 * haven't decoded, or lazy content still being fetched. This helper
 * normalizes all of that in one place so every spec gets the same
 * treatment.
 *
 * What it does, in order:
 *   1. `emulateMedia({ reducedMotion: "reduce" })` — kills `prefers-reduced-motion`
 *      driven animations at the OS level (framer-motion, our own hooks).
 *   2. Injects a stylesheet via `addStyleTag` that force-disables every
 *      CSS animation, transition, and smooth scroll, and hides the
 *      blinking text caret. Playwright's `animations: "disabled"` handles
 *      CSS animations at snapshot time, but this catches JS-driven
 *      inline transitions and prevents mid-flight paints during the
 *      `waitFor…` phase too.
 *   3. `page.goto(route, { waitUntil: "networkidle" })` — waits for the
 *      initial HTML + all sub-resources kicked off during load.
 *   4. `document.fonts.ready` — web font glyphs are painted, not FOIT.
 *   5. Waits for every `<img>` to have `complete && naturalWidth > 0`
 *      so hero images / case-study screenshots don't pop in after the
 *      screenshot fires.
 *   6. Two `requestAnimationFrame` ticks — flushes any layout-effect
 *      driven state that ran after fonts / images settled.
 *
 * Call from every visual-regression test:
 *
 *     await stabilize(page, "/work/propease");
 *     await expect(page).toHaveScreenshot("work-propease.png", { fullPage: true });
 */
import type { Page, Response } from "@playwright/test";
import { expect } from "@playwright/test";

const FREEZE_STYLESHEET = `
  *, *::before, *::after {
    animation-duration: 0s !important;
    animation-delay: 0s !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    scroll-behavior: auto !important;
    caret-color: transparent !important;
  }
  html {
    scroll-behavior: auto !important;
  }
`;

async function waitForImages(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const imgs = Array.from(document.images);
    // Force-eager any lazy images so a full-page screenshot doesn't
    // hang waiting on IntersectionObserver-driven loads.
    for (const img of imgs) {
      if (img.loading === "lazy") img.loading = "eager";
    }
    await Promise.all(
      imgs.map(
        (img) =>
          new Promise<void>((resolve) => {
            if (img.complete && img.naturalWidth > 0) return resolve();
            const done = () => resolve();
            img.addEventListener("load", done, { once: true });
            img.addEventListener("error", done, { once: true });
            // Safety net: never block a screenshot on a single stuck image.
            setTimeout(done, 5000);
          }),
      ),
    );
  });
}


async function rafSettle(page: Page): Promise<void> {
  await page.evaluate(
    () =>
      new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      ),
  );
}

/**
 * Navigate to `route` (relative to `baseURL`) and return once the page is
 * pixel-stable. Asserts a non-null, sub-400 response so a broken URL
 * fails the test with a useful message instead of an opaque screenshot
 * diff.
 */
export async function stabilize(page: Page, route: string): Promise<Response> {
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "light" });

  const response = await page.goto(route, { waitUntil: "networkidle" });
  expect(response, `expected a response for ${route}`).not.toBeNull();
  expect(response!.status(), `HTTP for ${route}`).toBeLessThan(400);

  await page.addStyleTag({ content: FREEZE_STYLESHEET });
  await page.evaluate(() => document.fonts.ready);
  await waitForImages(page);
  await rafSettle(page);

  return response!;
}

/**
 * Re-run the settle phase without re-navigating. Use after resizing the
 * viewport or scrolling a lazy section into view.
 */
export async function resettle(page: Page): Promise<void> {
  await page.evaluate(() => document.fonts.ready);
  await waitForImages(page);
  await rafSettle(page);
}
