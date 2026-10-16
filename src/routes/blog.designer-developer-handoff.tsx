import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { PageShell } from "@/components/layout/PageShell";
import { RelatedCaseStudies } from "@/components/blog/RelatedCaseStudies";
import { blogArticleHead } from "@/lib/seo";

const TITLE = "Designer, Developer Handoff: A Checklist That Prevents Rework";
const DESCRIPTION =
  "A field-tested designer to developer handoff checklist that reduces rework, ships pixel-accurate UI, and keeps engineering trust intact.";
const PUBLISHED = "2026-06-10";

export const Route = createFileRoute("/blog/designer-developer-handoff")({
  head: () =>
    blogArticleHead({
      path: "/blog/designer-developer-handoff",
      title: TITLE,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
    }),
  component: () => (
    <LoadGate>
      <HandoffPage />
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

function HandoffPage() {
  return (
    <PageShell variant="blog">
      <article className="tap-44 px-6 pt-28 pb-20 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <span>←</span> Back to blog
          </Link>

          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            Process · 9 min read
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] text-balance">
            Handoff breaks at the spec, not at the meeting.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            The bug that ships to staging isn&rsquo;t a communication failure. It&rsquo;s a
            question the design never answered, and an engineer who had to answer it at
            eleven at night. Everything below closes those questions before the ticket moves.
          </p>

          <Section id="states" title="Design the four states you skipped">
            <p>
              A screen with only a success state isn&rsquo;t a screen. It&rsquo;s a slide. The
              build needs empty, loading, error, and overflow. Skip them and someone else
              will invent them, badly, in a rush.
            </p>
            <p>
              Ship all five variants before the ticket leaves your file. That single habit
              kills more mid-sprint rework than any process document ever has.
            </p>
          </Section>

          <Section id="tokens" title="Reference the token, not the paint chip">
            <p>
              <code>#0E1524</code> forces a lookup. <code>color.bg.default</code>,{" "}
              <code>space.4</code>, <code>radius.md</code> is already half-implemented,
              because the names match what&rsquo;s in the codebase.
            </p>
            <p>
              If the token doesn&rsquo;t exist in code yet, that&rsquo;s the conversation to
              have. Not the hex value.
            </p>
          </Section>

          <Section id="responsive" title="Two breakpoints is not a system">
            <p>
              A 1440 frame and a 375 frame are snapshots. They say nothing about the 900
              pixels in between. What collapses first, what hides, where the three-column
              grid drops to two, then one, all of that has to be written down.
            </p>
            <p>
              If it isn&rsquo;t written, the build invents a rule, and review surfaces it as
              a bug. Save the round trip.
            </p>
          </Section>

          <Section id="motion" title="Motion in milliseconds, or not at all">
            <p>
              &ldquo;Smooth fade&rdquo; isn&rsquo;t a spec. Write the number.{" "}
              <code>200ms ease-out on hover, 150ms ease-in on leave</code>. If more than
              one property animates, drop a two-second screen recording in the ticket. It
              saves an hour of back-and-forth every time.
            </p>
          </Section>

          <Section id="content" title="Real strings, longest plausible values">
            <p>
              Lorem ipsum hides layout bugs. Ship the spec with real product copy, then
              stress-test every slot with the longest value a real user might type. A
              64-character product name. A four-digit count. An email that wraps twice.
            </p>
            <p>
              Truncation is a design decision, not an accident. Pick where the ellipsis
              lives before an engineer has to.
            </p>
          </Section>

          <Section id="walkthrough" title="Twenty minutes on video beats forty pages of spec">
            <p>
              Record the flow end-to-end and narrate it. Engineers will replay at double
              speed while they build. Ambiguity that would take an hour to type out gets
              caught in a sentence. Pin the recording to the ticket, update it when the
              design changes.
            </p>
          </Section>

          <Section id="review" title="Review side by side, not from memory">
            <p>
              The most expensive bug is the one that turns out to be a spec ambiguity.
              Half of them evaporate the moment reviewer opens Figma and the build in two
              windows and points at the source of truth in real time.
            </p>
          </Section>

          <Section id="next" title="Start with the one gap engineering names first">
            <p>
              Don&rsquo;t roll this out as a policy document. Nobody reads policy documents.
              Ask engineering which of these gaps hurts most, it&rsquo;s almost always
              states or motion, and fix that one on the next feature. Trust compounds.
              Checklists don&rsquo;t.
            </p>
          </Section>

          <RelatedCaseStudies
            heading="Case studies with clean hand-offs"
            lead="Each of these shipped with the states, tokens and motion notes the checklist argues for."
            cases={[
              { slug: "orderuk", industry: "Food Delivery · Web", title: "Order.uk, a faster way to feast", blurb: "Documented states, motion specs and edge cases in Figma before engineering touched the file." },
              { slug: "ecom", industry: "E-commerce · Web", title: "E-commerce storefront", blurb: "Component-level hand-off with tokens, redlines and responsive breakpoints in one place." },
              { slug: "visionhub", industry: "HR SaaS · Web", title: "Vision Hub HR dashboard", blurb: "Data-density and empty-state variants specified up-front to avoid mid-sprint rework." },
            ]}
          />
        </div>
      </article>
    </PageShell>
  );
}
