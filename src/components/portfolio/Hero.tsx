import { motion } from "framer-motion";
import portrait from "@/assets/aman-portrait-cutout.png.asset.json";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-18 sm:pt-24 lg:pt-36 pb-10 sm:pb-16 lg:pb-24 px-5 sm:px-6">
      {/* animated line-art background inspired by thefinch.design */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <svg
          className="hero-line-art absolute right-0 top-0 h-[120%] w-[1100px] max-w-none"
          viewBox="0 0 1100 900"
          fill="none"
          preserveAspectRatio="xMaxYMin meet"
        >
          <defs>
            <path id="hero-arc-outer" d="M 600 900 A 500 500 0 0 1 1100 400" />
            <path id="hero-arc-mid"   d="M 680 900 A 420 420 0 0 1 1100 480" />
            <path id="hero-arc-inner" d="M 760 900 A 340 340 0 0 1 1100 560" />
            <path id="hero-arc-tiny"  d="M 840 900 A 260 260 0 0 1 1100 640" />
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

      <div className="relative z-10 mx-auto max-w-[1300px] grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
        <div className="text-center lg:text-left">
        <motion.h1
          aria-label="Aman Mittal — UI/UX Product Designer, Crafting Intuitive Experiences"
          className="font-display font-light leading-[1.02] tracking-[-0.03em] text-[clamp(1.65rem,7.4vw,4.5rem)] sm:text-[clamp(1.85rem,8vw,4.5rem)]"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
          }}
        >
          <span className="sr-only">Aman Mittal</span>

          <span aria-hidden="true" className="block overflow-hidden">
            <motion.span
              className="block italic font-semibold tracking-tight"
              variants={{
                hidden: { y: "110%", opacity: 0 },
                show: { y: "0%", opacity: 1, transition: { duration: 0.9, ease: easeOutExpo } },
              }}
            >
              UI/UX Product Designer
            </motion.span>
          </span>

          {["Crafting Intuitive", "Experiences"].map((line) => (
            <span key={line} aria-hidden="true" className="block overflow-hidden">
              <motion.span
                className="block"
                variants={{
                  hidden: { y: "110%", opacity: 0 },
                  show: { y: "0%", opacity: 1, transition: { duration: 0.9, ease: easeOutExpo } },
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          className="mx-auto lg:mx-0 mt-3 sm:mt-8 max-w-2xl text-[13px] leading-relaxed sm:text-base md:text-lg text-muted-foreground text-balance"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.6 }}
        >
          I'm <span className="text-foreground font-medium">Aman Mittal</span> — a research-driven
          designer merging strategy with craft to build products across real estate, logistics,
          fintech and SaaS that touch hearts and minds.
        </motion.p>

        <motion.div
          className="mx-auto mt-4 grid w-full max-w-[22rem] grid-cols-2 items-start gap-3 sm:mx-0 sm:mt-10 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-8 sm:gap-y-6 md:gap-10 lg:mt-14 lg:justify-start"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1, delayChildren: 0.85 } },
          }}
        >
          {[
            { n: "1.5+", l: "Years of\nExperience", icon: "★" },
            { n: "11+", l: "Case\nStudies", icon: "◆" },
          ].map((s) => (
            <motion.div
              key={s.l}
              className="flex min-w-0 items-center justify-center gap-2 text-left sm:gap-3"
              variants={{
                hidden: { opacity: 0, y: 20, scale: 0.9 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: easeOutExpo } },
              }}
            >
              <div className="relative grid h-[3.25rem] w-[3.25rem] shrink-0 sm:h-16 sm:w-16 place-items-center rounded-full bg-[color:var(--accent-soft)]">
                <motion.span
                  className="absolute -top-1 -right-1 grid h-5 w-5 sm:h-6 sm:w-6 place-items-center rounded-full bg-accent text-[10px] text-accent-foreground"
                  animate={{ rotate: [0, 12, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  {s.icon}
                </motion.span>
                <span className="font-display text-base sm:text-xl font-semibold">{s.n}</span>
              </div>
              <span className="text-left text-[12px] sm:text-sm font-medium leading-tight whitespace-pre-line">
                {s.l}
              </span>
            </motion.div>
          ))}

          <motion.a
            href="#contact"
            className="hero-cta col-span-2 mx-auto mt-0 hidden w-auto justify-center items-center rounded-full px-7 py-3.5 text-[13px] font-bold tracking-wide text-accent-foreground shadow-2xl shadow-accent/50 sm:mx-0 sm:mt-0 sm:inline-flex sm:px-10 sm:py-5 sm:text-sm"
            style={{ background: "var(--gradient-cta)" }}
            variants={{
              hidden: { opacity: 0, y: 20, scale: 0.9 },
              show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: easeOutExpo } },
            }}
            whileHover={{ y: -3, scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            START A PROJECT
          </motion.a>
        </motion.div>

        <motion.div
          className="mt-8 hidden sm:mt-12 sm:flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-[11px] sm:text-xs"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOutExpo, delay: 1.3 }}
        >
          <span className="uppercase tracking-widest text-muted-foreground">Reviewed on</span>
          <span className="font-display font-bold">Behance</span>
          <span className="text-accent">★★★★★</span>
          <span className="text-muted-foreground">731+ views</span>
        </motion.div>
        </div>

        <motion.div
          className="flex justify-center lg:justify-end order-first lg:order-last"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: easeOutExpo, delay: 0.25 }}
        >
          <div className="relative w-full max-w-[260px] sm:max-w-[360px] lg:max-w-[460px] aspect-[4/5] mx-auto pt-4 sm:pt-8">
            {/* tall arch backdrop */}
            <motion.div
              aria-hidden
              className="absolute left-1/2 -bottom-12 -translate-x-1/2 w-[88%] h-[92%]"
              style={{
                background:
                  "linear-gradient(180deg, oklch(0.78 0.16 70) 0%, oklch(0.86 0.13 75) 60%, oklch(0.92 0.08 80) 100%)",
                borderRadius: "100% 100% 0 0 / 60% 60% 0 0",
                maskImage:
                  "linear-gradient(180deg, #000 0%, #000 82%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(180deg, #000 0%, #000 82%, transparent 100%)",
              }}
              initial={{ scaleY: 0.6, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ duration: 1.1, ease: easeOutExpo, delay: 0.4 }}
            />


            {/* dotted halo ring */}
            <motion.svg
              aria-hidden
              viewBox="0 0 400 400"
              className="absolute left-1/2 top-[8%] -translate-x-1/2 w-[78%] aspect-square"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              <circle
                cx="200"
                cy="200"
                r="180"
                fill="none"
                stroke="oklch(0.35 0.05 70)"
                strokeWidth="1.2"
                strokeDasharray="2 8"
              />
            </motion.svg>

            {/* soft glow */}
            <div
              aria-hidden
              className="absolute inset-0 blur-3xl opacity-40 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 50% 60%, oklch(0.85 0.16 80), transparent 65%)",
              }}
            />

            {/* portrait — full cutout, no frame */}
            <motion.img
              src={portrait.url}
              alt="Portrait of Aman Mittal"
              width={460}
              height={575}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-2xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: easeOutExpo, delay: 0.55 }}
            />

            {/* availability pill */}
            <motion.div
              className="absolute z-20 top-[10%] right-0 flex items-center gap-1.5 rounded-full bg-background/90 backdrop-blur px-2 py-1 text-[9px] font-medium shadow-lg sm:right-0 sm:px-3.5 sm:py-2 sm:text-[11px] sm:gap-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: easeOutExpo, delay: 1.1 }}
            >
              <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-full w-full rounded-full bg-emerald-500" />
              </span>
              Available
              <span className="hidden sm:inline">for work</span>
            </motion.div>

            {/* rotating signature chip */}
            <motion.div
              className="absolute z-20 -bottom-1 -left-2 grid h-[4.5rem] w-[4.5rem] sm:h-28 sm:w-28 place-items-center rounded-full bg-foreground text-background shadow-xl"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: easeOutExpo, delay: 1.2 }}
            >
              <motion.svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              >
                <defs>
                  {/* Path starts at top-center and goes clockwise so text reads naturally */}
                  <path
                    id="hero-badge-circle"
                    d="M 50,12 a 38,38 0 1,1 -0.01,0"
                    fill="none"
                  />
                </defs>
                <text
                  className="fill-background"
                  style={{
                    fontSize: "10px",
                    letterSpacing: "3px",
                    fontWeight: 600,
                    textTransform: "uppercase",
                  }}
                >
                  <textPath
                    href="#hero-badge-circle"
                    startOffset="0"
                  >
                    Product Designer • Aman Mittal •
                  </textPath>
                </text>
              </motion.svg>
              <span className="font-display text-xl sm:text-2xl">A.</span>
            </motion.div>

            {/* floating star sticker */}
            <motion.div
              className="absolute z-20 top-[28%] -right-3 grid place-items-center h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-background shadow-lg"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: easeOutExpo, delay: 1.35 }}
            >
              <motion.span
                className="text-accent text-xl"
                animate={{ rotate: [0, 20, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                ★
              </motion.span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
