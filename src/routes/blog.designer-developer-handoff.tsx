import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { PageShell } from "@/components/layout/PageShell";
import { RelatedCaseStudies } from "@/components/blog/RelatedCaseStudies";
import { blogArticleHead } from "@/lib/seo";

const TITLE = "Designer–Developer Handoff: A Checklist That Prevents Rework";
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
      <article className="px-6 pt-28 pb-20 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <span>←</span> Back to blog
          </Link>

          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            Process · 9 min read
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] text-balance">
            The handoff always breaks at the same seam.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            It isn&rsquo;t communication. It&rsquo;s the gap between what the design shows and what
            the build has to answer for. Everything on this checklist is a way to close that
            gap before an engineer has to guess.
          </p>

          <Section id="states" title="The happy path is a fifth of the work">
            <p>
              A screen that only exists in its success state isn&rsquo;t a screen. It&rsquo;s a
              slide. The moment an engineer wires it up, they have to invent an empty state,
              a loading state, an error state, a partial-data state, and a rule for what
              happens when a value overflows.
            </p>
            <p>
              Design those variants yourself, or accept that someone else will design them
              for you in a rush at eleven at night. Ship all five before the ticket moves.
            </p>
          </Section>

          <Section id="tokens" title="Reference the token, not the value">
            <p>
              A spec that reads <code>#0E1524</code> forces a manual lookup. A spec that
              reads <code>color.bg.default</code>, <code>space.4</code>, <code>radius.md</code>
              is already half-implemented, because the names match what&rsquo;s in the codebase.
            </p>
            <p>
              If the token doesn&rsquo;t exist in code yet, that&rsquo;s the conversation to have —
              not the paint chip.
            </p>
          </Section>

          <Section id="responsive" title="Two breakpoints is not a system">
            <p>
              A 1440 frame and a 375 frame are two snapshots. They tell an engineer nothing
              about the 900 pixels in between. What collapses first? What hides? Where does
              a three-column grid fall to two, then one?
            </p>
            <p>
              Write the reflow rule down. If it isn&rsquo;t written, the build will invent one,
              and the review will surface it as a bug.
            </p>
          </Section>

          <Section id="motion" title="Motion in milliseconds, or not at all">
            <p>
              &ldquo;Smooth fade&rdquo; isn&rsquo;t a spec. Give the number. <code>200ms ease-out on
              hover, 150ms ease-in on leave</code>. If the transition is more than a single
              property, drop a short video or a Lottie in the ticket. Two seconds of
              reference footage saves an hour of back-and-forth.
            </p>
          </Section>

          <Section id="content" title="Real strings, longest plausible values">
            <p>
              Lorem ipsum hides layout bugs. Ship the spec with real product copy, then
              double-check every text slot with the longest value a real user might see: a
              64-character product name, a four-digit count, an email that wraps twice.
            </p>
            <p>
              Truncation is a decision, not an accident. Pick where the ellipsis lives
              before an engineer has to.
            </p>
          </Section>

          <Section id="walkthrough" title="Twenty minutes on video beats forty pages of spec">
            <p>
              Record the flow end-to-end and narrate it. Engineers will replay it at double
              speed while they build and catch ambiguity that would take an hour to type
              out. Pin it to the ticket. Update it when the design changes.
            </p>
          </Section>

          <Section id="review" title="Review side by side, not from memory">
            <p>
              The &ldquo;pixel bug&rdquo; that turns out to be a spec ambiguity is the most
              expensive kind of bug. Half of them disappear when the reviewer opens the
              Figma file and the build in two windows and points at the source of truth in
              real time.
            </p>
          </Section>

          <Section id="next" title="Start with the one thing engineering complains about">
            <p>
              Don&rsquo;t roll this out as a process document. Nobody reads process documents.
              Ask engineering which of these gaps hurts the most — it&rsquo;s almost always
              states or motion — and fix that one on the next feature. Trust compounds.
              Checklists don&rsquo;t.
            </p>
          </Section>

          <RelatedCaseStudies
            heading="Case studies with clean hand-offs"
            lead="Each of these shipped with the states, tokens and motion notes the checklist argues for."
            cases={[
              { slug: "orderuk", industry: "Food Delivery · Web", title: "Order.uk — a faster way to feast", blurb: "Documented states, motion specs and edge cases in Figma before engineering touched the file." },
              { slug: "ecom", industry: "E-commerce · Web", title: "E-commerce storefront", blurb: "Component-level hand-off with tokens, redlines and responsive breakpoints in one place." },
              { slug: "visionhub", industry: "HR SaaS · Web", title: "Vision Hub HR dashboard", blurb: "Data-density and empty-state variants specified up-front to avoid mid-sprint rework." },
            ]}
          />
        </div>
      </article>
    </PageShell>
  );
}
