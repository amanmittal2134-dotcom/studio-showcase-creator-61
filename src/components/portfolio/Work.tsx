import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Reveal, staggerContainer, staggerItem } from "./Reveal";
import snapbuzzThumb from "@/assets/snapbuzz/home-screen.png.asset.json";
import snapbuzzProfile from "@/assets/snapbuzz/profile.png.asset.json";
import snapbuzzPost from "@/assets/snapbuzz/post-1.png.asset.json";
import visionhubThumb from "@/assets/visionhub/dashboard-1.png.asset.json";
import visionhubEmp from "@/assets/visionhub/employees-list.png.asset.json";
import visionhubVac from "@/assets/visionhub/vacancies-list.png.asset.json";
import fastpayThumb from "@/assets/fastpay/home.jpg.asset.json";
import fastpayCards from "@/assets/fastpay/cards.jpg.asset.json";
import fastpayTrans from "@/assets/fastpay/transactions.jpg.asset.json";
import healthcareThumb from "@/assets/healthcare/landing.png.asset.json";
import propeaseThumb from "@/assets/propease/propease-main-page.png.asset.json";
import propeaseListing from "@/assets/propease/listing-1.png.asset.json";
import propeaseDetail from "@/assets/propease/property-detail.png.asset.json";
import ecomThumb from "@/assets/ecom/home.png.asset.json";
import ecomDetail from "@/assets/ecom/detail-product.png.asset.json";
import ecomCart from "@/assets/ecom/cart.png.asset.json";
import realestateThumb from "@/assets/realestate/landing.png.asset.json";
import flavorizeThumb from "@/assets/flavorize/landing.png.asset.json";
import chauferThumb from "@/assets/chaufer/landing.png.asset.json";
import airshipThumb from "@/assets/airship/home.jpg.asset.json";
import airshipDispatch from "@/assets/airship/dispatch.png.asset.json";
import airshipFood from "@/assets/airship/food.png.asset.json";

const work = [
  { year: "2025", tags: ["Mobile", "Case Study"], title: "Snapbuzz — Social Mobile App", likes: 28, views: 64, imgs: [snapbuzzThumb.url, snapbuzzProfile.url, snapbuzzPost.url], href: "/work/snapbuzz", internal: true, kind: "mobile" as const, bg: "linear-gradient(135deg, oklch(0.82 0.14 25), oklch(0.72 0.18 350))" },
  { year: "2025", tags: ["Web", "Case Study"], title: "Vision Hub HR Dashboard", likes: 33, views: 80, imgs: [visionhubThumb.url, visionhubEmp.url, visionhubVac.url], href: "/work/visionhub", internal: true, kind: "web" as const, bg: "linear-gradient(135deg, oklch(0.78 0.12 250), oklch(0.85 0.10 200))" },
  { year: "2025", tags: ["Mobile", "Case Study"], title: "Airship Send — Multi-Service App", likes: 22, views: 25, imgs: [airshipThumb.url, airshipFood.url, airshipDispatch.url], href: "/work/airshipsend", internal: true, kind: "mobile" as const, bg: "linear-gradient(135deg, oklch(0.85 0.12 80), oklch(0.78 0.14 40))" },
  { year: "2024", tags: ["Mobile", "Case Study"], title: "FastPay Finance App", likes: 29, views: 71, imgs: [fastpayThumb.url, fastpayCards.url, fastpayTrans.url], href: "/work/fastpay", internal: true, kind: "mobile" as const, bg: "linear-gradient(135deg, oklch(0.80 0.14 145), oklch(0.85 0.10 180))" },
  { year: "2024", tags: ["Web", "Real Estate"], title: "Propease — Property Web App", likes: 41, views: 98, imgs: [propeaseThumb.url, propeaseListing.url, propeaseDetail.url], href: "/work/propease", internal: true, kind: "web" as const, bg: "linear-gradient(135deg, oklch(0.82 0.10 220), oklch(0.88 0.08 260))" },
  { year: "2024", tags: ["Web", "E-commerce"], title: "E-Commerce Storefront", likes: 36, views: 82, imgs: [ecomThumb.url, ecomDetail.url, ecomCart.url], href: "/work/ecom", internal: true, kind: "web" as const, bg: "linear-gradient(135deg, oklch(0.88 0.12 60), oklch(0.82 0.14 30))" },
  { year: "2024", tags: ["Web", "Healthcare"], title: "AB Healthcare — Medical Landing", likes: 33, views: 54, imgs: [healthcareThumb.url], href: "/work/healthcare", internal: true, kind: "web" as const, bg: "linear-gradient(135deg, oklch(0.85 0.10 200), oklch(0.90 0.08 160))" },
  { year: "2024", tags: ["Web", "Food & Lifestyle"], title: "Flavoriz — Culinary Recipe Platform", likes: 26, views: 61, imgs: [flavorizeThumb.url], href: "/work/flavorize", internal: true, kind: "web" as const, bg: "linear-gradient(135deg, oklch(0.86 0.14 70), oklch(0.80 0.16 35))" },
  { year: "2024", tags: ["Web", "Real Estate"], title: "Luxury Real Estate Landing", likes: 38, views: 87, imgs: [realestateThumb.url], href: "/work/realestate", internal: true, kind: "web" as const, bg: "linear-gradient(135deg, oklch(0.75 0.08 60), oklch(0.65 0.06 40))" },
  { year: "2024", tags: ["Web", "Luxury Mobility"], title: "Chaufer — Premium Riyadh Chauffeur", likes: 31, views: 58, imgs: [chauferThumb.url], href: "/work/chaufer", internal: true, kind: "web" as const, bg: "linear-gradient(135deg, oklch(0.30 0.04 240), oklch(0.20 0.03 260))" },
  { year: "2024", tags: ["Web", "F&B"], title: "YUM Catering Landing Page", likes: 24, views: 49, imgs: ["https://mir-s3-cdn-cf.behance.net/projects/404/b81432221716423.Y3JvcCw4MDgsNjMyLDQ2LDA.png"], kind: "web" as const, bg: "linear-gradient(135deg, oklch(0.85 0.12 90), oklch(0.78 0.14 50))" },
  { year: "2024", tags: ["Mobile", "E-commerce"], title: "CEMA Furniture Shopping App", likes: 19, views: 38, imgs: ["https://mir-s3-cdn-cf.behance.net/projects/404/546c80221340847.Y3JvcCw4MDgsNjMyLDAsMA.png"], kind: "mobile" as const, bg: "linear-gradient(135deg, oklch(0.82 0.06 60), oklch(0.75 0.05 40))" },
];

export function Work() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? work : work.slice(0, 6);
  return (
    <section id="work" className="px-6 py-28 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14">
          <div className="inline-flex items-center gap-3 mb-8">
            <span className="h-px w-12 bg-foreground/20" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">Selected Work</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h2 className="lg:col-span-7 text-5xl md:text-6xl font-medium tracking-tight text-balance leading-[0.95]">
              Recent case studies <br className="hidden md:block" />& shipped products.
            </h2>
            <p className="lg:col-span-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-md lg:pb-2 lg:ml-auto">
              A curated selection of product, web, and mobile design projects spanning fintech, real estate, healthcare and more.
            </p>
          </div>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {visible.map((p) => {

            const cardInner = (
              <>
                <div
                  className="relative overflow-hidden rounded-xl aspect-[4/3] flex items-end justify-center"
                  style={{ background: p.bg }}
                >
                  {/* soft light wash */}
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-60 mix-blend-soft-light"
                    style={{
                      background:
                        "radial-gradient(120% 80% at 20% 0%, rgba(255,255,255,0.55), transparent 60%)",
                    }}
                  />
                  {p.kind === "mobile" ? (
                    <div className="relative mt-6 h-[90%] w-full flex items-end justify-center gap-3">
                      {p.imgs.slice(0, 3).map((src, i, arr) => {
                        const n = arr.length;
                        const center = (n - 1) / 2;
                        const offset = i - center;
                        const rotate = offset * 6;
                        const translateY = Math.abs(offset) * 10;
                        const z = 10 - Math.abs(offset);
                        return (
                          <div
                            key={src + i}
                            className="relative w-[26%] aspect-[9/19] rounded-[20px] bg-black p-[4px] shadow-[0_28px_50px_-18px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-out"
                            style={{
                              transform: `translateY(${translateY}px) rotate(${rotate}deg)`,
                              zIndex: z,
                            }}
                          >
                            <div className="relative h-full w-full overflow-hidden rounded-[16px] bg-background" style={{ containerType: "size" } as React.CSSProperties}>
                              <img
                                src={src}
                                alt={p.title}
                                loading="lazy"
                                className="absolute top-0 left-0 w-full h-auto translate-y-0 group-hover:[transform:translateY(calc(-100%+100cqh))] transition-transform duration-[6000ms] ease-in-out"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="relative mt-6 mx-6 w-[88%]">
                      {p.imgs[1] && (
                        <div
                          className="absolute -right-3 -top-3 w-[55%] rounded-lg bg-background shadow-[0_20px_40px_-15px_rgba(0,0,0,0.4)] overflow-hidden rotate-3 transition-transform duration-700 ease-out group-hover:translate-x-2 group-hover:-translate-y-1"
                          style={{ zIndex: 1 }}
                        >
                          <div className="aspect-[16/10] overflow-hidden" style={{ containerType: "size" } as React.CSSProperties}>
                            <img src={p.imgs[1]} alt={p.title} loading="lazy" className="absolute top-0 left-0 w-full h-auto" />
                          </div>
                        </div>
                      )}
                      <div
                        className="relative w-full rounded-t-xl bg-background shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] overflow-hidden transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-[1.02]"
                        style={{ zIndex: 2 }}
                      >
                        <div className="flex items-center gap-1.5 border-b border-border/60 bg-secondary/80 px-2.5 py-1.5">
                          <span className="h-2 w-2 rounded-full bg-red-400/70" />
                          <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                        </div>
                        <div className="relative aspect-[16/10] overflow-hidden" style={{ containerType: "size" } as React.CSSProperties}>
                          <img
                            src={p.imgs[0]}
                            alt={p.title}
                            loading="lazy"
                            className="absolute top-0 left-0 w-full h-auto translate-y-0 group-hover:[transform:translateY(calc(-100%+100cqh))] transition-transform duration-[6000ms] ease-in-out"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  <span className="absolute bottom-3 left-3 h-7 px-2.5 inline-flex items-center rounded-lg bg-background/95 backdrop-blur text-[12px] font-medium text-foreground/80 z-10">
                    {p.year}
                  </span>
                  {p.internal && (
                    <span className="absolute top-3 right-3 h-7 px-2.5 inline-flex items-center rounded-lg bg-accent text-accent-foreground text-[11px] font-semibold tracking-wide uppercase z-10">
                      Case study
                    </span>
                  )}
                </div>
                <div className="pt-4">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="h-8 px-3 inline-flex items-center rounded-lg border border-border bg-background text-[13px] font-medium text-foreground/80 leading-none"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-[22px] leading-snug font-medium tracking-tight text-foreground group-hover:text-accent transition-colors duration-200">
                    {p.title}
                  </h3>
                  <div className="mt-3 pt-3 border-t border-border flex items-center gap-5 text-[13px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                      {p.likes}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5C21.27 7.61 17 4.5 12 4.5zm0 12.5a5 5 0 110-10 5 5 0 010 10zm0-8a3 3 0 100 6 3 3 0 000-6z" />
                      </svg>
                      {p.views}
                    </span>
                  </div>
                </div>
              </>
            );

            return p.internal && p.href ? (
              <motion.div key={p.title} variants={staggerItem}>
                <Link to={p.href} className="group flex flex-col">
                  {cardInner}
                </Link>
              </motion.div>
            ) : (
              <motion.div key={p.title} variants={staggerItem}>
                <a
                  href={p.href ?? "https://www.behance.net/amanmittal17"}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col"
                >
                  {cardInner}
                </a>
              </motion.div>
            );
          })}
        </motion.div>


        <div className="mt-20 flex flex-wrap gap-3 justify-center">
          {work.length > 6 && (
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="group inline-flex items-center gap-2 h-10 pl-6 pr-5 rounded-full bg-foreground text-background text-sm font-medium tracking-[0.01em] transition-colors duration-200 hover:bg-accent hover:text-accent-foreground"
            >
              {showAll ? "Show less" : `See all case studies (${work.length})`}
              <svg className={`w-[18px] h-[18px] transition-transform duration-200 ${showAll ? "rotate-180" : "group-hover:translate-y-0.5"}`} viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 16l-6-6h12z" />
              </svg>
            </button>
          )}
          <a
            href="https://www.behance.net/amanmittal17"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 h-10 pl-6 pr-5 rounded-full border border-border bg-background text-foreground text-sm font-medium tracking-[0.01em] transition-colors duration-200 hover:bg-accent hover:text-accent-foreground hover:border-accent"
          >
            See all on Behance
            <svg className="w-[18px] h-[18px] transition-transform duration-200 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.01 11H4v2h12.01v3L20 12l-3.99-4z" />
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
}
