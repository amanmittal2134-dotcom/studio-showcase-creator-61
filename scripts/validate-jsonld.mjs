#!/usr/bin/env node
/**
 * Sitewide JSON-LD validator.
 *
 * Crawls every URL declared in the app's sitemap (or a caller-supplied list),
 * extracts every <script type="application/ld+json"> block, and validates it
 * against schema.org basics + per-type requirements. Fails CI (exit 1) if any
 * block has a schema error.
 *
 * Base URL resolution (highest precedence first):
 *   1. --base-url=<url>  or  --base-url <url>
 *   2. First positional CLI argument
 *   3. JSONLD_VALIDATE_URL env var
 *   4. BASE_URL env var
 *   5. Named env presets: JSONLD_VALIDATE_URL_{DEV,STAGING,PROD} via --env=<name>
 *   6. http://localhost:8080
 *
 * Route source (in order):
 *   1. --routes=/a,/b CLI flag or ROUTES env var (comma-separated)
 *   2. GET {base}/sitemap.xml and parse <loc> entries scoped to {base}
 *   3. Fallback: ["/"]
 *
 * Usage:
 *   bun run test:jsonld
 *   BASE_URL=https://uxaman.space bun run test:jsonld
 *   node scripts/validate-jsonld.mjs --routes=/,/work,/blog
 */

function parseArgs(argv, env) {
  const args = argv.slice(2);
  let cliFlag, cliEnvName, cliRoutes;
  const positional = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--base-url" || a === "--url") cliFlag = args[++i];
    else if (a.startsWith("--base-url=") || a.startsWith("--url=")) cliFlag = a.split("=", 2)[1];
    else if (a === "--env") cliEnvName = args[++i];
    else if (a.startsWith("--env=")) cliEnvName = a.split("=", 2)[1];
    else if (a === "--routes") cliRoutes = args[++i];
    else if (a.startsWith("--routes=")) cliRoutes = a.split("=", 2)[1];
    else positional.push(a);
  }
  const envName = (cliEnvName || env.JSONLD_VALIDATE_ENV || "").toUpperCase();
  const preset = envName ? env[`JSONLD_VALIDATE_URL_${envName}`] : undefined;
  const raw =
    cliFlag ||
    positional[0] ||
    env.JSONLD_VALIDATE_URL ||
    env.BASE_URL ||
    preset ||
    "http://localhost:8080";
  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  const u = new URL(withScheme);
  // Strip trailing slash so we can concat route paths cleanly.
  const base = u.origin + (u.pathname.replace(/\/$/, ""));
  const routes = cliRoutes || env.ROUTES;
  return { base, routesArg: routes };
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { "user-agent": "jsonld-schema-validator" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return await res.text();
}

async function loadRoutes(base, routesArg) {
  if (routesArg) {
    return routesArg.split(",").map((s) => s.trim()).filter(Boolean);
  }
  try {
    const xml = await fetchText(`${base}/sitemap.xml`);
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
    const paths = locs
      .filter((loc) => {
        try {
          const u = new URL(loc);
          return u.origin === new URL(base).origin || locs.length > 0;
        } catch {
          return false;
        }
      })
      .map((loc) => {
        try {
          return new URL(loc).pathname || "/";
        } catch {
          return null;
        }
      })
      .filter(Boolean);
    if (paths.length > 0) return [...new Set(paths)];
  } catch (e) {
    console.warn(`[jsonld] Could not load sitemap.xml (${e.message}); falling back to ["/"].`);
  }
  return ["/"];
}

function extractJsonLdBlocks(html) {
  const blocks = [];
  const re = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) blocks.push(m[1].trim());
  return blocks;
}

/**
 * Per-@type validation. Returns array of error strings; empty = pass.
 * Only asserts requirements that Google Rich Results actually enforces.
 */
function validateNode(node, path, ctx) {
  const errs = [];
  if (!node || typeof node !== "object") return errs;
  const type = Array.isArray(node["@type"]) ? node["@type"][0] : node["@type"];
  if (!type) {
    errs.push(`${path}: missing @type`);
    return errs;
  }

  const need = (field, kind = "string") => {
    const v = node[field];
    const ok =
      kind === "string" ? typeof v === "string" && v.trim().length > 0 :
      kind === "url" ? typeof v === "string" && /^https?:\/\//i.test(v) :
      kind === "object" ? v && typeof v === "object" :
      kind === "array" ? Array.isArray(v) && v.length > 0 :
      v != null;
    if (!ok) errs.push(`${path} ${type}: missing/invalid "${field}"`);
    return ok;
  };

  const hasTemplate = (s) =>
    typeof s === "string" && (s.includes("undefined") || /\{\{.+?\}\}/.test(s));

  for (const [k, v] of Object.entries(node)) {
    if (typeof v === "string" && hasTemplate(v)) {
      errs.push(`${path} ${type}: field "${k}" contains unresolved template marker`);
    }
  }

  switch (type) {
    case "FAQPage": {
      if (need("mainEntity", "array")) {
        node.mainEntity.forEach((q, i) => {
          const qp = `${path}.mainEntity[${i}]`;
          if (q?.["@type"] !== "Question") errs.push(`${qp}: @type must be "Question"`);
          if (!q?.name?.trim()) errs.push(`${qp}: missing name`);
          const a = q?.acceptedAnswer;
          if (!a || a["@type"] !== "Answer" || !a.text?.trim()) {
            errs.push(`${qp}: acceptedAnswer must be Answer with non-empty text`);
          }
        });
      }
      break;
    }
    case "BreadcrumbList": {
      if (need("itemListElement", "array")) {
        node.itemListElement.forEach((it, i) => {
          const ip = `${path}.itemListElement[${i}]`;
          if (it?.["@type"] !== "ListItem") errs.push(`${ip}: @type must be "ListItem"`);
          if (typeof it?.position !== "number") errs.push(`${ip}: position must be a number`);
          if (!it?.name?.trim() && !it?.item?.name?.trim()) errs.push(`${ip}: missing name`);
        });
      }
      break;
    }
    case "Article":
    case "BlogPosting":
    case "NewsArticle": {
      need("headline");
      if (!node.author) errs.push(`${path} ${type}: missing author`);
      if (!node.datePublished) errs.push(`${path} ${type}: missing datePublished`);
      break;
    }
    case "Person": {
      need("name");
      break;
    }
    case "Organization": {
      need("name");
      break;
    }
    case "WebSite": {
      need("name");
      need("url", "url");
      break;
    }
    case "WebPage": {
      // No strict field requirements beyond @type/@context.
      break;
    }
    default:
      // Unknown types pass so long as @context/@type are present.
      break;
  }

  // Recurse into nested @graph and known nested nodes.
  if (Array.isArray(node["@graph"])) {
    node["@graph"].forEach((child, i) => {
      errs.push(...validateNode(child, `${path}.@graph[${i}]`, ctx));
    });
  }
  return errs;
}

function validateBlock(raw, blockIdx, routePath) {
  const errs = [];
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    errs.push(`block[${blockIdx}]: invalid JSON — ${e.message}`);
    return errs;
  }
  const nodes = Array.isArray(parsed) ? parsed : [parsed];
  nodes.forEach((node, i) => {
    if (!node || typeof node !== "object") {
      errs.push(`block[${blockIdx}][${i}]: not an object`);
      return;
    }
    const ctx = node["@context"];
    const ctxOk =
      ctx === "https://schema.org" ||
      ctx === "http://schema.org" ||
      (Array.isArray(ctx) && ctx.some((c) => /schema\.org/.test(String(c)))) ||
      (ctx && typeof ctx === "object");
    if (!ctxOk && !node["@graph"]) {
      errs.push(`block[${blockIdx}][${i}]: missing/invalid @context`);
    }
    errs.push(...validateNode(node, `block[${blockIdx}][${i}]`, ctx));
  });
  return errs.map((e) => `  ${routePath} → ${e}`);
}

async function main() {
  const { base, routesArg } = parseArgs(process.argv, process.env);
  const routes = await loadRoutes(base, routesArg);
  console.log(`[jsonld] Base: ${base}`);
  console.log(`[jsonld] Routes: ${routes.length}`);

  const allErrors = [];
  let totalBlocks = 0;
  let routesWithZero = 0;

  for (const path of routes) {
    const url = `${base}${path.startsWith("/") ? path : `/${path}`}`;
    let html;
    try {
      html = await fetchText(url);
    } catch (e) {
      allErrors.push(`  ${path} → fetch failed: ${e.message}`);
      console.log(`✗ ${path} (fetch)`);
      continue;
    }
    const blocks = extractJsonLdBlocks(html);
    totalBlocks += blocks.length;
    if (blocks.length === 0) routesWithZero += 1;
    const routeErrors = [];
    blocks.forEach((raw, i) => routeErrors.push(...validateBlock(raw, i, path)));
    if (routeErrors.length === 0) {
      console.log(`✓ ${path} (${blocks.length} block${blocks.length === 1 ? "" : "s"})`);
    } else {
      console.log(`✗ ${path} (${routeErrors.length} error${routeErrors.length === 1 ? "" : "s"})`);
      allErrors.push(...routeErrors);
    }
  }

  console.log(
    `\n[jsonld] Scanned ${routes.length} routes, ${totalBlocks} JSON-LD block(s). ` +
      `${routesWithZero} route(s) had none.`,
  );
  if (allErrors.length > 0) {
    console.error(`\n[jsonld] FAILED with ${allErrors.length} error(s):`);
    for (const e of allErrors) console.error(e);
    process.exit(1);
  }
  console.log(`[jsonld] OK`);
}

main().catch((e) => {
  console.error("[jsonld] Unexpected failure:", e);
  process.exit(1);
});
