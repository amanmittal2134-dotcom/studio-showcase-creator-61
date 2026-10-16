import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { PageShell } from "@/components/layout/PageShell";
import { blogArticleHead } from "@/lib/seo";

const TITLE = "How to Write a UI/UX Case Study (2026 Guide)";
const DESCRIPTION =
  "Step-by-step guide to writing UI/UX case studies hiring managers actually read, structure, storytelling, visuals, and examples.";
const PUBLISHED = "2026-06-09";

export const Route = createFileRoute("/blog/how-to-write-ui-ux-case-study")({
  head: () =>
    blogArticleHead({
      path: "/blog/how-to-write-ui-ux-case-study",
      title: TITLE,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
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
    <PageShell variant="blog">
      <article className="tap-44 px-6 pt-28 pb-20 lg:pt-36">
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
            A hiring manager reads your case study in ninety seconds. Write for that.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            Every case study on this site is edited for the first minute of attention.
            The framework below is what that first minute stands on, the structure,
            the small storytelling choices, and the edits that decide whether a second
            minute happens at all.
          </p>

          <div className="mt-10 rounded-2xl border border-border bg-secondary/40 p-6">
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-muted-foreground">
              On this page
            </p>
            <ol className="mt-4 space-y-2 text-sm md:text-base">
              <li><a className="hover:text-accent transition-colors" href="#skim">1. What actually gets read in ninety seconds</a></li>
              <li><a className="hover:text-accent transition-colors" href="#structure">2. A seven-part structure that holds up under skim</a></li>
              <li><a className="hover:text-accent transition-colors" href="#storytelling">3. Write for skim, reward depth</a></li>
              <li><a className="hover:text-accent transition-colors" href="#visuals">4. Visuals that carry weight, not filler</a></li>
              <li><a className="hover:text-accent transition-colors" href="#metrics">5. Outcomes when you have numbers, and when you don&rsquo;t</a></li>
              <li><a className="hover:text-accent transition-colors" href="#examples">6. Three benchmarks on this site</a></li>
              <li><a className="hover:text-accent transition-colors" href="#checklist">7. The pre-publish pass</a></li>
            </ol>
          </div>

          <Section id="skim" title="1. What actually gets read in ninety seconds">
            <p>
              A recruiter opens the tab. They scroll once, twice, maybe a third time.
              They&rsquo;re looking for three answers: what was the problem, what did you
              ship, and what changed. If those aren&rsquo;t on screen inside two scrolls,
              the tab closes. Most rejections happen this early, and most designers
              never realise it.
            </p>
            <p>
              The rest of the case study exists to reward the reader who found those
              three answers and decided to stay.
            </p>
          </Section>

          <Section id="structure" title="2. A seven-part structure that holds up under skim">
            <ol className="list-decimal pl-6 space-y-3">
              <li><strong className="text-foreground">Hero and outcome.</strong> One line on the problem, one on the result. Big enough to read from across the room.</li>
              <li><strong className="text-foreground">Context.</strong> The company, the user, the constraint. Two short paragraphs, no more.</li>
              <li><strong className="text-foreground">Problem framing.</strong> What did research surface that wasn&rsquo;t obvious going in?</li>
              <li><strong className="text-foreground">Approach.</strong> The three or four decisions that shaped the design. Not every artefact, the ones that mattered.</li>
              <li><strong className="text-foreground">Solution.</strong> Annotated final screens, grouped by user journey or feature.</li>
              <li><strong className="text-foreground">Outcomes.</strong> Numbers, quotes, or the fact that it shipped.</li>
              <li><strong className="text-foreground">Reflection.</strong> What you&rsquo;d do differently. This is what a hiring manager reads to decide if you&rsquo;re senior.</li>
            </ol>
          </Section>

          <Section id="storytelling" title="3. Write for skim, reward depth">
            <p>
              Treat the page like a magazine article, not a report. Headlines should
              carry the story on their own. A reader who only sees the H2s and the
              image captions should still understand what happened.
            </p>
            <p>
              Specifics beat superlatives, every time. &ldquo;Reduced friction&rdquo; is
              forgettable. &ldquo;Cut the dispatcher&rsquo;s route-creation flow from eleven
              screens to four&rdquo; sticks, because it forces the reader to picture the
              before.
            </p>
          </Section>

          <Section id="visuals" title="4. Visuals that carry weight, not filler">
            <ul className="list-disc pl-6 space-y-3">
              <li>Show final screens at full fidelity, in device mockups, with real content. Placeholder text quietly signals unfinished work.</li>
              <li>Annotate what a non-designer would miss, the hierarchy, the affordance, the state that only appears once a day.</li>
              <li>Include the messy middle. One rejected direction, one sketch, one before/after. Perfection reads as defensiveness.</li>
              <li>Skip stock UI kits. Every hiring manager has seen the same three trendy mockups this month, and none of them are yours.</li>
            </ul>
          </Section>

          <Section id="metrics" title="5. Outcomes when you have numbers, and when you don&rsquo;t">
            <p>
              An OKR sheet isn&rsquo;t the bar. Combine what you have: a usability test,
              a support-ticket delta, an activation lift, a stakeholder quote, a flag
              that shipped to production. Any evidence that the work made contact with
              the real world.
            </p>
            <p>
              When there are no numbers to share, NDA, early stage, internal tools , 
              describe the decision in trade-off terms. What was chosen, what was given
              up, and how you&rsquo;d measure it if you owned the roadmap. Framing a
              trade-off honestly is a signal of seniority all on its own.
            </p>
          </Section>

          <Section id="examples" title="6. Three benchmarks on this site">
            <p>
              Three case studies here show the same framework at different scales. Use
              them as reference for tone, depth, and how much to leave out.
            </p>
            <ul className="list-disc pl-6 space-y-3">
              <li>
                <Link to="/work/advatek" className="text-foreground underline underline-offset-4 decoration-foreground/40 hover:decoration-foreground">
                  Advatek
                </Link>{" "}
               , a full brand-and-web rebuild. A useful example of holding a wide,
                multi-template project together.
              </li>
              <li>
                <Link to="/work/chaufer" className="text-foreground underline underline-offset-4 decoration-foreground/40 hover:decoration-foreground">
                  Chaufer
                </Link>{" "}
               , a focused product redesign. Shows how tight a single-flow write-up
                can be.
              </li>
              <li>
                <Link to="/work/aurora" className="text-foreground underline underline-offset-4 decoration-foreground/40 hover:decoration-foreground">
                  Aurora AI
                </Link>{" "}
               , a marketing-site case study framed around positioning, IA, and
                conversion rather than screens.
              </li>
            </ul>
          </Section>

          <Section id="checklist" title="7. The pre-publish pass">
            <ul className="list-disc pl-6 space-y-2">
              <li>The outcome is visible above the fold.</li>
              <li>The H2s alone tell the story.</li>
              <li>Every image caption explains a decision, not the pixel.</li>
              <li>At least one specific metric, artefact, or shipped feature is named.</li>
              <li>There&rsquo;s a reflection section.</li>
              <li>The page loads in under three seconds, reads well on a phone, and every image has alt text.</li>
            </ul>
          </Section>

          <div className="mt-16 rounded-2xl border border-border p-8 bg-secondary/40">
            <h3 className="text-xl md:text-2xl font-medium tracking-tight text-foreground">
              Want a portfolio review?
            </h3>
            <p className="mt-3 text-base text-muted-foreground leading-relaxed">
              I take on a few portfolio reviews each month, honest, specific, no
              boilerplate.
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
    </PageShell>
  );
}
