/**
 * Animated line-art background with orbiting comets. Purely decorative , 
 * marked aria-hidden and pointer-events:none so it never intercepts input.
 * Anchored inside the portrait so its bottom edge clips the lines and comets.
 */
export function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute right-0 top-0 bottom-0 w-[1100px] z-0 overflow-hidden">
      <svg
        className="hero-line-art absolute right-0 top-0 h-[120%] w-[1100px] max-w-none"
        viewBox="0 0 1100 900"
        fill="none"
        preserveAspectRatio="xMaxYMin meet"
      >
        <defs>
          <path id="hero-arc-outer" d="M 600 900 A 500 500 0 0 1 1100 400" />
          <path id="hero-arc-mid" d="M 680 900 A 420 420 0 0 1 1100 480" />
          <path id="hero-arc-inner" d="M 760 900 A 340 340 0 0 1 1100 560" />
          <path id="hero-arc-tiny" d="M 840 900 A 260 260 0 0 1 1100 640" />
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
  );
}
