/**
 * Perceived-progress "labor illusion" indicator.
 *
 * Given a list of `{ label, ms }` steps, advances through them on a real
 * timer while `active` is true. Renders a checklist with the active row
 * pulsing and completed rows checked off — used during login, case-study
 * navigation, and page loading to give the user something concrete to
 * watch while a request is in flight.
 */
import { useEffect, useRef, useState } from "react";

/** One entry in the progress checklist: display label + duration in ms. */
export type LaborStep = { label: string; ms: number };

type Props = {
  steps: LaborStep[];
  active: boolean;
  done?: boolean;
  title?: string;
  compact?: boolean;
  className?: string;
};

export function LaborIllusion({ steps, active, done = false, title, compact = false, className = "" }: Props) {
  const [stepIndex, setStepIndex] = useState(-1);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (!active) {
      setStepIndex(-1);
      return;
    }
    setStepIndex(0);
    let acc = 0;
    steps.forEach((s, i) => {
      acc += s.ms;
      timers.current.push(setTimeout(() => setStepIndex(Math.min(i + 1, steps.length - 1)), acc));
    });
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [active, steps]);

  if (!active && !done) return null;

  return (
    <div
      aria-live="polite"
      className={`overflow-hidden transition-all duration-300 ${active || done ? "opacity-100" : "opacity-0"} ${className}`}
    >
      {title && (
        <div className={`text-xs uppercase tracking-widest text-muted-foreground ${compact ? "mb-2" : "mb-3"}`}>
          {title}
        </div>
      )}
      <ul className={`space-y-2 ${compact ? "" : "rounded-lg border border-border bg-card/40 p-4"}`}>
        {steps.map((s, i) => {
          const state = done || i < stepIndex ? "done" : i === stepIndex ? "active" : "pending";
          return (
            <li key={s.label} className="flex items-center gap-3 text-sm">
              <span
                className={`grid h-5 w-5 place-items-center rounded-full text-[10px] transition-colors ${
                  state === "done"
                    ? "bg-foreground text-background"
                    : state === "active"
                    ? "bg-foreground/20 text-foreground"
                    : "bg-foreground/10 text-foreground/40"
                }`}
              >
                {state === "done" ? "✓" : state === "active" ? (
                  <span className="h-2 w-2 rounded-full bg-foreground animate-pulse" />
                ) : i + 1}
              </span>
              <span className={state === "pending" ? "text-muted-foreground/60" : "text-foreground/85"}>
                {s.label}
                {state === "active" && <span className="ml-1 animate-pulse">…</span>}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
