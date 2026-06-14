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

    // Enable on home, case-study and blog post pages.
    const enabled =
      pathname === "/" ||
      (pathname.startsWith("/work/") && pathname !== "/work/") ||
      (pathname.startsWith("/blog/") && pathname !== "/blog/" && pathname !== "/blog");
    if (!enabled) return;


    const selector =
      "main h1, main h2, main h3, main p, main img, main figure, main blockquote, main ul, main ol, main [data-reveal]";

    // Defer to next frame so route content has mounted.
    const raf = requestAnimationFrame(() => {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>(selector)).filter((el) => {
        if (el.closest("[data-no-reveal]")) return false;
        // Skip elements inside a framer-motion Reveal (they animate themselves)
        if (el.closest(".motion-reveal")) return false;
        return true;
      });

      nodes.forEach((el) => el.classList.add("sr-reveal"));

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("sr-in");
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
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

    return () => {
      cancelAnimationFrame(raf);
      const io = (window as unknown as { __srIO?: IntersectionObserver }).__srIO;
      io?.disconnect();
      document.querySelectorAll(".sr-reveal").forEach((el) => {
        el.classList.remove("sr-reveal", "sr-in");
      });
    };
  }, [pathname]);

  return null;
}
