/**
 * Infinite horizontal marquee of skill tags between the hero and about
 * sections. The skills list is duplicated so the CSS `marquee` animation
 * (defined in styles.css) can loop seamlessly.
 */
const skills = [
  "UI Design", "UX Research", "Figma", "Wireframing", "Prototyping",
  "Design Systems", "Journey Mapping", "Usability Testing", "A/B Testing",
  "Interaction Design", "Adobe Photoshop", "Adobe Illustrator", "Adobe XD", "Canva",
];

export function Marquee() {
  const items = [...skills, ...skills];
  return (
    <section className="border-y border-border bg-secondary/50 overflow-hidden py-6">
      <div className="flex marquee gap-10 whitespace-nowrap text-sm uppercase tracking-widest text-muted-foreground">
        {items.map((s, i) => (
          <span key={i} className="flex items-center gap-10">
            {s}
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
