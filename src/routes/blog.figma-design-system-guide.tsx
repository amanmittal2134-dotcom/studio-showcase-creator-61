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
      <article className="px-6 pt-28 pb-20 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <span>←</span> Back to blog
          </Link>

          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            Design Systems · 14 min read
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] text-balance">
            Most design systems die of neglect, not of gaps.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            The library that survives isn&rsquo;t the one with the most components. It&rsquo;s the
            one people actually reach for at 4 p.m. on a Thursday. Everything below is
            aimed at that.
          </p>

          <Section id="adoption" title="Adoption is the only metric that matters">
            <p>
              A library with three components used everywhere beats a library with three
              hundred that nobody trusts. Before adding anything new, ask a simple
              question: is the last thing we added being used? If the answer is no, fix
              that first. New surface area only makes the gap wider.
            </p>
            <p>
              Coverage looks impressive in a screenshot. Adoption looks like a shorter
              handoff and fewer redlines. Optimise for the second.
            </p>
          </Section>

          <Section id="start-small" title="Ship a system on day one, not day ninety">
            <p>
              The first version should fit on a single Figma page. Color tokens, a type
              ramp, a spacing scale, and three components — Button, Input, Card. If a
              working screen can&rsquo;t be built from those primitives, it isn&rsquo;t a system
              yet. It&rsquo;s a wishlist waiting for a designer to reject it.
            </p>
          </Section>

          <Section id="architecture" title="The architecture spine: tokens under components, always">
            <p>
              Everything begins in Figma Variables. Components pull from variables;
              variables never live inside a component. The rule is simple, and worth
              treating as non-negotiable: a hex value typed inside a component is tech
              debt the moment it lands.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Color — a primitive scale (gray.50–950) plus semantic tokens (bg, fg, border, accent). Semantic is what components reference.</li>
              <li>Spacing — a 4px base scale: 4, 8, 12, 16, 24, 32, 48, 64. Any &ldquo;in-between&rdquo; value is a smell.</li>
              <li>Radius — three values, total. More than that is decoration pretending to be structure.</li>
              <li>Type — a six-step ramp with one line-height function. Not one per weight.</li>
            </ul>
            <p>
              Components are then variants of one thing, not five separate things. A single
              Button with size, intent, and state properties beats five Button components
              that will drift apart within a quarter.
            </p>
          </Section>

          <Section id="naming" title="Names your engineers can grep">
            <p>
              Component and token names end up in code, verbatim. Match the engineering
              convention from day one — kebab-case tokens, PascalCase components,
              slash-based Figma hierarchy that maps cleanly to folder paths. Rename once,
              at the start; it&rsquo;s free. Rename later and every consumer breaks.
            </p>
          </Section>

          <Section id="docs" title="Documentation lives on the component, not in Notion">
            <p>
              A separate documentation site is a second product to maintain. Instead,
              write the description into the component itself: when to use it, when not
              to, and which props actually matter. That&rsquo;s the doc a designer sees at
              the moment they need it.
            </p>
          </Section>

          <Section id="governance" title="One owner, thirty minutes a week">
            <p>
              Systems rot without an owner. Pick one designer, accountable for the
              library. Give them a thirty-minute weekly triage to review change requests,
              merge additions, and kill duplicates. Anything more elaborate than that
              becomes process theatre and, six months in, quietly gets skipped.
            </p>
          </Section>

          <Section id="next" title="What to add second">
            <p>
              Once Button, Input, and Card are stable, the next three should be Form
              Field, Modal, and Toast — in that order. They&rsquo;re the components every
              product ends up needing, and the ones most consistently reinvented in
              slightly wrong ways when a system doesn&rsquo;t own them.
            </p>
          </Section>

          <RelatedCaseStudies
            heading="Design systems in the wild"
            lead="These case studies show the tokens, components and hand-off patterns from this guide applied on real product engagements."
            cases={[
              { slug: "advatek", industry: "Hardware Brand · Web", title: "Advatek — pro lighting brand & web", blurb: "Component library, product-catalogue tokens and a marketing-site hand-off in one Figma file." },
              { slug: "aurora", industry: "AI · SaaS · Web", title: "Aurora AI marketing site", blurb: "System-driven marketing site — tokens, variables and component states shared with engineering." },
              { slug: "visionhub", industry: "HR SaaS · Web", title: "Vision Hub HR dashboard", blurb: "Data-heavy admin UI built on a small, opinionated system of tables, filters and modals." },
            ]}
          />
        </div>
      </article>
    </PageShell>
  );
}
