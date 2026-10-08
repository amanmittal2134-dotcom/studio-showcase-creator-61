DROP POLICY IF EXISTS "Public can read case study stats" ON public.case_study_stats;
REVOKE SELECT ON public.case_study_stats FROM anon, authenticated;

DROP FUNCTION IF EXISTS public.increment_case_study_view(text);
DROP FUNCTION IF EXISTS public.toggle_case_study_like(text, boolean);

CREATE FUNCTION public.increment_case_study_view(_slug text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF _slug IS NULL OR length(_slug) = 0 OR length(_slug) > 100 THEN
    RAISE EXCEPTION 'invalid slug';
  END IF;
  INSERT INTO public.case_study_stats (slug, views) VALUES (_slug, 1)
  ON CONFLICT (slug) DO UPDATE SET views = public.case_study_stats.views + 1, updated_at = now();
END; $$;

CREATE FUNCTION public.toggle_case_study_like(_slug text, _liked boolean)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE delta integer;
BEGIN
  IF _slug IS NULL OR length(_slug) = 0 OR length(_slug) > 100 THEN
    RAISE EXCEPTION 'invalid slug';
  END IF;
  delta := CASE WHEN _liked THEN 1 ELSE -1 END;
  INSERT INTO public.case_study_stats (slug, likes) VALUES (_slug, GREATEST(delta, 0))
  ON CONFLICT (slug) DO UPDATE SET likes = GREATEST(public.case_study_stats.likes + delta, 0), updated_at = now();
END; $$;

GRANT EXECUTE ON FUNCTION public.increment_case_study_view(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.toggle_case_study_like(text, boolean) TO anon, authenticated;