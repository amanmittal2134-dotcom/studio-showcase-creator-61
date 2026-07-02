/**
 * Motion tokens for case-study pages.
 * Re-exports the shared site-wide tokens from `@/lib/motion-tokens` so
 * every `/work/*` page uses the same easing curve and `fadeUp` variant
 * as the marketing pages and HeroCopy.
 */
export { EASE_OUT_EXPO as ease, fadeUp } from "@/lib/motion-tokens";
