/**
 * Admin server functions.
 *
 * All endpoints for the /admin dashboard: authentication (login/logout/me),
 * password-hash generation, contact-message CRUD, resume-download reads +
 * CSV export, admin activity log, and resume file upload.
 *
 * Read-only endpoints use `withAdminRead` (from admin-read.server.ts) and
 * return the `AdminReadResult<T>` envelope so the client can distinguish
 * an unauthenticated session from an empty result set. Mutations call
 * `requireSession()` and throw "Unauthorized" on failure.
 *
 * Server-only modules (`./admin.server`, `./admin-activity.server`,
 * `@/integrations/supabase/client.server`) are dynamically imported inside
 * each handler so they never enter the client bundle.
 */
import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader, setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import type { AdminActivityEntry } from "./admin-activity.server";
import type { AdminReadResult } from "./admin-read-types";

// Re-export for backward compatibility with existing imports.
export type { AdminReadErrorCode, AdminReadResult } from "./admin-read-types";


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
    const { withAdminRead } = await import("./admin-read.server");
    return withAdminRead(EMPTY_CONTACT_MESSAGES, "getContactMessages", async () => {
      const { supabaseAdmin } = await import(
        "@/integrations/supabase/client.server"
      );
      const { data: rows, error } = await supabaseAdmin
        .from("contact_messages")
        .select("id, name, email, description, created_at, read_at")
        .order("created_at", { ascending: false })
        .limit(500);
      if (error) throw new Error(error.message);
      return { messages: (rows ?? []) as ContactMessagesData["messages"] };
    });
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
      const { withAdminRead } = await import("./admin-read.server");
      return withAdminRead(emptyForPage, "getResumeDownloads", async () => {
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
        return {
          downloads: (rows ?? []) as ResumeDownloadsData["downloads"],
          total: count ?? rows?.length ?? 0,
          page,
          pageSize,
        };
      });
    },
  );


export type AdminActivityData = { entries: AdminActivityEntry[] };
const EMPTY_ADMIN_ACTIVITY: AdminActivityData = { entries: [] };

export const getAdminActivityLog = createServerFn({ method: "POST" }).handler(
  async (): Promise<AdminReadResult<AdminActivityData>> => {
    const { withAdminRead } = await import("./admin-read.server");
    return withAdminRead(EMPTY_ADMIN_ACTIVITY, "getAdminActivityLog", async () => {
      const { readAdminActivity } = await import("./admin-activity.server");
      return { entries: readAdminActivity() };
    });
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
    const { withAdminRead } = await import("./admin-read.server");
    return withAdminRead({ sources: [] as string[] }, "getResumeDownloadSources", async () => {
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
      return { sources: Array.from(set).sort() };
    });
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
      const empty = { csv: "", filename: "", rowCount: 0 };
      const { withAdminRead } = await import("./admin-read.server");
      return withAdminRead(empty, "exportResumeDownloadsCsv", async () => {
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
        return {
          csv: lines.join("\n"),
          filename: `resume-downloads-${stamp}.csv`,
          rowCount: rows?.length ?? 0,
        };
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

// -------- Google Search Console (admin-only read) --------

export type SearchConsoleData = {
  siteUrl: string;
  startDate: string;
  endDate: string;
  totals: { clicks: number; impressions: number; ctr: number; position: number };
  byDate: Array<{ date: string; clicks: number; impressions: number; ctr: number; position: number }>;
  topQueries: Array<{ query: string; clicks: number; impressions: number; ctr: number; position: number }>;
  topPages: Array<{ page: string; clicks: number; impressions: number; ctr: number; position: number }>;
};

const EMPTY_GSC: SearchConsoleData = {
  siteUrl: "",
  startDate: "",
  endDate: "",
  totals: { clicks: 0, impressions: 0, ctr: 0, position: 0 },
  byDate: [],
  topQueries: [],
  topPages: [],
};

type GscRow = {
  keys?: string[];
  clicks?: number;
  impressions?: number;
  ctr?: number;
  position?: number;
};

async function gscQuery(
  gateway: string,
  headers: Record<string, string>,
  siteUrl: string,
  body: Record<string, unknown>,
): Promise<GscRow[]> {
  const res = await fetch(
    `${gateway}/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`,
    {
      method: "POST",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
  );
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Search Console query failed [${res.status}]: ${text}`);
  }
  const json = (await res.json()) as { rows?: GscRow[] };
  return json.rows ?? [];
}

export const getSearchConsoleStats = createServerFn({ method: "POST" }).handler(
  async (): Promise<AdminReadResult<SearchConsoleData>> => {
    const { withAdminRead } = await import("./admin-read.server");
    return withAdminRead(EMPTY_GSC, "getSearchConsoleStats", async () => {
      const lovableKey = process.env.LOVABLE_API_KEY;
      const connectionKey = process.env.GOOGLE_SEARCH_CONSOLE_API_KEY;
      if (!lovableKey || !connectionKey) {
        throw new Error("Search Console is not connected to this project yet");
      }
      const gateway = "https://connector-gateway.lovable.dev/google_search_console";
      const headers = {
        Authorization: `Bearer ${lovableKey}`,
        "X-Connection-Api-Key": connectionKey,
      };

      // Pick the verified property that covers uxaman.space.
      const sitesRes = await fetch(`${gateway}/webmasters/v3/sites`, { headers });
      if (!sitesRes.ok) {
        throw new Error(`Could not list properties [${sitesRes.status}]: ${await sitesRes.text()}`);
      }
      const { siteEntry = [] } = (await sitesRes.json()) as {
        siteEntry?: Array<{ siteUrl: string; permissionLevel?: string }>;
      };
      const host = "uxaman.space";
      const match = siteEntry.find(
        (e) =>
          e.permissionLevel !== "siteUnverifiedUser" &&
          (e.siteUrl === `sc-domain:${host}` ||
            e.siteUrl === `https://${host}/` ||
            e.siteUrl === `https://www.${host}/`),
      );
      if (!match) throw new Error("No verified Search Console property covers uxaman.space");
      const siteUrl = match.siteUrl;

      // Last 28 complete days (GSC data lags ~2 days).
      const end = new Date(Date.now() - 2 * 86400000);
      const start = new Date(end.getTime() - 27 * 86400000);
      const fmt = (d: Date) => d.toISOString().slice(0, 10);
      const startDate = fmt(start);
      const endDate = fmt(end);
      const base = { startDate, endDate, rowLimit: 1000 };

      const [byDateRows, queryRows, pageRows] = await Promise.all([
        gscQuery(gateway, headers, siteUrl, { ...base, dimensions: ["date"] }),
        gscQuery(gateway, headers, siteUrl, { ...base, dimensions: ["query"], rowLimit: 25 }),
        gscQuery(gateway, headers, siteUrl, { ...base, dimensions: ["page"], rowLimit: 25 }),
      ]);

      const byDate = byDateRows
        .map((r) => ({
          date: r.keys?.[0] ?? "",
          clicks: r.clicks ?? 0,
          impressions: r.impressions ?? 0,
          ctr: r.ctr ?? 0,
          position: r.position ?? 0,
        }))
        .sort((a, b) => a.date.localeCompare(b.date));

      const totals = byDate.reduce(
        (acc, r) => ({
          clicks: acc.clicks + r.clicks,
          impressions: acc.impressions + r.impressions,
          ctr: 0,
          position: 0,
        }),
        { clicks: 0, impressions: 0, ctr: 0, position: 0 },
      );
      totals.ctr = totals.impressions > 0 ? totals.clicks / totals.impressions : 0;
      totals.position =
        byDate.length > 0
          ? byDate.reduce((s, r) => s + r.position, 0) / byDate.length
          : 0;

      return {
        siteUrl,
        startDate,
        endDate,
        totals,
        byDate,
        topQueries: queryRows.map((r) => ({
          query: r.keys?.[0] ?? "",
          clicks: r.clicks ?? 0,
          impressions: r.impressions ?? 0,
          ctr: r.ctr ?? 0,
          position: r.position ?? 0,
        })),
        topPages: pageRows.map((r) => ({
          page: r.keys?.[0] ?? "",
          clicks: r.clicks ?? 0,
          impressions: r.impressions ?? 0,
          ctr: r.ctr ?? 0,
          position: r.position ?? 0,
        })),
      };
    });
  },
);

export const getCaseStudyStats = createServerFn({ method: "POST" }).handler(
  async (): Promise<
    AdminReadResult<{
      rows: { slug: string; likes: number; views: number; updated_at: string }[];
    }>
  > => {
    const { withAdminRead } = await import("./admin-read.server");
    return withAdminRead(
      { rows: [] as { slug: string; likes: number; views: number; updated_at: string }[] },
      "getCaseStudyStats",
      async () => {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin
          .from("case_study_stats")
          .select("slug, likes, views, updated_at")
          .order("views", { ascending: false });
        if (error) throw new Error(error.message);
        return { rows: data ?? [] };
      },
    );
  },
);
