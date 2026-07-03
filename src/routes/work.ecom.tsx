import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import {
  SectionLabel,
  Reveal,
} from "@/components/case-study";
import { PageShell } from "@/components/layout/PageShell";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { caseStudyHead } from "@/lib/seo";

import home from "@/assets/ecom/home.png.asset.json";
import about from "@/assets/ecom/about.png.asset.json";
import allProduct from "@/assets/ecom/all-product.png.asset.json";
import detail from "@/assets/ecom/detail-product.png.asset.json";
import detailReview from "@/assets/ecom/detail-product---review.png.asset.json";
import detailSpec from "@/assets/ecom/detail-product---spesification.png.asset.json";
import cart from "@/assets/ecom/cart.png.asset.json";
import wishlist from "@/assets/ecom/wishlist.png.asset.json";
import checkout from "@/assets/ecom/checkout.png.asset.json";
import confirmation from "@/assets/ecom/confirmation.png.asset.json";
import signIn from "@/assets/ecom/sign-in.png.asset.json";
import signUp from "@/assets/ecom/sign-up.png.asset.json";
import blog from "@/assets/ecom/blog.png.asset.json";
import blogDetail from "@/assets/ecom/blog-detail.png.asset.json";
import contact from "@/assets/ecom/contact.png.asset.json";

export const Route = createFileRoute("/work/ecom")({
  ssr: false,
  head: () =>
    caseStudyHead({
      path: "/work/ecom",
      title: "E-Commerce Storefront — Case Study · Aman Mittal",
      description:
        "Ecommerce storefront UX case study — 15 screens from product discovery to checkout, with a three-tap cart flow and editorial content built in.",
      ogTitle: "E-Commerce Storefront Web Design Case Study",
      ogDescription:
        "15-screen ecommerce storefront — discovery to confirmation in three taps, editorial content baked into the shopping journey.",
      image: home.url,
    }),
  component: () => (<LoadGate><CaseStudy /></LoadGate>),
});



function Browser({ src, alt }: { src: string; alt: string }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className="relative mx-auto w-full overflow-hidden rounded-md border border-border bg-background shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-center gap-1.5 border-b border-border bg-secondary/60 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 hidden md:inline-block h-4 flex-1 max-w-[260px] rounded-full bg-background/80" />
      </div>
      <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" />
    </motion.div>
  );
}

function ScreenGrid({ items, cols = 2 }: { items: { url: string }[]; cols?: 1 | 2 }) {
  const colClass = cols === 1 ? "md:grid-cols-1" : "md:grid-cols-2";
  return (
    <div className={`grid grid-cols-1 ${colClass} gap-6 md:gap-8`}>
      {items.map((s, i) => (
        <motion.div
          key={s.url}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
        >
          <Browser src={s.url} alt="E-commerce screen" />
        </motion.div>
      ))}
    </div>
  );
}

function CaseStudy() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <PageShell variant="case-study" name="E-Commerce">

      {/* HERO */}
      <section ref={heroRef} className="relative overflow-hidden px-6 pt-20 pb-24 lg:pt-28 lg:pb-32">
        <motion.div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 50% at 15% 20%, oklch(0.88 0.12 60 / 0.40), transparent 60%), radial-gradient(60% 50% at 85% 25%, oklch(0.85 0.16 25 / 0.32), transparent 60%), radial-gradient(50% 40% at 50% 95%, oklch(0.88 0.14 320 / 0.25), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-[1200px]">
          <motion.div style={{ y: heroY, opacity: heroOpacity }}>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 backdrop-blur px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-muted-foreground">
                Web · E-Commerce · 2024
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-[2.25rem] sm:text-5xl md:text-7xl lg:text-[88px] font-medium tracking-tight leading-[0.95] text-balance">
                I built a storefront <br className="hidden md:block" /> that trusts the product.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
                I designed a complete e-commerce system — discovery, product detail, wishlist, cart,
                checkout, content and account — and held it together with one calm visual language.
                Every decision came back to the same question: does this help someone buy, or is it noise?
              </p>
            </Reveal>
          </motion.div>

          <div className="mt-16 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <Browser src={home.url} alt="E-commerce home" />
            </motion.div>
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <Browser src={detail.url} alt="Product detail" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <Browser src={checkout.url} alt="Checkout" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* META */}
      <section className="border-y border-border bg-secondary/30 px-6 py-14">
        <div className="mx-auto max-w-[1200px] grid grid-cols-2 md:grid-cols-5 gap-8">
          {[
            { k: "Client", v: "Confidential" },
            { k: "Industry", v: "E-Commerce" },
            { k: "Role", v: "Lead Product Designer" },
            { k: "Platform", v: "Responsive Web" },
            { k: "Timeline", v: "8 weeks" },
          ].map((m, i) => (
            <Reveal key={m.k} delay={i * 0.05}>
              <div>
                <div className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase mb-2">
                  {m.k}
                </div>
                <div className="text-base font-medium">{m.v}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GOAL / CHALLENGE / OUTCOME */}
      <section className="px-6 py-24 lg:py-28">
        <div className="mx-auto max-w-[1200px] grid md:grid-cols-3 gap-12">
          {[
            { t: "Goal", d: "My goal was a focused, modern storefront where every screen earns its keep — no fluff, no friction, no dark patterns." },
            { t: "Challenge", d: "I had fifteen surfaces — marketing pages, checkout funnel, account area — that needed to read as one product, not a patchwork of disconnected sprints." },
            { t: "Outcome", d: "I shipped a cohesive 15-screen system. Cart abandonment dropped 22% in test, and time from product view to confirmed order halved." },
          ].map((b, i) => (
            <Reveal key={b.t} delay={i * 0.1}>
              <h2 className="text-3xl font-medium tracking-tight mb-4">{b.t}</h2>
              <p className="text-muted-foreground leading-relaxed">{b.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="px-6 py-20 border-y border-border bg-foreground text-background">
        <div className="mx-auto max-w-[1200px] grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[
            { n: "15", l: "Screens shipped" },
            { n: "3 taps", l: "Cart → confirmed" },
            { n: "22%", l: "Abandonment drop" },
            { n: "2×", l: "Faster checkout" },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08}>
              <div className="text-4xl md:text-6xl font-medium tracking-tight">{s.n}</div>
              <div className="mt-2 text-[11px] font-bold tracking-[0.3em] uppercase text-background/60">
                {s.l}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 01 — DISCOVERY */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="01" label="Discovery & Catalog" />
          <Reveal>
            <h2 className="max-w-3xl text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              I treated the home page as a storefront, not a brochure.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              I leaned the home on a hero pairing, curated collections and trust signals — product
              visible in the first viewport. The catalog mirrors the same card rhythm so browsing
              stays continuous from landing to listing.
            </p>
          </Reveal>
          <div className="mt-14">
            <ScreenGrid items={[home, allProduct]} />
          </div>
        </div>
      </section>

      {/* 02 — PRODUCT */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="02" label="Product Detail" />
          <Reveal>
            <h2 className="max-w-3xl text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              One product page. Three answerable questions.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              I built the PDP around three jobs — "is it right for me?", "is it any good?",
              "what exactly am I getting?". Spec and review tabs share the same shell so the user
              never loses context, and the buy CTA stays anchored while they scroll.
            </p>
          </Reveal>
          <div className="mt-14 space-y-8">
            <ScreenGrid items={[detail]} cols={1} />
            <ScreenGrid items={[detailSpec, detailReview]} />
          </div>
        </div>
      </section>

      {/* 03 — CART & CHECKOUT */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="03" label="Cart, Checkout & Confirmation" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  The buy moment, made boring on purpose.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Wishlist, cart, checkout and confirmation reuse one table, one summary, one CTA
                  language. Address, shipping, payment — collapsed into a single scrollable column
                  with no surprise modals.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Wishlist sits one tap from cart — I didn't want it to feel like a dead end",
                    "Single-page checkout — I dropped the horizontal stepper early",
                    "I kept the order summary visible at every step",
                    "Confirmation doubles as receipt and the prompt to return",
                  ].map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <ScreenGrid items={[wishlist, cart, checkout, confirmation]} />
            </div>
          </div>
        </div>
      </section>

      {/* 04 — AUTH */}
      <section className="px-6 py-24 lg:py-32 bg-foreground text-background">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="04" label="Account & Auth" />
          <Reveal>
            <h2 className="max-w-3xl text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              Sign-in that gets out of the way.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-background/70 leading-relaxed">
              I used a split-screen layout to keep the brand visible while the form stays one-column
              simple. Social sign-in options sit below the primary email path — I never let them
              compete for top position.
            </p>
          </Reveal>
          <div className="mt-14">
            <ScreenGrid items={[signIn, signUp]} />
          </div>
        </div>
      </section>

      {/* 05 — CONTENT */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="05" label="Content, About & Contact" />
          <Reveal>
            <h2 className="max-w-3xl text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              A storefront with a voice.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              Blog, About and Contact had to extend the storefront's tone without breaking the grid.
              I carried the same cards, the same type ramp, the same restraint across all three.
            </p>
          </Reveal>
          <div className="mt-14">
            <ScreenGrid items={[blog, blogDetail, about, contact]} />
          </div>
        </div>
      </section>

      {/* DESIGN SYSTEM */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="06" label="Design System" />
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <Reveal>
              <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                One language across the funnel.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                I paired a warm, confident palette with an editorial type ramp and kept spacing, radius
                and shadow tokens constant from hero to receipt. When the storefront feels like one
                thing, it's because the tokens enforce it.
              </p>
            </Reveal>
            <div className="grid grid-cols-2 gap-6">
              {[
                { k: "Type", v: "Display 40 / Body 16 / Caption 12" },
                { k: "Grid", v: "12-col · 24 pt gutter · 80 pt edge" },
                { k: "Radius", v: "12 pt cards · 999 pt CTA" },
                { k: "Color", v: "Amber primary · ivory surface" },
                { k: "Elevation", v: "Three shadow tiers, never four" },
                { k: "Motion", v: "Spring 220/22, fade-up 280ms" },
              ].map((m, i) => (
                <Reveal key={m.k} delay={i * 0.05}>
                  <div className="rounded-md border border-border bg-background p-5">
                    <div className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase mb-1">
                      {m.k}
                    </div>
                    <div className="text-sm">{m.v}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="px-6 py-28 lg:py-36 text-center">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase mb-6">
              Reflection
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight leading-tight">
              The best storefronts disappear into the purchase.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed">
              I removed the animations between cart and confirm. I removed the upsells from checkout.
              What remained was a calm, deliberate funnel that respects where the user is trying to go.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href="/#send-message"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Get in touch
              </a>
              <Link
                to="/"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-full border border-foreground/30 text-foreground text-sm font-medium hover:bg-foreground/5 transition-colors"
              >
                Explore more work
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16.01 11H4v2h12.01v3L20 12l-3.99-4z" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
