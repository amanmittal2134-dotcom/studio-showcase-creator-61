import { z } from "zod";

export type ErrorCategory = "network" | "auth" | "validation" | "rate_limit" | "server";

export interface DescribedError {
  category: ErrorCategory;
  title: string;
  description: string;
}

const NETWORK_HINTS = ["failed to fetch", "networkerror", "load failed", "network request"];
const AUTH_HINTS = ["unauthorized", "not authenticated", "invalid email or password", "forbidden", "session"];
const RATE_HINTS = ["too many", "rate limit", "try again in"];

/**
 * Map an unknown error into a user-safe, category-based description.
 * - Never leaks provider details (Supabase / Postgres codes, stack traces).
 * - Zod errors surface as validation with the first issue message.
 * - Offline / fetch failures surface as network.
 */
export function describeError(err: unknown): DescribedError {
  // Zod validation
  if (err instanceof z.ZodError) {
    const first = err.issues[0];
    return {
      category: "validation",
      title: "Please check the form",
      description: first?.message ?? "Some fields need attention.",
    };
  }

  // Offline: navigator.onLine is only meaningful in the browser
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return {
      category: "network",
      title: "You appear to be offline",
      description: "Check your connection and try again.",
    };
  }

  const message = err instanceof Error ? err.message : typeof err === "string" ? err : "";
  const lower = message.toLowerCase();

  if (NETWORK_HINTS.some((h) => lower.includes(h))) {
    return {
      category: "network",
      title: "Network error",
      description: "We couldn't reach the server. Please try again.",
    };
  }

  if (RATE_HINTS.some((h) => lower.includes(h))) {
    return {
      category: "rate_limit",
      title: "Too many attempts",
      description: message || "Please wait a moment and try again.",
    };
  }

  if (AUTH_HINTS.some((h) => lower.includes(h))) {
    return {
      category: "auth",
      title: "Sign-in required",
      description: message.includes("Invalid")
        ? "Invalid email or password."
        : "Your session has expired. Please sign in again.",
    };
  }

  return {
    category: "server",
    title: "Something went wrong",
    description: "The server had a problem handling your request. Please try again.",
  };
}

/** Console.error only in dev; safe to sprinkle in production code paths. */
export function devLog(...args: unknown[]) {
  if (import.meta.env.DEV) console.error(...args);
}
