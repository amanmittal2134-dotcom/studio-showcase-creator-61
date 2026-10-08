/**
 * Shared like state for a case study slug.
 *
 * Both the TopBar heart (`CaseStudyStats`) and the end-of-page `LikeCTA`
 * mount for the same slug and must agree on whether the reader has liked it.
 * The flag lives in localStorage (`liked:{slug}`) and toggles are broadcast
 * via a window CustomEvent. Counts are admin-only and never read here.
 */
import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const EVENT = "case-study-like-changed";

type LikeChangedDetail = { slug: string; liked: boolean };

function readLiked(slug: string) {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(`liked:${slug}`) === "1";
}

export function useCaseStudyLike(slug: string) {
  const [liked, setLiked] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    setLiked(readLiked(slug));
  }, [slug]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<LikeChangedDetail>).detail;
      if (!detail || detail.slug !== slug) return;
      setLiked(detail.liked);
    };
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, [slug]);

  const toggle = useCallback(async () => {
    if (pending) return;
    setPending(true);
    const next = !liked;
    setLiked(next);
    if (typeof window !== "undefined") {
      if (next) window.localStorage.setItem(`liked:${slug}`, "1");
      else window.localStorage.removeItem(`liked:${slug}`);
      window.dispatchEvent(
        new CustomEvent<LikeChangedDetail>(EVENT, { detail: { slug, liked: next } }),
      );
    }
    await supabase.rpc("toggle_case_study_like", { _slug: slug, _liked: next });
    setPending(false);
  }, [liked, pending, slug]);

  return { liked, pending, toggle };
}
