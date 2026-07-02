/**
 * Small "01 — Onboarding" style label above a section heading.
 * Wrapped in <Reveal> so it fades in with the surrounding content.
 */
import { Reveal } from "./Reveal";
import { TYPO } from "@/lib/design-tokens";

export function SectionLabel({
  index,
  label,
  withRule = true,
}: {
  index: string;
  label: string;
  /** Include the short horizontal rule to the left of the label. */
  withRule?: boolean;
}) {
  return (
    <Reveal>
      <div className="inline-flex items-center gap-3 mb-6">
        {withRule && <span className="h-px w-10 bg-foreground/30" />}
        <span className={`${TYPO.eyebrow} text-muted-foreground`}>
          {index} — {label}
        </span>
      </div>
    </Reveal>
  );
}
