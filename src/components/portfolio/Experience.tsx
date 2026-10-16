/**
 * Experience timeline.
 *
 * Roles are grouped under one header per company, so a promotion or an
 * internship-to-full-time conversion reads as a single stint rather than
 * separate jobs. Each company owns its location and an optional `current`
 * flag; each role owns its title, employment type, period and bullets.
 *
 * Bullets are outcome-first: what shipped, then what improved. Edit the
 * `companies` array to update the CV section.
 */
type Role = {
  title: string;
  employment: string;
  period: string;
  bullets: string[];
};

type Company = {
  org: string;
  location: string;
  /** Span shown in the left column, e.g. "Jan 2025 – Jul 2026". */
  range: string;
  /** Renders a "Current" pill and an active marker on the timeline rail. */
  current?: boolean;
  roles: Role[];
};

const companies: Company[] = [
  {
    org: "Folk Experience",
    location: "Jammu, Jammu & Kashmir · Remote",
    range: "Aug 2026 – Present",
    current: true,
    roles: [
      {
        title: "User Experience Designer",
        employment: "Full-time",
        period: "Aug 2026, Present",
        bullets: [
          "Designed the full website experience, from first landing through feature exploration, so visitors work out what Folk Experience offers and where to go next without asking.",
          "Reworked navigation and content hierarchy so the features people came for surface on the first screen instead of being buried several pages deep.",
        ],
      },
    ],
  },
  {
    org: "UpGlocal",
    location: "Gurugram, Haryana · Remote",
    range: "Jan 2025 – Jul 2026",
    roles: [
      {
        title: "User Experience Designer",
        employment: "Full-time",
        period: "Jul 2025, Jul 2026",
        bullets: [
          "Carried Propease and Airship Send from internship prototypes to shipped product: a 70-screen property MVP, and 175+ screens across the customer, admin and rider apps.",
          "Built the shared Figma system on design tokens and handed it off through six-week Agile sprints, so later iterations ran about 40% faster and builds went out without design rework.",
        ],
      },
      {
        title: "User Experience Design Intern",
        employment: "Internship",
        period: "Jan 2025, Jun 2025",
        bullets: [
          "Designed 40+ responsive Propease screens for listings, search, agent dashboards and bookings, then cut core task steps by 30% after mapping the journeys behind them.",
          "Reworked navigation across 30+ Airship Send screens and designed the driver app and dispatcher dashboard for one-thumb use, with contrast tuned for people reading it outdoors.",
        ],
      },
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

        <div className="mt-14">
          {companies.map((c, ci) => (
            <article
              key={c.org}
              className="grid md:grid-cols-12 gap-6 md:gap-10 pb-14 last:pb-0"
            >
              <div className="md:col-span-4">
                <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground font-medium">
                  {c.roles[c.roles.length - 1].period.split(", ")[0]} ,{" "}
                  {c.roles[0].period.split(", ")[1]}
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{c.location}</p>
                {c.current && (
                  <span className="inline-block mt-3 rounded-full bg-accent px-3 py-1 text-[13px] font-medium text-accent-foreground">
                    Current
                  </span>
                )}
              </div>

              <div className="md:col-span-8 relative pl-8 border-l border-border">
                <span
                  className={[
                    "absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2",
                    c.current
                      ? "bg-accent border-accent-foreground"
                      : "bg-background border-foreground/40",
                    ci === companies.length - 1
                      ? "bottom-0 border-b-0"
                      : "",
                  ].join(" ")}
                />
                <h3 className="text-2xl md:text-3xl font-medium tracking-tight">{c.org}</h3>

                <div className="mt-6 space-y-8">
                  {c.roles.map((r) => (
                    <div key={r.title + r.period}>
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h4 className="text-lg font-medium tracking-tight">{r.title}</h4>
                        <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground font-medium">
                          {r.employment}
                        </span>
                        <span className="text-[13px] text-muted-foreground">{r.period}</span>
                      </div>
                      <ul className="mt-3 space-y-3 text-base leading-relaxed text-muted-foreground">
                        {r.bullets.map((b) => (
                          <li key={b} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
