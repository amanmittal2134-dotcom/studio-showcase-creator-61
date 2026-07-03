import { motion } from "framer-motion";
import { easeOutExpo } from "./tokens";
import { DURATION } from "@/lib/motion-tokens";
import { TYPO } from "@/lib/design-tokens";



const STATS = [
  { n: "1.5+", l: "Years of\nExperience", icon: "★" },
  { n: "11+", l: "Case\nStudies", icon: "◆" },
] as const;

export function HeroCopy() {
  return (
    <div data-testid="hero-copy" className="text-center lg:text-left">
      <motion.h1
        aria-label="Aman Mittal — UI/UX & Product Designer Portfolio, Meerut, India (remote worldwide)"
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
              show: { y: "0%", opacity: 1, transition: { duration: DURATION.slow, ease: easeOutExpo } },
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
                show: { y: "0%", opacity: 1, transition: { duration: DURATION.slow, ease: easeOutExpo } },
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
        transition={{ duration: DURATION.slow, ease: easeOutExpo, delay: 0.6 }}
      >
        I'm <span className="text-foreground font-medium">Aman Mittal</span> — a product
        designer out of Meerut, working with teams on real estate, logistics, fintech and
        SaaS. I like the messy middle and the details nobody notices until they're wrong.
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
        {STATS.map((s) => (
          <motion.div
            key={s.l}
            className="flex min-w-0 items-center justify-center gap-2 text-left sm:gap-3"
            variants={{
              hidden: { opacity: 0, y: 20, scale: 0.9 },
              show: { opacity: 1, y: 0, scale: 1, transition: { duration: DURATION.base, ease: easeOutExpo } },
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
            show: { opacity: 1, y: 0, scale: 1, transition: { duration: DURATION.base, ease: easeOutExpo } },
          }}
          whileHover={{ y: -3, scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          START A PROJECT
        </motion.a>
      </motion.div>

      <motion.div
        className="mt-8 hidden sm:mt-12 sm:flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATION.base, ease: easeOutExpo, delay: 1.3 }}
      >
        <span className={`${TYPO.eyebrowLoose} text-muted-foreground`}>Reviewed on</span>
        <span className="font-display font-bold text-xs">Behance</span>
        <span className="text-accent text-xs">★★★★★</span>
        <span className="text-muted-foreground text-xs">731+ views</span>
      </motion.div>
    </div>
  );
}
