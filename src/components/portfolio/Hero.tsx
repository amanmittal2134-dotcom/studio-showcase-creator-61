import { motion } from "framer-motion";
import portrait from "@/assets/aman-portrait-cutout.png.asset.json";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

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

      <div className="relative z-10 mx-auto max-w-[1300px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 text-center lg:text-left">
        <motion.h1
          className="font-display font-light leading-[1.05] tracking-[-0.03em] text-[clamp(2.5rem,7.5vw,6.5rem)]"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
          }}
        >
          {["Crafting Intuitive", "Experiences as a"].map((line) => (
            <span key={line} className="block overflow-hidden">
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
          <span className="block overflow-hidden">
            <motion.span
              className="block italic font-semibold tracking-tight"
              variants={{
                hidden: { y: "110%", opacity: 0 },
                show: { y: "0%", opacity: 1, transition: { duration: 1, ease: easeOutExpo } },
              }}
            >
              UI/UX Product Designer
            </motion.span>
          </span>
        </motion.h1>

        <motion.p
          className="mx-auto lg:mx-0 mt-8 max-w-2xl text-base md:text-lg text-muted-foreground text-balance"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.6 }}
        >
          I'm <span className="text-foreground font-medium">Aman Mittal</span> — a research-driven
          designer merging strategy with craft to build products across real estate, logistics,
          fintech and SaaS that touch hearts and minds.
        </motion.p>

        <motion.div
          className="mt-14 flex flex-wrap items-center justify-center lg:justify-start gap-6 md:gap-10"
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
              className="flex items-center gap-3"
              variants={{
                hidden: { opacity: 0, y: 20, scale: 0.9 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: easeOutExpo } },
              }}
            >
              <div className="relative grid h-16 w-16 place-items-center rounded-full bg-[color:var(--accent-soft)]">
                <motion.span
                  className="absolute -top-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-accent text-[10px] text-accent-foreground"
                  animate={{ rotate: [0, 12, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  {s.icon}
                </motion.span>
                <span className="font-display text-xl font-semibold">{s.n}</span>
              </div>
              <span className="text-left text-sm font-medium leading-tight whitespace-pre-line">
                {s.l}
              </span>
            </motion.div>
          ))}

          <motion.a
            href="#contact"
            className="hero-cta inline-flex items-center rounded-full px-10 py-5 text-sm font-bold tracking-wide text-accent-foreground shadow-2xl shadow-accent/50"
            style={{ background: "var(--gradient-cta)" }}
            variants={{
              hidden: { opacity: 0, y: 20, scale: 0.9 },
              show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: easeOutExpo } },
            }}
            whileHover={{ y: -3, scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            LET'S TALK
          </motion.a>
        </motion.div>

        <motion.div
          className="mt-12 flex items-center justify-center lg:justify-start gap-3 text-xs"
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
          className="lg:col-span-5 flex justify-center lg:justify-end order-first lg:order-last"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: easeOutExpo, delay: 0.25 }}
        >
          <div className="relative w-full max-w-[440px]">
            {/* offset accent frame */}
            <motion.div
              aria-hidden
              className="absolute inset-0 rounded-[2rem] border-2 border-accent"
              initial={{ x: 0, y: 0 }}
              animate={{ x: 16, y: 16 }}
              transition={{ duration: 1.2, ease: easeOutExpo, delay: 0.55 }}
            />
            {/* soft glow */}
            <div
              aria-hidden
              className="absolute -inset-10 rounded-full blur-3xl opacity-40"
              style={{ background: "radial-gradient(circle, oklch(0.85 0.16 80), transparent 65%)" }}
            />
            {/* portrait card */}
            <div className="relative overflow-hidden rounded-[2rem] bg-[color:var(--accent-soft)] shadow-2xl">
              <img
                src={portrait.url}
                alt="Portrait of Aman Mittal"
                className="block w-full h-auto object-cover"
              />
              {/* corner availability badge */}
              <motion.div
                className="absolute top-5 left-5 flex items-center gap-2 rounded-full bg-background/85 backdrop-blur px-3 py-1.5 text-[11px] font-medium shadow-md"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: easeOutExpo, delay: 1.1 }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Available for work
              </motion.div>
            </div>
            {/* rotating signature chip */}
            <motion.div
              className="absolute -bottom-6 -left-6 grid h-24 w-24 place-items-center rounded-full bg-foreground text-background shadow-xl"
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
                  <path id="hero-badge-circle" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
                </defs>
                <text className="fill-background" style={{ fontSize: "10.5px", letterSpacing: "2px" }}>
                  <textPath href="#hero-badge-circle">AMAN MITTAL • PRODUCT DESIGNER • </textPath>
                </text>
              </motion.svg>
              <span className="font-display text-2xl">A.</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
