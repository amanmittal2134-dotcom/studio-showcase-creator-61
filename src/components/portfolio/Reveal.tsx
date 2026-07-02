/**
 * Framer-motion helpers for the marketing pages.
 *
 * - `<Reveal>` — fade+lift a block into view once (or on every re-enter
 *   via `once={false}`). Honors `prefers-reduced-motion` and skips
 *   animation for those users.
 * - `staggerContainer` / `staggerItem` — variants that, when composed on
 *   a parent + children, produce the staggered entry used by the work
 *   grid and testimonial cards.
 */
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { type ReactNode } from "react";
import {
  DURATION,
  EASE_OUT_EXPO,
  staggerContainer as sharedStaggerContainer,
  staggerItem as sharedStaggerItem,
} from "@/lib/motion-tokens";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
};

export function Reveal({ children, delay = 0, y = 24, className, once = true }: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration: DURATION.base, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Re-export the shared stagger variants so existing imports keep working.
export const staggerContainer: Variants = sharedStaggerContainer;
export const staggerItem: Variants = sharedStaggerItem;

