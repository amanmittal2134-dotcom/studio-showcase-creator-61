/**
 * Motion tokens shared by every case-study page.
 * `ease` is the standard "expo-out" curve; `fadeUp` is the default
 * enter transition used by <Reveal/>.
 */
export const ease = [0.16, 1, 0.3, 1] as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
} as const;
