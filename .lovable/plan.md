## Goal
Make light↔dark theme toggle feel smooth instead of an abrupt flash.

## Current issue
- `src/styles.css` already has a global `*` transition on background/border/color/fill/stroke/box-shadow (350ms). But:
  - Many elements use Tailwind `bg-gradient-*`, `backdrop-blur`, images, SVGs whose color comes via `currentColor` or `color-mix` — these don't all interpolate cleanly token-by-token.
  - The toggle flips `.dark` on `<html>` instantly; tokens swap, but ~hundreds of nodes transitioning simultaneously can look janky/uneven (different durations, layout-bound props, etc.).
  - No view-transition wrapping → no coordinated cross-fade.

## Fix approach
Use the modern **View Transitions API** for a single coordinated cross-fade between themes, with a graceful fallback to the existing CSS transitions.

### 1. `src/components/portfolio/ThemeToggle.tsx`
- Wrap the theme flip in `document.startViewTransition(() => { root.classList.toggle('dark') })` when available.
- Respect `prefers-reduced-motion` — skip the view transition and just toggle.

### 2. `src/styles.css`
- Add view-transition root styling:
  ```css
  @view-transition { navigation: auto; }
  ::view-transition-old(root),
  ::view-transition-new(root) { animation-duration: 400ms; animation-timing-function: cubic-bezier(0.4,0,0.2,1); }
  ::view-transition-old(root) { z-index: 1; }
  ::view-transition-new(root) { z-index: 2; }
  ```
- Tighten the global `*` transition: keep it as the fallback for browsers without view transitions, but reduce property list to `background-color, border-color, color, fill, stroke` (drop `box-shadow` — it's expensive and contributes to jank) and bump duration to 400ms with the same easing for consistency.
- Add `color-scheme: light dark` on `:root`/`.dark` so native form controls swap cleanly too.

### 3. Verification
- Toggle in preview, watch for a single smooth cross-fade rather than staggered element transitions.
- Confirm reduced-motion users get an instant swap (no animation).

## Out of scope
No component refactors, no color token changes, no new dependencies.
