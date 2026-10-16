import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { PageShell } from "@/components/layout/PageShell";
import { RelatedCaseStudies } from "@/components/blog/RelatedCaseStudies";
import { blogArticleHead } from "@/lib/seo";

const TITLE = "UX Audit Checklist: 12 Things to Review Before You Redesign";
const DESCRIPTION =
  "A pragmatic UX audit checklist covering IA, flows, accessibility, content and metrics, so your redesign fixes the right problems, not the loudest ones.";
const PUBLISHED = "2026-07-15";

export const Route = createFileRoute("/blog/ux-audit-checklist")({
  head: () =>
    blogArticleHead({
      path: "/blog/ux-audit-checklist",
      title: TITLE,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      keywords: ["ux audit", "ux audit checklist", "usability audit", "product design review"],
    }),
  component: () => (
    <LoadGate>
      <AuditPage />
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

function AuditPage() {
  return (
    <PageShell variant="blog">
      <article className="tap-44 px-6 pt-28 pb-20 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <span>←</span> Back to blog
          </Link>

          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            Process · 10 min read
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] text-balance">
            Audit the product before you redesign it.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            Most redesigns fail because they polish the loudest screen instead of the one
            actually costing conversion. A short, honest UX audit fixes that.
          </p>

          <Section id="goal" title="Start with the business question, not the screen">
            <p>
              &ldquo;Redesign the dashboard&rdquo; is not a brief. &ldquo;Trial-to-paid dropped 18%
              after we added the new onboarding&rdquo; is. Write the question in one sentence
              before you open Figma.
            </p>
          </Section>

          <Section id="flows" title="Walk the top three flows end-to-end">
            <p>
              Sign-up, the primary action, and the one page finance cares about. Record
              yourself doing each with a real account. Every hesitation, every back button,
              every missing state goes on the list.
            </p>
          </Section>

          <Section id="ia" title="Test the navigation, don't argue about it">
            <p>
              Run a five-minute tree test with eight people. If half of them can&rsquo;t find
              billing, the label is wrong. Opinions about IA are cheap; a tree test is
              decisive.
            </p>
          </Section>

          <Section id="content" title="Read every string out loud">
            <p>
              Empty states, error messages, button labels, tooltip copy. Anything that
              sounds like a developer wrote it at 2am gets flagged. Copy is the cheapest
              lever in the audit.
            </p>
          </Section>

          <Section id="a11y" title="Run an accessibility pass, not a vibe check">
            <p>
              Axe or Lighthouse for the automated wins. Then keyboard-only through the top
              flow, then a screen reader through the sign-up. Focus order and form labels
              catch 80% of the real issues.
            </p>
          </Section>

          <Section id="metrics" title="Pair every finding with a number">
            <p>
              A finding without a metric is a preference. Pull funnel data, session
              recordings, or support-ticket volume next to each item on the list. The
              redesign brief writes itself when you sort by impact.
            </p>
          </Section>

          <Section id="output" title="Ship a one-page audit, not a 40-slide deck">
            <p>
              Three columns: <em>what&rsquo;s broken</em>, <em>why it matters</em>, <em>the
              smallest fix that moves the metric</em>. Anything longer gets skimmed and
              filed. The point of the audit is the next decision, not the artifact.
            </p>
          </Section>

          <RelatedCaseStudies
            heading="Audits that shaped real redesigns"
            lead="Each of these started with a short audit and a business question, not a mood board."
            cases={[
              { slug: "visionhub", industry: "HR SaaS · Web", title: "Vision Hub HR dashboard", blurb: "Audit surfaced the empty-state and density issues before a pixel moved." },
              { slug: "orderuk", industry: "Food Delivery · Web", title: "Order.uk, a faster way to feast", blurb: "Funnel audit rewrote the ordering flow around the two steps that leaked." },
              { slug: "propease", industry: "Real Estate · Mobile", title: "Propease, the property journey", blurb: "IA audit collapsed five personas into one navigation model." },
            ]}
          />
        </div>
      </article>
    </PageShell>
  );
}
