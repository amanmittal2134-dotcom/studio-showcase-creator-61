#!/usr/bin/env node
/**
 * Landing-page image alt-text audit.
 *
 * Loads the homepage in a real browser (so client-rendered <img> tags are
 * included, not just SSR HTML), collects every image inside the landing
 * sections, and enforces:
 *
 *   1. alt attribute is present (even empty="" is a deliberate signal; missing is not)
 *   2. alt is non-empty for content images (decorative images MUST opt in via alt="" AND role="presentation" / aria-hidden="true")
 *   3. alt is at least 4 chars and not a filename/URL/placeholder ("image", "photo", "img", "icon", "logo.png")
 *   4. alt strings are unique across the page (duplicates hurt SEO & a11y)
 *
 * Exits 1 on any violation with per-image src + alt + rule id so the
 * failing image is easy to find.
 *
 * Usage:
 *   node scripts/check-landing-alt.mjs
 *   BASE_URL=https://uxaman.space node scripts/check-landing-alt.mjs
 *   node scripts/check-landing-alt.mjs --route=/work
 */
import { chromium } from "playwright";

function parseArgs(argv, env) {
  const args = argv.slice(2);
  let route = "/";
  let base = env.BASE_URL || "http://localhost:8080";
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--route") route = args[++i];
    else if (a.startsWith("--route=")) route = a.split("=", 2)[1];
    else if (a === "--base-url") base = args[++i];
    else if (a.startsWith("--base-url=")) base = a.split("=", 2)[1];
  }
  const withScheme = /^https?:\/\//i.test(base) ? base : `https://${base}`;
  const u = new URL(withScheme);
  return { base: u.origin, route: route.startsWith("/") ? route : `/${route}` };
}

const BAD_ALT = new Set([
  "image", "photo", "picture", "img", "graphic", "icon", "logo",
  "screenshot", "screen shot", "untitled",
]);

function findingsFor({ alt, src, decorative, hasAlt }) {
  const errs = [];
  if (!hasAlt) {
    errs.push({ rule: "alt.missing", msg: "img has no alt attribute" });
    return errs;
  }
  if (decorative) return errs; // alt="" + role/aria-hidden is a valid decorative marker
  const trimmed = (alt ?? "").trim();
  if (!trimmed) {
    errs.push({ rule: "alt.empty", msg: "alt is empty on a content image (mark decorative via aria-hidden/role=presentation to opt out)" });
    return errs;
  }
  if (trimmed.length < 4) {
    errs.push({ rule: "alt.tooShort", msg: `alt "${trimmed}" is too short (<4 chars)` });
  }
  const lower = trimmed.toLowerCase();
  if (BAD_ALT.has(lower)) {
    errs.push({ rule: "alt.generic", msg: `alt "${trimmed}" is a generic placeholder` });
  }
  if (/\.(png|jpe?g|webp|avif|gif|svg)$/i.test(trimmed) || /^https?:\/\//i.test(trimmed)) {
    errs.push({ rule: "alt.filename", msg: `alt "${trimmed}" looks like a filename or URL` });
  }
  return errs;
}

async function main() {
  const { base, route } = parseArgs(process.argv, process.env);
  const url = `${base}${route}`;
  console.log(`[alt-audit] ${url}`);

  // Prefer a system chromium when Playwright's bundled build is missing shared libs.
  const launchOpts = { headless: true };
  const sysChromium = process.env.CHROMIUM_PATH || "/bin/chromium";
  try {
    const fs = await import("node:fs");
    if (fs.existsSync(sysChromium)) launchOpts.executablePath = sysChromium;
  } catch { /* fall through to bundled */ }
  const browser = await chromium.launch(launchOpts);
  const context = await browser.newContext({ viewport: { width: 1280, height: 1800 } });
  const page = await context.newPage();

  try {
    const res = await page.goto(url, { waitUntil: "networkidle", timeout: 30_000 });
    if (!res || res.status() >= 400) {
      console.error(`[alt-audit] HTTP ${res?.status() ?? "?"} for ${url}`);
      process.exit(1);
    }

    const images = await page.$$eval("main img, [data-landing] img, body img", (nodes) =>
      nodes.map((n) => {
        // Skip images inside admin/dev-only chrome if any escape past `main`.
        const inHidden = !!n.closest("[aria-hidden='true']");
        const role = n.getAttribute("role");
        const ariaHidden = n.getAttribute("aria-hidden") === "true" || inHidden;
        return {
          src: n.getAttribute("src") ?? n.currentSrc ?? "(no src)",
          alt: n.getAttribute("alt"),
          hasAlt: n.hasAttribute("alt"),
          decorative: (n.getAttribute("alt") === "" && (role === "presentation" || role === "none" || ariaHidden)),
        };
      }),
    );

    if (images.length === 0) {
      console.error(`[alt-audit] No <img> tags found on ${url} — nothing to check.`);
      process.exit(1);
    }

    const findings = [];
    const altCounts = new Map(); // normalized alt -> [src...]
    for (const img of images) {
      for (const f of findingsFor(img)) {
        findings.push({ ...f, src: img.src, alt: img.alt });
      }
      if (!img.decorative && img.hasAlt && img.alt?.trim()) {
        const key = img.alt.trim().toLowerCase();
        if (!altCounts.has(key)) altCounts.set(key, []);
        altCounts.get(key).push(img.src);
      }
    }
    for (const [alt, srcs] of altCounts) {
      if (srcs.length > 1) {
        findings.push({
          rule: "alt.duplicate",
          msg: `alt "${alt}" reused across ${srcs.length} images`,
          src: srcs.join(" | "),
          alt,
        });
      }
    }

    console.log(`[alt-audit] Scanned ${images.length} <img> tag(s).`);
    if (findings.length === 0) {
      console.log(`[alt-audit] OK — every image has unique, SEO-friendly alt text.`);
      await browser.close();
      return;
    }
    console.error(`[alt-audit] FAILED with ${findings.length} issue(s):`);
    for (const f of findings) {
      console.error(`  rule=${f.rule}`);
      console.error(`    src: ${f.src}`);
      console.error(`    alt: ${JSON.stringify(f.alt)}`);
      console.error(`    → ${f.msg}`);
    }
    await browser.close();
    process.exit(1);
  } catch (e) {
    console.error(`[alt-audit] Unexpected failure:`, e);
    await browser.close();
    process.exit(1);
  }
}

main();
