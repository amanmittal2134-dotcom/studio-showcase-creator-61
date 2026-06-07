const quotes = [
  {
    q: "Aman owned the design end-to-end and shipped a polished product faster than we expected. His Figma library cut our handoff time dramatically.",
    name: "Rajat S.",
    role: "Product Lead",
    company: "UpGlocal · Propease",
    accent: "from-amber-200 to-amber-400",
  },
  {
    q: "Calm under pressure and obsessive about consistency. Our driver app went from messy flows to something the team is genuinely proud of.",
    name: "Nikhil V.",
    role: "Engineering Manager",
    company: "Airship Send",
    accent: "from-sky-200 to-indigo-400",
  },
  {
    q: "Strong sense of hierarchy and typography. Aman thinks about the user before the pixels — exactly what we needed.",
    name: "Sara K.",
    role: "Founder",
    company: "Freelance client",
    accent: "from-rose-200 to-fuchsia-400",
  },
];

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Testimonials() {
  return (
    <section className="px-6 py-28 bg-secondary/60">
      <div className="mx-auto max-w-6xl">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
          <span className="h-px w-8 bg-foreground/30" />
          Kind Words
        </div>
        <h2 className="mt-6 text-4xl md:text-6xl font-medium tracking-tight">
          What collaborators say.
        </h2>
        <p className="mt-5 max-w-xl text-base text-muted-foreground">
          A few notes from the engineers, founders and product leads I've shipped with over
          the last year.
        </p>

        <div className="mt-14 grid md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-border/0">
          {quotes.map((t, i) => (
            <figure
              key={t.name + t.role}
              className="relative rounded-3xl bg-background border border-border p-8 flex flex-col gap-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl hover:border-foreground/20"
            >
              <span aria-hidden className="text-5xl leading-none text-accent font-display">
                &ldquo;
              </span>
              <blockquote className="text-base md:text-[17px] leading-relaxed text-foreground/90">
                {t.q}
              </blockquote>
              <figcaption className="mt-auto pt-6 border-t border-border flex items-center gap-3">
                <span
                  aria-hidden
                  className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br ${t.accent} text-sm font-semibold text-foreground/90 shadow-inner`}
                >
                  {initials(t.name)}
                </span>
                <span className="flex flex-col">
                  <span className="text-[15px] font-medium leading-tight">{t.name}</span>
                  <span className="text-[13px] text-muted-foreground leading-tight">
                    {t.role}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground/70 mt-1">
                    {t.company}
                  </span>
                </span>
              </figcaption>
              <span
                aria-hidden
                className="pointer-events-none absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-foreground/15 to-transparent"
              />
              {i < quotes.length - 1 && (
                <span
                  aria-hidden
                  className="md:hidden mx-auto mt-4 h-px w-12 bg-border"
                />
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
