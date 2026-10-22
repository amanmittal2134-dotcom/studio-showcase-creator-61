import { createStart, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";
// Local replacement for the generated auth-attacher that lazy-imports the
// Supabase client so the ~500 KiB @supabase/* payload no longer lands in
// the initial client bundle for every route (see attach-supabase-auth.ts).
import { attachSupabaseAuth } from "@/lib/attach-supabase-auth";

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

const ipProtectionMiddleware = createMiddleware().server(async ({ next, request }) => {
  const { checkIpProtection } = await import("./lib/ip-protection.server");
  const denied = await checkIpProtection(request);
  if (denied) return denied;
  return next();
});

export const startInstance = createStart(() => ({
  functionMiddleware: [attachSupabaseAuth],
  requestMiddleware: [errorMiddleware, ipProtectionMiddleware],
}));
