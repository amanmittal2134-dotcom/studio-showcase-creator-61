import { useEffect, useState, type ReactNode } from "react";
import { PageSkeleton } from "./PageSkeleton";

/**
 * Renders `fallback` (default: <PageSkeleton />) on the very first client
 * paint, then swaps in `children` immediately after mount via a double-rAF.
 *
 * We used to wait for `window.load`, but on content-heavy pages (dozens of
 * case-study images), the load event either fired far too late on mobile or
 * never fired at all within the 2.5s timeout, leaving `/work/*` routes stuck
 * on the skeleton. Lifting the gate on the next animation frame keeps the
 * SSR-rendered skeleton flash (so we still avoid a hydration mismatch) and
 * then hands over to the real content as soon as React has hydrated.
 */
export function LoadGate({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) return <>{fallback ?? <PageSkeleton />}</>;
  return <>{children}</>;
}
