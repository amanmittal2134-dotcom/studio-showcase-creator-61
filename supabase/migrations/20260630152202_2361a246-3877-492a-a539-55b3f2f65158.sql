CREATE TABLE public.resume_downloads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  location text NOT NULL DEFAULT 'unknown',
  page_path text,
  user_agent text,
  referrer text,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.resume_downloads TO anon, authenticated;
GRANT ALL ON public.resume_downloads TO service_role;

ALTER TABLE public.resume_downloads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can record a resume download"
  ON public.resume_downloads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(coalesce(location, '')) <= 50
    AND length(coalesce(page_path, '')) <= 500
    AND length(coalesce(user_agent, '')) <= 500
    AND length(coalesce(referrer, '')) <= 500
  );

CREATE POLICY "No public read of resume downloads"
  ON public.resume_downloads
  AS RESTRICTIVE
  FOR SELECT
  TO anon, authenticated
  USING (false);

CREATE INDEX resume_downloads_created_at_idx ON public.resume_downloads (created_at DESC);