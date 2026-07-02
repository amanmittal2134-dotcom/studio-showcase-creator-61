/**
 * Sticky top bar for every case-study page.
 * "← Back to work" on the left, "Case Study · {name}" label on the right.
 */
import { Link } from "@tanstack/react-router";

export function TopBar({ name }: { name: string }) {
  return (
    <div className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/60">
      <div className="mx-auto max-w-[1400px] flex items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          ← Back to work
        </Link>
        <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
          Case Study · {name}
        </span>
      </div>
    </div>
  );
}
