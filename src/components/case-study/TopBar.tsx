/**
 * Sticky top bar for every case-study page.
 * "← Back to work" on the left, "Case Study · {name}" label + realtime
 * like/view counters on the right. Slug is derived from the current path.
 */
import { Link, useLocation } from "@tanstack/react-router";
import { SPACING, TYPO } from "@/lib/design-tokens";
import { CaseStudyStats } from "./CaseStudyStats";

export function TopBar({ name }: { name: string }) {
  const { pathname } = useLocation();
  // e.g. "/work/propease" -> "propease"; fallback to a lowercased name
  const slug =
    pathname.split("/").filter(Boolean).pop() ?? name.toLowerCase();

  return (
    {/* Sticks just below the fixed Nav (53px mobile / 61px sm+). */}
    <div className="sticky top-[53px] sm:top-[61px] z-40 bg-background/85 backdrop-blur-md border-b border-border/60">
      <div className={`${SPACING.containerWide} flex items-center justify-between gap-4 ${SPACING.gutterX} py-4`}>
        <Link
          to="/"
          className={`${TYPO.navLink} text-muted-foreground hover:text-foreground transition-colors shrink-0`}
        >
          ← Back to work
        </Link>
        <div className="flex items-center gap-4 min-w-0">
          <span className={`${TYPO.eyebrow} text-muted-foreground hidden sm:inline truncate`}>
            Case Study · {name}
          </span>
          <CaseStudyStats slug={slug} />
        </div>
      </div>
    </div>
  );
}
