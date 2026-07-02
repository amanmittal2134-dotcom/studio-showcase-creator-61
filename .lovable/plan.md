# Refactor plan

Four independent refactors, shipped one phase per turn so each is reviewable in isolation. No behavior changes — pure reorganization. Types stay strict; every phase runs a typecheck before I move on.

## Phase 1 — Admin server functions (smallest, unlocks the rest)

Extract the repeated cookie → session_missing/expired → activity log boilerplate that runs in `getContactMessages`, `getResumeDownloads`, `getAdminActivityLog`, `getResumeDownloadSources`, and `exportResumeDownloadsCsv`.

New file `src/lib/admin-read.server.ts`:

```ts
withAdminRead<T>(empty: T, path: string, fn: () => Promise<T>): Promise<AdminReadResult<T>>
```

Each server fn's body collapses from ~15 lines to:

```ts
return withAdminRead(EMPTY, "getContactMessages", async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  // …query…
  return { messages: rows };
});
```

`src/lib/admin.functions.ts` drops ~120 lines. No API surface change.

## Phase 2 — admin.tsx panel split

Current `admin.tsx` (1068 lines) becomes a thin route file (~150 lines) plus:

```text
src/components/admin/
├── AdminShell.tsx           header, tabs, logout
├── ContactMessagesPanel.tsx
├── ResumeDownloadsPanel.tsx  filters, table, pagination, CSV export
├── ResumeUploadPanel.tsx
├── ActivityLogPanel.tsx
└── use-admin-query.ts        shared React Query wrapper with SESSION_EXPIRED handling
```

Each panel owns its own state and queries. Cross-panel concerns (auth check, layout, tab state) stay in the route. Props stay minimal — panels are self-contained.

## Phase 3 — Case study primitives

Every `work.*` route (14 files, 700–825 lines each) repeats the same `Reveal`, `fadeUp`, section header, image gallery, and CTA blocks. Extract to:

```text
src/components/case-study/
├── Reveal.tsx            single implementation with prefers-reduced-motion
├── CaseStudySection.tsx  eyebrow + title + body wrapper
├── CaseStudyGallery.tsx  responsive image grid
├── CaseStudyHero.tsx     top hero block
├── CaseStudyFooterCTA.tsx  "Next project" + "Book a call"
└── tokens.ts             shared fadeUp variants + easing
```

Migrate 3 routes as proof (advatek, aurora, snapbuzz), then the remaining 11 in the same phase. Per-project design tokens (`ink`, `orange`, etc.) stay local — only the structural primitives move.

## Phase 4 — Hero.tsx split

`src/components/portfolio/Hero.tsx` (363 lines) becomes:

```text
src/components/portfolio/hero/
├── Hero.tsx           orchestrator (~60 lines)
├── HeroCopy.tsx       heading, tagline, CTAs
├── HeroPortrait.tsx   portrait + parallax
├── HeroMarquee.tsx    scrolling brand strip
└── HeroLaborIllusion.tsx  lazy-loaded via React.lazy + Suspense
```

`LaborIllusion` is heavy and below-the-fold, so it lazy-loads with a placeholder.

## Technical notes

- Every phase is import-only changes at call sites; no route paths, no server-fn signatures, no CSS tokens change.
- After each phase I typecheck and view the affected route in preview to confirm no runtime regression.
- Test files: none exist today, so no tests to update.
- If a phase reveals a real behavior bug (e.g. a duplicate motion variant), I flag it separately instead of quietly changing behavior.

## Rollout order

Confirm the order or reshuffle:

1. Admin server fns (30 min, low risk)
2. admin.tsx panel split (depends on #1's shape but not blocking)
3. Case study primitives (biggest — 14 files touched)
4. Hero.tsx split

One phase per turn. I'll stop after each so you can eyeball the diff before the next.
