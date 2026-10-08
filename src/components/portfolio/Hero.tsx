/**
 * Landing-page hero section.
 *
 * Composes the decorative background, the copy column (headline + CTA), and
 * the portrait column into a responsive two-column grid. Sub-components live
 * in `./hero/` and can be swapped independently.
 */
import { HeroBackground } from "./hero/HeroBackground";
import { HeroCopy } from "./hero/HeroCopy";
import { HeroPortrait } from "./hero/HeroPortrait";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-18 sm:pt-24 lg:pt-36 pb-10 sm:pb-16 lg:pb-24 px-5 sm:px-6"
    >
      <HeroBackground />
      <div className="relative z-10 mx-auto max-w-[1300px] grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
        <HeroCopy />
        <HeroPortrait />
      </div>
    </section>
  );
}
