import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { LoadGate } from "@/components/portfolio/LoadGate";

const URL = "https://uxaman.space/blog/designer-developer-handoff";
const TITLE = "Designer–Developer Handoff: A Checklist That Prevents Rework";
const DESCRIPTION =
  "A field-tested designer to developer handoff checklist that reduces rework, ships pixel-accurate UI, and keeps engineering trust intact.";
const PUBLISHED = "2026-06-10";

export const Route = createFileRoute("/blog/designer-developer-handoff")({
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
    <main className="bg-background text-foreground overflow-x-clip">
      <Nav />

      <article className="px-6 pt-28 pb-20 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <span>←</span> Back to blog
          </Link>

          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            Process · 9 min read
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] text-balance">
            A handoff checklist that stops design rework before it starts.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            Most handoff problems aren't communication problems. They're missing-state and
            missing-spec problems that surface during implementation. Cover these and your
            engineering trust score climbs in a single sprint.
          </p>

          <Section id="states" title="Cover every state, not just the happy path">
            <p>
              Before handoff, every screen needs: empty, loading, error, partial, and over-flow
              variants. If you only shipped the success state, you've handed engineering an
              ambiguous brief and they will guess.
            </p>
          </Section>

          <Section id="tokens" title="Use design tokens, not raw values">
            <p>
              Hex codes and pixel values in a spec mean an engineer has to map each one to a
              CSS variable. Reference token names directly: <code>color.bg.default</code>,
              <code>space.4</code>, <code>radius.md</code>. The same names should already
              exist in the codebase.
            </p>
          </Section>

          <Section id="responsive" title="Specify behavior, not just sizes">
            <p>
              A 1440 frame and a 375 frame aren't responsive design — they're two snapshots.
              Annotate breakpoint behavior, content reflow rules, and which elements collapse
              or hide. If the rule isn't written down, engineering invents one.
            </p>
          </Section>

          <Section id="motion" title="Motion specs in milliseconds and easing curves">
            <p>
              "Smooth fade" is not a spec. Give duration, easing, and trigger explicitly:
              <code>200ms ease-out on hover, 150ms ease-in on leave</code>. Use a Lottie or
              video reference for anything more complex than a single transition.
            </p>
          </Section>

          <Section id="content" title="Real content, real limits">
            <p>
              Lorem ipsum hides layout bugs. Use real product strings, then test with the
              longest plausible value (a 64-character product name, a four-digit count, an
              email that wraps). Truncation rules belong in the spec.
            </p>
          </Section>

          <Section id="walkthrough" title="A 20-minute walkthrough beats a 40-page spec">
            <p>
              Record a Loom going through the flow end-to-end. Engineers replay it at 2x and
              catch ambiguity faster than they would skimming a Figma file. Pin it to the
              ticket.
            </p>
          </Section>

          <Section id="review" title="Review against the design, not against memory">
            <p>
              Sit with the engineer during implementation review and open the Figma file side
              by side with the build. Half the 'pixel issues' resolve themselves when you can
              point at the source of truth in real time.
            </p>
          </Section>

          <Section id="next" title="Adopt one thing this sprint">
            <p>
              Don't try to roll this out as a process document. Pick the one item engineering
              complains about most often — usually states or motion — and start there. Trust
              compounds; process documents don't.
            </p>
          </Section>
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}
