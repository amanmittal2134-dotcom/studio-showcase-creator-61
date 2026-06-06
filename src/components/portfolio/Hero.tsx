export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 px-6">
      {/* animated line-art background inspired by thefinch.design */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <svg
          className="hero-line-art absolute right-0 top-0 h-[120%] w-[1100px] max-w-none"
          viewBox="0 0 1100 900"
          fill="none"
          preserveAspectRatio="xMaxYMin meet"
        >
          <defs>
            <path id="hero-arc-outer" d="M -200 760 Q 550 760 800 510 Q 1050 260 1050 -200" />
            <path id="hero-arc-inner" d="M 200 760 Q 700 760 850 610 Q 1000 460 1000 -50" />
            <filter id="hero-comet-glow" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>

          {/* outline arcs */}
          <use href="#hero-arc-outer" className="hero-outline" />
          <use href="#hero-arc-inner" className="hero-outline" />

          {/* COMET on outer arc — bright head + tapered tail via stacked dots */}
          {[
            { r: 4.5, o: 1, delay: "0s" },
            { r: 3.6, o: 0.7, delay: "-0.06s" },
            { r: 2.8, o: 0.5, delay: "-0.12s" },
            { r: 2.2, o: 0.35, delay: "-0.18s" },
            { r: 1.6, o: 0.22, delay: "-0.24s" },
            { r: 1.1, o: 0.12, delay: "-0.3s" },
          ].map((p, i) => (
            <circle
              key={`o-${i}`}
              r={p.r}
              fill="var(--motion-warm)"
              opacity={p.o}
              filter={i === 0 ? "url(#hero-comet-glow)" : undefined}
            >
              <animateMotion dur="7s" repeatCount="indefinite" begin={p.delay} rotate="auto">
                <mpath href="#hero-arc-outer" />
              </animateMotion>
            </circle>
          ))}

          {/* COMET on inner arc — slower, slightly dimmer */}
          {[
            { r: 3.6, o: 0.9, delay: "-2s" },
            { r: 2.8, o: 0.6, delay: "-2.06s" },
            { r: 2.2, o: 0.4, delay: "-2.12s" },
            { r: 1.6, o: 0.25, delay: "-2.18s" },
            { r: 1.1, o: 0.14, delay: "-2.24s" },
          ].map((p, i) => (
            <circle
              key={`i-${i}`}
              r={p.r}
              fill="var(--accent)"
              opacity={p.o}
              filter={i === 0 ? "url(#hero-comet-glow)" : undefined}
            >
              <animateMotion dur="9s" repeatCount="indefinite" begin={p.delay}>
                <mpath href="#hero-arc-inner" />
              </animateMotion>
            </circle>
          ))}
        </svg>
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
