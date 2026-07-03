
CREATE TABLE public.case_study_stats (
  slug text PRIMARY KEY,
  likes integer NOT NULL DEFAULT 0,
  views integer NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.case_study_stats TO anon, authenticated;
GRANT ALL ON public.case_study_stats TO service_role;

ALTER TABLE public.case_study_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read case study stats"
  ON public.case_study_stats
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Realtime: broadcast row changes
ALTER TABLE public.case_study_stats REPLICA IDENTITY FULL;
ALTER PUBLICATION supabase_realtime ADD TABLE public.case_study_stats;

-- Increment view count (upsert + increment)
CREATE OR REPLACE FUNCTION public.increment_case_study_view(_slug text)
RETURNS public.case_study_stats
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  result public.case_study_stats;
BEGIN
  IF _slug IS NULL OR length(_slug) = 0 OR length(_slug) > 100 THEN
    RAISE EXCEPTION 'invalid slug';
  END IF;
  INSERT INTO public.case_study_stats (slug, views)
    VALUES (_slug, 1)
    ON CONFLICT (slug)
    DO UPDATE SET views = public.case_study_stats.views + 1,
                  updated_at = now()
    RETURNING * INTO result;
  RETURN result;
END;
$$;

-- Toggle like (+1 or -1 based on `_liked`)
CREATE OR REPLACE FUNCTION public.toggle_case_study_like(_slug text, _liked boolean)
RETURNS public.case_study_stats
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  result public.case_study_stats;
  delta integer;
BEGIN
  IF _slug IS NULL OR length(_slug) = 0 OR length(_slug) > 100 THEN
    RAISE EXCEPTION 'invalid slug';
  END IF;
  delta := CASE WHEN _liked THEN 1 ELSE -1 END;
  INSERT INTO public.case_study_stats (slug, likes)
    VALUES (_slug, GREATEST(delta, 0))
    ON CONFLICT (slug)
    DO UPDATE SET likes = GREATEST(public.case_study_stats.likes + delta, 0),
                  updated_at = now()
    RETURNING * INTO result;
  RETURN result;
END;
$$;

GRANT EXECUTE ON FUNCTION public.increment_case_study_view(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.toggle_case_study_like(text, boolean) TO anon, authenticated;
