import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { PageShell } from "@/components/layout/PageShell";
import { RelatedCaseStudies } from "@/components/blog/RelatedCaseStudies";
import { blogArticleHead } from "@/lib/seo";

const TITLE = "Figma to React: A Handoff Workflow That Actually Ships";
const DESCRIPTION =
  "How to turn Figma files into production React components without the copy-paste pixel drift, tokens, variants, Storybook, and the review loop that keeps design and code in sync.";
const PUBLISHED = "2026-07-15";

export const Route = createFileRoute("/blog/figma-to-react")({
  head: () =>
    blogArticleHead({
      path: "/blog/figma-to-react",
      title: TITLE,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      keywords: ["figma to react", "figma to code", "design tokens", "component handoff"],
    }),
  component: () => (
    <LoadGate>
      <FigmaReactPage />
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

function FigmaReactPage() {
  return (
    <PageShell variant="blog">
      <article className="tap-44 px-6 pt-28 pb-20 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <span>←</span> Back to blog
          </Link>

          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            Design Systems · 11 min read
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] text-balance">
            Figma to React, without the pixel drift.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            The gap between a Figma variant and a React component is where most design
            systems quietly die. Here is the workflow I use to keep them honest.
          </p>

          <Section id="tokens" title="Tokens are the contract">
            <p>
              Colors, spacing, radius, type. Pick one source, export as JSON via Figma
              Variables or Tokens Studio, and feed it into Tailwind or CSS variables at
              build time. If a value only exists in Figma, it will drift.
            </p>
          </Section>

          <Section id="variants" title="One Figma variant per React prop">
            <p>
              A <code>Button</code> with variants for <code>size</code>, <code>tone</code>
              and <code>state</code> in Figma should map 1:1 to the props on the React
              component. When they don&rsquo;t, either the design or the API is wrong, fix
              it before you build the fifth screen.
            </p>
          </Section>

          <Section id="storybook" title="Storybook is the review surface, not Figma">
            <p>
              Review the built component in Storybook next to the Figma frame. This is
              where you catch focus rings, disabled contrast and hover states that the
              static design skipped. Chromatic snapshots keep the drift from creeping
              back in.
            </p>
          </Section>

          <Section id="layouts" title="Auto Layout maps to Flex, not to fixed frames">
            <p>
              Frames with fixed widths are lies. Every layout container should use Auto
              Layout with the same hug/fill rules Flexbox uses. When the Figma layout
              can&rsquo;t resize, the React port won&rsquo;t either.
            </p>
          </Section>

          <Section id="review" title="Weekly parity review, thirty minutes">
            <p>
              Design and engineering open Figma and Storybook side by side. Any diff
              becomes a ticket, either the Figma variant is stale or the component is.
              Thirty minutes a week beats a quarterly &ldquo;design system refresh.&rdquo;
            </p>
          </Section>

          <RelatedCaseStudies
            heading="Systems shipped this way"
            lead="Each of these has tokens exported from Figma and components living in Storybook."
            cases={[
              { slug: "aurora", industry: "AI · SaaS · Web", title: "Aurora AI marketing site", blurb: "Token pipeline from Figma Variables straight into Tailwind." },
              { slug: "visionhub", industry: "HR SaaS · Web", title: "Vision Hub HR dashboard", blurb: "Component library with 1:1 Figma-to-React variants." },
              { slug: "ecom", industry: "E-commerce · Web", title: "E-commerce storefront", blurb: "Storybook-first review loop caught every drift before release." },
            ]}
          />
        </div>
      </article>
    </PageShell>
  );
}
