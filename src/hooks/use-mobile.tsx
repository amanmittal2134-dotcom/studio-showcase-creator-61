import * as React from "react";

/** Viewport width (px) at and above which we consider the device non-mobile. */
const MOBILE_BREAKPOINT = 768;

/**
 * Reactive boolean: `true` while the viewport is narrower than 768px.
 * Returns `false` on the server and until the first client effect runs,
 * so SSR markup is stable.
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isMobile;
}
