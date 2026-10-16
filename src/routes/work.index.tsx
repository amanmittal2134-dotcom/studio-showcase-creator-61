import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Contact } from "@/components/portfolio/Contact";
import { WorkCard } from "@/components/portfolio/WorkCard";
import { work } from "@/components/portfolio/work-data";
import { InView } from "@/components/util/InView";
import { WorkCardSkeleton } from "@/components/portfolio/WorkCardSkeleton";


export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "All Case Studies, Aman Mittal" },
      { name: "description", content: "All UI/UX case studies by Aman Mittal, 14 shipped products across mobile, web, fintech, SaaS, real estate, ecommerce, and healthcare." },
      { property: "og:title", content: "All Case Studies, UI/UX Portfolio by Aman Mittal" },
      { property: "og:description", content: "The full archive of product, web, and mobile UI/UX case studies, research, IA, systems, and shipped screens." },
      { property: "og:url", content: "https://uxaman.space/work" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "All Case Studies, UI/UX Portfolio by Aman Mittal" },
      { name: "twitter:description", content: "The full archive of product, web, and mobile UI/UX case studies, research, IA, systems, and shipped screens." },
    ],
    links: [{ rel: "canonical", href: "https://uxaman.space/work" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "All Case Studies, Aman Mittal",
          description: "Complete archive of UI/UX case studies and shipped products by Aman Mittal.",
          url: "https://uxaman.space/work",
          author: { "@type": "Person", name: "Aman Mittal" },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: work
              .filter((w) => !!w.href)
              .map((w, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: w.title,
                url: `https://uxaman.space${w.href}`,
              })),
          },
        }),
      },
    ],
  }),
  component: () => (<WorkIndex />),
});

function WorkIndex() {
  const [active, setActive] = useState<string>("All");

  const filters = useMemo(() => {
    const set = new Set<string>();
    work.forEach((w) => w.tags.forEach((t) => set.add(t)));
    // Order: All, then Mobile/Web first, then the rest alphabetically
    const all = Array.from(set);
    const priority = ["Mobile", "Web"];
    const rest = all.filter((t) => !priority.includes(t)).sort();
    return ["All", ...priority.filter((p) => all.includes(p)), ...rest];
  }, []);

  const filtered = useMemo(() => {
    if (active === "All") return work;
    return work.filter((w) => w.tags.includes(active));
  }, [active]);

  return (
    <main id="content" tabIndex={-1} className="tap-44 bg-background text-foreground overflow-x-clip focus:outline-none">
      <Nav />
      <section data-testid="work-hero" className="px-6 pt-28 pb-12 lg:pt-36">
        <div className="mx-auto max-w-7xl">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <span>←</span> Back to home
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h1 className="lg:col-span-7 text-5xl md:text-6xl font-medium tracking-tight text-balance leading-[0.95]">
              Every case study <br className="hidden md:block" />& shipped product.
            </h1>
            <div className="lg:col-span-5 lg:ml-auto lg:pb-2 max-w-md space-y-3">
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                {work.length} projects across product, web, and mobile, from research to delivery.
              </p>
              <Link
                to="/work/gallery"
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline decoration-accent underline-offset-4 hover:text-accent transition-colors"
              >
                Search the gallery <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section data-testid="work-filters" className="px-6 pb-6" aria-labelledby="filter-heading">
        <h2 id="filter-heading" className="sr-only">Filter projects</h2>
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between gap-4 mb-4">
            <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">Filter by</span>
            <span className="text-xs text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "project" : "projects"}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const isActive = f === active;
              return (
                <button
                  key={f}
                  onClick={() => setActive(f)}
                  className={
                    "tap-44 inline-flex items-center rounded-full border px-4 py-2 text-sm transition-colors " +
                    (isActive
                      ? "bg-foreground text-background border-foreground"
                      : "bg-background text-foreground border-border hover:border-foreground/40")
                  }
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section data-testid="work-grid" className="px-6 pb-28 pt-8" aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="sr-only">Projects</h2>
        <div className="mx-auto max-w-7xl">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              No projects in this category yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {filtered.map((p, i) =>
                // Eager-mount the first 4 cards (fills 2 rows on desktop, 4 on
                // mobile) so above-the-fold content is instant and crawlers /
                // no-JS clients still see the top of the grid. Everything else
                // is virtualized: the DOM (and its images) only mounts when
                // IntersectionObserver reports it approaching the viewport,
                // so the whole 14-card grid never blocks first paint under
                // throttle. Reserved min-height keeps CLS at 0.
                i < 4 ? (
                  <WorkCard key={p.title} p={p} />
                ) : (
                  <InView key={p.title} minHeight="720px" rootMargin="800px 0px" fallback={<WorkCardSkeleton />}>
                    <WorkCard p={p} />
                  </InView>
                ),
              )}
            </div>

          )}
        </div>
      </section>

      <Contact />
    </main>
  );
}
