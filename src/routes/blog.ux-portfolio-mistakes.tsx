import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { LoadGate } from "@/components/portfolio/LoadGate";

const URL = "https://uxaman.space/blog/ux-portfolio-mistakes";
const TITLE = "10 UX Portfolio Mistakes That Cost You Interviews (2026)";
const DESCRIPTION =
  "The most common UX portfolio mistakes hiring managers reject in under a minute — and how to fix them with stronger framing, visuals, and outcomes.";
const PUBLISHED = "2026-06-10";

export const Route = createFileRoute("/blog/ux-portfolio-mistakes")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: TITLE,
          description: DESCRIPTION,
          datePublished: PUBLISHED,
          dateModified: PUBLISHED,
          author: { "@type": "Person", name: "Aman Mittal", url: "https://uxaman.space" },
          mainEntityOfPage: URL,
        }),
      },
    ],
  }),
  component: () => (
    <LoadGate>
      <PortfolioMistakesPage />
    </LoadGate>
  ),
});

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 mt-14">
      <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-foreground">{title}</h2>
      <div className="mt-5 space-y-4 text-base md:text-lg leading-relaxed text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

const MISTAKES = [
  {
    id: "no-tldr",
    title: "1. No TL;DR at the top",
    body: "Reviewers skim. If your role, the problem, and the outcome aren't visible in the first scroll, the case study is already losing. Add a three-line summary above the hero image.",
  },
  {
    id: "process-theater",
    title: "2. Process theater instead of decisions",
    body: "A wall of personas, journey maps, and affinity diagrams without a single trade-off reads as performance, not judgment. Cut anything that didn't change a decision.",
  },
  {
    id: "no-outcome",
    title: "3. No outcome — qualitative or quantitative",
    body: "If you can't quantify it, qualify it: a quote from a stakeholder, a shipped flag, a measurable reduction in support tickets. Silence on outcomes reads as work that didn't ship.",
  },
  {
    id: "screenshot-dump",
    title: "4. Screenshot dumps with no annotation",
    body: "Twenty screens with captions like 'Dashboard v2' don't tell a story. Annotate the two or three pixels that changed the user's experience and explain why.",
  },
  {
    id: "fake-problems",
    title: "5. Inventing a problem to fit the solution",
    body: "Hiring managers can smell a problem statement reverse-engineered to justify a redesign. State the real constraint, even if it was 'our CEO asked for this'.",
  },
  {
    id: "no-role",
    title: "6. Hiding your actual role",
    body: "On team projects, be specific: 'I led discovery and IA; my colleague handled visual design.' Vague ownership is treated as no ownership.",
  },
  {
    id: "default-fonts",
    title: "7. Default Figma fonts everywhere",
    body: "Inter on white with a purple gradient is the default AI aesthetic. Pick a typeface that matches the product's tone — even one small typographic choice signals taste.",
  },
  {
    id: "too-long",
    title: "8. Case studies that read like dissertations",
    body: "If a section doesn't change the reader's understanding, delete it. Most case studies should be three to five screens of scroll, not fifteen.",
  },
  {
    id: "broken-links",
    title: "9. Broken links, missing images, slow loads",
    body: "A 404 on your hero image ends the review. Open your portfolio in an incognito window on mobile before sending it anywhere.",
  },
  {
    id: "no-contact",
    title: "10. No clear way to contact you",
    body: "An email address in the footer is the minimum. A short 'currently open to roles in X' line above it converts far better than a generic Contact page.",
  },
];

function PortfolioMistakesPage() {
  return (
    <main className="bg-background text-foreground overflow-x-clip">
      <Nav />

      <article className="px-6 pt-28 pb-20 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <span>←</span> Back to blog
          </Link>

          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            Portfolio · 8 min read
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] text-balance">
            10 UX portfolio mistakes that cost you interviews.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            After reviewing hundreds of UX portfolios, the same ten mistakes show up over and
            over. Fix these and you'll already be ahead of most candidates.
          </p>

          {MISTAKES.map((m) => (
            <Section key={m.id} id={m.id} title={m.title}>
              <p>{m.body}</p>
            </Section>
          ))}

          <Section id="next" title="What to do next">
            <p>
              Open your most recent case study and run it through this list. If three or more
              apply, rewrite the TL;DR first — it does more for conversion than any other edit.
            </p>
            <p>
              Pair this with the{" "}
              <Link to="/blog/how-to-write-ui-ux-case-study" className="underline hover:text-foreground">
                full writing guide
              </Link>{" "}
              and the{" "}
              <Link to="/blog/ux-case-study-template" className="underline hover:text-foreground">
                free Figma template
              </Link>{" "}
              to rebuild a study in a weekend.
            </p>
          </Section>
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}
