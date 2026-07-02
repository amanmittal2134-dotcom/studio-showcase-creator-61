import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader, setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import type { AdminActivityEntry } from "./admin-activity.server";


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
    const { recordAdminActivity } = await import("./admin-activity.server");
    const rl = checkLoginRateLimit(ip);
    if (!rl.allowed) {
      recordAdminActivity({
        event: "login_rate_limited",
        ip,
        email: data.email,
        detail: `retryAfterSec=${rl.retryAfterSec}`,
      });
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
      recordAdminActivity({ event: "login_failed", ip, email: data.email });
      throw new Error("Invalid email or password");
    }
    clearLoginAttempts(ip);
    const token = issueSessionToken();
    setResponseHeader("Set-Cookie", buildSessionCookie(token));
    recordAdminActivity({ event: "login_success", ip, email: data.email });
    return { ok: true };
  });


export const adminLogout = createServerFn({ method: "POST" }).handler(async () => {
  const { buildClearSessionCookie } = await import("./admin.server");
  const { recordAdminActivity } = await import("./admin-activity.server");
  setResponseHeader("Set-Cookie", buildClearSessionCookie());
  recordAdminActivity({ event: "logout", ip: getClientIp() });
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
    if (!verifySessionToken(token)) {
      const { recordAdminActivity } = await import("./admin-activity.server");
      recordAdminActivity({
        event: "forbidden",
        ip: getClientIp(),
        path: "generateAdminPasswordHash",
        detail: token ? "invalid_or_expired_token" : "no_cookie",
      });
      throw new Error("Unauthorized");
    }

    const email = process.env.ADMIN_EMAIL ?? "";
    if (!verifyAdminCredentials(email, data.password)) {
      throw new Error("Password does not match current admin password");
    }
    return { hash: hashPassword(data.password) };
  });

async function requireSession(path?: string) {
  const { getSessionCookieFromHeader, verifySessionToken } = await import(
    "./admin.server"
  );
  const token = getSessionCookieFromHeader(getRequestHeader("cookie"));
  if (!verifySessionToken(token)) {
    const { recordAdminActivity } = await import("./admin-activity.server");
    recordAdminActivity({
      event: "forbidden",
      ip: getClientIp(),
      path: path ?? null,
      detail: token ? "invalid_or_expired_token" : "no_cookie",
    });
    throw new Error("Unauthorized");
  }
}

async function hasValidSession(): Promise<boolean> {
  const { getSessionCookieFromHeader, verifySessionToken } = await import(
    "./admin.server"
  );
  return verifySessionToken(
    getSessionCookieFromHeader(getRequestHeader("cookie")),
  );
}


/**
 * Standard shape for admin read-only server functions.
 * `authenticated:false` means the session cookie was missing/expired; `data`
 * is the typed empty result so callers never need to null-check the payload.
 */
export type AdminReadErrorCode =
  | "SESSION_MISSING"
  | "SESSION_EXPIRED"
  | "INTERNAL_ERROR";

export type AdminReadResult<T> =
  | { authenticated: true; errorCode: null; data: T }
  | { authenticated: false; errorCode: AdminReadErrorCode; data: T };

function unauthenticated<T>(
  empty: T,
  errorCode: AdminReadErrorCode,
): AdminReadResult<T> {
  return { authenticated: false, errorCode, data: empty };
}

function ok<T>(data: T): AdminReadResult<T> {
  return { authenticated: true, errorCode: null, data };
}

export const adminMe = createServerFn({ method: "POST" }).handler(async () => {
  const authenticated = await hasValidSession();
  return {
    authenticated,
    errorCode: authenticated ? null : ("SESSION_MISSING" as const),
  };
});

export type ContactMessagesData = {
  messages: Array<{
    id: string;
    name: string;
    email: string;
    description: string;
    created_at: string;
    read_at: string | null;
  }>;
};

const EMPTY_CONTACT_MESSAGES: ContactMessagesData = { messages: [] };

export const getContactMessages = createServerFn({ method: "POST" }).handler(
  async (): Promise<AdminReadResult<ContactMessagesData>> => {
    const cookie = getRequestHeader("cookie");
    const { recordAdminActivity } = await import("./admin-activity.server");
    if (!cookie) {
      recordAdminActivity({ event: "session_missing", ip: getClientIp(), path: "getContactMessages" });
      return unauthenticated(EMPTY_CONTACT_MESSAGES, "SESSION_MISSING");
    }
    if (!(await hasValidSession())) {
      recordAdminActivity({ event: "session_expired", ip: getClientIp(), path: "getContactMessages" });
      return unauthenticated(EMPTY_CONTACT_MESSAGES, "SESSION_EXPIRED");
    }
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const { data: rows, error } = await supabaseAdmin
      .from("contact_messages")
      .select("id, name, email, description, created_at, read_at")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) throw new Error(error.message);
    return ok({ messages: (rows ?? []) as ContactMessagesData["messages"] });
  },
);


export const markMessageRead = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data }) => {
    await requireSession("markMessageRead");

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
    await requireSession("deleteMessage");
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

export type ResumeDownloadsData = {
  downloads: Array<{
    id: string;
    location: string;
    page_path: string | null;
    user_agent: string | null;
    referrer: string | null;
    created_at: string;
  }>;
  total: number;
  page: number;
  pageSize: number;
};

const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 100;

const EMPTY_RESUME_DOWNLOADS: ResumeDownloadsData = {
  downloads: [],
  total: 0,
  page: 1,
  pageSize: DEFAULT_PAGE_SIZE,
};

export type ResumeDownloadsSort = "newest" | "oldest";

const dateRangeSchema = z
  .object({
    from: z.string().datetime().optional(),
    to: z.string().datetime().optional(),
  })
  .refine(
    (v) => !v.from || !v.to || new Date(v.from).getTime() <= new Date(v.to).getTime(),
    { message: "`from` must be before `to`" },
  );

export const getResumeDownloads = createServerFn({ method: "POST" })
  .inputValidator(
    z
      .object({
        page: z.number().int().min(1).optional(),
        pageSize: z.number().int().min(1).max(MAX_PAGE_SIZE).optional(),
        sort: z.enum(["newest", "oldest"]).optional(),
        from: z.string().datetime().optional(),
        to: z.string().datetime().optional(),
        source: z.string().min(1).max(50).optional(),
      })
      .superRefine((v, ctx) => {
        const r = dateRangeSchema.safeParse({ from: v.from, to: v.to });
        if (!r.success) {
          for (const i of r.error.issues) ctx.addIssue(i);
        }
      })
      .optional(),
  )
  .handler(
    async ({ data }): Promise<AdminReadResult<ResumeDownloadsData>> => {
      const page = data?.page ?? 1;
      const pageSize = data?.pageSize ?? DEFAULT_PAGE_SIZE;
      const sort: ResumeDownloadsSort = data?.sort ?? "newest";
      const emptyForPage: ResumeDownloadsData = {
        ...EMPTY_RESUME_DOWNLOADS,
        page,
        pageSize,
      };
      const cookie = getRequestHeader("cookie");
      const { recordAdminActivity } = await import("./admin-activity.server");
      if (!cookie) {
        recordAdminActivity({ event: "session_missing", ip: getClientIp(), path: "getResumeDownloads" });
        return unauthenticated(emptyForPage, "SESSION_MISSING");
      }
      if (!(await hasValidSession())) {
        recordAdminActivity({ event: "session_expired", ip: getClientIp(), path: "getResumeDownloads" });
        return unauthenticated(emptyForPage, "SESSION_EXPIRED");
      }

      const from = (page - 1) * pageSize;
      const to = from + pageSize - 1;

      const { supabaseAdmin } = await import(
        "@/integrations/supabase/client.server"
      );
      let query = supabaseAdmin
        .from("resume_downloads")
        .select("id, location, page_path, user_agent, referrer, created_at", {
          count: "exact",
        });
      if (data?.from) query = query.gte("created_at", data.from);
      if (data?.to) query = query.lte("created_at", data.to);
      if (data?.source) query = query.eq("location", data.source);
      const { data: rows, error, count } = await query
        .order("created_at", { ascending: sort === "oldest" })
        .range(from, to);
      if (error) throw new Error(error.message);
      return ok({
        downloads: (rows ?? []) as ResumeDownloadsData["downloads"],
        total: count ?? rows?.length ?? 0,
        page,
        pageSize,
      });
    },
  );


export type AdminActivityData = { entries: AdminActivityEntry[] };
const EMPTY_ADMIN_ACTIVITY: AdminActivityData = { entries: [] };

export const getAdminActivityLog = createServerFn({ method: "POST" }).handler(
  async (): Promise<AdminReadResult<AdminActivityData>> => {
    const { recordAdminActivity, readAdminActivity } = await import(
      "./admin-activity.server"
    );
    const cookie = getRequestHeader("cookie");
    if (!cookie) {
      recordAdminActivity({ event: "session_missing", ip: getClientIp(), path: "getAdminActivityLog" });
      return unauthenticated(EMPTY_ADMIN_ACTIVITY, "SESSION_MISSING");
    }
    if (!(await hasValidSession())) {
      recordAdminActivity({ event: "session_expired", ip: getClientIp(), path: "getAdminActivityLog" });
      return unauthenticated(EMPTY_ADMIN_ACTIVITY, "SESSION_EXPIRED");
    }
    return ok({ entries: readAdminActivity() });
  },
);

function csvEscape(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return "";
  const s = String(value);
  // Neutralize spreadsheet formula-trigger characters (=, +, -, @, tab, CR)
  // by prefixing with a single quote so Excel/Sheets treats the cell as text.
  const neutralized = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  if (/[",\n\r]/.test(neutralized)) return `"${neutralized.replace(/"/g, '""')}"`;
  return neutralized;
}

export const getResumeDownloadSources = createServerFn({ method: "POST" }).handler(
  async (): Promise<AdminReadResult<{ sources: string[] }>> => {
    const empty = { sources: [] };
    const cookie = getRequestHeader("cookie");
    const { recordAdminActivity } = await import("./admin-activity.server");
    if (!cookie) {
      recordAdminActivity({ event: "session_missing", ip: getClientIp(), path: "getResumeDownloadSources" });
      return unauthenticated(empty, "SESSION_MISSING");
    }
    if (!(await hasValidSession())) {
      recordAdminActivity({ event: "session_expired", ip: getClientIp(), path: "getResumeDownloadSources" });
      return unauthenticated(empty, "SESSION_EXPIRED");
    }
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const { data: rows, error } = await supabaseAdmin
      .from("resume_downloads")
      .select("location")
      .limit(10000);
    if (error) throw new Error(error.message);
    const set = new Set<string>();
    for (const r of rows ?? []) {
      const v = (r.location ?? "").trim();
      if (v) set.add(v);
    }
    return ok({ sources: Array.from(set).sort() });
  },
);

export const exportResumeDownloadsCsv = createServerFn({ method: "POST" })
  .inputValidator(
    z
      .object({
        from: z.string().datetime().optional(),
        to: z.string().datetime().optional(),
        source: z.string().min(1).max(50).optional(),
      })
      .optional(),
  )
  .handler(
    async ({ data }): Promise<
      AdminReadResult<{ csv: string; filename: string; rowCount: number }>
    > => {
      const cookie = getRequestHeader("cookie");
      const { recordAdminActivity } = await import("./admin-activity.server");
      const empty = { csv: "", filename: "", rowCount: 0 };
      if (!cookie) {
        recordAdminActivity({ event: "session_missing", ip: getClientIp(), path: "exportResumeDownloadsCsv" });
        return unauthenticated(empty, "SESSION_MISSING");
      }
      if (!(await hasValidSession())) {
        recordAdminActivity({ event: "session_expired", ip: getClientIp(), path: "exportResumeDownloadsCsv" });
        return unauthenticated(empty, "SESSION_EXPIRED");
      }
      const { supabaseAdmin } = await import(
        "@/integrations/supabase/client.server"
      );
      let query = supabaseAdmin
        .from("resume_downloads")
        .select("location, page_path, referrer, user_agent, created_at");
      if (data?.from) query = query.gte("created_at", data.from);
      if (data?.to) query = query.lte("created_at", data.to);
      if (data?.source) query = query.eq("location", data.source);
      const { data: rows, error } = await query
        .order("created_at", { ascending: false })
        .limit(10000);
      if (error) throw new Error(error.message);
      const header = ["source", "page_path", "referrer", "user_agent", "downloaded_at"];
      const lines = [header.join(",")];
      for (const r of rows ?? []) {
        lines.push(
          [
            csvEscape(r.location ?? "unknown"),
            csvEscape(r.page_path),
            csvEscape(r.referrer),
            csvEscape(r.user_agent),
            csvEscape(r.created_at),
          ].join(","),
        );
      }
      const stamp = new Date().toISOString().slice(0, 10);
      return ok({
        csv: lines.join("\n"),
        filename: `resume-downloads-${stamp}.csv`,
        rowCount: rows?.length ?? 0,
      });
    },
  );


// -------- Resume upload management --------

const RESUME_BUCKET = "resumes";
const RESUME_OBJECT_KEY = "current.pdf";
const RESUME_MAX_BYTES = 10 * 1024 * 1024; // 10 MB

export type ResumeInfo = {
  hasUpload: boolean;
  updatedAt: string | null;
  size: number | null;
};

/**
 * Public server fn: returns metadata about the currently uploaded resume so
 * the site can build a stable download URL with a cache-busting version.
 * Returns `hasUpload:false` when no admin upload exists yet; callers fall
 * back to the bundled asset.
 */
export const getResumeInfo = createServerFn({ method: "GET" }).handler(
  async (): Promise<ResumeInfo> => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const { data, error } = await supabaseAdmin.storage
      .from(RESUME_BUCKET)
      .list("", { search: RESUME_OBJECT_KEY, limit: 1 });
    if (error) return { hasUpload: false, updatedAt: null, size: null };
    const obj = data?.find((o) => o.name === RESUME_OBJECT_KEY);
    if (!obj) return { hasUpload: false, updatedAt: null, size: null };
    const size =
      (obj.metadata as { size?: number } | null)?.size ?? null;
    return {
      hasUpload: true,
      updatedAt: obj.updated_at ?? obj.created_at ?? null,
      size,
    };
  },
);

export const uploadResume = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => {
    if (!(data instanceof FormData)) {
      throw new Error("Expected multipart/form-data upload");
    }
    const file = data.get("file");
    if (!(file instanceof File)) {
      throw new Error("Missing file");
    }
    if (file.size === 0) throw new Error("File is empty");
    if (file.size > RESUME_MAX_BYTES) {
      throw new Error(
        `File too large (max ${Math.round(RESUME_MAX_BYTES / (1024 * 1024))}MB)`,
      );
    }
    if (file.type && file.type !== "application/pdf") {
      throw new Error("Only PDF files are allowed");
    }
    return { file };
  })
  .handler(async ({ data }) => {
    await requireSession("uploadResume");
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const bytes = new Uint8Array(await data.file.arrayBuffer());
    const { error } = await supabaseAdmin.storage
      .from(RESUME_BUCKET)
      .upload(RESUME_OBJECT_KEY, bytes, {
        contentType: "application/pdf",
        upsert: true,
        cacheControl: "300",
      });
    if (error) throw new Error(error.message);
    const { recordAdminActivity } = await import("./admin-activity.server");
    recordAdminActivity({
      event: "resume_uploaded",
      ip: getClientIp(),
      detail: `size=${data.file.size}`,
    });
    return { ok: true, size: data.file.size, updatedAt: new Date().toISOString() };
  });

