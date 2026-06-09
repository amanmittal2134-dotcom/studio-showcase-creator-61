import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { LoadGate } from "@/components/portfolio/LoadGate";

const URL = "https://uxaman.space/blog/how-to-write-ui-ux-case-study";
const TITLE = "How to Write a UI/UX Case Study (2026 Guide)";
const DESCRIPTION =
  "A practical, step-by-step guide to writing UI/UX case studies that hiring managers and recruiters actually read — structure, storytelling, visuals, and real examples.";
const PUBLISHED = "2026-06-09";

export const Route = createFileRoute("/blog/how-to-write-ui-ux-case-study")({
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
      <GuidePage />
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

function GuidePage() {
  return (
    <main className="bg-background text-foreground overflow-x-clip">
      <Nav />

      <article className="px-6 pt-28 pb-20 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <span>←</span> Back to home
          </Link>

          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            Guide · Portfolio
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] text-balance">
            How to write a UI/UX case study that hiring managers actually read
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            A practical, step-by-step framework — drawn from the case studies on this site
            (Advatek, Chaufer, Aurora) — for structuring, writing, and presenting design work
            that lands interviews.
          </p>

          <div className="mt-10 rounded-2xl border border-border bg-secondary/40 p-6">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-muted-foreground">
              On this page
            </p>
            <ol className="mt-4 space-y-2 text-sm md:text-base">
              <li><a className="hover:text-accent transition-colors" href="#why">1. Why most case studies fail</a></li>
              <li><a className="hover:text-accent transition-colors" href="#structure">2. The 7-part structure that works</a></li>
              <li><a className="hover:text-accent transition-colors" href="#storytelling">3. Storytelling: write for skim, reward depth</a></li>
              <li><a className="hover:text-accent transition-colors" href="#visuals">4. Visuals that prove the work</a></li>
              <li><a className="hover:text-accent transition-colors" href="#metrics">5. Outcomes and metrics</a></li>
              <li><a className="hover:text-accent transition-colors" href="#examples">6. Real benchmark examples</a></li>
              <li><a className="hover:text-accent transition-colors" href="#checklist">7. Pre-publish checklist</a></li>
            </ol>
          </div>

          <Section id="why" title="1. Why most case studies fail">
            <p>
              Recruiters spend 30–60 seconds on a portfolio before deciding to read further.
              Most case studies bury the outcome under three screens of process diagrams,
              describe what was designed instead of why, and end without showing the impact.
            </p>
            <p>
              A strong case study answers three questions in the first scroll: what problem,
              what did you ship, and what changed because of it.
            </p>
          </Section>

          <Section id="structure" title="2. The 7-part structure that works">
            <ol className="list-decimal pl-6 space-y-3">
              <li><strong className="text-foreground">Hero & outcome.</strong> One sentence on the problem, one on the result. Big, scannable.</li>
              <li><strong className="text-foreground">Context.</strong> The company, the user, the constraints. Two short paragraphs, no more.</li>
              <li><strong className="text-foreground">Problem framing.</strong> What did research uncover that wasn't obvious?</li>
              <li><strong className="text-foreground">Approach.</strong> The handful of decisions that shaped the design — not every artifact.</li>
              <li><strong className="text-foreground">Solution.</strong> Annotated final screens grouped by user journey or feature.</li>
              <li><strong className="text-foreground">Outcomes.</strong> Numbers, qualitative feedback, what shipped.</li>
              <li><strong className="text-foreground">Reflection.</strong> What you'd do differently — shows seniority.</li>
            </ol>
          </Section>

          <Section id="storytelling" title="3. Storytelling: write for skim, reward depth">
            <p>
              Treat the page like a magazine article, not a report. Headlines carry the story
              on their own — a reader who only reads H2s and image captions should still
              understand what you did and why.
            </p>
            <p>
              Use specific language. "Reduced friction" is forgettable; "cut the dispatcher's
              route-creation flow from 11 screens to 4" sticks.
            </p>
          </Section>

          <Section id="visuals" title="4. Visuals that prove the work">
            <ul className="list-disc pl-6 space-y-3">
              <li>Show final screens at high fidelity — devices, mockups, real content.</li>
              <li>Annotate the things a non-designer might miss: hierarchy, affordances, error states.</li>
              <li>Include the messy middle: rough sketches, rejected directions, a single before/after.</li>
              <li>Avoid lorem-ipsum and stock UI kits. Real copy beats pretty placeholder text every time.</li>
            </ul>
          </Section>

          <Section id="metrics" title="5. Outcomes and metrics">
            <p>
              You don't need a public OKR sheet to talk about impact. Combine whatever
              evidence you have: usability test results, support-ticket reductions,
              conversion or activation lift, stakeholder quotes, things that shipped.
            </p>
            <p>
              When numbers aren't available (NDA, early-stage, internal tools), describe the
              decision in tradeoff terms: what you chose, what you gave up, and how you'd
              measure success if you owned it.
            </p>
          </Section>

          <Section id="examples" title="6. Real benchmark examples">
            <p>
              Three case studies on this site model different shapes of this structure:
            </p>
            <ul className="list-disc pl-6 space-y-3">
              <li>
                <Link to="/work/advatek" className="text-foreground underline-offset-4 hover:underline">
                  Advatek
                </Link>{" "}
                — a full brand-and-web rebuild. Strong example of structuring a wide,
                multi-template project.
              </li>
              <li>
                <Link to="/work/chaufer" className="text-foreground underline-offset-4 hover:underline">
                  Chaufer
                </Link>{" "}
                — a focused product redesign. Shows how to write a tight, single-flow study.
              </li>
              <li>
                <Link to="/work/aurora" className="text-foreground underline-offset-4 hover:underline">
                  Aurora AI
                </Link>{" "}
                — a marketing-site case study. Shows storytelling around brand, IA, and conversion.
              </li>
            </ul>
          </Section>

          <Section id="checklist" title="7. Pre-publish checklist">
            <ul className="list-disc pl-6 space-y-2">
              <li>Outcome visible above the fold.</li>
              <li>H2s tell the story without the body copy.</li>
              <li>Every screen has a caption explaining the decision behind it.</li>
              <li>At least one specific metric or shipped artifact.</li>
              <li>A reflection section — what you'd change next time.</li>
              <li>Loads under 3 seconds, looks correct on mobile, alt text on every image.</li>
            </ul>
          </Section>

          <div className="mt-16 rounded-2xl border border-border p-8 bg-secondary/40">
            <h3 className="text-xl md:text-2xl font-medium tracking-tight text-foreground">
              Want a portfolio review?
            </h3>
            <p className="mt-3 text-base text-muted-foreground leading-relaxed">
              I review designer portfolios occasionally — happy to give honest, specific feedback.
            </p>
            <a
              href="mailto:work@uxaman.space"
              className="mt-5 inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/30 hero-cta"
              style={{ background: "var(--gradient-cta)" }}
            >
              Get in touch
            </a>
          </div>
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}
