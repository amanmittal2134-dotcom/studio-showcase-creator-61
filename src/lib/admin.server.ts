// Server-only admin credentials and helpers. Never imported by client code.
import { createHash } from "node:crypto";

export const ADMIN_EMAIL = "work@uxaman.space";
export const ADMIN_PASSWORD = "Aman@123";

// A deterministic token derived from the password. Clients store this in
// localStorage after login; server fns verify it matches before returning data.
export function adminToken(): string {
  return createHash("sha256")
    .update(`uxaman-admin::${ADMIN_PASSWORD}`)
    .digest("hex");
}

export function verifyAdminToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const expected = adminToken();
  if (token.length !== expected.length) return false;
  // constant-time-ish compare
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ token.charCodeAt(i);
  }
  return diff === 0;
}
