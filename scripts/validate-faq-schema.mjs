#!/usr/bin/env node
/**
 * Validates the homepage FAQPage JSON-LD against Google's rich-results
 * requirements. Fails the build (exit 1) if any schema errors are found.
 *
 * Docs: https://developers.google.com/search/docs/appearance/structured-data/faqpage
 *
 * Rules checked:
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
 *   1. --base-url=<url>  or  --base-url <url>  CLI flag
 *   2. First positional CLI argument (e.g. `node validate-faq-schema.mjs https://staging.example.com`)
 *   3. FAQ_VALIDATE_URL env var (kept for backwards compatibility)
 *   4. BASE_URL env var          (matches Playwright / smoke-test convention)
 *   5. Named env presets: FAQ_VALIDATE_URL_DEV / _STAGING / _PROD selected by
 *      --env=<name> or the FAQ_VALIDATE_ENV env var
 *   6. http://localhost:8080/    (default dev server)
 *
 * The resolved URL is normalised so `example.com` becomes `https://example.com/`
 * and a trailing slash is always present — the homepage FAQ block lives at `/`.
 */
function resolveTargetUrl(argv, env) {
  const args = argv.slice(2);
  let cliFlag;
  let cliEnvName;
  const positional = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--base-url" || a === "--url") cliFlag = args[++i];
    else if (a.startsWith("--base-url=") || a.startsWith("--url=")) cliFlag = a.split("=", 2)[1];
    else if (a === "--env") cliEnvName = args[++i];
    else if (a.startsWith("--env=")) cliEnvName = a.split("=", 2)[1];
    else positional.push(a);
  }
  const envName = (cliEnvName || env.FAQ_VALIDATE_ENV || "").toUpperCase();
  const preset = envName ? env[`FAQ_VALIDATE_URL_${envName}`] : undefined;
  const raw =
    cliFlag ||
    positional[0] ||
    env.FAQ_VALIDATE_URL ||
    env.BASE_URL ||
    preset ||
    "http://localhost:8080/";
  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  const u = new URL(withScheme);
  if (!u.pathname || u.pathname === "") u.pathname = "/";
  return u.toString();
}

const TARGET = resolveTargetUrl(process.argv, process.env);

/**
 * Structured finding — every failure carries the route, block index, JSON
 * pointer, rule id, and human message so `error:` lines are actionable at a
 * glance and machine-parseable if we ever pipe them into CI annotations.
 */
const errors = [];
const warnings = [];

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
  return `${loc}\n      → ${f.message}`;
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

async function main() {
  const route = new URL(TARGET).pathname || "/";
  let blocks = [];
  try {
    blocks = await fetchJsonLdBlocks(TARGET);
  } catch (e) {
    record(errors, {
      route,
      rule: "fetch",
      message: e.message,
    });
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

  const faqBlocks = parsed.filter(
    ({ node: b }) =>
      b && (b["@type"] === "FAQPage" || (Array.isArray(b["@graph"]) && b["@graph"].some((g) => g["@type"] === "FAQPage"))),
  );

  if (faqBlocks.length === 0) {
    record(errors, {
      route,
      rule: "faqpage.missing",
      message: "No FAQPage JSON-LD block found on the page.",
    });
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

  console.log(`[faq-schema] Scanned ${TARGET}`);
  console.log(`[faq-schema] JSON-LD blocks: ${parsed.length}, FAQPage blocks: ${faqBlocks.length}`);
  for (const w of warnings) console.log(`  warn: ${formatFinding(w)}`);
  for (const e of errors) console.error(`  error: ${formatFinding(e)}`);

  if (errors.length > 0) {
    console.error(`\n[faq-schema] FAILED with ${errors.length} error(s).`);
    process.exit(1);
  }
  console.log(`[faq-schema] OK (${warnings.length} warning(s)).`);
}

main().catch((e) => {
  console.error("[faq-schema] Unexpected failure:", e);
  process.exit(1);
});
