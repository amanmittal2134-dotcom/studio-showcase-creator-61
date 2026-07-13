// Lightweight, provider-agnostic tracker for resume downloads.
// Fires events to any analytics tools present on the page without
// requiring a hard dependency on any of them.
import { describeError, devLog } from "@/lib/error-messages";

type UnknownWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
  plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
  fathom?: { trackEvent?: (name: string) => void };
};

function reportTrackingFailure(scope: string, err: unknown) {
  devLog(`[track] ${scope} failed`, err);
  const { title, description } = describeError(err);
  // Tracking must never break the download — surface a friendly toast only.
  // Sonner is lazy-loaded so it stays out of the critical bundle; a failed
  // download report doesn't need to block on the toast library.
  void import("sonner").then(({ toast }) => {
    toast.error(title, { description });
  });
}

export function trackResumeDownload(location: "nav" | "contact" | string = "unknown") {
  if (typeof window === "undefined") return;

  const w = window as UnknownWindow;
  const payload = {
    event: "resume_download",
    location,
    file_name: "Aman Resume.pdf",
    page_path: window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  // Fire-and-forget analytics providers. Each wrapped so one broken provider
  // can't take down the others (or the download).
  const runProvider = (name: string, fn: () => void) => {
    try {
      fn();
    } catch (err) {
      reportTrackingFailure(`analytics:${name}`, err);
    }
  };

  runProvider("gtag", () => {
    if (typeof w.gtag === "function") {
      w.gtag("event", "resume_download", {
        event_category: "engagement",
        event_label: location,
        file_name: payload.file_name,
        transport_type: "beacon",
      });
    }
  });

  runProvider("dataLayer", () => {
    if (Array.isArray(w.dataLayer)) w.dataLayer.push(payload);
  });

  runProvider("plausible", () => {
    if (typeof w.plausible === "function") {
      w.plausible("Resume Download", { props: { location } });
    }
  });

  runProvider("fathom", () => {
    if (w.fathom && typeof w.fathom.trackEvent === "function") {
      w.fathom.trackEvent(`Resume Download – ${location}`);
    }
  });

  runProvider("customEvent", () => {
    window.dispatchEvent(new CustomEvent("resume:download", { detail: payload }));
  });

  // Persist to backend for admin panel notifications.
  import("@/integrations/supabase/client")
    .then(({ supabase }) =>
      supabase.from("resume_downloads").insert({
        location: String(location).slice(0, 50),
        page_path: payload.page_path.slice(0, 500),
        user_agent: (navigator.userAgent || "").slice(0, 500),
        referrer: (document.referrer || "").slice(0, 500),
      }),
    )
    .then((res) => {
      if (res && res.error) reportTrackingFailure("supabase", res.error);
    })
    .catch((err: unknown) => reportTrackingFailure("supabase", err));

  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.info("[track] resume_download", payload);
  }
}
