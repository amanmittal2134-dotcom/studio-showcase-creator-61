#!/usr/bin/env node
/**
 * Validates the homepage FAQPage JSON-LD against Google's rich-results
 * requirements. Fails the build (exit 1) if any schema errors are found on
 * ANY of the configured endpoints.
 *
 * Docs: https://developers.google.com/search/docs/appearance/structured-data/faqpage
 *
 * Rules checked (per endpoint):
 *  - A single FAQPage JSON-LD block exists on `/`
 *  - Valid @context (schema.org)
 *  - mainEntity is a non-empty array of Question items
 *  - Each Question has a non-empty `name` (<= 300 chars recommended)
 *  - Each Question has one acceptedAnswer of @type Answer with non-empty text
 *  - Answer text contains no unresolved template markers ("{", "undefined")
 *  - Questions are unique (Google flags duplicates)
 */

/**
 * Base URL resolution (highest precedence first):
 *   1. --base-url=<url> / --url=<url>  (repeatable — validates each)
 *   2. --base-urls=a,b,c               (comma-separated list)
 *   3. All positional CLI arguments    (each treated as a base URL)
 *   4. FAQ_VALIDATE_URLS env var       (comma-separated list, multi-endpoint)
 *   5. FAQ_VALIDATE_URL env var        (single URL, backwards compatible)
 *   6. BASE_URL env var                (Playwright / smoke-test convention)
 *   7. Named env presets from --env=dev,staging,prod (or FAQ_VALIDATE_ENV)
 *      resolved via FAQ_VALIDATE_URL_DEV / _STAGING / _PROD
 *   8. http://localhost:8080/          (default dev server)
 *
 * Each resolved URL gets a human-readable label (`--label=` per URL,
 * `FAQ_VALIDATE_LABELS` env, `<label>=<url>` inline, or the URL host).
 * Findings and the summary are printed per-endpoint.
 */
function resolveTargets(argv, env) {
  const args = argv.slice(2);
  const cliUrls = [];
  const cliLabels = [];
  const envNames = [];
  const positional = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--base-url" || a === "--url") cliUrls.push(args[++i]);
    else if (a.startsWith("--base-url=") || a.startsWith("--url=")) cliUrls.push(a.split("=", 2)[1]);
    else if (a === "--base-urls") cliUrls.push(...args[++i].split(","));
    else if (a.startsWith("--base-urls=")) cliUrls.push(...a.split("=", 2)[1].split(","));
    else if (a === "--label") cliLabels.push(args[++i]);
    else if (a.startsWith("--label=")) cliLabels.push(a.split("=", 2)[1]);
    else if (a === "--env") envNames.push(...args[++i].split(","));
    else if (a.startsWith("--env=")) envNames.push(...a.split("=", 2)[1].split(","));
    else positional.push(a);
  }

  let rawList = [];
  if (cliUrls.length) rawList = cliUrls;
  else if (positional.length) rawList = positional;
  else if (env.FAQ_VALIDATE_URLS) rawList = env.FAQ_VALIDATE_URLS.split(",");
  else if (env.FAQ_VALIDATE_URL) rawList = [env.FAQ_VALIDATE_URL];
  else if (env.BASE_URL) rawList = [env.BASE_URL];
  else if (envNames.length || env.FAQ_VALIDATE_ENV) {
    const names = (envNames.length ? envNames : env.FAQ_VALIDATE_ENV.split(","))
      .map((n) => n.trim().toUpperCase())
      .filter(Boolean);
    for (const n of names) {
      const v = env[`FAQ_VALIDATE_URL_${n}`];
      if (v) rawList.push(`${n.toLowerCase()}=${v}`);
    }
  }
  if (rawList.length === 0) rawList = ["http://localhost:8080/"];

  const envLabels = env.FAQ_VALIDATE_LABELS ? env.FAQ_VALIDATE_LABELS.split(",") : [];

  return rawList
    .map((entry, i) => entry.trim())
    .filter(Boolean)
    .map((entry, i) => {
      // Support `label=url` shorthand.
      let label;
      let raw = entry;
      const eq = entry.indexOf("=");
      if (eq > 0 && !/^https?:/i.test(entry.slice(0, eq))) {
        label = entry.slice(0, eq).trim();
        raw = entry.slice(eq + 1).trim();
      }
      const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
      const u = new URL(withScheme);
      if (!u.pathname || u.pathname === "") u.pathname = "/";
      const url = u.toString();
      label = label || cliLabels[i] || envLabels[i] || u.host;
      return { label, url };
    });
}

const TARGETS = resolveTargets(process.argv, process.env);

/**
 * Structured finding — every failure carries the endpoint label, route, block
 * index, JSON pointer, rule id, and human message so `error:` lines are
 * actionable at a glance and machine-parseable if we ever pipe them into CI.
 */
function makeReport(label, url) {
  return { label, url, errors: [], warnings: [], blockCount: 0, faqBlockCount: 0 };
}

function record(list, { route, block, path, rule, message }) {
  list.push({ route, block, path, rule, message });
}

function formatFinding(f) {
  const loc = [
    f.route ? `route=${f.route}` : null,
    f.block !== undefined ? `block=#${f.block}` : null,
    f.path ? `at=${f.path}` : null,
    f.rule ? `rule=${f.rule}` : null,
  ]
    .filter(Boolean)
    .join(" ");
  return `${loc}\n        → ${f.message}`;
}

async function fetchJsonLdBlocks(url) {
  const res = await fetch(url, { headers: { "user-agent": "faq-schema-validator" } });
  if (!res.ok) throw new Error(`Failed to load ${url} (status ${res.status})`);
  const html = await res.text();
  const blocks = [];
  const re = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) blocks.push(m[1].trim());
  return blocks;
}

async function validateEndpoint(target) {
  const report = makeReport(target.label, target.url);
  const { errors, warnings } = report;
  const route = new URL(target.url).pathname || "/";

  let blocks = [];
  try {
    blocks = await fetchJsonLdBlocks(target.url);
  } catch (e) {
    record(errors, { route, rule: "fetch", message: e.message });
    return report;
  }

  const parsed = [];
  for (const [i, raw] of blocks.entries()) {
    try {
      parsed.push({ index: i, node: JSON.parse(raw) });
    } catch (e) {
      record(errors, {
        route,
        block: i,
        rule: "json.parse",
        message: `Block is not valid JSON: ${e.message}`,
      });
    }
  }
  report.blockCount = parsed.length;

  const faqBlocks = parsed.filter(
    ({ node: b }) =>
      b && (b["@type"] === "FAQPage" || (Array.isArray(b["@graph"]) && b["@graph"].some((g) => g["@type"] === "FAQPage"))),
  );
  report.faqBlockCount = faqBlocks.length;

  if (faqBlocks.length === 0) {
    record(errors, { route, rule: "faqpage.missing", message: "No FAQPage JSON-LD block found on the page." });
  } else if (faqBlocks.length > 1) {
    record(warnings, {
      route,
      rule: "faqpage.duplicate",
      message: `Found ${faqBlocks.length} FAQPage blocks; Google expects one per page.`,
    });
  }

  for (const { index: blockIdx, node: block } of faqBlocks) {
    const faq =
      block["@type"] === "FAQPage" ? block : block["@graph"].find((g) => g["@type"] === "FAQPage");
    const basePath = block["@type"] === "FAQPage" ? "$" : "$.@graph[FAQPage]";
    const emit = (list, path, rule, message) =>
      record(list, { route, block: blockIdx, path, rule, message });

    if (faq["@context"] !== "https://schema.org" && faq["@context"] !== "http://schema.org") {
      emit(errors, `${basePath}.@context`, "faqpage.context", `Invalid @context: ${JSON.stringify(faq["@context"])}`);
    }

    const items = faq.mainEntity;
    if (!Array.isArray(items) || items.length === 0) {
      emit(errors, `${basePath}.mainEntity`, "faqpage.mainEntity", "mainEntity must be a non-empty array of Question items.");
      continue;
    }

    const seen = new Set();
    items.forEach((q, idx) => {
      const qPath = `${basePath}.mainEntity[${idx}]`;
      if (q["@type"] !== "Question") {
        emit(errors, `${qPath}.@type`, "question.type", `@type must be "Question" (got ${JSON.stringify(q["@type"])}).`);
      }
      if (!q.name || typeof q.name !== "string" || !q.name.trim()) {
        emit(errors, `${qPath}.name`, "question.name.missing", "Question.name is missing or empty.");
      } else {
        if (q.name.length > 300) {
          emit(warnings, `${qPath}.name`, "question.name.long", `Question.name is ${q.name.length} chars (>300 recommended).`);
        }
        const key = q.name.trim().toLowerCase();
        if (seen.has(key)) {
          emit(errors, `${qPath}.name`, "question.name.duplicate", `Duplicates an earlier question: "${q.name}"`);
        }
        seen.add(key);
      }
      const a = q.acceptedAnswer;
      if (!a || typeof a !== "object") {
        emit(errors, `${qPath}.acceptedAnswer`, "answer.missing", "acceptedAnswer is missing.");
        return;
      }
      if (a["@type"] !== "Answer") {
        emit(errors, `${qPath}.acceptedAnswer.@type`, "answer.type", `acceptedAnswer.@type must be "Answer" (got ${JSON.stringify(a["@type"])}).`);
      }
      if (!a.text || typeof a.text !== "string" || !a.text.trim()) {
        emit(errors, `${qPath}.acceptedAnswer.text`, "answer.text.missing", "acceptedAnswer.text is missing or empty.");
      } else if (a.text.includes("undefined") || /\{\{.+?\}\}/.test(a.text)) {
        emit(errors, `${qPath}.acceptedAnswer.text`, "answer.text.template", "acceptedAnswer.text contains unresolved template markers ({{...}} or 'undefined').");
      }
    });
  }

  return report;
}

async function main() {
  console.log(`[faq-schema] Validating ${TARGETS.length} endpoint(s):`);
  for (const t of TARGETS) console.log(`  - ${t.label}: ${t.url}`);
  console.log("");

  const reports = await Promise.all(TARGETS.map(validateEndpoint));

  let totalErrors = 0;
  let totalWarnings = 0;
  const summaryRows = [];

  for (const r of reports) {
    console.log(`── [${r.label}] ${r.url}`);
    console.log(`   JSON-LD blocks: ${r.blockCount}, FAQPage blocks: ${r.faqBlockCount}`);
    for (const w of r.warnings) console.log(`   warn: ${formatFinding(w)}`);
    for (const e of r.errors) console.error(`   error: ${formatFinding(e)}`);
    const status = r.errors.length === 0 ? "PASS" : "FAIL";
    console.log(`   → ${status} (${r.errors.length} error, ${r.warnings.length} warn)\n`);
    totalErrors += r.errors.length;
    totalWarnings += r.warnings.length;
    summaryRows.push({ label: r.label, url: r.url, status, errors: r.errors.length, warnings: r.warnings.length });
  }

  console.log("[faq-schema] Summary");
  const labelWidth = Math.max(8, ...summaryRows.map((s) => s.label.length));
  for (const s of summaryRows) {
    console.log(
      `  ${s.status === "PASS" ? "✓" : "✗"} ${s.label.padEnd(labelWidth)}  ${s.status}  (${s.errors} error, ${s.warnings} warn)  ${s.url}`,
    );
  }
  const failed = summaryRows.filter((s) => s.status === "FAIL").length;
  const passed = summaryRows.length - failed;
  console.log(`\n[faq-schema] ${passed}/${summaryRows.length} passed, ${failed} failed — ${totalErrors} error(s), ${totalWarnings} warning(s) total.`);

  if (totalErrors > 0) process.exit(1);
}

main().catch((e) => {
  console.error("[faq-schema] Unexpected failure:", e);
  process.exit(1);
});
