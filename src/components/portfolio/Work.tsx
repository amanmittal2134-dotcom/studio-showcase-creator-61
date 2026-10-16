/**
 * "Selected work" section on the home page.
 *
 * Renders a filterable bento grid of the six most recent projects from
 * `work-data.ts`. Filter pills act as tabs (All / Web / Mobile / Case Study)
 * with per-filter counts; changing the filter animates the grid via
 * framer-motion. When more than 6 projects match, a "See all" link routes
 * to `/work`.
 */
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "@/lib/motion";
import { Link } from "@tanstack/react-router";
import { Reveal, staggerContainer, staggerItem } from "./Reveal";
import { work } from "./work-data";
import { WorkCard } from "./WorkCard";

type Filter = "All" | "Web" | "Mobile" | "Case Study";
const filters: Filter[] = ["All", "Web", "Mobile", "Case Study"];

export function Work() {
  const [filter, setFilter] = useState<Filter>("All");

  const filtered = useMemo(() => {
    if (filter === "All") return work;
    if (filter === "Web") return work.filter((p) => p.kind === "web");
    if (filter === "Mobile") return work.filter((p) => p.kind === "mobile");
    return work.filter((p) => p.tags.includes("Case Study"));
  }, [filter]);

  const visible = filtered.slice(0, 6);

  return (
    <section id="work" className="px-6 py-28 lg:py-32 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10">
          <div className="inline-flex items-center gap-3 mb-8">
            <span className="h-px w-12 bg-foreground/20" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
              Selected Work
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h2 className="lg:col-span-7 text-5xl md:text-6xl font-medium tracking-tight text-balance leading-[0.95]">
              A few things I've shipped <br className="hidden md:block" />lately.
            </h2>
            <p className="lg:col-span-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-md lg:pb-2 lg:ml-auto">
              Product, web and mobile work from the last couple of years, fintech, real
              estate, healthcare, delivery. Filter it if you're only here for one kind.
            </p>
          </div>
        </Reveal>

        {/* Filter pills */}
        <div
          role="tablist"
          aria-label="Filter case studies"
          className="mb-10 flex flex-wrap items-center gap-2"
        >
          {filters.map((f) => {
            const active = filter === f;
            const count =
              f === "All"
                ? work.length
                : f === "Web"
                ? work.filter((p) => p.kind === "web").length
                : f === "Mobile"
                ? work.filter((p) => p.kind === "mobile").length
                : work.filter((p) => p.tags.includes("Case Study")).length;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f)}
                className={`tap-44 group inline-flex items-center gap-2 h-9 px-4 rounded-full border text-[13px] font-medium tracking-[0.01em] transition-all duration-200 ease-out ${
                  active
                    ? "bg-foreground text-background border-foreground shadow-sm"
                    : "bg-background text-foreground/70 border-border hover:border-foreground/40 hover:text-foreground hover:-translate-y-0.5"
                }`}
              >
                {f}
                <span
                  className={`text-[11px] rounded-full px-1.5 py-px transition-colors ${
                    active ? "bg-background/15 text-background" : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={filter}
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.div
                key={p.title}
                variants={staggerItem}
                layout
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <WorkCard p={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="mt-16 text-center text-sm text-muted-foreground">
            No projects in this category yet.
          </p>
        )}

        {filtered.length > 6 && (
          <div className="mt-20 flex justify-center">
            <Link
              to="/work"
              className="group inline-flex items-center gap-2 h-10 pl-6 pr-5 rounded-full bg-foreground text-background text-sm font-medium tracking-[0.01em] transition-all duration-200 ease-out hover:bg-accent hover:text-accent-foreground hover:-translate-y-0.5"
            >
              See all case studies
              <svg
                className="w-[18px] h-[18px] transition-transform duration-200 group-hover:translate-x-0.5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M16.01 11H4v2h12.01v3L20 12l-3.99-4z" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
