CREATE TABLE public.admin_activity_log (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  event text NOT NULL,
  ip text NOT NULL DEFAULT 'unknown',
  path text,
  email text,
  detail text
);

GRANT ALL ON public.admin_activity_log TO service_role;

ALTER TABLE public.admin_activity_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "No public access to admin activity log"
  ON public.admin_activity_log FOR SELECT
  TO anon, authenticated
  USING (false);

CREATE INDEX admin_activity_log_created_at_idx ON public.admin_activity_log (created_at DESC);