import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { PageShell } from "@/components/layout/PageShell";
import { blogArticleHead } from "@/lib/seo";

const TITLE = "UX Case Study Template — Free Figma File (7-Part Framework)";
const DESCRIPTION =
  "A free Figma UX case study template built around a 7-part framework. Includes layouts, sample sections, and a structured Figma UX design sample for portfolios.";
const PUBLISHED = "2026-06-09";

export const Route = createFileRoute("/blog/ux-case-study-template")({
  head: () =>
    blogArticleHead({
      path: "/blog/ux-case-study-template",
      title: TITLE,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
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
    <PageShell variant="blog">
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
            The Figma file that saves you a weekend on layout.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            Every page in this file exists because a hiring manager expects to find
            it inside the first ninety seconds. Duplicate it, replace the placeholder
            content with your own, and you have a portfolio-ready case study by
            Sunday night.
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

          <Section id="what-you-get" title="Seven pages, one per section a reviewer looks for">
            <p>
              This isn&rsquo;t a mood board with a cover slide. It&rsquo;s a working structure
              — one page per section, sized for portfolio site or PDF, wired with the
              variables you&rsquo;ll want to customise once and then leave alone.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Cover and TL;DR — role, timeline, outcome, one hero visual.</li>
              <li>Context — the business, the user, the constraint.</li>
              <li>Problem — the specific friction, framed as a question.</li>
              <li>Research — what you did, what surprised you, what you cut.</li>
              <li>Decisions — two or three trade-offs with the reasoning.</li>
              <li>Solution — annotated screens, not a screenshot dump.</li>
              <li>Impact — numbers when you have them, qualitative when you don&rsquo;t.</li>
            </ul>
          </Section>

          <Section id="who-its-for" title="Who this is aimed at">
            <p>
              Junior and mid-level designers who keep restarting the same portfolio,
              and senior designers who&rsquo;d rather write about the work than lay it
              out. Anyone who has ever opened Figma to &ldquo;update the portfolio&rdquo; and
              spent three hours on a hero grid instead.
            </p>
          </Section>

          <Section id="how-to-use" title="How to work through it">
            <ol className="list-decimal pl-6 space-y-2">
              <li>Duplicate the file into your drafts. Rename it after the project.</li>
              <li>
                Write the TL;DR first. If the outcome doesn&rsquo;t compress into three
                lines, the rest won&rsquo;t hold together — and it&rsquo;s better to find
                that out on page one.
              </li>
              <li>Swap the placeholder screens for the real ones, at full fidelity, with real content.</li>
              <li>Delete anything that doesn&rsquo;t change what the reader understands. Most drafts lose a third of their content in this pass.</li>
              <li>Export to PDF, or paste the frames straight into your portfolio site.</li>
            </ol>
          </Section>

          <Section id="examples" title="Two case studies that use this structure">
            <p>
              Both of the studies below follow the same seven-part shape end to end.
              They&rsquo;re useful reference for tone and how much to leave out at each
              step.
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

          <Section id="next" title="The template covers structure. The words are on you">
            <p>
              A structure is only half of a case study. The other half — how to
              frame the problem, what to leave out, which metrics land with a
              recruiter — is in the{" "}
              <Link
                to="/blog/how-to-write-ui-ux-case-study"
                className="underline hover:text-foreground"
              >
                writing guide
              </Link>
              . Read that before you write the TL;DR and it&rsquo;ll take half as long.
            </p>
          </Section>

          <div className="mt-16 rounded-2xl border border-border p-8 text-center">
            <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
              Ready to write yours?
            </p>
            <h3 className="mt-3 text-2xl md:text-3xl font-medium tracking-tight">
              Duplicate the file. Start with the TL;DR.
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
    </PageShell>
  );
}
