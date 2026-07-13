/**
 * Framer Motion shim used across the app.
 *
 * Re-exports the tiny `m` component under the name `motion` so every
 * call site keeps using `motion.div` / `motion.a` etc. while the
 * bundler only pulls in the ~4.6 kB `m` primitive instead of the full
 * ~34 kB `motion` component tree.
 *
 * Animation features (drag, layout, tap, hover, variants) are loaded
 * lazily by the top-level `<LazyMotion features={domAnimation}>` in
 * `src/routes/__root.tsx`, so the critical bundle stays small on every
 * route.
 */
export {
  m as motion,
  AnimatePresence,
  LazyMotion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
export type { Variants } from "framer-motion";
// NOTE: `domAnimation` is intentionally NOT re-exported here. The
// only caller (`__root.tsx`) imports it via `import("framer-motion")`
// so the ~15 KiB feature bundle stays in its own chunk instead of
// being pulled into the critical entry through this barrel.

