/**
 * Spacing / alignment regression — tolerance-based.
 *
 * Full-page screenshots catch obvious visual regressions but a 1-2 px
 * gutter, line-height, or header-offset shift usually hides under font
 * anti-aliasing. This spec measures the computed values that actually
 * drive layout on `/work` and `/blog` at three breakpoints, then asserts
 * each value stays within a small per-metric tolerance of a stored
 * baseline. A drift of ±0.5 px in font metrics or ±2 px in gutter widths
 * fails the test with the exact offending number in the error message —
 * no pixel-hunting in a screenshot diff required.
 *
 * Metrics measured, per route × viewport:
 *   - header height + top offset   (top-bar alignment)      tol ±1 px
 *   - <main> paddingLeft / Right   (container gutter)       tol ±2 px
 *   - <main> gutterLeft            (viewport → content edge) tol ±2 px
 *   - h1  fontSize / lineHeight                              tol ±0.5 px
 *   - first body paragraph fontSize / lineHeight             tol ±0.5 px
 *
 * Baselines live in `tests/spacing.baselines.json`. To (re)generate
 * them after an intentional design change:
 *
 *     UPDATE_SPACING_BASELINE=1 bun run test:visual -- spacing.spec.ts
 *
 * The top-bar element screenshot is kept as a secondary check: numeric
 * metrics can't express logo ↔ nav ↔ CTA inner alignment.
 */
import { test, expect, type Page } from "@playwright/test";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { stabilize } from "./helpers/stabilize";

const ROUTES = ["/work", "/blog"] as const;

const VIEWPORTS = [
  { name: "mobile", width: 390, height: 900 },
  { name: "tablet", width: 820, height: 1180 },
  { name: "desktop", width: 1280, height: 900 },
] as const;

// Per-metric tolerances (in px). Sub-pixel jitter from Chromium's
// layout engine + font hinting sits comfortably inside these bounds.
const TOL = {
  headerHeight: 1,
  headerTop: 1,
  mainPaddingLeft: 2,
  mainPaddingRight: 2,
  mainGutterLeft: 2,
  h1FontSize: 0.5,
  h1LineHeight: 0.5,
  paragraphFontSize: 0.5,
  paragraphLineHeight: 0.5,
} as const;

type MetricKey = keyof typeof TOL;
type Metrics = Record<MetricKey, number | null>;

const BASELINE_FILE = join(
  dirname(fileURLToPath(import.meta.url)),
  "spacing.baselines.json",
);
const UPDATE = process.env.UPDATE_SPACING_BASELINE === "1";

type Baselines = Record<string, Metrics>;

function loadBaselines(): Baselines {
  if (!existsSync(BASELINE_FILE)) return {};
  try {
    return JSON.parse(readFileSync(BASELINE_FILE, "utf8")) as Baselines;
  } catch {
    return {};
  }
}

function saveBaselines(b: Baselines): void {
  mkdirSync(dirname(BASELINE_FILE), { recursive: true });
  // Deterministic key order so diffs stay clean.
  const sorted: Baselines = {};
  for (const k of Object.keys(b).sort()) sorted[k] = b[k];
  writeFileSync(BASELINE_FILE, JSON.stringify(sorted, null, 2) + "\n");
}

const baselines = loadBaselines();

async function measure(page: Page): Promise<Metrics> {
  return page.evaluate(() => {
    const r = (n: number) => Math.round(n * 10) / 10;

    const header = document.querySelector("header");
    const main = document.querySelector("main");
    const h1 = document.querySelector("h1");
    const paragraph = Array.from(document.querySelectorAll("p")).find(
      (p) => (p.textContent ?? "").trim().length > 20,
    );

    function num(v: number | null | undefined): number | null {
      return v == null || Number.isNaN(v) ? null : r(v);
    }

    const headerRect = header?.getBoundingClientRect();
    const mainRect = main?.getBoundingClientRect();
    const mainCS = main ? getComputedStyle(main) : null;
    const h1CS = h1 ? getComputedStyle(h1) : null;
    const pCS = paragraph ? getComputedStyle(paragraph) : null;

    return {
      headerHeight: num(headerRect?.height),
      headerTop: num(headerRect?.top),
      mainPaddingLeft: num(mainCS ? parseFloat(mainCS.paddingLeft) : null),
      mainPaddingRight: num(mainCS ? parseFloat(mainCS.paddingRight) : null),
      mainGutterLeft: num(
        mainRect && mainCS
          ? mainRect.left + parseFloat(mainCS.paddingLeft)
          : null,
      ),
      h1FontSize: num(h1CS ? parseFloat(h1CS.fontSize) : null),
      h1LineHeight: num(h1CS ? parseFloat(h1CS.lineHeight) : null),
      paragraphFontSize: num(pCS ? parseFloat(pCS.fontSize) : null),
      paragraphLineHeight: num(pCS ? parseFloat(pCS.lineHeight) : null),
    };
  });
}

function assertWithinTolerance(
  key: string,
  actual: Metrics,
  expected: Metrics,
): void {
  const failures: string[] = [];
  for (const metric of Object.keys(TOL) as MetricKey[]) {
    const a = actual[metric];
    const e = expected[metric];
    const tol = TOL[metric];

    if (e === null || e === undefined) {
      // Baseline explicitly captured "not present" — actual must match.
      if (a !== null && a !== undefined) {
        failures.push(
          `${metric}: expected null (element absent in baseline), got ${a}`,
        );
      }
      continue;
    }
    if (a === null || a === undefined) {
      failures.push(`${metric}: expected ~${e} (±${tol}), got null (missing element)`);
      continue;
    }
    const delta = Math.abs(a - e);
    if (delta > tol) {
      failures.push(
        `${metric}: expected ${e} ±${tol}, got ${a} (Δ${delta.toFixed(2)})`,
      );
    }
  }
  if (failures.length) {
    throw new Error(
      `Spacing drift for ${key}:\n  - ${failures.join("\n  - ")}\n` +
        `Run \`UPDATE_SPACING_BASELINE=1 bun run test:visual -- spacing.spec.ts\` ` +
        `to accept the new values if the change is intentional.`,
    );
  }
}

// Accumulate updates across tests, then flush once in afterAll so a
// single run in UPDATE mode rewrites the whole file atomically.
const pendingUpdates: Baselines = {};
test.afterAll(() => {
  if (!UPDATE || Object.keys(pendingUpdates).length === 0) return;
  const merged = { ...baselines, ...pendingUpdates };
  saveBaselines(merged);
});

test.describe("spacing regression", () => {
  for (const route of ROUTES) {
    for (const vp of VIEWPORTS) {
      const slug = route.replace(/^\//, "") || "root";
      const key = `${slug}-${vp.name}`;

      test(`${route} spacing @ ${vp.name}`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await stabilize(page, route);

        const actual = await measure(page);
        const expected = baselines[key];

        if (UPDATE || !expected) {
          pendingUpdates[key] = actual;
          if (!UPDATE && !expected) {
            throw new Error(
              `No baseline for ${key}. Run ` +
                `\`UPDATE_SPACING_BASELINE=1 bun run test:visual -- spacing.spec.ts\` ` +
                `to seed it. Measured: ${JSON.stringify(actual)}`,
            );
          }
          return; // In UPDATE mode: seed and pass, don't assert.
        }

        assertWithinTolerance(key, actual, expected);
      });

      test(`${route} top-bar @ ${vp.name}`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await stabilize(page, route);

        const header = page.locator("header").first();
        await header.waitFor({ state: "visible" });

        await expect(header).toHaveScreenshot(`${slug}-header-${vp.name}.png`);
      });
    }
  }
});
