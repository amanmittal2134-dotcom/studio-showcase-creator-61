CREATE TABLE public.page_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  path text NOT NULL,
  source text NOT NULL DEFAULT 'Direct',
  country text,
  device text NOT NULL DEFAULT 'Desktop',
  session_id text
);
GRANT ALL ON public.page_views TO service_role;
ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;
CREATE INDEX page_views_created_at_idx ON public.page_views (created_at DESC);