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
      "Running freelance design work across web and brand — mostly small teams that need the first real designer in the room.",
      "Turning fuzzy product briefs into flows a developer can actually build without asking me 20 questions.",
    ],
  },
  {
    title: "UI/UX Designer",
    org: "UpGlocal",
    href: "#",
    period: "Oct 2024 — Nov 2025",
    bullets: [
      "Designed 40+ screens for Propease — listings, search, agent dashboards, the whole booking loop.",
      "Built the Figma library the team still uses. Handoff got roughly a quarter faster once it existed.",
      "Owned UX for Airship Send — driver app and dispatcher dashboard, six sprints without a rebuild.",
      "Contributed the type, color and spacing tokens that now cover multiple products.",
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
        <h2 className="mt-6 text-4xl md:text-6xl font-medium tracking-tight">Where I've actually done the work.</h2>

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
