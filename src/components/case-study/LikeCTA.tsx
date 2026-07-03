/**
 * LikeCTA — prominent end-of-case-study like block.
 *
 * Sits at the bottom of every case study so readers who enjoyed the story
 * can react without scrolling back up to the TopBar. Reuses the same
 * `case_study_stats` row + realtime subscription as `CaseStudyStats`, so
 * the heart state stays in sync with the TopBar counter.
 */
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SPACING } from "@/lib/design-tokens";
import { cn } from "@/lib/utils";

type Stats = { likes: number; views: number };

export function LikeCTA({ slug, name }: { slug: string; name: string }) {
  const [stats, setStats] = useState<Stats>({ likes: 0, views: 0 });
  const [liked, setLiked] = useState(false);
  const [pending, setPending] = useState(false);
  const [burst, setBurst] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setLiked(window.localStorage.getItem(`liked:${slug}`) === "1");
  }, [slug]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data } = await supabase
        .from("case_study_stats")
        .select("likes, views")
        .eq("slug", slug)
        .maybeSingle();
      if (!cancelled && data) setStats({ likes: data.likes, views: data.views });
    })();

    const channel = supabase
      .channel(`case_study_stats_cta:${slug}`)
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
    if (next) {
      setBurst(true);
      window.setTimeout(() => setBurst(false), 500);
    }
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
    <section className={`${SPACING.containerWide} ${SPACING.gutterX} py-20 md:py-28`}>
      <div className="mx-auto max-w-2xl text-center rounded-3xl border border-border/60 bg-card/40 backdrop-blur-sm px-6 py-12 md:px-10 md:py-14">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">
          Enjoyed this case study?
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
          Show some love for {name}
        </h2>
        <div className="flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={onToggleLike}
            aria-pressed={liked}
            aria-label={liked ? `Unlike ${name} case study` : `Like ${name} case study`}
            className={cn(
              "group relative inline-flex items-center gap-2 h-12 px-6 rounded-full border text-sm font-medium transition-all",
              "hover:scale-[1.03] active:scale-[0.98]",
              liked
                ? "bg-accent/15 border-accent/50 text-accent"
                : "bg-background border-border text-foreground hover:border-accent/40",
            )}
          >
            <Heart
              className={cn(
                "w-5 h-5 transition-transform",
                liked && "fill-current",
                burst && "scale-125",
              )}
              aria-hidden="true"
            />
            <span className="tabular-nums">
              {liked ? "Liked" : "Like this case study"} · {stats.likes}
            </span>
          </button>
          <p className="text-xs text-muted-foreground">
            {stats.views.toLocaleString()} people have read this story
          </p>
        </div>
      </div>
    </section>
  );
}
