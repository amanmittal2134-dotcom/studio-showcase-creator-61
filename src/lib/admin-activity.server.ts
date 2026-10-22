/**
 * Durable admin activity log.
 *
 * Records login/logout/forbidden events and session state changes so the
 * admin dashboard can render a "recent activity" feed for tracing
 * Unauthorized errors and brute-force attempts. Entries are persisted to
 * the `admin_activity_log` table via the service role (the table is
 * RLS-locked for everyone else), so history survives restarts and isolate
 * churn. Falls back to an in-memory buffer if the database write fails.
 */

export type AdminActivityEvent =
  | "login_success"
  | "login_failed"
  | "login_rate_limited"
  | "logout"
  | "forbidden"
  | "session_missing"
  | "session_expired"
  | "resume_uploaded"
  | "ip_blocked"
  | "ip_unblocked";

export interface AdminActivityEntry {
  timestamp: string; // ISO
  event: AdminActivityEvent;
  ip: string;
  path?: string | null;
  email?: string | null;
  detail?: string | null;
}

const MAX_ENTRIES = 200;
const fallbackLog: AdminActivityEntry[] = [];

/** Mask an email so attacker-supplied addresses aren't stored in full. */
function maskEmail(email: string): string {
  const [user, domain] = email.split("@");
  if (!domain) return "***";
  return `${user.slice(0, 1)}***@${domain}`;
}

export function recordAdminActivity(entry: Omit<AdminActivityEntry, "timestamp">) {
  const full: AdminActivityEntry = {
    timestamp: new Date().toISOString(),
    ...entry,
    // Only the verified admin's own address is kept in full.
    email: entry.email && entry.event !== "login_success" ? maskEmail(entry.email) : entry.email,
  };
  fallbackLog.push(full);
  if (fallbackLog.length > MAX_ENTRIES) fallbackLog.splice(0, fallbackLog.length - MAX_ENTRIES);
  // Also surface in server logs for external tracing.
  // eslint-disable-next-line no-console
  console.log(
    `[admin-activity] ${full.timestamp} ${full.event} ip=${full.ip}` +
      (full.path ? ` path=${full.path}` : "") +
      (full.detail ? ` detail=${full.detail}` : ""),
  );
  // Persist fire-and-forget; never let logging break the request path.
  void persistEntry(full).catch((e: unknown) => {
    // eslint-disable-next-line no-console
    console.error("[admin-activity] persist failed", e);
  });
}

async function persistEntry(entry: AdminActivityEntry) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.from("admin_activity_log").insert({
    created_at: entry.timestamp,
    event: entry.event,
    ip: entry.ip,
    path: entry.path ?? null,
    email: entry.email ?? null,
    detail: entry.detail ?? null,
  });
  if (error) throw new Error(error.message);
}

export async function readAdminActivity(limit = MAX_ENTRIES): Promise<AdminActivityEntry[]> {
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("admin_activity_log")
      .select("created_at, event, ip, path, email, detail")
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error) throw new Error(error.message);
    return (data ?? []).map((row) => ({
      timestamp: row.created_at,
      event: row.event as AdminActivityEvent,
      ip: row.ip,
      path: row.path,
      email: row.email,
      detail: row.detail,
    }));
  } catch (e: unknown) {
    // eslint-disable-next-line no-console
    console.error("[admin-activity] read failed, using in-memory fallback", e);
    return fallbackLog.slice(-limit).reverse();
  }
}
