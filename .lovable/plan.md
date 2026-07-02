# Rewrite all 7 blog posts in a human editorial voice

## Goal

Make every post on `/blog` read like it was written by a person, not a content generator. Neutral editorial voice ("we/you", no first person), magazine-column cadence — sentences of varying length, opinions where warranted, no listicle stiffness or throat-clearing.

## Scope

All seven posts:

1. `blog.designer-developer-handoff.tsx`
2. `blog.figma-design-system-guide.tsx`
3. `blog.how-to-write-ui-ux-case-study.tsx`
4. `blog.ux-case-study-examples.tsx`
5. `blog.ux-case-study-template.tsx`
6. `blog.ux-portfolio-mistakes.tsx`
7. `blog.ux-research-on-a-budget.tsx`

`blog.index.tsx` is untouched unless a post's reading-time estimate becomes materially wrong.

## Ground rules

Kept exactly as-is on every post:
- Route `createFileRoute(...)` path and slug
- `TITLE`, `DESCRIPTION`, `PUBLISHED` constants and the `blogArticleHead(...)` call (SEO, canonical, JSON-LD)
- `PageShell`, `LoadGate`, `RelatedCaseStudies` imports and the related-cases block at the end of each post
- Existing internal links to `/work/*`, other `/blog/*` posts, and `/work/gallery`
- Kicker line (category + reading time) and H1 slot — H1 wording may change, reading time stays unless we cut/add ≥2 min of content

Rewrite freely:
- H2 wording, order, and count (may merge two thin sections or split one dense one)
- Every paragraph body
- Callouts, pull-quotes, small helper components — may add or drop where it helps rhythm
- Reading-time estimate in the kicker only if content length shifts by ~30% or more

Target length per post stays within ~10% of current word count.

## Voice guidelines (applied uniformly)

- Neutral editorial "we/you" — no "I", no chatty "hey folks"
- Vary sentence length. Short sentences carry weight. Longer sentences carry nuance
- Prefer concrete verbs and specifics over hedged generalities ("cut checkout steps from 7 to 4" beats "streamlined the flow")
- Small opinions are welcome; hedged both-sides-ism is not
- No em-dash overuse, no "in today's fast-paced world", no bulleted lists as filler
- One clear thesis per post, restated only if the post is long enough to warrant it

## Per-post direction

Each rewrite keeps the topic, thesis, and audience but is free to reorder.

- **designer-developer-handoff** — Frame around the moment handoff actually breaks (spec-vs-build drift) instead of a generic 7-step checklist. Keep tool-agnostic.
- **figma-design-system-guide** — Lead with the failure mode most systems hit (adoption, not coverage). Merge redundant "components" and "tokens" sections into one architecture spine.
- **how-to-write-ui-ux-case-study** — Reframe as "what a hiring manager actually reads in 90 seconds". Keep the structural template intact; rewrite the connective tissue.
- **ux-case-study-examples** — Preserve the numbered 1–10 studies and their links (SEO anchor). Rewrite the intro, the per-item annotations, and the closing.
- **ux-case-study-template** — Keep the section-by-section template blocks (readers copy from these). Rewrite the surrounding guidance so it reads like a working designer's advice, not documentation.
- **ux-portfolio-mistakes** — Lean into the "mistake → why it costs you → fix in one line" cadence. Cut any point that overlaps with `how-to-write-ui-ux-case-study` and swap in an internal link.
- **ux-research-on-a-budget** — Keep the seven methods (numbered anchors are indexable), but merge "5. diary" and "6. quant + qual" if either feels thin, or reorder so cheapest-to-run comes first.

## Non-goals

- No design/CSS changes on the post pages
- No new routes or components beyond small in-file helpers if a rewrite needs a pull-quote or callout
- No changes to `blog.index.tsx`, `RelatedCaseStudies.tsx`, or `seo.ts`

## Verification

After the rewrites:
1. Typecheck (`tsgo --noEmit`) passes
2. Every post's `TITLE`, `DESCRIPTION`, `PUBLISHED`, slug, and `RelatedCaseStudies` block match the pre-rewrite values
3. Skim each post's rendered page at desktop and mobile to confirm no broken JSX (missing closing tags after reorders)
4. Spot-check: `blog.index.tsx` reading-time labels still align with new lengths (update only if off by ≥2 min)
