import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { PageShell } from "@/components/layout/PageShell";
import { RelatedCaseStudies } from "@/components/blog/RelatedCaseStudies";
import { blogArticleHead } from "@/lib/seo";

const TITLE = "Build a Figma Design System from Scratch (2026 Guide)";
const DESCRIPTION =
  "A pragmatic guide to building a Figma design system: tokens, variables, components, and the handoff workflow that survives real product teams.";
const PUBLISHED = "2026-06-10";

export const Route = createFileRoute("/blog/figma-design-system-guide")({
  head: () =>
    blogArticleHead({
      path: "/blog/figma-design-system-guide",
      title: TITLE,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
    }),
  component: () => (
    <LoadGate>
      <DesignSystemPage />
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

function DesignSystemPage() {
  return (
    <PageShell variant="blog">
      <article className="tap-44 px-6 pt-28 pb-20 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <span>←</span> Back to blog
          </Link>

          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            Design Systems · 14 min read
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] text-balance">
            Design systems don&rsquo;t fail on coverage. They fail on adoption.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            The library that survives isn&rsquo;t the one with three hundred components.
            It&rsquo;s the one a designer actually reaches for at four on a Thursday.
            Everything below is pointed at that.
          </p>

          <Section id="adoption" title="Adoption is the only metric that matters">
            <p>
              Three components used everywhere beats three hundred nobody trusts. Before
              adding anything new, ask a simple question, is the last thing we shipped
              being used? If the answer is no, fix that first. New surface area only widens
              the gap.
            </p>
            <p>
              Coverage looks good in a screenshot. Adoption looks like a shorter handoff
              and fewer redlines. Optimise for the second.
            </p>
          </Section>

          <Section id="start-small" title="Ship a system on day one, not day ninety">
            <p>
              The first version fits on one Figma page. Color tokens, a type ramp, a
              spacing scale, and three components, Button, Input, Card. If a working
              screen can&rsquo;t be built from those primitives, it isn&rsquo;t a system yet.
              It&rsquo;s a wishlist.
            </p>
          </Section>

          <Section id="architecture" title="Tokens under components, always">
            <p>
              Everything starts in Figma Variables. Components pull from variables;
              variables never live inside a component. Treat it as non-negotiable, a hex
              value typed inside a component is tech debt the moment it lands.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Color, a primitive scale (gray.50 through 950) plus semantic tokens (bg, fg, border, accent). Components reference the semantic layer, never the primitive.</li>
              <li>Spacing, a 4px scale, 4, 8, 12, 16, 24, 32, 48, 64. Anything in between is a smell.</li>
              <li>Radius, three values total. More than that is decoration pretending to be structure.</li>
              <li>Type, one six-step ramp with a single line-height function. Not one per weight.</li>
            </ul>
            <p>
              Components are variants of one thing, not five separate things. A single
              Button with size, intent, and state props beats five Button components that
              will drift apart inside a quarter.
            </p>
          </Section>

          <Section id="naming" title="Names your engineers can grep">
            <p>
              Component and token names end up in code, verbatim. Match the engineering
              convention on day one, kebab-case tokens, PascalCase components, slash-based
              Figma hierarchy that maps to folder paths. Rename at the start, it&rsquo;s
              free. Rename later and every consumer breaks.
            </p>
          </Section>

          <Section id="docs" title="Documentation lives on the component, not in Notion">
            <p>
              A separate docs site is a second product to maintain. Instead, write the
              description into the component itself, when to use it, when not to, which
              props actually matter. That&rsquo;s the doc a designer sees at the moment they
              need it.
            </p>
          </Section>

          <Section id="governance" title="One owner, thirty minutes a week">
            <p>
              Systems rot without an owner. Pick one designer, accountable for the
              library, with a thirty-minute weekly triage to review requests, merge
              additions, kill duplicates. Anything more elaborate becomes process theatre
              and, six months in, gets skipped.
            </p>
          </Section>

          <Section id="next" title="What to add second">
            <p>
              Once Button, Input, and Card are stable, add Form Field, Modal, and Toast,
              in that order. They&rsquo;re the components every product eventually needs and
              the ones most consistently reinvented, slightly wrong, when a system
              doesn&rsquo;t own them.
            </p>
          </Section>

          <RelatedCaseStudies
            heading="Design systems in the wild"
            lead="These case studies show the tokens, components and hand-off patterns from this guide applied on real product engagements."
            cases={[
              { slug: "advatek", industry: "Hardware Brand · Web", title: "Advatek, pro lighting brand & web", blurb: "Component library, product-catalogue tokens and a marketing-site hand-off in one Figma file." },
              { slug: "aurora", industry: "AI · SaaS · Web", title: "Aurora AI marketing site", blurb: "System-driven marketing site, tokens, variables and component states shared with engineering." },
              { slug: "visionhub", industry: "HR SaaS · Web", title: "Vision Hub HR dashboard", blurb: "Data-heavy admin UI built on a small, opinionated system of tables, filters and modals." },
            ]}
          />
        </div>
      </article>
    </PageShell>
  );
}
