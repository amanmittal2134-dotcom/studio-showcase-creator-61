// In-memory admin activity log (per Worker isolate, best-effort).
// Useful for tracing Unauthorized errors with timestamps. Not durable.

export type AdminActivityEvent =
  | "login_success"
  | "login_failed"
  | "login_rate_limited"
  | "logout"
  | "forbidden"
  | "session_missing"
  | "session_expired"
  | "resume_uploaded";

export interface AdminActivityEntry {
  timestamp: string; // ISO
  event: AdminActivityEvent;
  ip: string;
  path?: string | null;
  email?: string | null;
  detail?: string | null;
}

const MAX_ENTRIES = 200;
const log: AdminActivityEntry[] = [];

export function recordAdminActivity(entry: Omit<AdminActivityEntry, "timestamp">) {
  const full: AdminActivityEntry = { timestamp: new Date().toISOString(), ...entry };
  log.push(full);
  if (log.length > MAX_ENTRIES) log.splice(0, log.length - MAX_ENTRIES);
  // Also surface in server logs for external tracing.
  // eslint-disable-next-line no-console
  console.log(
    `[admin-activity] ${full.timestamp} ${full.event} ip=${full.ip}` +
      (full.path ? ` path=${full.path}` : "") +
      (full.email ? ` email=${full.email}` : "") +
      (full.detail ? ` detail=${full.detail}` : ""),
  );
}

export function readAdminActivity(limit = MAX_ENTRIES): AdminActivityEntry[] {
  return log.slice(-limit).reverse();
}
