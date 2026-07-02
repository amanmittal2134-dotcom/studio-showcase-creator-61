/**
 * Reusable case-study section wrapper.
 *
 * Standardizes padding, max-width, and the optional "tinted" background
 * (secondary/40) that alternates between sections. Pair with <SectionLabel/>
 * for the numbered section headers.
 */
import type { ReactNode } from "react";
import { SPACING } from "@/lib/design-tokens";

type Tone = "default" | "tinted" | "dark";

export function Section({
  id,
  children,
  tone = "default",
  className = "",
  maxWidth = "1200px",
}: {
  id?: string;
  children: ReactNode;
  /** Background treatment: default = transparent, tinted = secondary/40, dark = foreground on background. */
  tone?: Tone;
  className?: string;
  /** Inner container max-width. Defaults to the standard case-study 1200px. */
  maxWidth?: string;
}) {
  const toneClass =
    tone === "tinted"
      ? "bg-secondary/40"
      : tone === "dark"
      ? "bg-foreground text-background border-y border-border"
      : "";

  return (
    <section
      id={id}
      className={`${SPACING.gutterX} ${SPACING.sectionY} ${toneClass} ${className}`.trim()}
    >
      <div className="mx-auto" style={{ maxWidth }}>
        {children}
      </div>
    </section>
  );
}
