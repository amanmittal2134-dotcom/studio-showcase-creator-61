import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

// Auto-reveals content on scroll for blog and case-study pages.
// Targets common content elements inside <main> and animates them in
// once via IntersectionObserver. Skips elements opted out with
// [data-no-reveal] or those already animated by framer-motion (Reveal).
export function ScrollReveal() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Enable across the whole site.
    const selector =
      "main h1, main h2, main h3, main h4, main p, main img, main figure, main blockquote, main ul, main ol, main [data-reveal], main article, main section > div";

    let raf = 0;
    // Defer until after hydration/lazy route content has settled so classes
    // are not added while React is still matching server markup.
    const timer = window.setTimeout(() => {
      raf = requestAnimationFrame(() => {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>(selector)).filter((el) => {
        if (el.closest("[data-no-reveal]")) return false;
        // Skip elements inside a framer-motion Reveal (they animate themselves)
        if (el.closest(".motion-reveal")) return false;
        // Skip nested matches (parent is already a reveal target)
        if (el.parentElement?.closest(".sr-reveal")) return false;
        return true;
      });

      nodes.forEach((el) => el.classList.add("sr-reveal"));

      const io = new IntersectionObserver(
        (entries) => {
          // Group entries that intersect together so siblings stagger nicely
          const visible = entries.filter((e) => e.isIntersecting);
          visible.forEach((entry, i) => {
            const el = entry.target as HTMLElement;
            const isImage = el.tagName === "IMG" || el.tagName === "FIGURE";
            // Images get a longer, more cinematic stagger; text gets a snappier one
            const step = isImage ? 110 : 60;
            const max = isImage ? 480 : 240;
            el.style.transitionDelay = `${Math.min(i * step, max)}ms`;
            el.classList.add("sr-in");
            io.unobserve(el);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
      );


      nodes.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          // Already in view on mount — reveal immediately, no jump.
          el.classList.add("sr-in");
        } else {
          io.observe(el);
        }
      });

      (window as unknown as { __srIO?: IntersectionObserver }).__srIO = io;
      });
    }, 1200);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      const io = (window as unknown as { __srIO?: IntersectionObserver }).__srIO;
      io?.disconnect();
    };
  }, [pathname]);

  return null;
}
