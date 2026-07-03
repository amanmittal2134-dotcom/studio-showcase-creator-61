/**
 * Playwright config for visual-regression tests.
 *
 * Runs `bun run preview` on port 4173 as the app-under-test, captures
 * screenshots for each route in `tests/visual.spec.ts`, and diffs them
 * against baselines committed under `tests/visual.spec.ts-snapshots/`.
 *
 * - Only Chromium is captured; keeping one browser makes baselines stable
 *   and PR runs fast.
 * - A tiny `maxDiffPixelRatio` tolerates sub-pixel font rendering while
 *   still catching layout or color regressions.
 * - HTML report is written to `playwright-report/`, which the CI workflow
 *   uploads as a PR artifact so reviewers can open the visual diff.
 */
import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 4173);
const BASE_URL = process.env.BASE_URL ?? `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-report", open: "never" }],
  ],
  use: {
    baseURL: BASE_URL,
    viewport: { width: 1280, height: 900 },
    // Pin every environment knob that could shift a pixel between runs:
    // font-hinting/DPR, timezone-formatted strings, locale-formatted
    // numbers, dark-mode / high-contrast overrides, and OS-level
    // reduced motion. Individual tests can override.
    deviceScaleFactor: 1,
    timezoneId: "UTC",
    locale: "en-US",
    colorScheme: "light",
    forcedColors: "none",
    reducedMotion: "reduce",
  },
  expect: {
    toHaveScreenshot: {
      // Allow tiny anti-aliasing shifts (~0.5% of the frame) so the check
      // fails only on real layout/color regressions.
      maxDiffPixelRatio: 0.005,
      // Playwright freezes CSS animations at snapshot time; the shared
      // `stabilize()` helper additionally kills transitions + smooth
      // scroll during the wait phase.
      animations: "disabled",
      caret: "hide",
      scale: "css",
    },
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        // Allow local/sandbox runs to point at a system chromium when
        // Playwright's bundled headless-shell can't launch (missing libs).
        ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
          ? { launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } }
          : {}),
      },
    },
  ],

  // Reuse a server if the caller already started one; otherwise Playwright
  // spawns `bun run preview` and waits for :4173 to accept connections.
  webServer: process.env.SKIP_WEB_SERVER
    ? undefined
    : {
        command: `bun run preview --port ${PORT} --strictPort`,
        url: BASE_URL,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});
