/**
 * Static tools strip between the hero and about sections.
 *
 * Five items in a single row, rendered once with no transform or transition,
 * so nothing moves for anyone regardless of their `prefers-reduced-motion`
 * setting. The previous version was an infinite CSS marquee; it is gone on
 * purpose and the `marquee` utility was removed from styles.css with it.
 */
import { Fragment } from "react";

const TOOLS = [
  "Figma",
  "Design systems",
  "UX research",
  "Prototyping",
  "Usability testing",
];

export function SkillsStrip() {
  return (
    <section className="border-y border-border bg-secondary/50 py-5 sm:py-6">
      <ul
        aria-label="Tools and methods"
        className="mx-auto flex max-w-6xl items-center justify-between gap-x-1 px-2 sm:gap-x-2 sm:px-4 md:gap-x-3 md:px-6 lg:gap-x-5 lg:px-8"
      >
        {TOOLS.map((tool, i) => (
          <Fragment key={tool}>
            {i > 0 && (
              <li
                aria-hidden="true"
                className="hidden h-1 w-1 shrink-0 rounded-full bg-accent/60 sm:block"
              />
            )}
            <li className="whitespace-nowrap text-[9px] uppercase tracking-normal text-muted-foreground sm:text-[10px] sm:tracking-[0.06em] md:text-[11px] md:tracking-[0.1em] lg:text-[13px] lg:tracking-[0.16em]">
              {tool}
            </li>
          </Fragment>
        ))}
      </ul>
    </section>
  );
}
