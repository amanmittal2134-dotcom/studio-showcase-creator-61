import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { PageShell } from "@/components/layout/PageShell";
import { RelatedCaseStudies } from "@/components/blog/RelatedCaseStudies";
import { blogArticleHead } from "@/lib/seo";

const TITLE = "UX Research on a Budget: 7 Methods That Actually Work";
const DESCRIPTION =
  "Lean UX research methods for startups and solo designers — practical techniques that produce real insight without a research team or six-figure budget.";
const PUBLISHED = "2026-06-10";

export const Route = createFileRoute("/blog/ux-research-on-a-budget")({
  head: () =>
    blogArticleHead({
      path: "/blog/ux-research-on-a-budget",
      title: TITLE,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
    }),
  component: () => (
    <LoadGate>
      <ResearchPage />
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

function ResearchPage() {
  return (
    <PageShell variant="blog">
      <article className="px-6 pt-28 pb-20 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <span>←</span> Back to blog
          </Link>

          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            Research · 10 min read
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] text-balance">
            Research without a panel, a recruiter, or a research team.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            Seven methods that a designer can run alone, this week, on the budget of a
            takeaway lunch. Ordered from &ldquo;free and immediate&rdquo; upward. None require
            a vendor contract, and most produce insight that a formal study would take
            six weeks to match.
          </p>

          <Section id="support-mining" title="1. Mine the support inbox">
            <p>
              The cheapest, highest-signal research source in the company is already
              sitting in a queue. Pull the last two hundred tickets, tag them by
              feature area and friction type, and sort by frequency. Patterns surface
              in under an hour, and every pattern is grounded in a customer who cared
              enough to complain in writing.
            </p>
          </Section>

          <Section id="five-second" title="2. Five-second tests">
            <p>
              Show a screen for five seconds, hide it, then ask what the user
              remembers and what they&rsquo;d do next. It catches hierarchy and clarity
              problems before a single interaction gets designed. Tools like
              UsabilityHub cost less than lunch and turn around in a day.
            </p>
          </Section>

          <Section id="five-users" title="3. Five-user usability tests">
            <p>
              Nielsen&rsquo;s old finding still holds: five people surface about
              eighty-five percent of the usability problems in a flow. Recruit from
              the existing user base, hand each one a concrete task, and stay quiet
              while they work. Thirty minutes each. Five sessions. Done in a day.
            </p>
          </Section>

          <Section id="card-sort" title="4. Open card sorts">
            <p>
              Information architecture problems are almost always mislabelled
              navigation problems. An unmoderated open card sort with fifteen to
              twenty participants will tell you which labels match users&rsquo; mental
              models and which are getting in the way. Cheap to run, immediate to
              act on.
            </p>
          </Section>

          <Section id="analytics" title="5. Pair the funnel with a few real conversations">
            <p>
              Funnel data tells you where users drop off. It never tells you why.
              Five moderated sessions on the exact step where the number cliffs will
              answer the &ldquo;why&rdquo; question in a way analytics alone cannot. Either
              method on its own leads to the wrong fix; together they&rsquo;re decisive.
            </p>
          </Section>

          <Section id="diary" title="6. One-week diary study">
            <p>
              Hand five users a shared note doc and ask them to log every time they
              touch the product in a real context — commute, lunch break, end of day.
              A week of ambient notes surfaces qualitative texture that no moderated
              session can fake, and it costs a small thank-you gift per participant.
            </p>
          </Section>

          <Section id="ship-test" title="7. Ship a small slice and watch">
            <p>
              When the real question is &ldquo;will anyone use this at all&rdquo;, the
              cheapest research is production traffic. Put the minimum viable slice
              behind a feature flag, roll it to five percent of users, and watch the
              behaviour for a week. Real usage is data no study can substitute for.
            </p>
          </Section>

          <Section id="next" title="What this stack won&rsquo;t do">
            <p>
              Strategic research — pricing, segmentation, willingness to pay —
              rewards a professional moderator and a proper sample. But for the
              product and IA decisions that fill most sprints, these seven methods
              cover the ground at a fraction of the cost. Start with the support
              inbox tomorrow morning; you already have the data.
            </p>
          </Section>

          <RelatedCaseStudies
            heading="Research-driven case studies"
            lead="Concrete examples of these lean research methods informing product decisions."
            cases={[
              { slug: "propease", industry: "Real Estate · Mobile", title: "Propease — five user types, one product", blurb: "Buyer, renter, owner, agent, service-pro segmented from interviews and diary studies." },
              { slug: "visionhub", industry: "HR SaaS · Web", title: "Vision Hub HR dashboard", blurb: "Contextual interviews with HR ops shaped the information architecture and default views." },
              { slug: "airshipsend", industry: "Logistics · Mobile", title: "Airship Send — multi-service app", blurb: "Field observation + task analysis to unify errands, food and dispatch under one flow." },
            ]}
          />
        </div>
      </article>
    </PageShell>
  );
}
