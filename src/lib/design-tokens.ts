/**
 * Design tokens — single source of truth for typography and spacing
 * class strings shared across HeroCopy and case-study subcomponents.
 *
 * Keep values here small and composable. Component files import from
 * this module instead of hard-coding raw Tailwind arbitrary values,
 * so a scale change ripples through every consumer.
 *
 * Motion tokens live in `@/lib/motion-tokens`.
 */

/** Typography — reusable class strings for repeated text roles. */
export const TYPO = {
  /**
   * The "01 — Onboarding" style micro-label used above section headings,
   * in TopBar, CTAFooter, and case-study inline eyebrows.
   * Add a `text-muted-foreground` / `text-background/60` color at the
   * call site (color varies by tone).
   */
  eyebrow: "text-[10px] font-bold tracking-[0.3em] uppercase",
  /**
   * Slightly larger eyebrow used in the hero "Reviewed on" strip.
   * Kept separate because the hero uses a wider tracking scale.
   */
  eyebrowLoose: "text-[11px] sm:text-xs uppercase tracking-widest",
  /** Default section H2 used by CTAFooter and long-form section headings. */
  sectionHeading:
    "text-4xl md:text-6xl font-medium tracking-tight leading-tight",
  /** Standard long-form body copy inside sections. */
  bodyLg: "text-lg leading-relaxed",
  /** Nav / link label style used in TopBar. */
  navLink: "text-sm font-medium",
} as const;

/** Spacing — page rhythm, horizontal gutters and container widths. */
export const SPACING = {
  /** Standard section vertical padding (Section wrapper). */
  sectionY: "py-24 lg:py-32",
  /** Larger vertical padding used by closing CTA blocks. */
  sectionYLg: "py-28 lg:py-36",
  /** Standard horizontal gutter for every section. */
  gutterX: "px-6",
  /** Default 1200px content container. */
  container: "mx-auto max-w-[1200px]",
  /** Wider 1400px container used by TopBar. */
  containerWide: "mx-auto max-w-[1400px]",
  /** Narrow prose container used inside CTAFooter. */
  containerNarrow: "mx-auto max-w-3xl",
} as const;
