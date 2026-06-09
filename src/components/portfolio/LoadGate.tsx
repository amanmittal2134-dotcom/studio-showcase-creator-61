import { useEffect, useState, type ReactNode } from "react";
import { PageSkeleton } from "./PageSkeleton";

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
