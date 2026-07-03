#!/usr/bin/env node
/**
 * Post-deploy hook: pings Google and Bing that /sitemap.xml has changed so
 * they refetch it sooner than the default crawl cadence.
 *
 * Usage:  node scripts/ping-sitemap.mjs [--sitemap=https://uxaman.space/sitemap.xml]
 * Env:    SITEMAP_URL   (fallback)
 *
 * Non-blocking: logs errors but always exits 0 so a transient search-engine
 * hiccup can't fail the deploy job.
 */

const args = process.argv.slice(2);
let sitemap = process.env.SITEMAP_URL || "https://uxaman.space/sitemap.xml";
for (const a of args) {
  if (a.startsWith("--sitemap=")) sitemap = a.split("=", 2)[1];
}

const encoded = encodeURIComponent(sitemap);
const targets = [
  { name: "Google", url: `https://www.google.com/ping?sitemap=${encoded}` },
  { name: "Bing", url: `https://www.bing.com/ping?sitemap=${encoded}` },
];

const results = await Promise.all(
  targets.map(async (t) => {
    try {
      const res = await fetch(t.url, { method: "GET" });
      return { ...t, status: res.status, ok: res.ok };
    } catch (e) {
      return { ...t, status: 0, ok: false, error: e.message };
    }
  }),
);

console.log(`[ping-sitemap] sitemap=${sitemap}`);
for (const r of results) {
  const tag = r.ok ? "✓" : "✗";
  console.log(`  ${tag} ${r.name.padEnd(8)} → ${r.status}${r.error ? `  (${r.error})` : ""}`);
}
process.exit(0);
