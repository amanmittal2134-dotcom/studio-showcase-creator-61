/**
 * Experience timeline — hardcoded list of roles with period, org link, and
 * bullet-point accomplishments. Edit this array to update the CV section.
 */
const roles = [
  {
    title: "UI/UX Designer · Freelance",
    org: "Certigo India",
    href: "https://certigo.in/",
    period: "Dec 2025 — Present",
    bullets: [
      "Leading freelance design engagements across web and brand surfaces.",
      "Translating product requirements into clean, accessible UI flows.",
    ],
  },
  {
    title: "UI/UX Designer",
    org: "UpGlocal",
    href: "#",
    period: "Oct 2024 — Nov 2025",
    bullets: [
      "Designed 40+ screens for Propease (real estate) — listings, search, agent dashboards & booking flows.",
      "Built Figma component library, cutting design-to-dev handoff time by ~25%.",
      "Owned UX for Airship Send — driver mobile app + dispatcher dashboard, zero rework over 6 sprints.",
      "Contributed typography, color & spacing tokens to a multi-surface design system.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="px-6 py-28 scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
          <span className="h-px w-8 bg-foreground/30" />
          Experience
        </div>
        <h2 className="mt-6 text-4xl md:text-6xl font-medium tracking-tight">Where I've designed.</h2>

        <div className="mt-14 divide-y divide-border border-y border-border">
          {roles.map((r) => (
            <article key={r.title + r.org} className="grid md:grid-cols-12 gap-6 py-10">
              <div className="md:col-span-4">
                <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground font-medium">
                  {r.period}
                </div>
                <h3 className="mt-3 text-2xl font-medium tracking-tight">{r.title}</h3>
                <a
                  href={r.href}
                  className="inline-block mt-3 rounded-full bg-accent/80 px-3 py-1 text-[13px] font-medium text-accent-foreground transition-all duration-200 hover:bg-accent hover:-translate-y-0.5"
                >
                  {r.org} ↗
                </a>
              </div>
              <ul className="md:col-span-8 space-y-3 text-base leading-relaxed text-muted-foreground">
                {r.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
