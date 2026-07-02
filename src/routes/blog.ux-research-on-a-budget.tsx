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
            UX research without a research team or a research budget.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            Seven methods you can run yourself this week. None require a panel, a recruiter,
            or a contract with a research vendor.
          </p>

          <Section id="five-users" title="1. Five-user usability tests">
            <p>
              Nielsen's old finding still holds: five people will surface roughly 85% of the
              usability problems in a flow. Recruit from your existing user base, give them a
              concrete task, and watch silently. Thirty minutes each, five sessions, done in
              a day.
            </p>
          </Section>

          <Section id="support-mining" title="2. Mine support tickets and reviews">
            <p>
              Your support inbox is the cheapest, highest-signal research source you have.
              Tag the last 200 tickets by feature area and friction type. Patterns surface in
              about an hour and they're grounded in real money lost.
            </p>
          </Section>

          <Section id="five-second" title="3. Five-second tests">
            <p>
              Show a screen for five seconds, then ask what the user remembers and what they'd
              do next. Catches hierarchy and clarity issues before you invest in interaction
              design. Tools like UsabilityHub cost less than a team lunch.
            </p>
          </Section>

          <Section id="card-sort" title="4. Open card sorts for IA">
            <p>
              Information architecture problems are usually mislabeled navigation problems.
              An unmoderated open card sort with 15–20 participants will tell you which
              labels match users' mental models — and which don't.
            </p>
          </Section>

          <Section id="diary" title="5. One-week diary studies">
            <p>
              Hand five users a shared note doc and ask them to log every time they hit your
              product in a real context. The qualitative texture you get from a week of
              ambient notes is impossible to fake in a moderated session.
            </p>
          </Section>

          <Section id="analytics" title="6. Pair quant with one qualitative pass">
            <p>
              Funnel data tells you where users drop off. A handful of moderated sessions
              tells you why. Either alone is misleading; together they're decisive.
            </p>
          </Section>

          <Section id="ship-test" title="7. Ship a small thing, then watch">
            <p>
              When the question is 'will people use this at all', the cheapest research is
              shipping a minimum slice behind a feature flag to 5% of users and measuring
              actual behavior for a week.
            </p>
          </Section>

          <Section id="next" title="What this won't give you">
            <p>
              Strategic research — pricing, segmentation, willingness to pay — still benefits
              from professional moderation. But for product and IA decisions, the methods
              above will get you 80% of the value at 5% of the cost.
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
