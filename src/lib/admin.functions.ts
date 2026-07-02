import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader, setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";

// Ad-hoc in-memory per-IP rate limiter for admin login.
// Note: state is per Worker isolate, not global — best-effort brute-force slowdown.
const LOGIN_MAX_ATTEMPTS = 5;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function getClientIp(): string {
  const cf = getRequestHeader("cf-connecting-ip");
  if (cf) return cf;
  const xff = getRequestHeader("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  const real = getRequestHeader("x-real-ip");
  return real ?? "unknown";
}

function checkLoginRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt < now) {
    loginAttempts.set(ip, { count: 0, resetAt: now + LOGIN_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (entry.count >= LOGIN_MAX_ATTEMPTS) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { allowed: true, retryAfterSec: 0 };
}

function recordFailedLogin(ip: string) {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt < now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearLoginAttempts(ip: string) {
  loginAttempts.delete(ip);
}

export const adminLogin = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      email: z.string().email().max(255),
      password: z.string().min(1).max(200),
    }),
  )
  .handler(async ({ data }) => {
    const ip = getClientIp();
    const rl = checkLoginRateLimit(ip);
    if (!rl.allowed) {
      throw new Error(
        `Too many login attempts. Try again in ${Math.ceil(rl.retryAfterSec / 60)} minute(s).`,
      );
    }
    const {
      verifyAdminCredentials,
      issueSessionToken,
      buildSessionCookie,
    } = await import("./admin.server");
    if (!verifyAdminCredentials(data.email, data.password)) {
      recordFailedLogin(ip);
      throw new Error("Invalid email or password");
    }
    clearLoginAttempts(ip);
    const token = issueSessionToken();
    setResponseHeader("Set-Cookie", buildSessionCookie(token));
    return { ok: true };
  });


export const adminLogout = createServerFn({ method: "POST" }).handler(async () => {
  const { buildClearSessionCookie } = await import("./admin.server");
  setResponseHeader("Set-Cookie", buildClearSessionCookie());
  return { ok: true };
});

// One-time helper: verify the current password, then return a scrypt hash
// string to paste into the ADMIN_PASSWORD_HASH secret. Gated by admin session.
export const generateAdminPasswordHash = createServerFn({ method: "POST" })
  .inputValidator(z.object({ password: z.string().min(1).max(200) }))
  .handler(async ({ data }) => {
    const { getSessionCookieFromHeader, verifySessionToken, verifyAdminCredentials, hashPassword } =
      await import("./admin.server");
    const token = getSessionCookieFromHeader(getRequestHeader("cookie"));
    if (!verifySessionToken(token)) throw new Error("Unauthorized");
    const email = process.env.ADMIN_EMAIL ?? "";
    if (!verifyAdminCredentials(email, data.password)) {
      throw new Error("Password does not match current admin password");
    }
    return { hash: hashPassword(data.password) };
  });

async function requireSession() {
  const { getSessionCookieFromHeader, verifySessionToken } = await import(
    "./admin.server"
  );
  const token = getSessionCookieFromHeader(getRequestHeader("cookie"));
  if (!verifySessionToken(token)) throw new Error("Unauthorized");
}

async function hasValidSession(): Promise<boolean> {
  const { getSessionCookieFromHeader, verifySessionToken } = await import(
    "./admin.server"
  );
  return verifySessionToken(
    getSessionCookieFromHeader(getRequestHeader("cookie")),
  );
}

export const adminMe = createServerFn({ method: "POST" }).handler(async () => {
  try {
    await requireSession();
    return { authenticated: true };
  } catch {
    return { authenticated: false };
  }
});

export const getContactMessages = createServerFn({ method: "POST" }).handler(
  async () => {
    if (!(await hasValidSession())) return { messages: [], authenticated: false };
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const { data: rows, error } = await supabaseAdmin
      .from("contact_messages")
      .select("id, name, email, description, created_at, read_at")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) throw new Error(error.message);
    return { messages: rows ?? [], authenticated: true };
  },
);

export const markMessageRead = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data }) => {
    await requireSession();
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const { error } = await supabaseAdmin
      .from("contact_messages")
      .update({ read_at: new Date().toISOString() })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteMessage = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data }) => {
    await requireSession();
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const { error } = await supabaseAdmin
      .from("contact_messages")
      .delete()
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const getResumeDownloads = createServerFn({ method: "POST" }).handler(
  async () => {
    if (!(await hasValidSession()))
      return { downloads: [], total: 0, authenticated: false };
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const { data: rows, error } = await supabaseAdmin
      .from("resume_downloads")
      .select("id, location, page_path, user_agent, referrer, created_at")
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) throw new Error(error.message);
    const { count } = await supabaseAdmin
      .from("resume_downloads")
      .select("*", { count: "exact", head: true });
    return {
      downloads: rows ?? [],
      total: count ?? rows?.length ?? 0,
      authenticated: true,
    };
  },
);

