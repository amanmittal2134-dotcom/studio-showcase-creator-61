import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { LoadGate } from "@/components/portfolio/LoadGate";

const URL = "https://uxaman.space/blog/figma-design-system-guide";
const TITLE = "Build a Figma Design System from Scratch (2026 Guide)";
const DESCRIPTION =
  "A pragmatic guide to building a Figma design system: tokens, variables, components, and the handoff workflow that survives real product teams.";
const PUBLISHED = "2026-06-10";

export const Route = createFileRoute("/blog/figma-design-system-guide")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: TITLE,
          description: DESCRIPTION,
          datePublished: PUBLISHED,
          dateModified: PUBLISHED,
          author: { "@type": "Person", name: "Aman Mittal", url: "https://uxaman.space" },
          mainEntityOfPage: URL,
        }),
      },
    ],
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
    <main className="bg-background text-foreground overflow-x-clip">
      <Nav />

      <article className="px-6 pt-28 pb-20 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <span>←</span> Back to blog
          </Link>

          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            Design Systems · 14 min read
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] text-balance">
            Build a Figma design system that survives a real product team.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            Most design systems die in their second quarter — too rigid, too clever, or too
            slow to update. Here's the pragmatic stack I use to keep one alive.
          </p>

          <Section id="start-small" title="Start with the smallest useful system">
            <p>
              The first version of your system should fit in one Figma page: color tokens,
              type ramp, spacing scale, and three components — Button, Input, Card. If you
              can't ship a working screen with those four primitives, you don't have a system,
              you have a wishlist.
            </p>
          </Section>

          <Section id="tokens" title="Tokens before components">
            <p>
              Color, spacing, radius, and type sizes go into Figma Variables first. Every
              component then references variables, never raw values. The rule of thumb: if
              you typed a hex code inside a component, you've already created tech debt.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Color: primitive scale (gray.50–950) plus semantic tokens (bg, fg, border, accent).</li>
              <li>Spacing: a 4px base scale — 4, 8, 12, 16, 24, 32, 48, 64.</li>
              <li>Radius: three values total. Anything more is decoration, not a system.</li>
              <li>Type: a six-step ramp paired with a single line-height function.</li>
            </ul>
          </Section>

          <Section id="components" title="Components: variants over duplicates">
            <p>
              A Button with five variants beats five Button components. Use Figma's variant
              properties for state (default, hover, disabled), size (sm, md, lg), and intent
              (primary, secondary, ghost). Boolean properties for icon slots, never separate
              components.
            </p>
          </Section>

          <Section id="naming" title="Naming that engineers can grep">
            <p>
              Your component and token names will end up in code. Match the engineering
              convention from day one — kebab-case tokens, PascalCase components, slash-based
              Figma hierarchy that maps to folder paths.
            </p>
          </Section>

          <Section id="handoff" title="Handoff: docs live next to the components">
            <p>
              Don't maintain a separate Notion page nobody reads. Add a description to every
              published component covering when to use it, when not to, and which props matter.
              That's your documentation.
            </p>
          </Section>

          <Section id="governance" title="Governance: one owner, weekly triage">
            <p>
              Systems rot without an owner. Pick one designer accountable for the library and
              a thirty-minute weekly triage to review change requests. Everything else is
              process theater.
            </p>
          </Section>

          <Section id="next" title="What to build next">
            <p>
              Once Button, Input, and Card are stable, add Form Field, Modal, and Toast in
              that order. They're the components every product needs and the ones most
              consistently abused without a system.
            </p>
          </Section>
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}
