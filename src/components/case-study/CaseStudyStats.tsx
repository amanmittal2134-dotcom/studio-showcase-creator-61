/**
 * CaseStudyStats, realtime like & view counters shown in the case-study TopBar.
 *
 * Owns the realtime subscription and the view-increment for the slug.
 * The `liked` flag and toggle logic live in the shared `useCaseStudyLike`
 * hook so this heart stays in sync with the end-of-page `LikeCTA`.
 */
import { useEffect } from "react";
import { Eye, Heart } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import { useCaseStudyLike } from "@/lib/use-case-study-like";

const fmt = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(n >= 10_000 ? 0 : 1)}k` : String(n);

export function CaseStudyStats({ slug }: { slug: string }) {
  const { liked, stats, setStats, toggle } = useCaseStudyLike(slug);

  // Initial fetch + view increment + realtime subscription
  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { data } = await supabase
        .from("case_study_stats")
        .select("likes, views")
        .eq("slug", slug)
        .maybeSingle();
      if (!cancelled && data) setStats({ likes: data.likes, views: data.views });

      const key = `viewed:${slug}`;
      if (typeof window !== "undefined" && !window.sessionStorage.getItem(key)) {
        window.sessionStorage.setItem(key, "1");
        const { data: updated } = await supabase.rpc(
          "increment_case_study_view",
          { _slug: slug },
        );
        if (!cancelled && updated) {
          setStats({ likes: updated.likes, views: updated.views });
        }
      }
    })();

    const channel = supabase
      .channel(`case_study_stats:${slug}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "case_study_stats",
          filter: `slug=eq.${slug}`,
        },
        (payload) => {
          const row = (payload.new ?? payload.old) as
            | { likes: number; views: number }
            | null;
          if (row) setStats({ likes: row.likes, views: row.views });
        },
      )
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, [slug, setStats]);

  return (
    <div className="flex items-center gap-2">
      <span
        className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-muted/60 text-muted-foreground text-xs font-medium"
        aria-label={`${stats.views} views`}
        title={`${stats.views} views`}
      >
        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="tabular-nums">{fmt(stats.views)}</span>
      </span>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={liked}
        aria-label={liked ? "Unlike case study" : "Like case study"}
        className={cn(
          "inline-flex items-center gap-1.5 h-8 px-3 rounded-full border text-xs font-medium transition-colors",
          liked
            ? "bg-accent/15 border-accent/40 text-accent"
            : "bg-muted/60 border-transparent text-muted-foreground hover:text-foreground",
        )}
      >
        <Heart
          className={cn("w-3.5 h-3.5", liked && "fill-current")}
          aria-hidden="true"
        />
        <span>{fmt(stats.likes)}</span>
      </button>
    </div>
  );
}
