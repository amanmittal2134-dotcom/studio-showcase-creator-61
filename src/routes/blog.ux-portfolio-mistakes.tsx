import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { PageShell } from "@/components/layout/PageShell";
import { RelatedCaseStudies } from "@/components/blog/RelatedCaseStudies";
import { blogArticleHead } from "@/lib/seo";

const TITLE = "10 UX Portfolio Mistakes That Cost You Interviews (2026)";
const DESCRIPTION =
  "The most common UX portfolio mistakes hiring managers reject in under a minute, and how to fix them with stronger framing, visuals, and outcomes.";
const PUBLISHED = "2026-06-10";

export const Route = createFileRoute("/blog/ux-portfolio-mistakes")({
  head: () =>
    blogArticleHead({
      path: "/blog/ux-portfolio-mistakes",
      title: TITLE,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
    }),
  component: () => (
    <LoadGate>
      <PortfolioMistakesPage />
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

type Mistake = {
  id: string;
  title: string;
  cost: string;
  fix: string;
};

const MISTAKES: Mistake[] = [
  {
    id: "no-tldr",
    title: "1. No TL;DR at the top",
    cost: "A reviewer scrolls once, twice, closes the tab. The role, the problem, and the result never made it above the fold.",
    fix: "Three lines above the hero image. Role. Problem. Outcome. That&rsquo;s the whole edit.",
  },
  {
    id: "process-theater",
    title: "2. Process theatre instead of decisions",
    cost: "A wall of personas, journey maps, and affinity diagrams reads as performance. It shows what you did, not what you decided.",
    fix: "Keep the artefacts that changed a decision. Cut the rest. If you can&rsquo;t remember the trade-off a map informed, it wasn&rsquo;t informing anything.",
  },
  {
    id: "no-outcome",
    title: "3. No outcome, quantitative or qualitative",
    cost: "Silence on outcomes reads as work that never shipped. Recruiters assume the worst when the story stops before the launch.",
    fix: "Name something. A stakeholder quote, a support-ticket drop, a feature flag flipped to on. Any evidence that the work touched a real user.",
  },
  {
    id: "screenshot-dump",
    title: "4. Screenshot dumps with no annotation",
    cost: "Twenty frames labelled &ldquo;Dashboard v2&rdquo; are twenty frames a reviewer can&rsquo;t parse. Nothing is doing the work of explanation.",
    fix: "Two or three annotations per screen, pointing at the pixels that changed the user&rsquo;s experience and saying why.",
  },
  {
    id: "fake-problems",
    title: "5. A problem statement reverse-engineered to fit the solution",
    cost: "Hiring managers can smell it. The problem sounds too tidy, the solution too heroic, and the case study loses credibility in a paragraph.",
    fix: "State the real constraint. &ldquo;The CEO asked for this&rdquo; is a legitimate problem statement, the interesting part is what you did next.",
  },
  {
    id: "no-role",
    title: "6. Vague ownership",
    cost: "&ldquo;We designed&rdquo; on a team project is treated as no ownership at all. Nobody knows which parts to interview you about.",
    fix: "One sentence: &ldquo;I led discovery and IA; a colleague owned visual design.&rdquo; Specific ownership beats humble ownership.",
  },
  {
    id: "default-fonts",
    title: "7. The default AI aesthetic",
    cost: "Inter, a soft purple gradient, a stock UI kit. Every reviewer this quarter has already seen this portfolio, three times.",
    fix: "Pick a typeface that fits the product. Pick one visual detail that isn&rsquo;t the default. Taste is signalled in the small choices.",
  },
  {
    id: "too-long",
    title: "8. Case studies that read like dissertations",
    cost: "The best material is buried under a scroll it never earned. The reader gives up before it appears.",
    fix: "If a section doesn&rsquo;t change what the reader understands, delete it. Most case studies fit in three to five screens.",
  },
  {
    id: "broken-links",
    title: "9. Broken links, missing images, slow loads",
    cost: "A 404 on the hero image ends the review. Nothing that follows is going to save it.",
    fix: "Open the portfolio in an incognito window on a phone before sending it anywhere. Fix what breaks before a stranger sees it.",
  },
  {
    id: "no-contact",
    title: "10. No obvious way to reach you",
    cost: "An interested reviewer bounces at the friction of finding an email. Interest doesn&rsquo;t survive a scavenger hunt.",
    fix: "An email in the footer at minimum. Above it, one line: &ldquo;Currently open to product design roles in X.&rdquo; That single sentence lifts conversion more than any redesign.",
  },
];

function PortfolioMistakesPage() {
  return (
    <PageShell variant="blog">
      <article className="tap-44 px-6 pt-28 pb-20 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <span>←</span> Back to blog
          </Link>

          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            Portfolio · 8 min read
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] text-balance">
            Ten mistakes that quietly cost interviews.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            After enough portfolio reviews, the same ten problems keep turning up in
            every other file. Any one of them is the reason a strong designer gets
            skipped for a weaker one with a cleaner write-up. All ten are fixable in an
            evening.
          </p>

          {MISTAKES.map((m) => (
            <Section key={m.id} id={m.id} title={m.title}>
              <p>
                <strong className="text-foreground font-medium">Why it costs you, </strong>
                <span dangerouslySetInnerHTML={{ __html: m.cost }} />
              </p>
              <p>
                <strong className="text-foreground font-medium">The fix, </strong>
                <span dangerouslySetInnerHTML={{ __html: m.fix }} />
              </p>
            </Section>
          ))}

          <Section id="next" title="Where to start">
            <p>
              Open your most recent case study and walk it through the list. If three
              or more apply, rewrite the TL;DR first. It moves the conversion number
              faster than any other edit, and it makes every subsequent fix easier to
              scope.
            </p>
            <p>
              For the longer version of the fix, pair this with the{" "}
              <Link to="/blog/how-to-write-ui-ux-case-study" className="underline hover:text-foreground">
                writing guide
              </Link>{" "}
              and drop the story into the{" "}
              <Link to="/blog/ux-case-study-template" className="underline hover:text-foreground">
                free Figma template
              </Link>
              .
            </p>
          </Section>

          <RelatedCaseStudies
            heading="Portfolios that avoid these mistakes"
            lead="Each of these was written with the framing, visuals and outcomes the article argues for, skim any one to see the pattern in production."
            cases={[
              { slug: "propease", industry: "Real Estate · Mobile", title: "Propease, the whole property journey", blurb: "70-screen MVP, 5 user types, outcome numbers up front." },
              { slug: "aurora", industry: "AI · SaaS · Web", title: "Aurora AI marketing site", blurb: "Positioning, IA and hero copy that leads with the win." },
              { slug: "orderuk", industry: "Food Delivery · Web", title: "Order.uk, a faster way to feast", blurb: "End-to-end ordering flow framed around user + business goals." },
            ]}
          />
        </div>
      </article>
    </PageShell>
  );
}
