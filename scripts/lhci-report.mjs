#!/usr/bin/env node
/**
 * Compare current Lighthouse LCP results against a stored baseline.
 *
 * Reads .lighthouseci/manifest.json (produced by `lhci collect`), computes the
 * median LCP per URL, then compares to lighthouse-baseline.json. Writes a
 * markdown report to $GITHUB_STEP_SUMMARY (when present) and exits non-zero if
 * any URL regressed by more than TOLERANCE_MS (default 250ms).
 *
 * Use `node scripts/lhci-report.mjs --update` to refresh the baseline after an
 * intentional perf change.
 */
import fs from "node:fs";
import path from "node:path";

const MANIFEST = ".lighthouseci/manifest.json";
const BASELINE = "lighthouse-baseline.json";
const TOLERANCE_MS = Number(process.env.LHCI_LCP_TOLERANCE_MS ?? 250);
const UPDATE = process.argv.includes("--update");

if (!fs.existsSync(MANIFEST)) {
  console.error(`Missing ${MANIFEST}. Run \`lhci collect\` first.`);
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));

// group runs by URL, pick the representative (median) run
const byUrl = new Map();
for (const entry of manifest) {
  const runs = byUrl.get(entry.url) ?? [];
  runs.push(entry);
  byUrl.set(entry.url, runs);
}

const current = {};
for (const [url, runs] of byUrl) {
  const rep = runs.find((r) => r.isRepresentativeRun) ?? runs[0];
  const lhr = JSON.parse(fs.readFileSync(rep.jsonPath, "utf8"));
  current[url] = {
    lcp: lhr.audits["largest-contentful-paint"]?.numericValue ?? null,
    cls: lhr.audits["cumulative-layout-shift"]?.numericValue ?? null,
    tbt: lhr.audits["total-blocking-time"]?.numericValue ?? null,
    fcp: lhr.audits["first-contentful-paint"]?.numericValue ?? null,
    perf: lhr.categories.performance?.score ?? null,
  };
}

if (UPDATE) {
  fs.writeFileSync(BASELINE, JSON.stringify(current, null, 2) + "\n");
  console.log(`Wrote baseline for ${Object.keys(current).length} URLs to ${BASELINE}.`);
  process.exit(0);
}

const baseline = fs.existsSync(BASELINE)
  ? JSON.parse(fs.readFileSync(BASELINE, "utf8"))
  : {};

const fmt = (n) => (n == null ? "—" : Math.round(n).toString());
const delta = (cur, base) => {
  if (cur == null || base == null) return { text: "—", ms: 0 };
  const d = cur - base;
  const sign = d > 0 ? "+" : "";
  return { text: `${sign}${Math.round(d)}ms`, ms: d };
};

const rows = [];
let regressed = false;
for (const [url, cur] of Object.entries(current)) {
  const base = baseline[url] ?? {};
  const lcpDelta = delta(cur.lcp, base.lcp);
  if (lcpDelta.ms > TOLERANCE_MS) regressed = true;
  rows.push({
    url,
    lcp: fmt(cur.lcp),
    lcpBase: fmt(base.lcp),
    lcpDelta: lcpDelta.text,
    cls: cur.cls?.toFixed(3) ?? "—",
    tbt: fmt(cur.tbt),
    perf: cur.perf != null ? Math.round(cur.perf * 100) : "—",
    regressed: lcpDelta.ms > TOLERANCE_MS,
  });
}

const lines = [
  `# Lighthouse mobile report`,
  ``,
  `Tolerance: **${TOLERANCE_MS}ms LCP regression** vs \`${BASELINE}\`.`,
  ``,
  `| URL | LCP | Baseline LCP | Δ LCP | CLS | TBT | Perf |`,
  `| --- | ---: | ---: | ---: | ---: | ---: | ---: |`,
  ...rows.map(
    (r) =>
      `| ${r.url} | ${r.lcp}ms | ${r.lcpBase}ms | ${r.regressed ? "🔴 " : ""}${r.lcpDelta} | ${r.cls} | ${r.tbt}ms | ${r.perf} |`,
  ),
];
const report = lines.join("\n") + "\n";
console.log(report);

if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
}

fs.mkdirSync(".lighthouseci", { recursive: true });
fs.writeFileSync(path.join(".lighthouseci", "lcp-report.md"), report);

if (regressed) {
  console.error(`\nLCP regression exceeded ${TOLERANCE_MS}ms on one or more URLs.`);
  process.exit(1);
}
