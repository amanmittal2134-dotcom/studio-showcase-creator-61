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
import { chromium as _unused } from "playwright"; // eslint-disable-line no-unused-vars

const TARGET = process.env.FAQ_VALIDATE_URL || "http://localhost:8080/";
const errors = [];
const warnings = [];

function err(msg) { errors.push(msg); }
function warn(msg) { warnings.push(msg); }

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
  let blocks = [];
  try {
    blocks = await fetchJsonLdBlocks(TARGET);
  } catch (e) {
    err(e.message);
  }


  const parsed = [];
  for (const [i, raw] of blocks.entries()) {
    try {
      parsed.push(JSON.parse(raw));
    } catch (e) {
      err(`JSON-LD block #${i} is not valid JSON: ${e.message}`);
    }
  }

  const faqBlocks = parsed.filter(
    (b) => b && (b["@type"] === "FAQPage" || (Array.isArray(b["@graph"]) && b["@graph"].some((g) => g["@type"] === "FAQPage")))
  );

  if (faqBlocks.length === 0) {
    err("No FAQPage JSON-LD block found on the homepage.");
  } else if (faqBlocks.length > 1) {
    warn(`Found ${faqBlocks.length} FAQPage blocks; Google expects one per page.`);
  }

  for (const block of faqBlocks) {
    const faq = block["@type"] === "FAQPage"
      ? block
      : block["@graph"].find((g) => g["@type"] === "FAQPage");

    if (faq["@context"] !== "https://schema.org" && faq["@context"] !== "http://schema.org") {
      err(`FAQPage @context invalid: ${JSON.stringify(faq["@context"])}`);
    }

    const items = faq.mainEntity;
    if (!Array.isArray(items) || items.length === 0) {
      err("FAQPage.mainEntity must be a non-empty array of Question items.");
      continue;
    }

    const seen = new Set();
    items.forEach((q, idx) => {
      const label = `Question[${idx}]`;
      if (q["@type"] !== "Question") err(`${label} @type must be "Question" (got ${q["@type"]}).`);
      if (!q.name || typeof q.name !== "string" || !q.name.trim()) {
        err(`${label}.name is missing or empty.`);
      } else {
        if (q.name.length > 300) warn(`${label}.name is ${q.name.length} chars (>300).`);
        const key = q.name.trim().toLowerCase();
        if (seen.has(key)) err(`${label} duplicates an earlier question: "${q.name}"`);
        seen.add(key);
      }
      const a = q.acceptedAnswer;
      if (!a || typeof a !== "object") {
        err(`${label}.acceptedAnswer missing.`);
        return;
      }
      if (a["@type"] !== "Answer") err(`${label}.acceptedAnswer.@type must be "Answer".`);
      if (!a.text || typeof a.text !== "string" || !a.text.trim()) {
        err(`${label}.acceptedAnswer.text is missing or empty.`);
      } else {
        if (a.text.includes("undefined") || /\{\{.+?\}\}/.test(a.text)) {
          err(`${label}.acceptedAnswer.text contains unresolved template markers.`);
        }
      }
    });
  }

  console.log(`[faq-schema] Scanned ${TARGET}`);
  console.log(`[faq-schema] JSON-LD blocks: ${parsed.length}, FAQPage blocks: ${faqBlocks.length}`);
  for (const w of warnings) console.log(`  warn: ${w}`);
  for (const e of errors) console.error(`  error: ${e}`);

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
