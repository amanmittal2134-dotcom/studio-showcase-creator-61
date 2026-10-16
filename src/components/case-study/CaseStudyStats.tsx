/**
 * CaseStudyStats, TopBar like button + view recording.
 *
 * Records one view per session. Counts are admin-only, so visitors only
 * see the heart toggle (shared with `LikeCTA` via `useCaseStudyLike`).
 */
import { useEffect } from "react";
import { Heart } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import { useCaseStudyLike } from "@/lib/use-case-study-like";

export function CaseStudyStats({ slug }: { slug: string }) {
  const { liked, toggle } = useCaseStudyLike(slug);

  useEffect(() => {
    const key = `viewed:${slug}`;
    if (typeof window === "undefined" || window.sessionStorage.getItem(key)) return;
    window.sessionStorage.setItem(key, "1");
    void supabase.rpc("increment_case_study_view", { _slug: slug });
  }, [slug]);

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={toggle}
        aria-pressed={liked}
        aria-label={liked ? "Unlike case study" : "Like case study"}
        className={cn(
          "tap-44 inline-flex items-center gap-1.5 h-8 px-3 rounded-full border text-xs font-medium transition-colors",
          liked
            ? "bg-accent/15 border-accent/40 text-accent"
            : "bg-muted/60 border-transparent text-muted-foreground hover:text-foreground",
        )}
      >
        <Heart className={cn("w-3.5 h-3.5", liked && "fill-current")} aria-hidden="true" />
        <span>{liked ? "Liked" : "Like"}</span>
      </button>
    </div>
  );
}
