CREATE TABLE public.admin_revoked_sessions (
  token_hash text PRIMARY KEY,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.admin_revoked_sessions TO service_role;
ALTER TABLE public.admin_revoked_sessions ENABLE ROW LEVEL SECURITY;