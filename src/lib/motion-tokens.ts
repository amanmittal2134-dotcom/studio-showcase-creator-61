/**
 * Motion tokens — single source of truth for animation easing, duration
 * and shared variants used by both the marketing pages and case studies.
 *
 * Everything else (case-study `tokens.ts`, hero `tokens.ts`, portfolio
 * `Reveal.tsx`, HeroCopy) re-exports from or consumes this file so the
 * same "expo-out" curve and duration scale drive every reveal, hover
 * and stagger on the site.
 */
import type { Variants } from "framer-motion";

/** Canonical "expo-out" easing curve used across the whole site. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * Duration scale (seconds). Keep animations to these steps to prevent
 * per-component drift.
 *
 *  - `fast`   — micro interactions (hover, tap, small hint moves)
 *  - `base`   — the default reveal / stagger item duration
 *  - `slow`   — hero headline lines, case-study fade-ups
 *  - `ambient`— long peripheral moves (rotating badge, background pans)
 */
export const DURATION = {
  fast: 0.35,
  base: 0.7,
  slow: 0.9,
  ambient: 4,
} as const;

/** Standard fade + lift-in variant. Used by <Reveal/> on every case study. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE_OUT_EXPO },
  },
};

/** Parent variant that staggers its children on enter. */
export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

/** Child variant that pairs with `staggerContainer`. */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.base, ease: EASE_OUT_EXPO },
  },
};
