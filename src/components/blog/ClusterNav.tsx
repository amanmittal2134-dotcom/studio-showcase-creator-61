/**
 * ClusterNav — contextual "topic cluster" navigation.
 *
 * Renders a small 3-card block linking the pages inside a single content
 * cluster. The card matching `current` renders as a non-clickable "you are
 * here" tile so readers always see the shape of the cluster while knowing
 * which page they're on.
 *
 * Used on the UX case study examples cluster:
 *   - /blog/ux-case-study-examples        (the curated list)
 *   - /blog/ux-case-study-examples-guide  (how to write your own)
 *   - /work/gallery                       (searchable index of all studies)
 */
import { Link } from "@tanstack/react-router";

export type ClusterNode = {
  to: string;
  eyebrow: string;
  title: string;
  blurb: string;
};

type ClusterNavProps = {
  heading?: string;
  lead?: string;
  current: string;
  nodes: ClusterNode[];
  className?: string;
};

export function ClusterNav({
  heading = "Explore the cluster",
  lead = "Three related pages on this topic — jump to the one that matches what you need next.",
  current,
  nodes,
  className,
}: ClusterNavProps) {
  return (
    <nav
      aria-label="Related pages in this topic cluster"
      className={
        "mt-16 rounded-3xl border border-border/60 bg-muted/20 p-6 md:p-8 " +
        (className ?? "")
      }
    >
      <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
        Topic cluster
      </div>
      <h2 className="mt-2 text-2xl md:text-3xl font-medium tracking-tight text-foreground">
        {heading}
      </h2>
      <p className="mt-2 text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed">
        {lead}
      </p>

      <ol className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
        {nodes.map((node, i) => {
          const isCurrent = node.to === current;
          const numberEl = (
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-muted-foreground tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
          );
          const eyebrowEl = (
            <span
              className={
                "ml-3 rounded-full px-2 py-0.5 text-[10px] font-bold tracking-[0.2em] uppercase " +
                (isCurrent
                  ? "bg-foreground text-background"
                  : "border border-border/70 text-muted-foreground")
              }
            >
              {isCurrent ? "You are here" : node.eyebrow}
            </span>
          );
          const titleEl = (
            <h3 className="mt-4 text-base md:text-lg font-medium tracking-tight text-foreground">
              {node.title}
            </h3>
          );
          const blurbEl = (
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {node.blurb}
            </p>
          );
          const cueEl = !isCurrent && (
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-foreground group-hover:gap-2 transition-all">
              Read this <span aria-hidden>→</span>
            </span>
          );

          const inner = (
            <>
              <div className="flex items-center">
                {numberEl}
                {eyebrowEl}
              </div>
              {titleEl}
              {blurbEl}
              {cueEl}
            </>
          );

          const baseClass =
            "block h-full rounded-2xl border p-5 transition-colors";
          if (isCurrent) {
            return (
              <li key={node.to}>
                <div
                  aria-current="page"
                  className={
                    baseClass +
                    " border-foreground/40 bg-background shadow-[0_10px_40px_-24px_rgba(0,0,0,0.35)]"
                  }
                >
                  {inner}
                </div>
              </li>
            );
          }
          return (
            <li key={node.to}>
              <Link
                to={node.to}
                className={
                  baseClass +
                  " group border-border/60 bg-background hover:border-foreground/40"
                }
              >
                {inner}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Shared node set for the "UX case study examples" cluster. Import this
 * from every page in the cluster so link text and blurbs stay in sync.
 */
export const CASE_STUDY_EXAMPLES_CLUSTER: ClusterNode[] = [
  {
    to: "/blog/ux-case-study-examples",
    eyebrow: "Examples",
    title: "10 UX case study examples worth studying",
    blurb:
      "Annotated tour of ten shipped case studies — the problem each one solved and the storytelling move to steal.",
  },
  {
    to: "/blog/ux-case-study-examples-guide",
    eyebrow: "How-to guide",
    title: "How to write a UX case study, section by section",
    blurb:
      "A reusable structure — from the one-line problem statement to the metrics slide — with rules pulled from the examples.",
  },
  {
    to: "/work/gallery",
    eyebrow: "Searchable index",
    title: "Case studies gallery — filter every /work/* page",
    blurb:
      "Search by name, industry, or tag and jump straight into any shipped case study on this site.",
  },
];
