/**
 * CaseStudyStats — realtime like & view counters shown in the case-study TopBar.
 *
 * On mount:
 *  - Reads the current row for `slug` from `case_study_stats`.
 *  - Increments the view counter once per browser session (guarded by
 *    sessionStorage) via `increment_case_study_view` RPC.
 *  - Subscribes to postgres_changes on the row so counts update live for
 *    every visitor without a refresh.
 *
 * On like click:
 *  - Toggles a per-browser `liked:{slug}` flag in localStorage.
 *  - Calls `toggle_case_study_like` RPC which does +1 or -1.
 *  - Optimistically updates the local count; realtime confirms.
 */
import { useEffect, useState } from "react";
import { Eye, Heart } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

type Stats = { likes: number; views: number };

const fmt = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(n >= 10_000 ? 0 : 1)}k` : String(n);

export function CaseStudyStats({ slug }: { slug: string }) {
  const [stats, setStats] = useState<Stats>({ likes: 0, views: 0 });
  const [liked, setLiked] = useState(false);
  const [pending, setPending] = useState(false);

  // Hydrate liked state from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    setLiked(window.localStorage.getItem(`liked:${slug}`) === "1");
  }, [slug]);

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

      // View: once per browser session per slug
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
          const row = (payload.new ?? payload.old) as Stats | null;
          if (row) setStats({ likes: row.likes, views: row.views });
        },
      )
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, [slug]);

  const onToggleLike = async () => {
    if (pending) return;
    setPending(true);
    const next = !liked;
    setLiked(next);
    setStats((s) => ({ ...s, likes: Math.max(0, s.likes + (next ? 1 : -1)) }));
    if (typeof window !== "undefined") {
      if (next) window.localStorage.setItem(`liked:${slug}`, "1");
      else window.localStorage.removeItem(`liked:${slug}`);
    }
    const { data, error } = await supabase.rpc("toggle_case_study_like", {
      _slug: slug,
      _liked: next,
    });
    if (!error && data) setStats({ likes: data.likes, views: data.views });
    setPending(false);
  };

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
        onClick={onToggleLike}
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
