import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { work } from "@/components/portfolio/work-data";

export const Route = createFileRoute("/qa/hero-parallax")({
  head: () => ({
    meta: [
      { title: "QA — Hero Parallax Checklist" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: QAHeroParallax,
});

const CHECKS = [
  "Hero image is fully opaque (no white/blurry wash)",
  "Parallax translates up smoothly on scroll",
  "No layout shift on initial mount",
  "Subsequent sections fade/reveal cleanly",
  "Get in touch button present & links to contact",
  "Hover lift works on figures/images",
  "No console errors on this route",
];

const studies = work.filter((w) => w.internal && w.href);

function QAHeroParallax() {
  const [idx, setIdx] = useState(0);
  const [checked, setChecked] = useState<Record<string, Set<number>>>({});
  const current = studies[idx];

  const slug = current.href!;
  const done = checked[slug] ?? new Set<number>();

  const toggle = (i: number) => {
    setChecked((prev) => {
      const next = { ...prev };
      const set = new Set(next[slug] ?? []);
      if (set.has(i)) set.delete(i);
      else set.add(i);
      next[slug] = set;
      return next;
    });
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-3 flex flex-wrap items-center gap-3">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            QA · Hero Parallax
          </span>
          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={() => setIdx((i) => (i - 1 + studies.length) % studies.length)}
              className="h-8 px-3 rounded-full border border-border text-xs font-medium hover:-translate-y-0.5 transition-transform"
            >
              ← Prev
            </button>
            <select
              value={idx}
              onChange={(e) => setIdx(Number(e.target.value))}
              className="h-8 px-3 rounded-full border border-border bg-background text-xs font-medium"
            >
              {studies.map((s, i) => (
                <option key={s.href} value={i}>
                  {s.title}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setIdx((i) => (i + 1) % studies.length)}
              className="h-8 px-3 rounded-full border border-border text-xs font-medium hover:-translate-y-0.5 transition-transform"
            >
              Next →
            </button>
            <Link
              to={current.href!}
              className="h-8 px-3 inline-flex items-center rounded-full bg-foreground text-background text-xs font-medium"
            >
              Open full page
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div
          data-no-reveal
          className="relative rounded-2xl overflow-hidden border border-border bg-card"
          style={{ height: "78vh" }}
        >
          <iframe
            key={slug}
            src={slug}
            title={current.title}
            className="absolute inset-0 w-full h-full"
          />
        </div>

        <aside className="rounded-2xl border border-border bg-card p-5">
          <h2 className="text-lg font-medium tracking-tight mb-1">{current.title}</h2>
          <p className="text-xs text-muted-foreground mb-4">
            {idx + 1} of {studies.length} · {done.size}/{CHECKS.length} checked
          </p>
          <ul className="space-y-2">
            {CHECKS.map((c, i) => (
              <li key={c}>
                <label className="flex items-start gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={done.has(i)}
                    onChange={() => toggle(i)}
                    className="mt-1"
                  />
                  <span className={done.has(i) ? "line-through text-muted-foreground" : ""}>
                    {c}
                  </span>
                </label>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() =>
              setChecked((prev) => {
                const next = { ...prev };
                delete next[slug];
                return next;
              })
            }
            className="mt-4 text-xs text-muted-foreground hover:text-foreground underline"
          >
            Reset this page
          </button>
        </aside>
      </div>
    </main>
  );
}
