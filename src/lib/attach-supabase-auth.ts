import { createMiddleware } from "@tanstack/react-start";

/**
 * Local replacement for the generated `attachSupabaseAuth` middleware.
 *
 * The generated helper imports the Supabase client at module scope, which
 * pulls the full @supabase/{auth,realtime,storage,postgrest}-js payload
 * (~500 KiB uncompressed) into the initial client bundle for every route,
 * including the marketing home page that never talks to Supabase.
 *
 * Here we defer the import until a server function actually runs, so the
 * home / work / blog routes ship without any Supabase code. Admin and
 * case-study routes still get the bearer token attached on demand.
 */
export const attachSupabaseAuth = createMiddleware({ type: "function" }).client(
  async ({ next }) => {
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      return next({
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
    } catch {
      return next({ headers: {} });
    }
  },
);
