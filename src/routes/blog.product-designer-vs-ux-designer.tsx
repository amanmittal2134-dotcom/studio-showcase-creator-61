import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { PageShell } from "@/components/layout/PageShell";
import { RelatedCaseStudies } from "@/components/blog/RelatedCaseStudies";
import { blogArticleHead } from "@/lib/seo";

const TITLE = "Product Designer vs UX Designer: What's Actually Different in 2026";
const DESCRIPTION =
  "The real differences between product designer and UX designer roles in 2026, scope, ownership, metrics, portfolio expectations, and which title to apply for.";
const PUBLISHED = "2026-07-15";

export const Route = createFileRoute("/blog/product-designer-vs-ux-designer")({
  head: () =>
    blogArticleHead({
      path: "/blog/product-designer-vs-ux-designer",
      title: TITLE,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      keywords: ["product designer vs ux designer", "product designer", "ux designer", "design career"],
    }),
  component: () => (
    <LoadGate>
      <RolesPage />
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

function RolesPage() {
  return (
    <PageShell variant="blog">
      <article className="tap-44 px-6 pt-28 pb-20 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <span>←</span> Back to blog
          </Link>

          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            Career · 7 min read
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] text-balance">
            Product designer, UX designer, same skills, different scope.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            The titles blur, but the expectations don&rsquo;t. Here is how to read a job
            description and know which one it actually is.
          </p>

          <Section id="scope" title="Scope: feature vs outcome">
            <p>
              A UX designer typically owns a feature and its usability. A product designer
              owns an outcome, activation rate, retention, revenue per user, and picks
              the feature that moves it. Same craft, larger blast radius.
            </p>
          </Section>

          <Section id="metrics" title="Metrics: task success vs business KPI">
            <p>
              UX interviews usually ask about usability testing and heuristics. Product
              design interviews ask which number went up and by how much. If the JD
              mentions &ldquo;impact on business metrics&rdquo; twice, it&rsquo;s a product role.
            </p>
          </Section>

          <Section id="stakeholders" title="Stakeholders: researcher and PM vs the whole pod">
            <p>
              Product designers sit inside the pod with engineering and PM and often
              partner directly with data and go-to-market. UX designers more often sit
              inside a design or research team and consult across pods.
            </p>
          </Section>

          <Section id="portfolio" title="Portfolio: process artifacts vs shipped outcomes">
            <p>
              A UX portfolio can lean on research, personas and journey maps. A product
              portfolio has to end with a shipped screen and a number. If your case
              studies stop at &ldquo;we prototyped it,&rdquo; you&rsquo;ll struggle to land product roles.
            </p>
          </Section>

          <Section id="which" title="Which title to apply for">
            <p>
              Read the JD, ignore the title. If the responsibilities list &ldquo;drive
              activation,&rdquo; &ldquo;partner with PM on roadmap,&rdquo; &ldquo;A/B test,&rdquo; it&rsquo;s a
              product role, apply. If it lists &ldquo;usability testing,&rdquo; &ldquo;research
              synthesis,&rdquo; &ldquo;journey mapping,&rdquo; it&rsquo;s UX, and the interview will
              reflect that.
            </p>
          </Section>

          <RelatedCaseStudies
            heading="Portfolio pieces that read as product work"
            lead="Each of these ends with a shipped screen and the metric it moved."
            cases={[
              { slug: "propease", industry: "Real Estate · Mobile", title: "Propease, the property journey", blurb: "Five user types, one product surface, activation up." },
              { slug: "aurora", industry: "AI · SaaS · Web", title: "Aurora AI marketing site", blurb: "Positioning and IA that lifted trial sign-ups." },
              { slug: "visionhub", industry: "HR SaaS · Web", title: "Vision Hub HR dashboard", blurb: "Density and empty-state work that raised weekly active use." },
            ]}
          />
        </div>
      </article>
    </PageShell>
  );
}
