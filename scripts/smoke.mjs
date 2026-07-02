/**
 * Lightweight Playwright smoke tests.
 *
 * For every route in `ROUTES`, verify that:
 *   1. The page loads without an HTTP error (status < 400).
 *   2. No red console errors are logged during initial render.
 *   3. Route-specific critical elements are visible (see `checks`).
 *
 * Reuses an existing dev server on `http://localhost:8080` when reachable,
 * otherwise spawns `vite preview` on the same port.
 *
 * Exit code 0 = all routes pass. Exit code 1 = one or more failures.
 *
 * Usage:
 *   bun run test:smoke
 *   BASE_URL=https://uxaman.space bun run test:smoke
 *   ROUTES=/admin,/work/propease bun run test:smoke
 */
import { spawn } from "node:child_process";
import { chromium } from "playwright";

const PORT = process.env.PORT ?? "8080";
const BASE_URL = process.env.BASE_URL ?? `http://localhost:${PORT}`;

/**
 * Route → assertions. Each `check` function receives the Playwright
 * `page` and throws (or returns a rejected promise) on failure.
 */
const DEFAULT_ROUTES = [
  {
    path: "/admin",
    checks: async (page) => {
      // Unauthenticated visitors see the LoginForm. Authenticated visitors
      // see the four admin panels. Either satisfies "critical elements".
      await Promise.race([
        page.getByRole("heading", { name: /admin/i }).first().waitFor({ state: "visible", timeout: 8000 }),
        page.getByLabel(/password/i).first().waitFor({ state: "visible", timeout: 8000 }),
      ]);
    },
  },
  // Case studies — every one renders a sticky "← Back to work" TopBar link and an <h1>.
  ...[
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
  ].map((path) => ({
    path,
    checks: async (page) => {
      // Every /work/* route must render at least one <h1>.
      await page.locator("h1").first().waitFor({ state: "visible", timeout: 10_000 });
      // Case studies (not the /work index) additionally render the shared TopBar.
      if (path !== "/work") {
        await page
          .getByRole("link", { name: /back to work/i })
          .first()
          .waitFor({ state: "visible", timeout: 5000 });
      }
    },
  })),
];

const ROUTES = process.env.ROUTES
  ? process.env.ROUTES.split(",")
      .map((r) => r.trim())
      .filter(Boolean)
      .map((path) => {
        // Reuse any matching default check; otherwise just assert an <h1>.
        const match = DEFAULT_ROUTES.find((r) => r.path === path);
        return match ?? {
          path,
          checks: async (page) => {
            await page.locator("h1").first().waitFor({ state: "visible", timeout: 10_000 });
          },
        };
      })
  : DEFAULT_ROUTES;

async function waitForServer(url, timeoutMs) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url, { method: "GET" });
      if (res.status < 500) return;
    } catch {
      /* not up */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Server at ${url} did not respond within ${timeoutMs}ms`);
}

function startPreviewServer() {
  console.log("→ Starting `vite preview` on port", PORT);
  return spawn("bunx", ["vite", "preview", "--port", PORT, "--strictPort"], {
    stdio: "inherit",
    env: process.env,
  });
}

/**
 * Run one route's assertions, returning `{ ok, errors }`. Never throws.
 * `errors` collects HTTP, console, and assertion failures with route context.
 */
async function checkRoute(context, route) {
  const errors = [];
  const page = await context.newPage();

  // Fail on any red console error emitted before/during the checks.
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });

  try {
    const response = await page.goto(`${BASE_URL}${route.path}`, {
      waitUntil: "domcontentloaded",
      timeout: 30_000,
    });
    const status = response?.status() ?? 0;
    if (!response || status >= 400) {
      errors.push(`HTTP ${status}`);
    } else {
      try {
        await route.checks(page);
      } catch (e) {
        errors.push(`assertion: ${e.message.split("\n")[0]}`);
      }
    }
  } catch (e) {
    errors.push(`navigation: ${e.message.split("\n")[0]}`);
  }

  await page.close();
  return { ok: errors.length === 0, errors };
}

async function main() {
  let serverProcess = null;
  try {
    await waitForServer(BASE_URL, 1500);
    console.log("→ Reusing server at", BASE_URL);
  } catch {
    serverProcess = startPreviewServer();
    await waitForServer(BASE_URL, 60_000);
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });

  let failed = 0;
  for (const route of ROUTES) {
    const { ok, errors } = await checkRoute(context, route);
    if (ok) {
      console.log(`✓ ${route.path}`);
    } else {
      failed += 1;
      console.log(`✗ ${route.path}`);
      for (const e of errors) console.log(`    ${e}`);
    }
  }

  await browser.close();
  if (serverProcess) serverProcess.kill("SIGTERM");

  console.log(`\n${ROUTES.length - failed}/${ROUTES.length} routes passed.`);
  if (failed > 0) {
    console.error("❌ Smoke tests failed.");
    process.exit(1);
  }
  console.log("✅ All smoke tests passed.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
