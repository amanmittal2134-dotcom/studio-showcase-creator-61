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
import { Link } from "@tanstack/react-router";

const PROOF = [
  { to: "/work/propease", name: "Propease", note: "70-screen real estate MVP" },
  { to: "/work/airshipsend", name: "Airship Send", note: "Customer, admin and rider apps" },
  { to: "/work/orderuk", name: "Order.uk", note: "Food delivery redesign" },
] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-18 sm:pt-24 lg:pt-36 pb-10 sm:pb-16 lg:pb-24 px-5 sm:px-6"
    >
      <HeroBackground />
      <div className="relative z-10 mx-auto max-w-[1300px] grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-6 sm:gap-8 lg:gap-12 items-center">
        <HeroCopy />
        <HeroPortrait />
      </div>
      <ul aria-label="Selected work" className="relative z-10 mx-auto mt-12 lg:mt-16 max-w-[1300px] grid grid-cols-1 sm:grid-cols-3 gap-3">
        {PROOF.map((p) => (
          <li key={p.to}>
            <Link
              to={p.to}
              className="block h-full rounded-2xl border border-border bg-background/70 p-4 active:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span className="block font-display font-semibold">{p.name}</span>
              <span className="block text-sm text-muted-foreground">{p.note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
