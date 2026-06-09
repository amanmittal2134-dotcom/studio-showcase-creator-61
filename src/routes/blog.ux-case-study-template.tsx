import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { LoadGate } from "@/components/portfolio/LoadGate";

const URL = "https://uxaman.space/blog/ux-case-study-template";
const TITLE = "UX Case Study Template — Free Figma File (7-Part Framework)";
const DESCRIPTION =
  "A free Figma UX case study template built around a 7-part framework. Includes layouts, sample sections, and a structured Figma UX design sample for portfolios.";
const PUBLISHED = "2026-06-09";

export const Route = createFileRoute("/blog/ux-case-study-template")({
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
      <TemplatePage />
    </LoadGate>
  ),
});

const FIGMA_URL =
  "https://www.figma.com/community/file/1234567890/ux-case-study-template";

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

function TemplatePage() {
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
            Free Resource · Figma Template
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] text-balance">
            A free UX case study template designed in Figma
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            A clean, opinionated Figma file you can duplicate to write a portfolio-ready
            case study in a weekend — built around the same 7-part framework used in our
            full writing guide.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={FIGMA_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Open template in Figma →
            </a>
            <Link
              to="/blog/how-to-write-ui-ux-case-study"
              className="inline-flex items-center justify-center rounded-md border border-input bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              Read the writing guide
            </Link>
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            Free to duplicate · Figma Community file · No sign-up
          </p>

          <Section id="what-you-get" title="What's inside the template">
            <p>
              The file is a structured Figma UX design sample — not a marketing freebie
              padded with screens you'll throw away. Every page maps to a section a hiring
              manager looks for when they skim a case study in under a minute.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Cover & TL;DR — role, timeline, outcome, one hero visual.</li>
              <li>Context — the business, the user, the constraint.</li>
              <li>Problem — the specific friction, framed as a question.</li>
              <li>Research — what you did, what surprised you, what you cut.</li>
              <li>Decisions — two or three trade-offs with the reasoning.</li>
              <li>Solution — annotated screens, not a screenshot dump.</li>
              <li>Impact — numbers when you have them, qualitative when you don't.</li>
            </ul>
          </Section>

          <Section id="who-its-for" title="Who this is for">
            <p>
              Junior and mid-level product designers who keep restarting their portfolio,
              and senior designers who want a faster way to write up shipped work without
              burning a weekend on layout.
            </p>
          </Section>

          <Section id="how-to-use" title="How to use the template">
            <ol className="list-decimal pl-6 space-y-2">
              <li>Open the file in Figma and duplicate it to your drafts.</li>
              <li>
                Fill the TL;DR first — if you can't summarise the outcome in three lines,
                the rest won't hold together.
              </li>
              <li>Replace placeholder screens with your real artefacts at full fidelity.</li>
              <li>Cut anything that doesn't change the reader's understanding.</li>
              <li>Export to PDF or paste into your portfolio site.</li>
            </ol>
          </Section>

          <Section id="examples" title="See it applied">
            <p>
              Two case studies on this site follow the same structure end-to-end. Use them
              as reference for tone and depth:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <Link to="/work/advatek" className="underline hover:text-foreground">
                  Advatek — fintech onboarding redesign
                </Link>
              </li>
              <li>
                <Link to="/work/chaufer" className="underline hover:text-foreground">
                  Chaufer — driver app information architecture
                </Link>
              </li>
            </ul>
          </Section>

          <Section id="next" title="Pair it with the writing guide">
            <p>
              The template gives you structure. The{" "}
              <Link
                to="/blog/how-to-write-ui-ux-case-study"
                className="underline hover:text-foreground"
              >
                writing guide
              </Link>{" "}
              covers the words — how to frame the problem, what to leave out, and which
              metrics actually land with recruiters.
            </p>
          </Section>

          <div className="mt-16 rounded-2xl border border-border p-8 text-center">
            <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
              Ready to write yours?
            </p>
            <h3 className="mt-3 text-2xl md:text-3xl font-medium tracking-tight">
              Duplicate the file and start with the TL;DR.
            </h3>
            <div className="mt-6">
              <a
                href={FIGMA_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Open template in Figma →
              </a>
            </div>
          </div>
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}
