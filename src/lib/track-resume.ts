// Lightweight, provider-agnostic tracker for resume downloads.
// Fires events to any analytics tools present on the page without
// requiring a hard dependency on any of them.
export function trackResumeDownload(location: "nav" | "contact" | string = "unknown") {
  if (typeof window === "undefined") return;

  const payload = {
    event: "resume_download",
    location,
    file_name: "Aman Resume.pdf",
    page_path: window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  try {
    // Google Analytics (gtag.js)
    const gtag = (window as any).gtag;
    if (typeof gtag === "function") {
      gtag("event", "resume_download", {
        event_category: "engagement",
        event_label: location,
        file_name: payload.file_name,
        transport_type: "beacon",
      });
    }

    // Google Tag Manager dataLayer
    const dataLayer = (window as any).dataLayer;
    if (Array.isArray(dataLayer)) {
      dataLayer.push(payload);
    }

    // Plausible
    const plausible = (window as any).plausible;
    if (typeof plausible === "function") {
      plausible("Resume Download", { props: { location } });
    }

    // Fathom
    const fathom = (window as any).fathom;
    if (fathom && typeof fathom.trackEvent === "function") {
      fathom.trackEvent(`Resume Download – ${location}`);
    }

    // Custom event for any other listener
    window.dispatchEvent(new CustomEvent("resume:download", { detail: payload }));

    // Dev-time visibility
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.info("[track] resume_download", payload);
    }
  } catch {
    // Tracking must never break the download.
  }
}
