import { useEffect, useState, type ReactNode } from "react";
import { PageSkeleton } from "./PageSkeleton";

/**
 * Renders `fallback` (default: <PageSkeleton />) until `window.load` fires,
 * then swaps in `children`. Ensures late-loading images/fonts don't cause
 * layout thrash under the real UI. A 2.5s timeout guarantees the gate
 * always lifts even if `load` never fires (e.g. one asset stalls).
 */
export function LoadGate({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof document !== "undefined" && document.readyState === "complete") {
      setReady(true);
      return;
    }
    const onLoad = () => setReady(true);
    window.addEventListener("load", onLoad);
    const t = window.setTimeout(() => setReady(true), 2500);
    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(t);
    };
  }, []);

  if (!ready) return <>{fallback ?? <PageSkeleton />}</>;
  return <>{children}</>;
}
