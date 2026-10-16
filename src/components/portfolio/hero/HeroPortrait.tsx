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
    <div className="flex justify-center lg:justify-end order-last">
      <div className="relative w-full max-w-[260px] sm:max-w-[360px] lg:max-w-[460px] aspect-[4/5] mx-auto mt-4 sm:mt-8">
        {/* tall arch backdrop */}
        <motion.div
          aria-hidden
          className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[88%] h-[92%]"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.78 0.16 70) 0%, oklch(0.86 0.13 75) 60%, oklch(0.92 0.08 80) 100%)",
            borderRadius: "100% 100% 0 0 / 60% 60% 0 0",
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

        {/* portrait, full cutout, no frame. Rendered as a plain <picture>
            (no framer-motion wrapper) so the LCP element paints as soon as
            the byte stream arrives, without waiting for hydration or the
            entrance-transition delay. */}
        <picture className="absolute inset-0 z-10">
          <source
            type="image/avif"
            srcSet={PORTRAIT_AVIF_SRCSET}
            sizes={PORTRAIT_SIZES}
          />
          <source
            type="image/webp"
            srcSet={PORTRAIT_WEBP_SRCSET}
            sizes={PORTRAIT_SIZES}
          />
          <img
            src={PORTRAIT_WEBP.w480}
            alt="Aman Mittal, product designer, smiling in a dark suit and blue tie against a warm golden arch"
            data-no-parallax
            data-no-hover
            width={460}
            height={575}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="h-full w-full object-contain object-bottom drop-shadow-2xl"
          />
        </picture>



        {/* floating star sticker */}
        <motion.div
          className="absolute z-20 top-[28%] -right-3 grid place-items-center h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-background shadow-lg"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: easeOutExpo, delay: 1.35 }}
        >
          <span className="text-accent text-xl hero-star-wiggle">★</span>
        </motion.div>

      </div>
    </div>
  );
}
