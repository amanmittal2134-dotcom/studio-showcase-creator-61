# Visual Regression & Lint Checklist

A lightweight, human-run pass to confirm the **/admin** dashboard and every
**/work/\*** case study render identically after a refactor. No screenshot-diff
tooling required — just a browser, DevTools, and this list.

Run through it once before merging any change that touches shared components
(Nav, Hero, WorkCard, Reveal, tokens, styles.css, admin panels).

---

## 0. Automated pre-flight

Run these first — if any fail, fix before doing the visual pass.

- [ ] `bun run build` — production build succeeds, no warnings
- [ ] `bunx tsgo --noEmit` — no TypeScript errors
- [ ] `bun run lint` — no new ESLint errors
- [ ] `bun run test:a11y` — automated axe-core scan of `/admin` and every
      `/work/*` route. Fails on any new **serious** or **critical**
      violation. Requires a dev server on `http://localhost:8080` (or
      set `BASE_URL`) and one-time `bunx playwright install --with-deps
      chromium`.
- [ ] Browser DevTools **Console** clean on `/`, `/admin`, `/work/propease`
      (no red errors, no hydration warnings)
- [ ] Browser DevTools **Network** — no 404s for images, fonts, or JSON

---

## 1. Cross-cutting checks (run on every page)

### Layout
- [ ] Page fills the viewport at **1280×800** — no horizontal scrollbar
- [ ] Page fills at **375×812** (mobile) — no horizontal scroll, no clipped text
- [ ] Page fills at **1920×1080** (wide desktop) — content max-width holds, no
      awkward whitespace beyond `max-w-[1400px]`

### Theme
- [ ] Light mode: background is near-white, text is dark, indigo accent visible
- [ ] Dark mode: background is deep indigo (#0a0a1a), text high-contrast
- [ ] Toggling the theme button does not cause a flash of unstyled content
- [ ] Reloading the page in dark mode does not flash light mode first
      (pre-hydration script in `__root.tsx` is intact)

### Typography
- [ ] Headings render in **Space Grotesk** (check `font-display` elements)
- [ ] Body copy renders in **DM Sans / Inter** — no fallback serif visible
- [ ] No text overlaps neighboring text at any tested viewport

### Motion / A11y
- [ ] With `prefers-reduced-motion: reduce` set in DevTools →
      Rendering, no fade/slide animations run; content is visible immediately
- [ ] Tab key visibly focuses every interactive element with a focus ring
- [ ] `aria-current`, `role="tab"`, `aria-selected` present where expected
      (Nav active link, Work filter pills)

---

## 2. `/admin` dashboard

### Signed-out state
- [ ] `/admin` shows the **Login form** centered, card style intact
- [ ] Submitting empty form is blocked by native validation
- [ ] Submitting bad credentials shows an inline error, no console noise
- [ ] LaborIllusion checklist animates while `busy`

### Signed-in state
- [ ] Header shows "Contact messages" title + total/unread count
- [ ] Four panels render in order:
      1. Resume upload
      2. Resume downloads
      3. Activity log
      4. Contact messages
- [ ] Each panel is a rounded card with border, matching padding
- [ ] "Sign out" button top-right returns to the login form
- [ ] Refreshing while signed in does not flash the login form
      (loading state renders instead)

### Resume upload panel
- [ ] "Choose PDF" opens file picker; non-PDF rejected with toast
- [ ] Upload button disabled until a file is picked
- [ ] After upload, "Current" row updates (size + timestamp)

### Resume downloads panel
- [ ] Table headers align with column values
- [ ] Pagination controls appear when > page size rows
- [ ] Source filter dropdown lists distinct sources
- [ ] "Export CSV" downloads a file named `resume-downloads-YYYY-MM-DD.csv`

### Activity log panel
- [ ] Rows render newest-first, mono font
- [ ] `forbidden` / `login_failed` events tagged red; `login_success` neutral
- [ ] "Refresh" button re-fetches without page reload

### Contact messages panel
- [ ] Unread messages visually distinguished from read
- [ ] "Mark read" toggles state without full refresh
- [ ] "Delete" prompts confirm, then removes the row

### Error resilience
- [ ] Force a network failure (DevTools → offline) on any panel — the
      `SectionErrorBoundary` fallback appears with a working "Try again"
      button, other panels keep working

---

## 3. `/work/*` case-study pages

Run for at least three: **propease**, **airshipsend**, **fastpay**.
Spot-check the remainder.

### Route + metadata
- [ ] URL loads with no redirect
- [ ] `<title>` matches the project (not "Lovable App")
- [ ] `<meta name="description">` is project-specific
- [ ] `og:image` resolves to an absolute https URL (View source → check `<meta property="og:image">`)
- [ ] JSON-LD `Article` block present and valid
      (paste into https://validator.schema.org — 0 errors)

### Above the fold
- [ ] Hero image loads, aspect ratio correct, no CLS
- [ ] Project title, tags, and year visible without scrolling on desktop

### Content blocks
- [ ] All `<Reveal>` sections fade in on scroll (or render immediately with
      reduced-motion on)
- [ ] Every `<img>` has an `alt` attribute (View source → grep `<img`)
- [ ] No broken images (Network tab → filter Img → no 4xx/5xx)
- [ ] Section spacing consistent — same rhythm between headings and body copy
      across all case studies

### Navigation
- [ ] Top Nav "aman**uxui**" logo returns to `/`
- [ ] "Start a project" CTA scrolls to `#contact` on home
- [ ] Back-button navigation restores scroll position

### Mobile pass
- [ ] Hero readable at 375px; no overflowing text
- [ ] Image galleries stack vertically, no horizontal scroll
- [ ] Tap targets ≥ 44×44px for buttons/links

---

## 4. Visual diff (optional but recommended)

For a fast pixel-level compare without paid tooling:

1. Before your change: capture each page at 1280×1800 with Playwright
   (see `<browser-use>` in agent docs), save under `/tmp/browser/before/`.
2. Apply the change.
3. Re-capture into `/tmp/browser/after/`.
4. Diff with ImageMagick:

   ```bash
   for f in /tmp/browser/before/*.png; do
     name=$(basename "$f")
     compare -metric AE "$f" "/tmp/browser/after/$name" \
       "/tmp/browser/diff/$name" 2>&1 | awk -v n="$name" '{print n": "$0" px diff"}'
   done
   ```

5. Any file with > ~200px diff warrants a look — small counts usually mean
   anti-aliasing on animated elements.

Pages worth capturing:
- `/`
- `/admin` (signed in — restore session per `browser-use` guidance)
- `/work/propease`
- `/work/airshipsend`
- `/work/fastpay`
- `/blog`

---

## 5. Sign-off

- [ ] All boxes above checked
- [ ] Screenshots (if captured) attached to the PR / change log
- [ ] `.lovable/plan.md` updated if the refactor changed scope

If any box fails, file it as a follow-up before shipping.
