export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 px-6">
      {/* animated decorative arcs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -right-[20%] -top-[10%] h-[140vw] w-[140vw] max-h-[1100px] max-w-[1100px] rounded-full border border-foreground/15 spin-slow" />
        <div className="absolute -right-[10%] top-[5%] h-[110vw] w-[110vw] max-h-[900px] max-w-[900px] rounded-full border border-foreground/10 spin-reverse" />
        <div className="absolute right-[5%] top-[15%] h-[80vw] w-[80vw] max-h-[680px] max-w-[680px] rounded-full border border-accent/25 spin-slow" />
        {/* orbiting dot */}
        <div className="absolute right-[2%] top-[12%] h-[80vw] w-[80vw] max-h-[680px] max-w-[680px] orbit">
          <span className="absolute left-1/2 top-0 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_24px_oklch(0.55_0.28_265_/_0.7)]" />
        </div>
        {/* floating accent dot */}
        <span className="absolute left-[60%] top-[38%] h-2.5 w-2.5 rounded-full bg-accent float-dot" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] text-center">
        <h1 className="font-display font-light leading-[1.05] tracking-[-0.03em] text-[clamp(2.5rem,7.5vw,6.5rem)]">
          <span className="block">Crafting Intuitive</span>
          <span className="block">Experiences as a</span>
          <span className="block italic font-semibold tracking-tight">
            UI/UX Product Designer
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-base md:text-lg text-muted-foreground text-balance">
          I'm <span className="text-foreground font-medium">Aman Mittal</span> — a research-driven
          designer merging strategy with craft to build products across real estate, logistics,
          fintech and SaaS that touch hearts and minds.
        </p>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {[
            { n: "1.5+", l: "Years of\nExperience", icon: "★" },
            { n: "11+", l: "Case\nStudies", icon: "◆" },
            { n: "40+", l: "Shipped\nScreens", icon: "✓" },
          ].map((s) => (
            <div key={s.l} className="flex items-center gap-3">
              <div className="relative grid h-16 w-16 place-items-center rounded-full bg-[color:var(--accent-soft)]">
                <span className="absolute -top-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-accent text-[10px] text-accent-foreground">
                  {s.icon}
                </span>
                <span className="font-display text-xl font-semibold">{s.n}</span>
              </div>
              <span className="text-left text-sm font-medium leading-tight whitespace-pre-line">
                {s.l}
              </span>
            </div>
          ))}

          <a
            href="#contact"
            className="inline-flex items-center rounded-full px-8 py-4 text-sm font-bold tracking-wide text-accent-foreground shadow-xl shadow-accent/30 transition-transform hover:-translate-y-0.5"
            style={{ background: "var(--gradient-cta)" }}
          >
            LET'S TALK
          </a>
        </div>

        <div className="mt-12 flex items-center justify-center gap-3 text-xs">
          <span className="uppercase tracking-widest text-muted-foreground">Reviewed on</span>
          <span className="font-display font-bold">Behance</span>
          <span className="text-accent">★★★★★</span>
          <span className="text-muted-foreground">731+ views</span>
        </div>
      </div>
    </section>
  );
}
