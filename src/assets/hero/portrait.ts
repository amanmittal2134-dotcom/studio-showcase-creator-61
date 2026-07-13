/**
 * Hashed URLs for the hero portrait, exported once so both the LCP
 * <picture> in HeroPortrait and the <link rel="preload"> in the home
 * route's head() reference the same fingerprinted /assets/*.avif files.
 *
 * Moved out of /public/images/ so Vite hashes them into /assets/ where
 * Lovable's Worker cache-control middleware sets `public, max-age=31536000,
 * immutable`. /public files are served directly by Cloudflare's static
 * asset layer and bypass the Worker, so their cache-control is empty and
 * PageSpeed flags "Use efficient cache lifetimes".
 */
import avif400 from "./aman-portrait-cutout-400.avif?url";
import avif480 from "./aman-portrait-cutout-480.avif?url";
import avif640 from "./aman-portrait-cutout-640.avif?url";
import avif800 from "./aman-portrait-cutout.avif?url";
import webp400 from "./aman-portrait-cutout-400.webp?url";
import webp480 from "./aman-portrait-cutout-480.webp?url";
import webp640 from "./aman-portrait-cutout-640.webp?url";
import webp800 from "./aman-portrait-cutout.webp?url";

export const PORTRAIT_AVIF = {
  w400: avif400,
  w480: avif480,
  w640: avif640,
  w800: avif800,
} as const;

export const PORTRAIT_WEBP = {
  w400: webp400,
  w480: webp480,
  w640: webp640,
  w800: webp800,
} as const;

export const PORTRAIT_AVIF_SRCSET = `${avif400} 400w, ${avif480} 480w, ${avif640} 640w, ${avif800} 800w`;
export const PORTRAIT_WEBP_SRCSET = `${webp400} 400w, ${webp480} 480w, ${webp640} 640w, ${webp800} 800w`;
export const PORTRAIT_SIZES =
  "(min-width: 1024px) 460px, (min-width: 640px) 360px, 240px";
