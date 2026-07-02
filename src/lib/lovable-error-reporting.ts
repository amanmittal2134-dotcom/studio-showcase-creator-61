/**
 * Bridge to the Lovable preview's global error-reporting hook.
 *
 * When the app runs inside a Lovable preview, `window.__lovableEvents` is
 * injected by the host frame. Calling `reportLovableError()` forwards a
 * caught error (typically from a React error boundary) along with route
 * context so it shows up in the preview's error panel. In production,
 * `__lovableEvents` is undefined and this is a no-op.
 */
type LovableErrorOptions = {
  mechanism?: "manual" | "onerror" | "unhandledrejection" | "react_error_boundary";
  handled?: boolean;
  severity?: "error" | "warning" | "info";
};

type LovableEvents = {
  captureException?: (
    error: unknown,
    context?: Record<string, unknown>,
    options?: LovableErrorOptions,
  ) => void;
};

declare global {
  interface Window {
    __lovableEvents?: LovableEvents;
  }
}

export function reportLovableError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context,
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error",
    },
  );
}
