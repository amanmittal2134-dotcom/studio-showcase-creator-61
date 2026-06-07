import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Contact } from "@/components/portfolio/Contact";
import { WorkCard } from "@/components/portfolio/WorkCard";
import { work } from "@/components/portfolio/work-data";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "All Case Studies — Aman Mittal" },
      { name: "description", content: "Browse every case study and shipped product by Aman Mittal across mobile, web, fintech, real estate and more." },
      { property: "og:title", content: "All Case Studies — Aman Mittal" },
      { property: "og:description", content: "A complete archive of product, web, and mobile design work." },
    ],
  }),
  component: WorkIndex,
});

function WorkIndex() {
  return (
    <main className="bg-background text-foreground">
      <Nav />
      <section className="px-6 pt-28 pb-16 lg:pt-36">
        <div className="mx-auto max-w-7xl">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <span>←</span> Back to home
          </Link>
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-12 bg-foreground/20" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">All Work</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h1 className="lg:col-span-7 text-5xl md:text-6xl font-medium tracking-tight text-balance leading-[0.95]">
              Every case study <br className="hidden md:block" />& shipped product.
            </h1>
            <p className="lg:col-span-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-md lg:pb-2 lg:ml-auto">
              {work.length} projects across product, web, and mobile — from research to delivery.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {work.map((p) => (
              <WorkCard key={p.title} p={p} />
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}
