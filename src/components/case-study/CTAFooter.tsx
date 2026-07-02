/**
 * Closing CTA block used at the bottom of every case study.
 *
 * Two variants:
 *  - `tone="light"` (default) — transparent background, foreground text,
 *    matches most case studies (Propease, Aurora, E-Commerce, etc.).
 *  - `tone="dark"` — foreground background, background text; used by
 *    AirshipSend and any case study that closes on a dark hero.
 *
 * The primary CTA jumps to the home contact form; the secondary CTA
 * links back to the work index / home.
 */
import { Link } from "@tanstack/react-router";

type Tone = "light" | "dark";

export function CTAFooter({
  eyebrow = "Reflection",
  heading,
  body,
  primaryLabel = "Get in touch",
  primaryHref = "/#send-message",
  secondaryLabel = "Explore more work",
  secondaryTo = "/",
  tone = "light",
}: {
  eyebrow?: string;
  heading: string;
  body?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  tone?: Tone;
}) {
  const isDark = tone === "dark";
  const sectionClass = isDark
    ? "px-6 py-28 lg:py-36 bg-foreground text-background"
    : "px-6 py-28 lg:py-36 text-center";
  const secondaryClass = isDark
    ? "inline-flex items-center gap-2 h-12 px-7 rounded-full border border-background/30 text-background text-sm font-medium hover:bg-background/10 transition-colors"
    : "inline-flex items-center gap-2 h-12 px-7 rounded-full border border-foreground/30 text-foreground text-sm font-medium hover:bg-foreground/5 transition-colors";

  return (
    <section className={sectionClass}>
      <div className={`mx-auto max-w-3xl ${isDark ? "" : "text-center"}`}>
        <p
          className={`text-[10px] font-bold tracking-[0.3em] uppercase mb-6 ${
            isDark ? "text-background/60" : "text-muted-foreground"
          }`}
        >
          {eyebrow}
        </p>
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight leading-tight">
          {heading}
        </h2>
        {body && (
          <p
            className={`mt-8 text-lg leading-relaxed ${
              isDark ? "text-background/70" : "text-muted-foreground"
            }`}
          >
            {body}
          </p>
        )}
        <div
          className={`mt-12 flex flex-wrap gap-4 ${
            isDark ? "" : "justify-center"
          }`}
        >
          <a
            href={primaryHref}
            className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition-opacity"
          >
            {primaryLabel}
          </a>
          <Link to={secondaryTo} className={secondaryClass}>
            {secondaryLabel}
            <svg
              className="w-[18px] h-[18px]"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M16.01 11H4v2h12.01v3L20 12l-3.99-4z" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
