export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 px-6">
      {/* animated line-art background inspired by thefinch.design */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <svg
          className="hero-line-art absolute right-0 top-0 h-[120%] w-[1100px] max-w-none"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 45%, transparent 75%)",
            maskImage: "linear-gradient(to bottom, black 0%, black 45%, transparent 75%)",
          }}
          viewBox="0 0 1100 900"
          fill="none"
          preserveAspectRatio="xMaxYMin meet"
        >
          <defs>
            <path id="hero-arc-outer" d="M -200 760 Q 550 760 800 510 Q 1050 260 1050 -200" />
            <path id="hero-arc-inner" d="M 200 760 Q 700 760 850 610 Q 1000 460 1000 -50" />
            {/* gradient along the teardrop: bright at head (right), fading toward tail (left) */}
            <linearGradient id="hero-comet-grad" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="oklch(0.32 0.18 255)" stopOpacity="1" />
              <stop offset="0.5" stopColor="oklch(0.32 0.18 255)" stopOpacity="0.55" />
              <stop offset="1" stopColor="oklch(0.32 0.18 255)" stopOpacity="0" />
            </linearGradient>
            <filter id="hero-comet-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1.2" />
            </filter>
            {/* teardrop comet: pointed head at +12, tapered tail back to -90 */}
            <path
              id="hero-comet"
              d="M 12 0 Q 0 1.6 -90 0 Q 0 -1.6 12 0 Z"
              fill="url(#hero-comet-grad)"
            />
          </defs>

          {/* outline arcs */}
          <use href="#hero-arc-outer" className="hero-outline" />
          <use href="#hero-arc-inner" className="hero-outline" />

          {/* comet on outer arc */}
          <g filter="url(#hero-comet-glow)">
            <use href="#hero-comet">
              <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
                <mpath href="#hero-arc-outer" />
              </animateMotion>
            </use>
          </g>

          {/* comet on inner arc — offset & slower */}
          <g filter="url(#hero-comet-glow)" opacity="0.7">
            <use href="#hero-comet">
              <animateMotion dur="9s" repeatCount="indefinite" begin="-2.5s" rotate="auto">
                <mpath href="#hero-arc-inner" />
              </animateMotion>
            </use>
          </g>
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
