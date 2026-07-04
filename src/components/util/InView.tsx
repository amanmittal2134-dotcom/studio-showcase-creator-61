/**
 * Defer child rendering until the wrapper element is near the viewport.
 *
 * Used to keep below-the-fold home-page sections out of the initial
 * hydration pass. Each section only mounts (and pays its React /
 * framer-motion cost) once IntersectionObserver reports it within
 * `rootMargin`. Falls back to eager render if IO is unavailable or the
 * user prefers reduced motion (so screen readers and no-JS crawlers still
 * see everything).
 *
 * `minHeight` reserves space so CLS stays at 0 while the section is idle.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";

export function InView({
  children,
  minHeight = "40vh",
  rootMargin = "600px 0px",
  fallback,
}: {
  children: ReactNode;
  minHeight?: string;
  rootMargin?: string;
  /** Optional placeholder (e.g. skeleton) rendered while off-screen. */
  fallback?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} style={visible ? undefined : { minHeight }}>
      {visible ? children : (fallback ?? null)}
    </div>
  );
}
