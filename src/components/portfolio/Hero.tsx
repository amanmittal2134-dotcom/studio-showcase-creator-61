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
            <path id="hero-arc-outer" d="M -200 760 A 960 960 0 0 1 760 -200" />
            <path id="hero-arc-inner" d="M 200 760 A 660 660 0 0 1 860 100" />
            <path id="hero-arc-mid" d="M 0 760 A 810 810 0 0 1 810 -50" />
            <path id="hero-arc-tiny" d="M 400 760 A 460 460 0 0 1 860 300" />
            {/* small counter-curve in bottom-left */}
            <path id="hero-arc-left" d="M -50 880 A 320 320 0 0 1 270 560" />
            {/* blue comet: bright dot head, short tapering tail */}
            <linearGradient id="hero-comet-blue" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="oklch(0.45 0.25 260)" stopOpacity="1" />
              <stop offset="0.35" stopColor="oklch(0.45 0.25 260)" stopOpacity="0.5" />
              <stop offset="1" stopColor="oklch(0.45 0.25 260)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hero-comet-amber" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="oklch(0.7 0.18 55)" stopOpacity="1" />
              <stop offset="0.35" stopColor="oklch(0.7 0.18 55)" stopOpacity="0.5" />
              <stop offset="1" stopColor="oklch(0.7 0.18 55)" stopOpacity="0" />
            </linearGradient>
            <filter id="hero-comet-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="0.4" />
            </filter>
            {/* thin tapered tail */}
            <path id="hero-tail-blue" d="M 3 0 Q 0 0.9 -34 0 Q 0 -0.9 3 0 Z" fill="url(#hero-comet-blue)" />
            <path id="hero-tail-amber" d="M 3 0 Q 0 0.9 -34 0 Q 0 -0.9 3 0 Z" fill="url(#hero-comet-amber)" />
          </defs>

          {/* outline arcs */}
          <use href="#hero-arc-outer" className="hero-outline" />
          <use href="#hero-arc-mid" className="hero-outline" />
          <use href="#hero-arc-inner" className="hero-outline" />
          <use href="#hero-arc-tiny" className="hero-outline" />
          <use href="#hero-arc-left" className="hero-outline" />

          {/* comet on bottom-left counter-curve (blue) */}
          <g filter="url(#hero-comet-glow)">
            <g>
              <use href="#hero-tail-blue" />
              <circle r="2.2" fill="oklch(0.45 0.25 260)" />
              <circle r="1.1" fill="oklch(0.85 0.12 250)" />
              <animateMotion dur="7s" repeatCount="indefinite" begin="-4s" rotate="auto">
                <mpath href="#hero-arc-left" />
              </animateMotion>
            </g>
          </g>


          {/* comet on outer arc (amber) */}
          <g filter="url(#hero-comet-glow)">
            <g>
              <use href="#hero-tail-amber" />
              <circle r="2.2" fill="oklch(0.7 0.18 55)" />
              <circle r="1.1" fill="oklch(0.95 0.05 90)" />
              <animateMotion dur="11s" repeatCount="indefinite" rotate="auto">
                <mpath href="#hero-arc-outer" />
              </animateMotion>
            </g>
          </g>

          {/* comet on mid arc (blue) */}
          <g filter="url(#hero-comet-glow)">
            <g>
              <use href="#hero-tail-blue" />
              <circle r="2.2" fill="oklch(0.45 0.25 260)" />
              <circle r="1.1" fill="oklch(0.85 0.12 250)" />
              <animateMotion dur="10s" repeatCount="indefinite" begin="-3s" rotate="auto">
                <mpath href="#hero-arc-mid" />
              </animateMotion>
            </g>
          </g>

          {/* comet on inner arc (amber) */}
          <g filter="url(#hero-comet-glow)">
            <g>
              <use href="#hero-tail-amber" />
              <circle r="2.2" fill="oklch(0.7 0.18 55)" />
              <circle r="1.1" fill="oklch(0.95 0.05 90)" />
              <animateMotion dur="9s" repeatCount="indefinite" begin="-5s" rotate="auto">
                <mpath href="#hero-arc-inner" />
              </animateMotion>
            </g>
          </g>

          {/* comet on tiny arc (blue) */}
          <g filter="url(#hero-comet-glow)">
            <g>
              <use href="#hero-tail-blue" />
              <circle r="2.2" fill="oklch(0.45 0.25 260)" />
              <circle r="1.1" fill="oklch(0.85 0.12 250)" />
              <animateMotion dur="8s" repeatCount="indefinite" begin="-1.5s" rotate="auto">
                <mpath href="#hero-arc-tiny" />
              </animateMotion>
            </g>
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
