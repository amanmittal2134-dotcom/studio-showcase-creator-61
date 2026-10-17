/**
 * Automated axe-core accessibility check.
 *
 * Boots the app (uses an existing dev server on http://localhost:8080 when
 * available, otherwise spawns `vite preview` on port 4173), navigates to
 * every route in `ROUTES`, runs axe-core in the page, and prints all
 * violations. The process exits non-zero — failing the build — as soon as
 * a `serious` or `critical` violation is reported on any page.
 *
 * Usage:
 *   node scripts/a11y.mjs
 *   PORT=4173 BASE_URL=http://localhost:4173 node scripts/a11y.mjs
 *   ROUTES=/admin,/work/propease node scripts/a11y.mjs
 *
 * Wire into CI via `bun run test:a11y` (see package.json).
 */
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { chromium } from "playwright";

const require = createRequire(import.meta.url);
// axe-core ships its runnable source at `axe.min.js`. Injecting it via
// addScriptTag exposes `window.axe` inside every page under test.
const AXE_SOURCE = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

/** Severity levels that fail the build. Everything below is reported only. */
const FAIL_ON = new Set(["serious", "critical"]);

/** Routes covered by the automated audit. Override with the ROUTES env var. */
const DEFAULT_ROUTES = [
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

const ROUTES = (process.env.ROUTES?.split(",").map((r) => r.trim()).filter(Boolean)) ?? DEFAULT_ROUTES;
const PORT = process.env.PORT ?? "8080";
const BASE_URL = process.env.BASE_URL ?? `http://localhost:${PORT}`;

/** Wait until `url` responds with any HTTP status, or throw after `timeoutMs`. */
async function waitForServer(url, timeoutMs = 30_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url, { method: "GET" });
      if (res.status < 500) return;
    } catch {
      /* server not up yet */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Server at ${url} did not respond within ${timeoutMs}ms`);
}

/** Start `vite preview` in the background and return the child process. */
function startPreviewServer() {
  console.log("→ No server on", BASE_URL, "— starting `vite preview`");
  const child = spawn("bunx", ["vite", "preview", "--port", PORT, "--strictPort"], {
    stdio: "inherit",
    env: process.env,
  });
  return child;
}

/**
 * Run axe-core inside the current page and return its results object.
 * Restricting axe to WCAG 2 A/AA + best-practice tags matches what the
 * scanner in `docs/visual-regression-checklist.md` recommends humans check.
 */
async function runAxeOnPage(page) {
  await page.addScriptTag({ content: AXE_SOURCE });
  return page.evaluate(async () => {
    // @ts-expect-error injected globally by the script above
    return window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] },
      resultTypes: ["violations"],
    });
  });
}

/** Concise, terminal-friendly renderer for an axe violation. */
function formatViolation(v) {
  const lines = [];
  lines.push(`  [${v.impact}] ${v.id} — ${v.help}`);
  lines.push(`    ${v.helpUrl}`);
  for (const node of v.nodes.slice(0, 3)) {
    lines.push(`    · ${node.target.join(", ")}`);
  }
  if (v.nodes.length > 3) lines.push(`    · … +${v.nodes.length - 3} more`);
  return lines.join("\n");
}

async function main() {
  // Reuse an existing dev/preview server on the target port, otherwise spawn one.
  let serverProcess = null;
  try {
    await waitForServer(BASE_URL, 1_500);
    console.log("→ Reusing server at", BASE_URL);
  } catch {
    serverProcess = startPreviewServer();
    await waitForServer(BASE_URL, 60_000);
  }

  // Match playwright.config.ts: allow a system chromium when the bundled
  // headless shell for this Playwright version isn't installed.
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH }
      : {}),
  });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();

  let failing = 0;
  let advisories = 0;

  for (const route of ROUTES) {
    const url = `${BASE_URL}${route}`;
    try {
      await page.goto(url, { waitUntil: "networkidle", timeout: 30_000 });
    } catch (e) {
      console.error(`✗ ${route} — failed to load: ${e.message}`);
      failing += 1;
      continue;
    }

    const results = await runAxeOnPage(page);
    const failers = results.violations.filter((v) => FAIL_ON.has(v.impact));
    const notes = results.violations.filter((v) => !FAIL_ON.has(v.impact));

    if (failers.length === 0 && notes.length === 0) {
      console.log(`✓ ${route} — clean`);
      continue;
    }

    console.log(`${failers.length ? "✗" : "•"} ${route} — ${failers.length} failing, ${notes.length} advisory`);
    for (const v of failers) console.log(formatViolation(v));
    for (const v of notes) console.log(formatViolation(v));

    failing += failers.length;
    advisories += notes.length;
  }

  await browser.close();
  if (serverProcess) serverProcess.kill("SIGTERM");

  console.log(
    `\nSummary: ${failing} failing (serious/critical), ${advisories} advisory (minor/moderate)`,
  );
  if (failing > 0) {
    console.error("\n❌ Build failed: new high-severity accessibility issues detected.");
    process.exit(1);
  }
  console.log("\n✅ No high-severity accessibility issues.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
