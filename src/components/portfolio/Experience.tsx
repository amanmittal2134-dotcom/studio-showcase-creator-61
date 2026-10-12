/**
 * Experience timeline, hardcoded list of roles with period, location, and
 * bullet-point accomplishments. Edit this array to update the CV section.
 */
const roles = [
  {
    title: "User Experience Designer",
    org: "Folk Experience",
    employment: "Full-time",
    period: "Aug 2026, Present",
    location: "Jammu, Jammu & Kashmir · Remote",
    bullets: [
      "I design the user experience for Folk Experience, helping visitors explore its features and navigate the website.",
    ],
  },
  {
    title: "User Experience Designer",
    org: "UpGlocal",
    employment: "Full-time",
    period: "Jul 2025, Jul 2026",
    location: "Gurugram, Haryana · Remote",
    bullets: [
      "I continued as a full-time UX designer after completing my internship.",
    ],
  },
  {
    title: "User Experience Design Intern",
    org: "UpGlocal",
    employment: "Internship",
    period: "Jan 2025, Jun 2025",
    location: "Gurugram, Haryana · Remote",
    bullets: [
      "I contributed to Propease and Airship Send, creating wireframes, interfaces, and Figma prototypes.",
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
                <span
                  className="inline-block mt-3 rounded-full bg-accent px-3 py-1 text-[13px] font-medium text-accent-foreground"
                >
                  {r.org} · {r.employment}
                </span>
                <p className="mt-3 text-sm text-muted-foreground">{r.location}</p>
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
