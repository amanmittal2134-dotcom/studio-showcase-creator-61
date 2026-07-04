/**
 * Shared like state for a case study slug.
 *
 * Both the sticky TopBar heart (`CaseStudyStats`) and the end-of-page
 * `LikeCTA` mount for the same slug. They must agree on:
 *  - whether the current reader has liked this case study
 *  - the current like/view counts
 *
 * We keep the `liked` flag in localStorage (`liked:{slug}`) and broadcast
 * every toggle over a `BroadcastChannel`-shaped `window` CustomEvent so
 * sibling components in the same tab stay in sync without a shared store.
 * The numeric counts come from the `case_study_stats` realtime channel
 * (owned by whichever component subscribes) plus the RPC response.
 *
 * Only ONE component per slug should call `toggle()` at a time; the hook
 * guards its own `pending` state, and the broadcast lets the other mounted
 * instance flip its heart without firing a second RPC.
 */
import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type LikeStats = { likes: number; views: number };

const EVENT = "case-study-like-changed";

type LikeChangedDetail = { slug: string; liked: boolean; stats?: LikeStats };

function readLiked(slug: string) {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(`liked:${slug}`) === "1";
}

export function useCaseStudyLike(slug: string) {
  const [liked, setLiked] = useState(false);
  const [stats, setStats] = useState<LikeStats>({ likes: 0, views: 0 });
  const [pending, setPending] = useState(false);

  // Hydrate liked from localStorage
  useEffect(() => {
    setLiked(readLiked(slug));
  }, [slug]);

  // Cross-component sync in the same tab
  useEffect(() => {
    if (typeof window === "undefined") return;
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<LikeChangedDetail>).detail;
      if (!detail || detail.slug !== slug) return;
      setLiked(detail.liked);
      if (detail.stats) setStats(detail.stats);
    };
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, [slug]);

  const toggle = useCallback(async () => {
    if (pending) return;
    setPending(true);
    const next = !liked;
    const optimisticStats: LikeStats = {
      ...stats,
      likes: Math.max(0, stats.likes + (next ? 1 : -1)),
    };
    setLiked(next);
    setStats(optimisticStats);
    if (typeof window !== "undefined") {
      if (next) window.localStorage.setItem(`liked:${slug}`, "1");
      else window.localStorage.removeItem(`liked:${slug}`);
      window.dispatchEvent(
        new CustomEvent<LikeChangedDetail>(EVENT, {
          detail: { slug, liked: next, stats: optimisticStats },
        }),
      );
    }
    const { data, error } = await supabase.rpc("toggle_case_study_like", {
      _slug: slug,
      _liked: next,
    });
    if (!error && data) {
      const confirmed: LikeStats = { likes: data.likes, views: data.views };
      setStats(confirmed);
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent<LikeChangedDetail>(EVENT, {
            detail: { slug, liked: next, stats: confirmed },
          }),
        );
      }
    }
    setPending(false);
  }, [liked, pending, slug, stats]);

  return { liked, stats, setStats, pending, toggle };
}
