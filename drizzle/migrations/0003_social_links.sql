CREATE TABLE public.social_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  handle text,
  url text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.social_links TO anon, authenticated;
GRANT ALL ON public.social_links TO service_role;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read social links" ON public.social_links FOR SELECT TO anon, authenticated USING (true);
INSERT INTO public.social_links (label, handle, url, sort_order) VALUES
('LinkedIn','aman-mittal','https://www.linkedin.com/in/aman-mittal-30867a360/',0),
('Instagram','@amanuxui','https://www.instagram.com/amanuxui',1);