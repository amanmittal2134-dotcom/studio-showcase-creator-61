/**
 * Sticky top bar for every case-study page.
 * "← Back to work" on the left, "Case Study · {name}" label on the right.
 */
import { Link } from "@tanstack/react-router";
import { SPACING, TYPO } from "@/lib/design-tokens";

export function TopBar({ name }: { name: string }) {
  return (
    <div className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/60">
      <div className={`${SPACING.containerWide} flex items-center justify-between ${SPACING.gutterX} py-4`}>
        <Link
          to="/"
          className={`${TYPO.navLink} text-muted-foreground hover:text-foreground transition-colors`}
        >
          ← Back to work
        </Link>
        <span className={`${TYPO.eyebrow} text-muted-foreground`}>
          Case Study · {name}
        </span>
      </div>
    </div>
  );
}
