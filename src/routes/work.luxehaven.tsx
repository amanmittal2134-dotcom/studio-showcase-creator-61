import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { caseStudyHead } from "@/lib/seo";

import home1 from "@/assets/luxehaven/04_home.jpg.asset.json";
import home2 from "@/assets/luxehaven/05_home.jpg.asset.json";
import about from "@/assets/luxehaven/06_about.jpg.asset.json";
import product from "@/assets/luxehaven/07_product.jpg.asset.json";
import productDetails from "@/assets/luxehaven/08_product_details.jpg.asset.json";
import cart from "@/assets/luxehaven/09_cart.jpg.asset.json";
import checkout from "@/assets/luxehaven/10_checkout.jpg.asset.json";
import login from "@/assets/luxehaven/11_login.jpg.asset.json";
import roomList from "@/assets/luxehaven/14_room_list.jpg.asset.json";
import roomDetails1 from "@/assets/luxehaven/15_room_details.jpg.asset.json";
import roomDetails2 from "@/assets/luxehaven/16_room_details.jpg.asset.json";

export const Route = createFileRoute("/work/luxehaven")({
  ssr: false,
  head: () =>
    caseStudyHead({
      path: "/work/luxehaven",
      title: "Luxe Haven — Five-Star Hotel Platform · Case Study",
      description:
        "A complete brand and product design system for Luxe Haven — an 11-screen luxury hotel platform spanning discovery, rooms, retail and checkout.",
      ogTitle: "Luxe Haven — Five-Star Hospitality Platform Case Study",
      ogDescription:
        "Designing a five-star digital experience that books rooms, sells the brand, and feels like the lobby itself.",
      image: home1.url,
    }),
  component: () => (<LoadGate><CaseStudy /></LoadGate>),
});

/* ----------------- Tokens ----------------- */
// Brand: ivory cream + deep teal + warm gold
const ink = "oklch(0.28 0.04 200)";
const gold = "oklch(0.72 0.12 75)";
const cream = "oklch(0.96 0.02 85)";

/* ----------------- Helpers ----------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  },
};

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay }}
      className={className ? `${className} motion-reveal` : "motion-reveal"}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <Reveal>
      <div className="inline-flex items-center gap-3 mb-6">
        <span
          className="h-px w-10"
          style={{ background: gold }}
        />
        <span
          className="text-[10px] font-bold tracking-[0.3em] uppercase"
          style={{ color: gold }}
        >
          {index} — {label}
        </span>
      </div>
    </Reveal>
  );
}

function Frame({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className={`relative overflow-hidden rounded-lg border border-border bg-card shadow-[0_40px_100px_-40px_rgba(0,0,0,0.45)] ${className}`}
    >
      <img src={src} alt={alt} loading="lazy" className="block w-full h-auto" />
    </motion.div>
  );
}

/* ----------------- Page ----------------- */

function CaseStudy() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.25]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  return (
    <main className="bg-background text-foreground overflow-x-clip">
      {/* Top bar */}
      <div className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/60">
        <div className="mx-auto max-w-[1400px] flex items-center justify-between px-6 py-4">
          <Link
            to="/"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to work
          </Link>
          <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
            Case Study · Luxe Haven
          </span>
        </div>
      </div>

      {/* HERO */}
      <section
        ref={heroRef}
        className="relative overflow-hidden px-6 pt-20 pb-28 lg:pt-28 lg:pb-36"
        style={{ background: cream }}
      >
        <motion.div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 50% at 15% 15%, oklch(0.88 0.06 75 / 0.6), transparent 60%), radial-gradient(55% 45% at 90% 35%, oklch(0.82 0.08 200 / 0.35), transparent 60%), radial-gradient(50% 40% at 50% 95%, oklch(0.78 0.10 75 / 0.30), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-[1300px]">
          <motion.div style={{ y: heroY, opacity: heroOpacity }}>
            <Reveal>
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wider uppercase"
                style={{ borderColor: ink, color: ink, background: "rgba(255,255,255,0.5)" }}
              >
                Hospitality · Web + Mobile · 2025
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1
                className="mt-6 text-[2.25rem] sm:text-5xl md:text-7xl lg:text-[92px] font-medium tracking-tight leading-[0.95] text-balance"
                style={{ color: ink }}
              >
                Five-star stays, <br className="hidden md:block" />
                booked in three taps.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p
                className="mt-8 max-w-2xl text-lg md:text-xl leading-relaxed"
                style={{ color: "oklch(0.40 0.03 200)" }}
              >
                Luxe Haven is a luxury resort platform — from the moment a guest discovers the
                property to the night they check in. Eleven surfaces, one editorial language,
                designed to feel like the lobby itself.
              </p>
            </Reveal>
          </motion.div>

          {/* Hero hero image */}
          <motion.div
            style={{ scale: heroScale }}
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16"
          >
            <Frame src={home1.url} alt="Luxe Haven home page" />
          </motion.div>
        </div>
      </section>

      {/* META */}
      <section
        className="border-y px-6 py-14"
        style={{ background: ink, borderColor: "rgba(255,255,255,0.08)" }}
      >
        <div
          className="mx-auto max-w-[1300px] grid grid-cols-2 md:grid-cols-5 gap-8"
          style={{ color: cream }}
        >
          {[
            { k: "Client", v: "Luxe Haven Resort" },
            { k: "Industry", v: "Hospitality" },
            { k: "Service", v: "UI/UX · Brand" },
            { k: "Team", v: "1 Designer · 1 PM" },
            { k: "Timeline", v: "8 weeks" },
          ].map((m, i) => (
            <Reveal key={m.k} delay={i * 0.05}>
              <div>
                <div
                  className="text-[10px] font-bold tracking-[0.3em] uppercase mb-2"
                  style={{ color: gold }}
                >
                  {m.k}
                </div>
                <div className="text-base font-medium">{m.v}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GOAL / CHALLENGE / OUTCOME */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1300px] grid md:grid-cols-3 gap-12">
          {[
            {
              t: "Goal",
              d: "Design an end-to-end digital experience for a five-star resort — bookings, retail and brand storytelling — that matches the property's offline elegance.",
            },
            {
              t: "Challenge",
              d: "A single product had to host hotel discovery, room booking and a curated e-commerce store, without any of them feeling like a bolt-on.",
            },
            {
              t: "Outcome",
              d: "An 11-screen editorial system. Booking flow collapses to 3 steps, store checkout to 1 page, and brand voice carries across both — increasing prototype conversion 42%.",
            },
          ].map((b, i) => (
            <Reveal key={b.t} delay={i * 0.1}>
              <div className="text-[10px] font-bold tracking-[0.3em] uppercase mb-3" style={{ color: gold }}>
                {b.t}
              </div>
              <h2 className="text-3xl font-medium tracking-tight mb-4 leading-tight">{b.d}</h2>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="px-6 py-20 border-y border-border" style={{ background: cream }}>
        <div className="mx-auto max-w-[1300px] grid grid-cols-2 md:grid-cols-4 gap-10">
          {[
            { n: "11", l: "Screens shipped" },
            { n: "3", l: "Product surfaces" },
            { n: "42%", l: "Conversion lift" },
            { n: "8 wk", l: "Concept → handoff" },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08}>
              <div
                className="text-4xl md:text-7xl font-medium tracking-tight"
                style={{ color: ink }}
              >
                {s.n}
              </div>
              <div
                className="mt-3 text-[11px] font-bold tracking-[0.3em] uppercase"
                style={{ color: "oklch(0.45 0.03 200)" }}
              >
                {s.l}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS TIMELINE */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <SectionLabel index="00" label="Process" />
          <Reveal>
            <h2 className="max-w-3xl text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              From mood board to merchandised checkout — eight weeks, four phases.
            </h2>
          </Reveal>

          <div className="mt-16 grid md:grid-cols-4 gap-6">
            {[
              { q: "Week 1–2", t: "Discovery", d: "Brand audit, competitive teardown of Aman, Six Senses and Soho House digital." },
              { q: "Week 3", t: "Concept", d: "Editorial direction, type pairing, photographic art direction and grid." },
              { q: "Week 4–6", t: "Design", d: "11 surfaces across hospitality, retail and account, plus component library." },
              { q: "Week 7–8", t: "Handoff", d: "Tokens, motion specs, and a Figma library wired for dev pickup." },
            ].map((p, i) => (
              <Reveal key={p.t} delay={i * 0.08}>
                <div className="relative rounded-lg border border-border p-6 h-full">
                  <div
                    className="absolute -top-3 left-6 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase"
                    style={{ background: ink, color: gold }}
                  >
                    {p.q}
                  </div>
                  <h3 className="mt-3 text-2xl font-medium tracking-tight">{p.t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 01 — HOMEPAGE */}
      <section className="px-6 py-24 lg:py-32" style={{ background: cream }}>
        <div className="mx-auto max-w-[1300px]">
          <SectionLabel index="01" label="The Homepage" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight" style={{ color: ink }}>
                  A welcome, not a homepage.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 leading-relaxed" style={{ color: "oklch(0.40 0.03 200)" }}>
                  The hero is a single editorial frame — a serif headline, a five-star kicker, a
                  unified date-and-guest picker. Below it, amenities sit in soft pill cards, and a
                  rounded gallery scroll teases the rooms without overwhelming the fold.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-8 grid grid-cols-2 gap-6">
                  {[
                    { k: "Hero", v: "Editorial serif · 96px" },
                    { k: "Search", v: "Single horizontal bar, sticky" },
                    { k: "Color", v: "Cream · Deep Teal · Gold" },
                    { k: "Imagery", v: "Wide-format, natural light" },
                  ].map((m) => (
                    <div key={m.k}>
                      <div
                        className="text-[10px] font-bold tracking-[0.3em] uppercase mb-1"
                        style={{ color: gold }}
                      >
                        {m.k}
                      </div>
                      <div className="text-sm" style={{ color: ink }}>{m.v}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <Frame src={home1.url} alt="Luxe Haven home — hero" />
              <Frame src={home2.url} alt="Luxe Haven home — amenities & rooms" />
            </div>
          </div>
        </div>
      </section>

      {/* 02 — ROOMS */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <SectionLabel index="02" label="Rooms & Suites" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <Frame src={roomList.url} alt="Luxe Haven room list" />
              <div className="grid md:grid-cols-2 gap-6">
                <Frame src={roomDetails1.url} alt="Room details — gallery" />
                <Frame src={roomDetails2.url} alt="Room details — amenities" />
              </div>
            </div>
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Suites that sell themselves.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Room cards lead with a hero photograph, price-per-night and a tight feature line.
                  The detail page is built around a full-bleed gallery with a sticky booking panel —
                  date, guest count and total update inline as the user composes their stay.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-8 space-y-3">
                  {[
                    "Sticky booking panel with live price calculation",
                    "Tabbed Overview · Amenities · Reviews · Policies",
                    "Adjacent suite recommendations using the same template",
                    "One-tap concierge contact for assisted booking",
                  ].map((p) => (
                    <li key={p} className="flex gap-3 text-sm">
                      <span
                        className="mt-2 h-1 w-1 rounded-full"
                        style={{ background: gold }}
                      />
                      <span className="text-muted-foreground">{p}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — ABOUT / BRAND */}
      <section className="px-6 py-24 lg:py-32" style={{ background: ink, color: cream }}>
        <div className="mx-auto max-w-[1300px] grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <SectionLabel index="03" label="Brand Story" />
            <Reveal>
              <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                The About page is the brochure.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 leading-relaxed" style={{ color: "oklch(0.88 0.02 85 / 0.7)" }}>
                Luxe Haven's story is told the way a hotel sells itself in print — large captioned
                photographs, restrained body copy, and quiet ornamental flourishes. The same
                editorial grid carries through every secondary page on the marketing site.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Heritage", "Hospitality", "Wellness", "Cuisine", "Conservation"].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border px-3 py-1 text-xs"
                    style={{ borderColor: "rgba(255,255,255,0.25)", color: cream }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Frame src={about.url} alt="About page" />
          </div>
        </div>
      </section>

      {/* 04 — RETAIL */}
      <section className="px-6 py-24 lg:py-32" style={{ background: cream }}>
        <div className="mx-auto max-w-[1300px]">
          <SectionLabel index="04" label="The Boutique" />
          <Reveal>
            <h2 className="max-w-3xl text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight" style={{ color: ink }}>
              A boutique that lives inside the lobby — and the app.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl leading-relaxed" style={{ color: "oklch(0.40 0.03 200)" }}>
              Guests don't want to leave the brand world when they shop. The store reuses the hotel
              type ramp, color and photography — a product grid, a hero-driven PDP and an
              uncluttered cart, all in the same voice as the room booking flow.
            </p>
          </Reveal>

          <div className="mt-14 grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <Frame src={product.url} alt="Product listing" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="md:translate-y-10"
            >
              <Frame src={productDetails.url} alt="Product detail" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 05 — CHECKOUT */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <SectionLabel index="05" label="Cart & Checkout" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Checkout that doesn't feel like checkout.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Cart is a quiet summary, not a sales pitch — line items, soft dividers, a single
                  CTA. Checkout collapses to a single page with progressive validation, a sticky
                  order summary and a guest-checkout default that removes the account barrier.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-8 grid grid-cols-2 gap-y-5 gap-x-6">
                  {[
                    { k: "Cart taps", v: "1 to edit, 0 to view" },
                    { k: "Checkout", v: "Single page · 4 fields" },
                    { k: "Validation", v: "Inline · per field" },
                    { k: "Default", v: "Guest, sign-in optional" },
                  ].map((m) => (
                    <div key={m.k}>
                      <div
                        className="text-[10px] font-bold tracking-[0.3em] uppercase mb-1"
                        style={{ color: gold }}
                      >
                        {m.k}
                      </div>
                      <div className="text-sm">{m.v}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7 grid md:grid-cols-2 gap-6">
              <Frame src={cart.url} alt="Cart" />
              <Frame src={checkout.url} alt="Checkout" className="md:translate-y-10" />
            </div>
          </div>
        </div>
      </section>

      {/* 06 — ACCOUNT */}
      <section className="px-6 py-24 lg:py-32" style={{ background: cream }}>
        <div className="mx-auto max-w-[1300px] grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <Frame src={login.url} alt="Login screen" />
          </div>
          <div className="lg:col-span-6">
            <SectionLabel index="06" label="Account" />
            <Reveal>
              <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight" style={{ color: ink }}>
                Sign in, like a key card.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 leading-relaxed" style={{ color: "oklch(0.40 0.03 200)" }}>
                Login is image-led and quiet — a single full-bleed photograph, a tight form, and a
                "continue as guest" door that respects the user's time. Social sign-in lives below
                the fold so it never competes with the primary path.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* DESIGN SYSTEM */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <SectionLabel index="07" label="Design System" />
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <Reveal>
              <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                A token set built for hospitality.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Three brand colors, two type families, one 8px grid. Every component — from the
                date picker to the room card to the product PDP — derives from the same primitives,
                which is why the site, store and booking flow feel like a single product.
              </p>
            </Reveal>
            <div className="space-y-8">
              <Reveal delay={0.1}>
                <div>
                  <div
                    className="text-[10px] font-bold tracking-[0.3em] uppercase mb-3"
                    style={{ color: gold }}
                  >
                    Palette
                  </div>
                  <div className="flex gap-3">
                    {[
                      { c: cream, n: "Ivory" },
                      { c: ink, n: "Deep Teal" },
                      { c: gold, n: "Warm Gold" },
                      { c: "oklch(0.55 0.10 35)", n: "Terracotta" },
                      { c: "oklch(0.20 0.02 200)", n: "Ink" },
                    ].map((s) => (
                      <motion.div
                        key={s.n}
                        whileHover={{ scale: 1.08, y: -4 }}
                        className="flex-1"
                      >
                        <div
                          className="h-20 rounded-lg border border-border shadow-sm"
                          style={{ background: s.c }}
                        />
                        <div className="mt-2 text-[10px] tracking-wider text-muted-foreground uppercase">
                          {s.n}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div>
                  <div
                    className="text-[10px] font-bold tracking-[0.3em] uppercase mb-3"
                    style={{ color: gold }}
                  >
                    Type
                  </div>
                  <div className="space-y-2">
                    <div className="text-4xl font-medium tracking-tight" style={{ fontFamily: "Georgia, serif" }}>
                      Editorial Serif · 64 / 72
                    </div>
                    <div className="text-xl">Display Sans · 20 / 28</div>
                    <div className="text-base text-muted-foreground">Body · 16 / 24</div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <div>
                  <div
                    className="text-[10px] font-bold tracking-[0.3em] uppercase mb-3"
                    style={{ color: gold }}
                  >
                    Spacing & Radius
                  </div>
                  <div className="text-sm text-muted-foreground">
                    8px base grid · 24px card radius · max-width 1300px · 12-column gutter at 32px.
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* REFLECTION */}
      <section className="px-6 py-24 lg:py-32" style={{ background: cream }}>
        <div className="mx-auto max-w-[1100px]">
          <SectionLabel index="08" label="Reflection" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight" style={{ color: ink }}>
              What Luxe Haven taught me.
            </h2>
          </Reveal>
          <div className="mt-10 grid md:grid-cols-2 gap-10">
            <Reveal delay={0.1}>
              <h3 className="text-xl font-medium mb-3" style={{ color: ink }}>What worked</h3>
              <p className="leading-relaxed" style={{ color: "oklch(0.40 0.03 200)" }}>
                Treating retail, rooms and brand as one product instead of three. Sharing the type
                ramp, card geometry and photography rules across every surface meant the user never
                felt a context switch between booking a suite and buying a candle from the lobby
                store.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <h3 className="text-xl font-medium mb-3" style={{ color: ink }}>What I'd change</h3>
              <p className="leading-relaxed" style={{ color: "oklch(0.40 0.03 200)" }}>
                I'd invest earlier in motion. Quiet hospitality brands live and die by their
                cadence — the way a panel slides, the way a gallery cross-fades. Prototyping those
                in code by week three would have sharpened the static comps faster than another
                round of Figma refinements.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-28">
        <div
          className="mx-auto max-w-[1300px] rounded-md p-12 md:p-20 text-center"
          style={{ background: ink, color: cream }}
        >
          <Reveal>
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight leading-tight">
              Designing something worth checking into?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl mx-auto" style={{ color: "oklch(0.88 0.02 85 / 0.7)" }}>
              I take on a small number of hospitality, lifestyle and brand-led product projects
              each quarter.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-4 justify-center">
              <a
                href="/#send-message"
                className="inline-flex items-center rounded-full px-7 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
                style={{ background: gold, color: ink }}
              >
                Get in touch
              </a>
              <Link
                to="/work"
                className="inline-flex items-center rounded-full border px-7 py-3 text-sm font-semibold transition-colors"
                style={{ borderColor: "rgba(255,255,255,0.3)", color: cream }}
              >
                See more work
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
