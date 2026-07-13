import { motion } from "@/lib/motion";
import { easeOutExpo } from "./tokens";
import {
  PORTRAIT_AVIF_SRCSET,
  PORTRAIT_WEBP,
  PORTRAIT_WEBP_SRCSET,
  PORTRAIT_SIZES,
} from "@/assets/hero/portrait";



export function HeroPortrait() {
  return (
    // Outer wrapper is intentionally NOT animated: it hosts the LCP <picture>,
    // and any opacity/transform on the ancestor delays the LCP paint until
    // hydration + entrance transition finish (~1.1s). Decorative children
    // (backdrop, halo, badges) keep their own entrance animations.
    <div className="flex justify-center lg:justify-end order-first lg:order-last">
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

        {/* portrait, full cutout, no frame. Rendered as a plain <picture>
            (no framer-motion wrapper) so the LCP element paints as soon as
            the byte stream arrives, without waiting for hydration or the
            entrance-transition delay. */}
        <picture>
          <source
            type="image/avif"
            srcSet="/images/aman-portrait-cutout-400.avif 400w, /images/aman-portrait-cutout-480.avif 480w, /images/aman-portrait-cutout-640.avif 640w, /images/aman-portrait-cutout.avif 800w"
            sizes="(min-width: 1024px) 460px, (min-width: 640px) 360px, 240px"
          />
          <source
            type="image/webp"
            srcSet="/images/aman-portrait-cutout-400.webp 400w, /images/aman-portrait-cutout-480.webp 480w, /images/aman-portrait-cutout-640.webp 640w, /images/aman-portrait-cutout.webp 800w"
            sizes="(min-width: 1024px) 460px, (min-width: 640px) 360px, 240px"
          />
          <img
            src="/images/aman-portrait-cutout-480.webp"
            alt="Portrait of Aman Mittal"
            width={460}
            height={575}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-2xl"
          />
        </picture>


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
              <textPath href="#hero-badge-circle" startOffset="0">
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
    </div>
  );
}
