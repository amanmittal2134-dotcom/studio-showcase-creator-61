/**
 * Experience timeline, hardcoded list of roles with period, org link, and
 * bullet-point accomplishments. Edit this array to update the CV section.
 */
const roles = [
  {
     title: "User Experience Designer · Full-time",
     org: "TraWe",
     href: "https://trawe.in/",
     period: "Aug 2026 to Present",
    bullets: [
       "I design the user experience for trawe.in, helping visitors understand the travel CRM, explore its features, and move through the website with ease.",
       "Based in Noida, Uttar Pradesh, working on-site.",
    ],
  },
  {
     title: "User Experience Designer",
    org: "UpGlocal",
    href: "#",
     period: "Jul 2025 to Jul 2026 · Full-time",
    bullets: [
       "I joined as an intern from January to June 2025, contributing wireframes, interfaces, and Figma prototypes for Propease and Airship Send before continuing full-time. I worked remotely with the team in Gurugram, Haryana.",
       "For Propease, I designed 40+ responsive screens for listings, search, agent dashboards, and bookings. User conversations and journey mapping helped me reduce core task steps by 30%.",
       "I built reusable Figma components with shared design tokens, reducing handoff time by 25%, and checked contrast, spacing, and hierarchy against WCAG 2.1.",
       "For Airship Send, I reworked navigation across 30+ screens and designed the driver app and dispatcher dashboard with one-thumb access and high contrast.",
       "I worked with developers and product managers through six weeks of Agile sprints without design rework. Our shared Figma design system made later iterations 40% faster.",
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
                  className="inline-block mt-3 rounded-full bg-accent px-3 py-1 text-[13px] font-medium text-accent-foreground transition-all duration-200 hover:bg-accent/90 hover:-translate-y-0.5"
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
