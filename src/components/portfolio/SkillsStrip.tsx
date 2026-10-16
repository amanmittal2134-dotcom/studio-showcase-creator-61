/**
 * Static tools strip between the hero and about sections.
 *
 * Five items in a single row, rendered once with no transform, transition or
 * keyframe animation, so nothing moves for anyone regardless of their
 * `prefers-reduced-motion` setting. The previous version was an infinite CSS
 * marquee; it is gone on purpose and the `marquee` utility was removed from
 * styles.css with it.
 *
 * Type scales down and drops to normal case on phones so all five labels stay
 * on one row without side scrolling; hairline dividers keep the multi-word
 * labels from running into each other.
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
    <section className="border-y border-border bg-secondary/50 py-4 sm:py-5 md:py-6">
      <ul
        aria-label="Tools and methods"
        className="mx-auto flex max-w-6xl items-center justify-between gap-x-1 px-1.5 sm:gap-x-3 sm:px-4 md:gap-x-4 md:px-6 lg:gap-x-5 lg:px-8"
      >
        {TOOLS.map((tool, i) => (
          <Fragment key={tool}>
            {i > 0 && (
              <li
                aria-hidden="true"
                className="h-3 w-px shrink-0 bg-border"
              />
            )}
            <li className="whitespace-nowrap text-[10px] tracking-normal text-muted-foreground sm:uppercase sm:text-[11px] sm:tracking-[0.08em] md:text-[12px] md:tracking-[0.12em] lg:text-[13px] lg:tracking-[0.16em]">
              {tool}
            </li>
          </Fragment>
        ))}
      </ul>
    </section>
  );
}
