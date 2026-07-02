/**
 * Client-safe types for admin read-only server functions.
 *
 * Kept in a plain .ts (not .server.ts) file so both the server-only helper
 * (`admin-read.server.ts`) and the client-reachable server-fn module
 * (`admin.functions.ts`) can import them without violating import protection.
 */

export type AdminReadErrorCode =
  | "SESSION_MISSING"
  | "SESSION_EXPIRED"
  | "INTERNAL_ERROR";

/**
 * Standard shape for admin read-only server functions.
 * `authenticated:false` means the session cookie was missing/expired; `data`
 * is the typed empty result so callers never need to null-check the payload.
 */
export type AdminReadResult<T> =
  | { authenticated: true; errorCode: null; data: T }
  | { authenticated: false; errorCode: AdminReadErrorCode; data: T };
