import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { RelatedCaseStudies } from "@/components/blog/RelatedCaseStudies";

const URL = "https://uxaman.space/blog";
const TITLE = "UX Blog · Case Studies, Guides & Resources | Aman Mittal";
const DESCRIPTION =
  "Practical guides, free Figma templates, and writing frameworks for UI/UX designers building portfolio-ready case studies.";

type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  tag: string;
};

const POSTS: Post[] = [
  {
    slug: "ux-audit-checklist",
    title: "UX Audit Checklist: 12 Things to Review Before You Redesign",
    description:
      "A pragmatic UX audit checklist covering IA, flows, accessibility, content and metrics, so your redesign fixes the right problems, not the loudest ones.",
    date: "2026-07-15",
    readingTime: "10 min read",
    tag: "Process",
  },
  {
    slug: "figma-to-react",
    title: "Figma to React: A Handoff Workflow That Actually Ships",
    description:
      "How to turn Figma files into production React components without the copy-paste pixel drift, tokens, variants, Storybook, and the review loop that keeps design and code in sync.",
    date: "2026-07-15",
    readingTime: "11 min read",
    tag: "Design Systems",
  },
  {
    slug: "product-designer-vs-ux-designer",
    title: "Product Designer vs UX Designer: What's Actually Different in 2026",
    description:
      "The real differences between product designer and UX designer roles in 2026, scope, ownership, metrics, portfolio expectations, and which title to apply for.",
    date: "2026-07-15",
    readingTime: "7 min read",
    tag: "Career",
  },
  {
    slug: "ux-case-study-examples",
    title: "UX Case Study Examples: 10 Portfolio-Ready Studies to Learn From",
    description:
      "Ten real UX case study examples across SaaS, fintech, real estate, food delivery, and hospitality, with the structural lessons you can copy into your own portfolio.",
    date: "2026-06-11",
    readingTime: "11 min read",
    tag: "Portfolio",
  },

  {
    slug: "how-to-write-ui-ux-case-study",
    title: "How to Write a UI/UX Case Study (2026 Guide)",
    description:
      "Step-by-step guide to writing UI/UX case studies hiring managers actually read, structure, storytelling, visuals, and examples.",
    date: "2026-06-09",
    readingTime: "12 min read",
    tag: "Guide",
  },
  {
    slug: "ux-case-study-template",
    title: "UX Case Study Template, Free Figma File (7-Part Framework)",
    description:
      "A free Figma UX case study template built around a 7-part framework. Includes layouts, sample sections, and a structured Figma UX design sample for portfolios.",
    date: "2026-06-09",
    readingTime: "5 min read",
    tag: "Free Resource",
  },
  {
    slug: "ux-portfolio-mistakes",
    title: "10 UX Portfolio Mistakes That Cost You Interviews (2026)",
    description:
      "The most common UX portfolio mistakes hiring managers reject in under a minute, and how to fix them with stronger framing, visuals, and outcomes.",
    date: "2026-06-10",
    readingTime: "8 min read",
    tag: "Portfolio",
  },
  {
    slug: "figma-design-system-guide",
    title: "Build a Figma Design System from Scratch (2026 Guide)",
    description:
      "A pragmatic guide to building a Figma design system: tokens, variables, components, and the handoff workflow that survives real product teams.",
    date: "2026-06-10",
    readingTime: "14 min read",
    tag: "Design Systems",
  },
  {
    slug: "ux-research-on-a-budget",
    title: "UX Research on a Budget: 7 Methods That Actually Work",
    description:
      "Lean UX research methods for startups and solo designers, practical techniques that produce real insight without a research team or six-figure budget.",
    date: "2026-06-10",
    readingTime: "10 min read",
    tag: "Research",
  },
  {
    slug: "designer-developer-handoff",
    title: "Designer, Developer Handoff: A Checklist That Prevents Rework",
    description:
      "A field-tested designer to developer handoff checklist that reduces rework, ships pixel-accurate UI, and keeps engineering trust intact.",
    date: "2026-06-10",
    readingTime: "9 min read",
    tag: "Process",
  },
];

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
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
          "@type": "Blog",
          name: "Aman Mittal, Blog",
          description: DESCRIPTION,
          url: URL,
          author: {
            "@type": "Person",
            name: "Aman Mittal",
            url: "https://uxaman.space",
          },
          blogPost: POSTS.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            description: p.description,
            datePublished: p.date,
            url: `https://uxaman.space/blog/${p.slug}`,
            author: { "@type": "Person", name: "Aman Mittal" },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://uxaman.space" },
            { "@type": "ListItem", position: 2, name: "Blog", item: URL },
          ],
        }),
      },
    ],
  }),
  component: () => (
    <LoadGate>
      <BlogIndexPage />
    </LoadGate>
  ),
});

function BlogIndexPage() {
  return (
    <main id="content" tabIndex={-1} className="tap-44 bg-background text-foreground overflow-x-clip focus:outline-none">
      <Nav />

      <section className="px-6 pt-28 pb-12 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <span>←</span> Back to home
          </Link>

          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            Blog · Writing & Resources
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] text-balance">
            Notes on UX writing, case studies, and the craft of shipping design.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            Practical guides and free resources for product designers who want to write
            portfolio work that actually lands with hiring teams.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-3xl">
          <ul className="divide-y divide-border border-y border-border">
            {POSTS.map((post) => (
              <li key={post.slug} className="group">
                <Link
                  to={("/blog/" + post.slug) as "/blog/how-to-write-ui-ux-case-study"}
                  className="block py-8 transition-colors hover:bg-muted/30 -mx-6 px-6"
                >
                  <article>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="rounded-full border border-border px-2.5 py-0.5 font-medium uppercase tracking-wider">
                        {post.tag}
                      </span>
                      <time dateTime={post.date}>{fmtDate(post.date)}</time>
                      <span aria-hidden>·</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <h2 className="mt-3 text-2xl md:text-3xl font-medium tracking-tight text-foreground group-hover:text-accent transition-colors text-balance">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-base md:text-lg text-muted-foreground leading-relaxed">
                      {post.description}
                    </p>
                    <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                      Read post
                      <span aria-hidden className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </p>
                  </article>
                </Link>
              </li>
            ))}
          </ul>

          <RelatedCaseStudies
            heading="Featured case studies"
            lead="Every article here draws on live product work. Skim a case study to see the ideas applied end-to-end."
            cases={[
              { slug: "propease", industry: "Real Estate · Mobile", title: "Propease, the whole property journey", blurb: "70 screens, 5 user types, one calm real-estate product." },
              { slug: "orderuk", industry: "Food Delivery · Web", title: "Order.uk, a faster way to feast", blurb: "Last-mile ordering and courier operations at scale." },
              { slug: "aurora", industry: "AI · SaaS · Web", title: "Aurora AI marketing site", blurb: "Positioning, IA and hero copy that leads with the win." },
            ]}
          />

          <div className="mt-16 rounded-2xl border border-border p-8 text-center">
            <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
              Want to work together?
            </p>
            <h3 className="mt-3 text-2xl md:text-3xl font-medium tracking-tight">
              I take on a handful of product design engagements each quarter.
            </h3>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/work"
                className="inline-flex items-center justify-center rounded-md border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-foreground/40 hover:bg-secondary/40"
              >
                Browse all case studies →
              </Link>
              <Link
                to="/"
                hash="contact"
                className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Start a project →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
