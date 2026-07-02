# SEO Plan — uxaman.space (Aman Mittal Portfolio)

Baseline (Semrush): 1 organic keyword, ~0 monthly organic traffic. Site is technically solid (canonicals, per-route metadata, JSON-LD, sitemap, blog) but has near-zero authority and no Search Console connection. The plan below covers **technical fixes → on-page optimization → content growth → off-page authority**, phased so quick wins ship first.

---

## Phase 1 — Technical foundation (this week)

Fix the 4 open SEO findings and lock down crawler basics.

1. **Google Search Console** — connect via the `google_search_console` connector, verify `https://uxaman.space/` with the META tag flow, submit `https://uxaman.space/sitemap.xml`. Unblocks impression/click data + indexing insights.
2. **Sitemap gaps** — `/admin` is flagged; audit `src/routeTree.gen.ts` vs `src/routes/sitemap[.]xml.ts` and either add missing public routes or `noindex` private ones (`/admin`, `/qa/*` should be `noindex` + omitted from sitemap, not added).
3. **LCP performance** — Hero image on `/` needs explicit `width`/`height`, `fetchpriority="high"`, no `loading="lazy"`, and preload via route `head().links`. Add `font-display: swap` to Space Grotesk / DM Sans / JetBrains Mono.
4. **Accessibility contrast** — replace low-contrast `text-muted-foreground/50` and arbitrary gray shades with token defaults (`text-muted-foreground` / `text-foreground`). Fixes AA + indirectly helps rankings.
5. **Robots + noindex** — keep `public/robots.txt` open, add `Sitemap:` directive, add `noindex` meta on `/admin` and `/qa/hero-parallax`.

## Phase 2 — On-page optimization (week 2)

Every route already has a `head()` — tighten it for keyword coverage.

- **Homepage** title/description → target `"UI/UX Designer Portfolio | Aman Mittal"` + secondary intent (`SaaS`, `mobile`, `product design India`). Current title reads fine but description is weak on primary keywords.
- **Case study pages** (`/work/*`) — audit each for:
  - Title pattern: `{Project} — {Category} Case Study | Aman Mittal`
  - Description: outcome + tools + industry keywords (150–160 chars)
  - `og:image` set to a real cover (leaf route only)
  - `CreativeWork` or `Article` JSON-LD with `author`, `datePublished`, `image`
  - H1 unique per page, alt text on every project screenshot
- **Blog posts** — already have `Article` schema; add `BreadcrumbList` schema and internal links between related posts (e.g. case-study-template ↔ how-to-write-case-study).
- **Internal linking** — add a "Related work" strip on each case study, and link from blog posts into relevant case studies.

## Phase 3 — Content strategy (weeks 3–8)

The blog is the fastest path to organic traffic. Current 6 posts target competitive keywords (KD 50+). Add **long-tail, low-difficulty** posts a new site can actually rank for:

Target clusters (Semrush-validated before writing):
- **Portfolio craft** — "UX case study examples", "product designer portfolio india", "figma case study layout"
- **Practical tutorials** — "how to write problem statement UX", "user flow vs user journey", "usability testing script template"
- **Tools/templates** — Figma freebies (each = a landing page + gated download → email signup)
- **Local intent** — "product designer meerut / delhi ncr", "freelance UX designer india"

Cadence: 2 posts/month. Each post ≥ 1500 words, one FAQ block (FAQPage schema), one internal link to a case study, one CTA to `/contact`.

## Phase 4 — Off-page authority (ongoing)

Semrush shows near-zero backlinks. Priority sources:
- **Design directories** — Bento, Read.cv, Awwwards, SiteInspire, Godly, Land-book (portfolio submissions)
- **Community** — Dribbble, Behance, Layers, Designer Hangout, Reddit r/userexperience (case study crossposts with canonical back to uxaman.space)
- **Guest posts** — UX Collective (Medium), Smashing Magazine, Prototypr, UX Planet
- **Directories/profiles** — LinkedIn Featured, GitHub profile README, Product Hunt (if launching a template)

Target: 10 referring domains in 90 days, DR-20+ average.

## Phase 5 — Measurement (continuous)

- Weekly: GSC clicks/impressions, top queries, CTR by page
- Monthly: Semrush `seo_trend`, `top_pages`, competitor gap (`competitive_analysis` vs 2–3 designer portfolios)
- Quarterly: rerun full Lovable SEO scan, refresh oldest 2 blog posts

---

## Technical section — files that will change

- `src/routes/sitemap[.]xml.ts` — add missing routes, remove/`noindex` `/admin`
- `src/routes/admin.tsx`, `src/routes/qa.hero-parallax.tsx` — add `{ name: "robots", content: "noindex, nofollow" }`
- `src/routes/__root.tsx` — add `og:site_name`, WebSite + Person JSON-LD (already partial in `/`)
- `src/components/portfolio/Hero.tsx` — image `fetchpriority`, dims, no lazy
- `src/styles.css` — `font-display: swap` on each `@font-face`
- `src/routes/work.*.tsx` — tighten titles/descriptions, add `CreativeWork` schema
- `src/routes/blog.*.tsx` — add `BreadcrumbList` schema, internal cross-links
- `public/robots.txt` — add `Sitemap: https://uxaman.space/sitemap.xml`

---

## Suggested execution order

1. **Now (1 turn)**: fix all 4 SEO findings + robots/noindex → ship + publish + trigger rescan
2. **Next (2–3 turns)**: on-page pass across `/work/*` and blog schema
3. **Then**: keyword research for post #7–#10 with Semrush and draft outlines
4. **Ongoing**: link building + monthly content

Want me to start with Phase 1 (fix all open findings + publish) now?
