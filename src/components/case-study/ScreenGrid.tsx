/**
 * Staggered grid of <Browser/> frames.
 *
 * Feeds an array of screenshot asset objects (or bare URLs) into a
 * responsive 1/2/3-column grid, animating each tile up on scroll with
 * a small delay so the grid populates in sequence.
 *
 * `compactUrls` marks a subset of URLs to render with the compact
 * (auto-scrolling, fixed-height) Browser variant — matches the pattern
 * used by the propease case study for hero-peek tiles.
 */
import { motion } from "framer-motion";
import { Browser } from "./Browser";

type Item = { url: string } | string;

function toUrl(item: Item): string {
  return typeof item === "string" ? item : item.url;
}

export function ScreenGrid({
  items,
  cols = 2,
  alt = "Screen",
  compact = false,
  compactUrls,
}: {
  items: Item[];
  cols?: 1 | 2 | 3;
  /** Alt text applied to every screen; override per-item by using {url,alt} objects if needed. */
  alt?: string;
  /** Render every tile compact (auto-scrolling, fixed height). */
  compact?: boolean;
  /** Render only the listed URLs compact — takes precedence over `compact`. */
  compactUrls?: string[];
}) {
  const colClass =
    cols === 1 ? "md:grid-cols-1" : cols === 2 ? "md:grid-cols-2" : "md:grid-cols-3";

  return (
    <div className={`grid grid-cols-1 ${colClass} gap-6 md:gap-8`}>
      {items.map((item, i) => {
        const url = toUrl(item);
        const isCompact = compactUrls ? compactUrls.includes(url) : compact;
        return (
          <motion.div
            key={url}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            <Browser src={url} alt={alt} compact={isCompact} />
          </motion.div>
        );
      })}
    </div>
  );
}
