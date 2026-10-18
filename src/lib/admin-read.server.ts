import { getRequestHeader } from "@tanstack/react-start/server";
import { getSessionCookieFromHeader, verifySessionToken } from "./admin.server";
import { recordAdminActivity } from "./admin-activity.server";
import type { AdminReadResult } from "./admin-read-types";

function getClientIp(): string {
  const cf = getRequestHeader("cf-connecting-ip");
  if (cf) return cf;
  const xff = getRequestHeader("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  const real = getRequestHeader("x-real-ip");
  return real ?? "unknown";
}

/**
 * Wraps an admin read-only server-function handler with the standard
 * cookie -> session_missing/expired -> activity log flow. Returns the
 * `AdminReadResult<T>` envelope every admin read fn uses.
 *
 * `path` is a stable identifier for the calling server fn — surfaced in the
 * activity log so operators can trace which endpoint saw the missing/expired
 * session. Errors thrown inside `fn` propagate unchanged.
 */
export async function withAdminRead<T>(
  empty: T,
  path: string,
  fn: () => Promise<T>,
): Promise<AdminReadResult<T>> {
  const cookie = getRequestHeader("cookie");
  if (!cookie) {
    recordAdminActivity({ event: "session_missing", ip: getClientIp(), path });
    return { authenticated: false, errorCode: "SESSION_MISSING", data: empty };
  }
  if (!(await verifySessionToken(getSessionCookieFromHeader(cookie)))) {
    recordAdminActivity({ event: "session_expired", ip: getClientIp(), path });
    return { authenticated: false, errorCode: "SESSION_EXPIRED", data: empty };
  }
  const data = await fn();
  return { authenticated: true, errorCode: null, data };
}
