// Server-only admin helpers. Never imported by client code.
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "uxaman_admin_session";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

// scrypt parameters (OWASP-aligned defaults for interactive auth on Workers)
const SCRYPT_N = 16384; // 2^14
const SCRYPT_r = 8;
const SCRYPT_p = 1;
const SCRYPT_KEYLEN = 64;
const SCRYPT_SALT_BYTES = 16;

function getSecret(): string {
  const s = process.env.ADMIN_SESSION_SECRET;
  if (!s || s.length < 16) {
    throw new Error("Server misconfigured: ADMIN_SESSION_SECRET is missing");
  }
  return s;
}

function getAdminEmail(): string {
  const email = process.env.ADMIN_EMAIL;
  if (!email) throw new Error("Server misconfigured: ADMIN_EMAIL missing");
  return email;
}

/**
 * Hash a password using scrypt. Output format:
 *   scrypt$<N>$<r>$<p>$<saltB64>$<hashB64>
 * Store the whole string as ADMIN_PASSWORD_HASH.
 */
export function hashPassword(password: string): string {
  const salt = randomBytes(SCRYPT_SALT_BYTES);
  const hash = scryptSync(password, salt, SCRYPT_KEYLEN, {
    N: SCRYPT_N,
    r: SCRYPT_r,
    p: SCRYPT_p,
  });
  return `scrypt$${SCRYPT_N}$${SCRYPT_r}$${SCRYPT_p}$${salt.toString("base64")}$${hash.toString("base64")}`;
}

/** Constant-time verify of a plaintext password against a stored scrypt hash. */
export function verifyPasswordHash(password: string, stored: string): boolean {
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const N = Number(parts[1]);
  const r = Number(parts[2]);
  const p = Number(parts[3]);
  if (!Number.isFinite(N) || !Number.isFinite(r) || !Number.isFinite(p)) return false;
  let salt: Buffer;
  let expected: Buffer;
  try {
    salt = Buffer.from(parts[4], "base64");
    expected = Buffer.from(parts[5], "base64");
  } catch {
    return false;
  }
  let actual: Buffer;
  try {
    actual = scryptSync(password, salt, expected.length, { N, r, p });
  } catch {
    return false;
  }
  if (actual.length !== expected.length) return false;
  return timingSafeEqual(actual, expected);
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const expectedEmail = getAdminEmail();
  const emailOk =
    email.trim().toLowerCase() === expectedEmail.trim().toLowerCase();
  if (!emailOk) return false;

  const storedHash = process.env.ADMIN_PASSWORD_HASH;
  if (storedHash && storedHash.startsWith("scrypt$")) {
    return verifyPasswordHash(password, storedHash);
  }

  // Backward-compat fallback: plaintext ADMIN_PASSWORD.
  // Remove ADMIN_PASSWORD once ADMIN_PASSWORD_HASH is set.
  const plaintext = process.env.ADMIN_PASSWORD;
  if (!plaintext) {
    throw new Error(
      "Server misconfigured: set ADMIN_PASSWORD_HASH (preferred) or ADMIN_PASSWORD",
    );
  }
  const a = Buffer.from(password);
  const b = Buffer.from(plaintext);
  return a.length === b.length && timingSafeEqual(a, b);
}

function sign(payload: string): string {
  return createHmac("sha256", getSecret()).update(payload).digest("hex");
}

export function issueSessionToken(): string {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = String(expiresAt);
  return `${payload}.${sign(payload)}`;
}

function verifySessionSignature(token: string | undefined | null): boolean {
  if (!token) return false;
  const idx = token.indexOf(".");
  if (idx <= 0) return false;
  const payload = token.slice(0, idx);
  const sig = token.slice(idx + 1);
  const expected = sign(payload);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  const expiresAt = Number(payload);
  if (!Number.isFinite(expiresAt) || Date.now() >= expiresAt) return false;
  return true;
}

function hashToken(token: string): string {
  return createHmac("sha256", getSecret()).update(`revoke:${token}`).digest("hex");
}

/** Valid signature, not expired, and not revoked by a logout. */
export async function verifySessionToken(token: string | undefined | null): Promise<boolean> {
  if (!token || !verifySessionSignature(token)) return false;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("admin_revoked_sessions")
    .select("token_hash")
    .eq("token_hash", hashToken(token))
    .maybeSingle();
  if (error) return false; // fail closed
  return !data;
}

/** Revoke a session server-side so a replayed cookie stops working. */
export async function revokeSessionToken(token: string): Promise<void> {
  const expiresAt = Number(token.slice(0, token.indexOf(".")));
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  await supabaseAdmin.from("admin_revoked_sessions").upsert({
    token_hash: hashToken(token),
    expires_at: new Date(expiresAt).toISOString(),
  });
}

export function getSessionCookieFromHeader(cookieHeader: string | null | undefined): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(/;\s*/)) {
    const eq = part.indexOf("=");
    if (eq === -1) continue;
    if (part.slice(0, eq) === COOKIE_NAME) {
      return decodeURIComponent(part.slice(eq + 1));
    }
  }
  return null;
}

export function buildSessionCookie(token: string): string {
  const maxAge = Math.floor(SESSION_TTL_MS / 1000);
  return `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;
}

export function buildClearSessionCookie(): string {
  return `${COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;
}

