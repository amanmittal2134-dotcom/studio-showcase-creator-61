CREATE TABLE public.blocked_ips (
 ip inet PRIMARY KEY,
 reason text NOT NULL DEFAULT '',
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.blocked_ips TO service_role;
ALTER TABLE public.blocked_ips ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.ai_bot_sightings (
 ip inet NOT NULL,
 bot text NOT NULL,
 user_agent text NOT NULL,
 path text NOT NULL,
 first_seen timestamptz NOT NULL DEFAULT now(),
 last_seen timestamptz NOT NULL DEFAULT now(),
 requests integer NOT NULL DEFAULT 1,
 PRIMARY KEY (ip, bot)
);
GRANT ALL ON public.ai_bot_sightings TO service_role;
ALTER TABLE public.ai_bot_sightings ENABLE ROW LEVEL SECURITY;
CREATE INDEX ai_bot_sightings_last_seen_idx ON public.ai_bot_sightings (last_seen DESC);
CREATE OR REPLACE FUNCTION public.record_ai_bot_sighting(_ip inet, _bot text, _user_agent text, _path text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
 INSERT INTO public.ai_bot_sightings (ip, bot, user_agent, path)
 VALUES (_ip, left(_bot, 80), left(_user_agent, 500), left(_path, 500))
 ON CONFLICT (ip, bot) DO UPDATE SET last_seen = now(), requests = public.ai_bot_sightings.requests + 1, path = EXCLUDED.path, user_agent = EXCLUDED.user_agent;
 DELETE FROM public.ai_bot_sightings WHERE last_seen < now() - interval '30 days';
END;
$$;
REVOKE ALL ON FUNCTION public.record_ai_bot_sighting(inet, text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_ai_bot_sighting(inet, text, text, text) TO service_role;