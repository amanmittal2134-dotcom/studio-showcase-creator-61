import { Link } from "@tanstack/react-router";
import { LayoutGrid, Wallet, Stethoscope, ShoppingBag, GraduationCap, UtensilsCrossed, ArrowUpRight, type LucideIcon } from "lucide-react";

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
  { num: "01", title: "SaaS.", desc: "Dashboards, admin tools and data-heavy interfaces.", brand: "VisionHub", href: "/work/visionhub", icon: LayoutGrid },
  { num: "02", title: "Fintech.", desc: "Wallets, payments and banking flows that feel trusted.", brand: "FastPay", href: "/work/fastpay", icon: Wallet, highlight: true },
  { num: "03", title: "Healthcare.", desc: "Patient journeys and clinical tools, calmly designed.", brand: "ProHealth", href: "/work/healthcare", icon: Stethoscope },
  { num: "04", title: "E-commerce.", desc: "Storefronts and checkouts built to convert.", brand: "LuxeHaven", href: "/work/luxehaven", icon: ShoppingBag },
  { num: "05", title: "Education.", desc: "Playful learning experiences kids and parents love.", brand: "KidLearn", href: "/work/flavorize", icon: GraduationCap },
  { num: "06", title: "Foodtech.", desc: "Discovery, ordering and delivery, end to end.", brand: "Flavorize", href: "/work/flavorize", icon: UtensilsCrossed },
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
                className={`relative group border-border ${
                  i % 3 !== 2 ? "lg:border-r" : ""
                } ${i % 2 !== 1 ? "md:border-r lg:border-r" : "md:border-r-0"} ${
                  i < industries.length - (industries.length % 3 || 3) ? "border-b" : ""
                } ${it.highlight ? "bg-muted/40" : "bg-background"}`}
              >
                <Link to={it.href} className="block p-8 md:p-10 min-h-[320px] flex flex-col">
                  <div className="flex items-start justify-between">
                    <span className="text-sm tracking-widest text-muted-foreground">
                      {it.num} / 06
                    </span>
                    <span
                      className={`grid h-12 w-12 place-items-center rounded-2xl border border-border transition-colors ${
                        it.highlight ? "bg-accent text-accent-foreground border-accent" : "bg-background text-foreground"
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                  </div>

                  <div className="mt-auto pt-16">
                    <h3 className="text-4xl md:text-5xl font-medium tracking-tight">{it.title}</h3>
                    <p className="mt-5 text-base text-muted-foreground max-w-xs leading-relaxed">
                      {it.desc}
                    </p>

                    <div className="mt-10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
                        See case study
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                      <span className="text-sm text-muted-foreground">{it.brand}</span>
                    </div>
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
