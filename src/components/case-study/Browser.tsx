/**
 * Browser-chrome image frame used across case studies.
 *
 * Unified surface that absorbs every local variant that used to live in
 * individual /work routes:
 *  - `compact` — clip to a fixed height and slowly scroll the image (for
 *    hero peek-through frames).
 *  - `maxHeight` — clip long screens and fade the bottom edge.
 *  - `caption` — optional caption below the image.
 *  - `label` — optional URL-bar text in the chrome.
 *  - `hover` — enable/disable the lift-on-hover motion (default: enabled).
 *
 * Respects `prefers-reduced-motion: reduce` — the compact auto-scroll and
 * the hover-lift are both suppressed and the frame renders as a static image.
 */
import { motion, useReducedMotion } from "framer-motion";

export function Browser({
  src,
  alt,
  compact = false,
  maxHeight,
  caption,
  label,
  hover = true,
}: {
  src: string;
  alt: string;
  compact?: boolean;
  maxHeight?: number;
  caption?: string;
  label?: string;
  hover?: boolean;
}) {
  const reduce = useReducedMotion();

  const chrome = (
    <div className="flex items-center gap-1.5 border-b border-border bg-secondary/60 px-3 py-2">
      <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
      {label ? (
        <span className="ml-3 text-[11px] font-medium text-muted-foreground tracking-wide">
          {label}
        </span>
      ) : (
        <span className="ml-3 hidden md:inline-block h-4 flex-1 max-w-[260px] rounded-full bg-background/80" />
      )}
    </div>
  );

  const body = compact ? (
    <div className="relative h-[280px] md:h-[320px] overflow-hidden">
      {reduce ? (
        // Reduced motion: static screenshot pinned to the top, no infinite pan.
        <img src={src} alt={alt} loading="lazy" className="block w-full h-auto" />
      ) : (
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          className="block w-full h-auto"
          animate={{ y: ["0%", "-65%", "0%"] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />
      )}
    </div>
  ) : maxHeight ? (
    <div
      className="relative overflow-hidden"
      style={{ maxHeight: `${maxHeight}px` }}
    >
      <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
        style={{ background: "linear-gradient(to bottom, transparent, var(--background))" }}
      />
    </div>
  ) : (
    <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" />
  );

  const baseClass =
    "relative mx-auto w-full overflow-hidden rounded-md border border-border bg-background shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)]";

  const inner = (
    <>
      {chrome}
      {body}
      {caption && (
        <figcaption className="px-5 py-3 text-xs text-muted-foreground border-t border-border bg-secondary/30">
          {caption}
        </figcaption>
      )}
    </>
  );

  // Skip the hover-lift entirely when hover is disabled OR the user prefers reduced motion.
  if (!hover || reduce) return <figure className={baseClass}>{inner}</figure>;

  return (
    <motion.figure
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className={baseClass}
    >
      {inner}
    </motion.figure>
  );
}
