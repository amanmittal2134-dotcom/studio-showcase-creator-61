/**
 * Searchable case studies gallery — `/work/gallery`.
 *
 * A compact, keyboard-friendly index of every internal `/work/*` case
 * study. Complements `/work` (the story-first grid) with a denser,
 * scannable layout tuned for people who already know what they're looking
 * for.
 *
 * State lives entirely in URL search params so links are shareable and
 * survive refresh:
 *   - `q`   — free-text query, matched against title + tags
 *   - `tag` — single tag filter (matches WorkItem.tags)
 *
 * Layout:
 *   - Sticky search + tag chips at the top
 *   - Left: alphabetical jump-to rail (hash anchors into the grid)
 *   - Right: dense responsive card grid with thumbnail, title, tags
 */
import { useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { Nav } from "@/components/portfolio/Nav";
import { Contact } from "@/components/portfolio/Contact";
import { work, type WorkItem } from "@/components/portfolio/work-data";
import {
  ClusterNav,
  CASE_STUDY_EXAMPLES_CLUSTER,
} from "@/components/blog/ClusterNav";

const gallerySearchSchema = z.object({
  q: fallback(z.string(), "").default(""),
  tag: fallback(z.string(), "").default(""),
});
type GallerySearch = z.infer<typeof gallerySearchSchema>;

export const Route = createFileRoute("/work/gallery")({
  validateSearch: zodValidator(gallerySearchSchema),
  head: () => ({
    meta: [
      { title: "Case Studies Gallery — Search & Browse · Aman Mittal" },
      {
        name: "description",
        content:
          "Searchable gallery of every UI/UX case study by Aman Mittal — filter by industry, search by name, and jump straight into any /work/* page.",
      },
      { property: "og:title", content: "Case Studies Gallery — UI/UX Portfolio" },
      {
        property: "og:description",
        content:
          "Search and browse every shipped case study across mobile, web, fintech, real estate, delivery, SaaS and hospitality.",
      },
      { property: "og:url", content: "https://uxaman.space/work/gallery" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Case Studies Gallery — UI/UX Portfolio" },
      {
        name: "twitter:description",
        content: "Search, filter, and jump into every /work/* case study.",
      },
    ],
    links: [{ rel: "canonical", href: "https://uxaman.space/work/gallery" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Case Studies Gallery — Aman Mittal",
          description:
            "Searchable gallery of every /work/* case study by Aman Mittal.",
          url: "https://uxaman.space/work/gallery",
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
  component: () => (
    <LoadGate>
      <GalleryPage />
    </LoadGate>
  ),
});

function anchorId(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function normalize(s: string): string {
  return s.toLowerCase().trim();
}

function matches(item: WorkItem, q: string, tag: string): boolean {
  if (tag && !item.tags.includes(tag)) return false;
  if (!q) return true;
  const needle = normalize(q);
  if (normalize(item.title).includes(needle)) return true;
  return item.tags.some((t) => normalize(t).includes(needle));
}

function GalleryPage() {
  const { q, tag } = Route.useSearch();
  const navigate = Route.useNavigate();

  const allTags = useMemo(() => {
    const set = new Set<string>();
    work.forEach((w) => w.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    return work
      .filter((w) => !!w.href)
      .filter((w) => matches(w, q, tag));
  }, [q, tag]);

  const alphabetical = useMemo(
    () => [...filtered].sort((a, b) => a.title.localeCompare(b.title)),
    [filtered],
  );

  const setQuery = (next: string) => {
    void navigate({ search: (prev: GallerySearch) => ({ ...prev, q: next }), replace: true });
  };
  const setTag = (next: string) => {
    void navigate({ search: (prev: GallerySearch) => ({ ...prev, tag: next }), replace: true });
  };
  const clearAll = () => {
    void navigate({ search: { q: "", tag: "" }, replace: true });
  };

  return (
    <main className="bg-background text-foreground overflow-x-clip">
      <Nav />

      <section className="px-6 pt-28 pb-8 lg:pt-36">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <span>←</span> Back to /work
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h1 className="lg:col-span-7 text-5xl md:text-6xl font-medium tracking-tight text-balance leading-[0.95]">
              Case studies gallery.
            </h1>
            <p className="lg:col-span-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-md lg:pb-2 lg:ml-auto">
              Search {work.filter((w) => !!w.href).length} shipped case studies by name or
              industry, then jump straight in.
            </p>
          </div>
        </div>
      </section>

      <div className="sticky top-16 z-30 bg-background/85 backdrop-blur border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <label className="relative flex-1">
              <span className="sr-only">Search case studies</span>
              <span
                aria-hidden
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-sm"
              >
                ⌕
              </span>
              <input
                type="search"
                value={q}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, industry, or tag…"
                className="w-full rounded-full border border-border bg-background pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 focus:border-foreground/40"
              />
            </label>
            <div className="flex items-center justify-between md:justify-end gap-3 text-xs text-muted-foreground">
              <span aria-live="polite">
                {filtered.length} {filtered.length === 1 ? "result" : "results"}
              </span>
              {(q || tag) && (
                <button
                  onClick={clearAll}
                  className="rounded-full border border-border px-3 py-1.5 text-xs hover:border-foreground/40 hover:text-foreground transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <div
            className="mt-3 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by tag"
          >
            <button
              onClick={() => setTag("")}
              className={
                "inline-flex items-center rounded-full border px-3 py-1.5 text-xs transition-colors " +
                (tag === ""
                  ? "bg-foreground text-background border-foreground"
                  : "bg-background text-foreground border-border hover:border-foreground/40")
              }
            >
              All
            </button>
            {allTags.map((t) => {
              const isActive = t === tag;
              return (
                <button
                  key={t}
                  onClick={() => setTag(isActive ? "" : t)}
                  className={
                    "inline-flex items-center rounded-full border px-3 py-1.5 text-xs transition-colors " +
                    (isActive
                      ? "bg-foreground text-background border-foreground"
                      : "bg-background text-foreground border-border hover:border-foreground/40")
                  }
                  aria-pressed={isActive}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <section className="px-6 py-12" aria-labelledby="gallery-heading">
        <h2 id="gallery-heading" className="sr-only">
          Case study gallery
        </h2>
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10">
          {alphabetical.length > 0 && (
            <aside
              className="lg:col-span-3 lg:sticky lg:top-52 lg:self-start"
              aria-label="Jump to case study"
            >
              <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground mb-3">
                Jump to
              </div>
              <ul className="space-y-1 text-sm">
                {alphabetical.map((w) => (
                  <li key={w.title}>
                    <a
                      href={`#${anchorId(w.title)}`}
                      className="block truncate text-muted-foreground hover:text-foreground transition-colors py-1"
                    >
                      {w.title}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <div className="lg:col-span-9">
            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-border/60 py-20 text-center">
                <p className="text-lg text-foreground">No case studies match that search.</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Try a different keyword or{" "}
                  <button
                    onClick={clearAll}
                    className="underline decoration-accent underline-offset-4 hover:text-foreground"
                  >
                    clear filters
                  </button>
                  .
                </p>
              </div>
            ) : (
              <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((w) => (
                  <li
                    key={w.title}
                    id={anchorId(w.title)}
                    className="scroll-mt-52"
                  >
                    <GalleryCard item={w} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mx-auto max-w-7xl mt-16">
          <ClusterNav
            current="/work/gallery"
            nodes={CASE_STUDY_EXAMPLES_CLUSTER}
          />
        </div>
      </section>

      <Contact />
    </main>
  );
}

function GalleryCard({ item }: { item: WorkItem }) {
  const thumb = item.imgs[0];
  const href = item.href ?? "/work";

  return (
    <Link
      to={href}
      className="group block rounded-2xl border border-border/60 bg-background overflow-hidden hover:border-foreground/40 hover:shadow-[0_20px_60px_-30px_rgba(0,0,0,0.4)] transition-all"
    >
      <div
        className="aspect-[4/3] w-full overflow-hidden"
        style={{ background: item.bg }}
      >
        {thumb && (
          <img
            src={thumb}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
          />
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] uppercase text-muted-foreground">
          <span>{item.year}</span>
          <span aria-hidden>·</span>
          <span>{item.kind === "mobile" ? "Mobile" : "Web"}</span>
        </div>
        <h3 className="mt-2 text-base font-medium tracking-tight text-foreground group-hover:text-accent transition-colors">
          {item.title}
        </h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {item.tags.map((t) => (
            <span
              key={t}
              className="inline-flex items-center rounded-full border border-border/70 px-2 py-0.5 text-[10px] text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
