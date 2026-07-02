/**
 * Related case studies block for blog posts and the blog index.
 *
 * Blog posts convert best when they land the reader on proof — an actual
 * shipped case study — before the sign-off CTA. This component renders a
 * consistent, keyword-rich 2- or 3-card grid of `/work/*` links so every
 * long-read has a clear crawl path (and click path) into the case-study
 * inventory. Pass the exact slugs to feature; the component owns
 * layout, copy scaffolding, and link styling.
 *
 * Keep entries to 2-3 — more starts to compete with the primary CTA.
 */
import { Link } from "@tanstack/react-router";

export type RelatedCase = {
  /** Route slug under `/work/`, e.g. `"propease"`. */
  slug: string;
  /** Case-study title shown as the card headline. */
  title: string;
  /** One-sentence blurb describing what the reader will find. */
  blurb: string;
  /** Short industry / vertical chip ("Real Estate", "Fintech", …). */
  industry: string;
};

type Props = {
  cases: RelatedCase[];
  /** Section heading — defaults to "Related case studies". */
  heading?: string;
  /** Optional lead paragraph under the heading. */
  lead?: string;
};

export function RelatedCaseStudies({
  cases,
  heading = "Related case studies",
  lead = "See these ideas applied to real product work.",
}: Props) {
  if (cases.length === 0) return null;

  return (
    <aside
      aria-labelledby="related-case-studies"
      className="mt-16 border-t border-border pt-12"
    >
      <div className="mb-8">
        <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
          More from the portfolio
        </p>
        <h2
          id="related-case-studies"
          className="mt-3 text-2xl md:text-3xl font-medium tracking-tight"
        >
          {heading}
        </h2>
        <p className="mt-3 text-base text-muted-foreground max-w-xl leading-relaxed">
          {lead}
        </p>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cases.map((c) => (
          <li key={c.slug}>
            <Link
              to={("/work/" + c.slug) as "/work/propease"}
              className="group block h-full rounded-2xl border border-border p-6 transition-colors hover:border-foreground/40 hover:bg-secondary/30"
            >
              <div className="text-[10px] font-bold tracking-[0.25em] uppercase text-muted-foreground">
                {c.industry}
              </div>
              <div className="mt-3 text-lg font-medium leading-snug text-foreground group-hover:text-accent transition-colors">
                {c.title}
              </div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {c.blurb}
              </p>
              <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground">
                Read case study
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
