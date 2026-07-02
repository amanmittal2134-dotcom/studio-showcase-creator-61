/**
 * First-paint skeleton for the portfolio.
 *
 * Renders a low-detail approximation of the nav + hero layout with pulsing
 * placeholders, plus a floating LaborIllusion checklist so the wait feels
 * intentional rather than empty. Displayed by <LoadGate/> until the real
 * page assets finish loading.
 */
import { LaborIllusion, type LaborStep } from "./LaborIllusion";

const STEPS: LaborStep[] = [
  { label: "Loading portfolio", ms: 500 },
  { label: "Preparing case studies", ms: 650 },
  { label: "Polishing the pixels", ms: 600 },
  { label: "Almost ready", ms: 500 },
];

export function PageSkeleton() {
  return (
    <div className="min-h-screen bg-background relative">
      <div className="animate-pulse">
        <div className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
          <div className="h-8 w-32 rounded-md bg-muted" />
          <div className="hidden md:flex gap-6">
            <div className="h-4 w-16 rounded bg-muted" />
            <div className="h-4 w-16 rounded bg-muted" />
            <div className="h-4 w-16 rounded bg-muted" />
            <div className="h-4 w-16 rounded bg-muted" />
          </div>
          <div className="h-10 w-28 rounded-full bg-muted" />
        </div>
        <div className="px-6 pt-16 pb-24 max-w-7xl mx-auto">
          <div className="h-4 w-40 rounded bg-muted mb-8" />
          <div className="space-y-4">
            <div className="h-12 md:h-16 w-3/4 rounded-lg bg-muted" />
            <div className="h-12 md:h-16 w-2/3 rounded-lg bg-muted" />
            <div className="h-12 md:h-16 w-1/2 rounded-lg bg-muted" />
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-8 px-6 z-50 pointer-events-none">
        <div className="mx-auto max-w-md rounded-2xl border border-border bg-card/95 backdrop-blur p-5 shadow-lg pointer-events-auto">
          <LaborIllusion steps={STEPS} active title="Preparing your experience" compact />
        </div>
      </div>
    </div>
  );
}
