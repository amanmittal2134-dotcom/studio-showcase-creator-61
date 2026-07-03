/**
 * CaseStudyStatsPanel — admin view of realtime likes/views per case study.
 *
 * Reads directly from `case_study_stats` (public SELECT policy) and
 * subscribes to postgres_changes so the table updates live as visitors
 * like or open case studies.
 */
import { useEffect, useMemo, useState } from "react";
import { Eye, Heart } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SectionErrorBoundary } from "@/components/SectionErrorBoundary";

type Row = {
  slug: string;
  likes: number;
  views: number;
  updated_at: string;
};

type SortKey = "likes" | "views" | "updated";

function CaseStudyStatsPanelInner() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sort, setSort] = useState<SortKey>("views");

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { data, error } = await supabase
        .from("case_study_stats")
        .select("slug, likes, views, updated_at")
        .order("views", { ascending: false });
      if (cancelled) return;
      if (error) setError(error.message);
      else setRows((data ?? []) as Row[]);
    })();

    const channel = supabase
      .channel("admin:case_study_stats")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "case_study_stats" },
        (payload) => {
          const next = (payload.new ?? payload.old) as Row | null;
          if (!next) return;
          setRows((prev) => {
            const list = prev ? [...prev] : [];
            const idx = list.findIndex((r) => r.slug === next.slug);
            if (idx === -1) list.push(next);
            else list[idx] = { ...list[idx], ...next };
            return list;
          });
        },
      )
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, []);

  const sorted = useMemo(() => {
    if (!rows) return null;
    const copy = [...rows];
    copy.sort((a, b) => {
      if (sort === "likes") return b.likes - a.likes;
      if (sort === "updated")
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      return b.views - a.views;
    });
    return copy;
  }, [rows, sort]);

  const totals = useMemo(() => {
    if (!rows) return { likes: 0, views: 0 };
    return rows.reduce(
      (acc, r) => ({ likes: acc.likes + r.likes, views: acc.views + r.views }),
      { likes: 0, views: 0 },
    );
  }, [rows]);

  return (
    <section className="mb-10 rounded-3xl border border-border bg-card p-6 md:p-8">
      <header className="flex items-start justify-between gap-4 flex-wrap mb-6">
        <div>
          <h2 className="text-xl md:text-2xl font-medium tracking-tight">
            Case study engagement
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Live likes and views across all /work case studies.
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Eye className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums text-foreground font-medium">
              {totals.views.toLocaleString()}
            </span>
            views
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Heart className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums text-foreground font-medium">
              {totals.likes.toLocaleString()}
            </span>
            likes
          </span>
        </div>
      </header>

      <div className="flex items-center gap-2 mb-4 text-xs">
        <span className="text-muted-foreground">Sort by:</span>
        {(["views", "likes", "updated"] as SortKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setSort(key)}
            className={`px-3 h-7 rounded-full border transition-colors ${
              sort === key
                ? "bg-foreground text-background border-foreground"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {key === "updated" ? "Recently active" : key}
          </button>
        ))}
      </div>

      {error && (
        <p className="text-sm text-destructive">Couldn't load stats: {error}</p>
      )}

      {!error && !sorted && (
        <p className="text-sm text-muted-foreground">Loading…</p>
      )}

      {sorted && sorted.length === 0 && (
        <p className="text-sm text-muted-foreground">No case study stats yet.</p>
      )}

      {sorted && sorted.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs uppercase tracking-wider text-muted-foreground">
              <tr className="border-b border-border">
                <th className="text-left py-2 pr-4 font-medium">Case study</th>
                <th className="text-right py-2 px-4 font-medium">Views</th>
                <th className="text-right py-2 px-4 font-medium">Likes</th>
                <th className="text-right py-2 pl-4 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((r) => (
                <tr
                  key={r.slug}
                  className="border-b border-border/50 last:border-none"
                >
                  <td className="py-2.5 pr-4">
                    <a
                      href={`/work/${r.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium hover:text-accent transition-colors"
                    >
                      /work/{r.slug}
                    </a>
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums">
                    {r.views.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums">
                    {r.likes.toLocaleString()}
                  </td>
                  <td className="py-2.5 pl-4 text-right text-muted-foreground text-xs tabular-nums">
                    {new Date(r.updated_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export function CaseStudyStatsPanel() {
  return (
    <SectionErrorBoundary label="case study stats">
      <CaseStudyStatsPanelInner />
    </SectionErrorBoundary>
  );
}
