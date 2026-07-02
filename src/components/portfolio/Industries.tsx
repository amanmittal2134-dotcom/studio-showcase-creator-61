/**
 * "Industries" grid — six vertical cards linking to a flagship case study
 * per vertical (SaaS, Fintech, Real Estate, Hospitality, Logistics,
 * Lighting). Border classes conditionally paint dividers so the grid reads
 * as one connected block at every breakpoint.
 */
import { Link } from "@tanstack/react-router";
import { LayoutGrid, Wallet, Building2, Hotel, Truck, Lightbulb, ArrowUpRight, type LucideIcon } from "lucide-react";

type Industry = {
  num: string;
  title: string;
  desc: string;
  brand: string;
  href: string;
  icon: LucideIcon;
  highlight?: boolean;
};

const industries: Industry[] = [
  { num: "01", title: "SaaS / HR.", desc: "Dashboards, admin tools and data-heavy people interfaces.", brand: "VisionHub", href: "/work/visionhub", icon: LayoutGrid },
  { num: "02", title: "Fintech.", desc: "Wallets, payments and banking flows that feel trusted.", brand: "FastPay", href: "/work/fastpay", icon: Wallet },
  { num: "03", title: "Real Estate.", desc: "Property discovery and listing platforms, end to end.", brand: "Propease", href: "/work/propease", icon: Building2 },
  { num: "04", title: "Hospitality.", desc: "Five-star resort storefronts and booking experiences.", brand: "Luxe Haven", href: "/work/luxehaven", icon: Hotel },
  { num: "05", title: "Logistics.", desc: "Multi-service delivery, errands and dispatch flows.", brand: "Airship Send", href: "/work/airshipsend", icon: Truck },
  { num: "06", title: "Pro Lighting.", desc: "Hardware brand systems and product catalogues.", brand: "Advatek", href: "/work/advatek", icon: Lightbulb },
];

export function Industries() {
  return (
    <section id="industries" className="px-6 py-28 bg-background">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Industries</div>
            <h2 className="mt-4 text-4xl md:text-6xl font-medium tracking-tight">
              Designing across <span className="italic font-serif">six</span> verticals.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground text-base">
            From fintech wallets to clinical tools — patterns refined across product categories,
            applied to your context.
          </p>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-border rounded-[2rem] overflow-hidden">
          {industries.map((it, i) => {
            const Icon = it.icon;
            return (
              <li
                key={it.num}
                className={`relative group overflow-hidden border-border transition-colors duration-500 ${
                  i !== industries.length - 1 ? "border-b" : ""
                } ${i % 2 === 0 ? "md:border-r" : "md:border-b-0"} ${
                  i % 3 !== 2 ? "lg:border-r" : ""
                } ${i < 3 ? "lg:border-b" : "lg:border-b-0"} ${it.highlight ? "bg-muted/40" : "bg-background"} hover:bg-foreground`}
              >
                {/* Accent sweep */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/0 blur-3xl transition-all duration-700 group-hover:bg-accent/30"
                />
                <Link to={it.href} className="relative block p-8 md:p-10 min-h-[320px] flex flex-col">
                  <div className="flex items-start justify-between">
                    <span className="text-sm tracking-widest text-muted-foreground transition-colors duration-300 group-hover:text-background/60">
                      {it.num} / 06
                    </span>
                    <span
                      className={`grid h-12 w-12 place-items-center rounded-2xl border border-border transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent ${
                        it.highlight ? "bg-accent text-accent-foreground border-accent" : "bg-background text-foreground"
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                  </div>

                  <div className="mt-auto pt-16">
                    <h3 className="text-4xl md:text-5xl font-medium tracking-tight transition-all duration-500 group-hover:text-background group-hover:translate-x-1">
                      {it.title}
                    </h3>
                    <p className="mt-5 text-base text-muted-foreground max-w-xs leading-relaxed transition-colors duration-300 group-hover:text-background/70">
                      {it.desc}
                    </p>

                    <div className="mt-10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors duration-300 group-hover:text-accent">
                        See case study
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </span>
                      <span className="text-sm text-muted-foreground transition-colors duration-300 group-hover:text-background/50">
                        {it.brand}
                      </span>
                    </div>

                    {/* Animated underline bar */}
                    <span
                      aria-hidden
                      className="absolute left-0 bottom-0 h-[2px] w-0 bg-accent transition-all duration-500 group-hover:w-full"
                    />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
