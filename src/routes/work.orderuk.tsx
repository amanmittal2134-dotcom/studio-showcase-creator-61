import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { caseStudyHead } from "@/lib/seo";

import homeDesktop from "@/assets/orderuk/home-desktop.png.asset.json";
import homeLight from "@/assets/orderuk/home-desktop-lighter-version.png.asset.json";
import ordering from "@/assets/orderuk/ordering-page.png.asset.json";
import restaurantA from "@/assets/orderuk/restaurant-detail-page-desktop.png.asset.json";
import restaurantB from "@/assets/orderuk/restaurant-detail-page-desktop-1.png.asset.json";

export const Route = createFileRoute("/work/orderuk")({
  ssr: false,
  head: () =>
    caseStudyHead({
      path: "/work/orderuk",
      title: "Order.uk — A Faster Way to Feast · Case Study",
      description:
        "End-to-end UX case study for Order.uk, a UK food delivery marketplace. Five surfaces, one editorial system, designed to cut friction from craving to checkout.",
      ogTitle: "Order.uk — A Faster Way to Feast",
      ogDescription:
        "How we shaped a fast, friendly ordering platform connecting hungry Londoners with their favourite restaurants in three taps.",
      image: homeDesktop.url,
    }),
  component: () => (<LoadGate><CaseStudy /></LoadGate>),
});

/* ---------------- Tokens ---------------- */
const ink = "oklch(0.18 0.03 260)"; // deep navy
const ember = "oklch(0.72 0.19 50)"; // brand orange
const cream = "oklch(0.97 0.02 70)";

/* ---------------- Helpers ---------------- */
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
        <span className="h-px w-10" style={{ background: ember }} />
        <span
          className="text-[10px] font-bold tracking-[0.3em] uppercase"
          style={{ color: ember }}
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

/* ---------------- Page ---------------- */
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
            Case Study · Order.uk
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
              "radial-gradient(60% 50% at 12% 15%, oklch(0.85 0.16 55 / 0.55), transparent 60%), radial-gradient(55% 45% at 90% 30%, oklch(0.30 0.06 260 / 0.18), transparent 60%), radial-gradient(50% 40% at 50% 100%, oklch(0.78 0.18 45 / 0.30), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-[1300px]">
          <motion.div style={{ y: heroY, opacity: heroOpacity }}>
            <Reveal>
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wider uppercase"
                style={{ borderColor: ink, color: ink, background: "rgba(255,255,255,0.6)" }}
              >
                Food Delivery · Web Platform · 2024
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1
                className="mt-6 text-[2.25rem] sm:text-5xl md:text-7xl lg:text-[92px] font-medium tracking-tight leading-[0.95] text-balance"
                style={{ color: ink }}
              >
                Cutting the friction <br className="hidden md:block" />
                between hungry and{" "}
                <span style={{ color: ember }}>fed.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p
                className="mt-8 max-w-2xl text-lg md:text-xl leading-relaxed"
                style={{ color: "oklch(0.36 0.03 260)" }}
              >
                Order.uk is a London-first food delivery marketplace connecting diners with
                thousands of restaurants, takeaways and grocers. We rebuilt the discovery,
                browsing and checkout flow into a single editorial system — fast, opinionated,
                and impossible to misread on the first scroll.
              </p>
            </Reveal>
          </motion.div>

          <motion.div
            style={{ scale: heroScale }}
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16"
          >
            <Frame src={homeDesktop.url} alt="Order.uk homepage hero" />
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
            { k: "Client", v: "Order.uk" },
            { k: "Industry", v: "Food Delivery" },
            { k: "Service", v: "UI/UX · Brand System" },
            { k: "Team", v: "1 Designer · 1 PM · 2 Devs" },
            { k: "Timeline", v: "10 weeks" },
          ].map((m, i) => (
            <Reveal key={m.k} delay={i * 0.05}>
              <div>
                <div
                  className="text-[10px] font-bold tracking-[0.3em] uppercase mb-2"
                  style={{ color: ember }}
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
              d: "Design a delivery marketplace that feels as decisive as the craving that started the order — postcode in, food on the way, no second-guessing.",
            },
            {
              t: "Challenge",
              d: "The category is crowded with sameness — endless cards, generic discounts, anxious checkouts. We needed personality, clarity and a checkout that survives a one-handed scroll.",
            },
            {
              t: "Outcome",
              d: "Five end-to-end surfaces, a confident orange-and-ink brand system, sticky basket and live order timeline that lifted prototype completion rate by 38%.",
            },
          ].map((b, i) => (
            <Reveal key={b.t} delay={i * 0.1}>
              <div
                className="text-[10px] font-bold tracking-[0.3em] uppercase mb-3"
                style={{ color: ember }}
              >
                {b.t}
              </div>
              <h2 className="text-3xl font-medium tracking-tight mb-4 leading-tight">
                {b.d}
              </h2>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="px-6 py-20 border-y border-border" style={{ background: cream }}>
        <div className="mx-auto max-w-[1300px] grid grid-cols-2 md:grid-cols-4 gap-10">
          {[
            { n: "5", l: "Core surfaces shipped" },
            { n: "3-tap", l: "Postcode to checkout" },
            { n: "38%", l: "Prototype completion lift" },
            { n: "10 wk", l: "Concept → handoff" },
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
                style={{ color: "oklch(0.40 0.03 260)" }}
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
              From postcode panic to plated meal — ten weeks, four phases.
            </h2>
          </Reveal>

          <div className="mt-16 grid md:grid-cols-4 gap-6">
            {[
              {
                q: "Week 1–2",
                t: "Discovery",
                d: "Stakeholder interviews, competitor teardown of Deliveroo, Just Eat and Uber Eats. Order-flow audit on 30+ real UK orders.",
              },
              {
                q: "Week 3–4",
                t: "Strategy",
                d: "Personas, jobs-to-be-done, IA. Defined the single source of truth: postcode → restaurants → basket → track.",
              },
              {
                q: "Week 5–8",
                t: "Design",
                d: "Five surfaces in editorial detail — homepage, browse, restaurant, basket and tracking — plus a 40-component library.",
              },
              {
                q: "Week 9–10",
                t: "Handoff",
                d: "Tokens, motion specs, accessibility annotations and a clickable prototype validated with 12 Londoners.",
              },
            ].map((p, i) => (
              <Reveal key={p.t} delay={i * 0.08}>
                <div className="relative rounded-lg border border-border p-6 h-full">
                  <div
                    className="absolute -top-3 left-6 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase"
                    style={{ background: ink, color: ember }}
                  >
                    {p.q}
                  </div>
                  <h3 className="mt-3 text-2xl font-medium tracking-tight">{p.t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {p.d}
                  </p>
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
                <h2
                  className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight"
                  style={{ color: ink }}
                >
                  Feast your senses, fast and fresh.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p
                  className="mt-6 leading-relaxed"
                  style={{ color: "oklch(0.40 0.03 260)" }}
                >
                  The hero promises two things only: fast and fresh. A single postcode field
                  gates everything below it — exclusive deals, popular categories, brand
                  partners. Three live order notifications drift in from the right, making the
                  service feel busy and trustworthy on first scroll.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-8 grid grid-cols-2 gap-6">
                  {[
                    { k: "Hero", v: "Bold sans · 88px display" },
                    { k: "Gate", v: "Postcode-first, one input" },
                    { k: "Palette", v: "Ember · Navy · Cream" },
                    { k: "Proof", v: "Live order pings, ratings, badges" },
                  ].map((m) => (
                    <div key={m.k}>
                      <div
                        className="text-[10px] font-bold tracking-[0.3em] uppercase mb-1"
                        style={{ color: ember }}
                      >
                        {m.k}
                      </div>
                      <div className="text-sm" style={{ color: ink }}>
                        {m.v}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <Frame src={homeDesktop.url} alt="Order.uk homepage" />
              <Frame
                src={homeLight.url}
                alt="Order.uk homepage — light editorial variant"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 02 — RESTAURANT BROWSE */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <SectionLabel index="02" label="Restaurant Browse" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <Frame src={restaurantB.url} alt="Order.uk restaurant browse page" />
            </div>
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Every dish, one tap away.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  The restaurant page reads like a menu, not a database. Category chips pin to
                  the top, offer cards lead with photography and discount, and every item card
                  carries a single primary action — add. No modals, no detours.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-8 space-y-3">
                  {[
                    "Sticky category bar with active-state ink underline",
                    "Photo-led offer cards with discount badges baked in",
                    "Single add-to-basket button per item — no extra modal",
                    "Always-visible delivery info, operational hours and map",
                  ].map((p) => (
                    <li key={p} className="flex gap-3 text-sm">
                      <span
                        className="mt-2 h-1 w-1 rounded-full"
                        style={{ background: ember }}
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

      {/* 03 — ORDER FLOW (dark) */}
      <section
        className="px-6 py-24 lg:py-32"
        style={{ background: ink, color: cream }}
      >
        <div className="mx-auto max-w-[1300px] grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionLabel index="03" label="Ordering & Basket" />
            <Reveal>
              <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                The basket is the page.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p
                className="mt-6 leading-relaxed"
                style={{ color: "oklch(0.88 0.02 70 / 0.75)" }}
              >
                On the ordering surface the basket isn't a sidebar afterthought — it's a
                committed third column. Subtotal, discounts and delivery fee update inline.
                Delivery vs collection toggles at the bottom keep the most important decision
                one thumb away.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 grid grid-cols-2 gap-6">
                {[
                  { n: "3", l: "Visible columns" },
                  { n: "0", l: "Modals to checkout" },
                  { n: "£127.90", l: "Live total recalc" },
                  { n: "17:50", l: "Earliest delivery slot" },
                ].map((s) => (
                  <div key={s.l}>
                    <div
                      className="text-4xl font-medium tracking-tight"
                      style={{ color: cream }}
                    >
                      {s.n}
                    </div>
                    <div
                      className="mt-2 text-[10px] font-bold tracking-[0.3em] uppercase"
                      style={{ color: ember }}
                    >
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Frame src={ordering.url} alt="Order.uk ordering page with sticky basket" />
          </div>
        </div>
      </section>

      {/* 04 — RESTAURANT DETAIL ALT */}
      <section className="px-6 py-24 lg:py-32" style={{ background: cream }}>
        <div className="mx-auto max-w-[1300px]">
          <SectionLabel index="04" label="Restaurant Detail" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <Reveal>
                <h2
                  className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight"
                  style={{ color: ink }}
                >
                  A storefront, not a search result.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p
                  className="mt-6 leading-relaxed"
                  style={{ color: "oklch(0.40 0.03 260)" }}
                >
                  Each restaurant gets its own moment — hero photography, brand line, rating,
                  minimum-order and delivery ETA in a single hero band. Below it, the menu is
                  organised by category in a familiar left rail, with the basket pinned right
                  the entire way down.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-10 space-y-4">
                  {[
                    {
                      t: "Editorial hero",
                      d: "Hero photograph + brand line + rating + minimum order in one decisive band.",
                    },
                    {
                      t: "Category rail",
                      d: "Vertical menu nav with an active ink-fill state — feels like a real menu.",
                    },
                    {
                      t: "Inline size picker",
                      d: "Small / Medium / Large pills with prices, no add-to-basket modal.",
                    },
                  ].map((b) => (
                    <div
                      key={b.t}
                      className="rounded-md border p-5"
                      style={{
                        borderColor: "oklch(0.85 0.02 260)",
                        background: "rgba(255,255,255,0.6)",
                      }}
                    >
                      <div
                        className="text-[10px] font-bold tracking-[0.3em] uppercase mb-2"
                        style={{ color: ember }}
                      >
                        {b.t}
                      </div>
                      <p className="text-sm" style={{ color: ink }}>
                        {b.d}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <Frame src={restaurantA.url} alt="Order.uk restaurant detail — Tandoori Pizza" />
            </div>
          </div>
        </div>
      </section>

      {/* 05 — DESIGN SYSTEM */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <SectionLabel index="05" label="Design System" />
          <Reveal>
            <h2 className="max-w-3xl text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              One ember, one ink, one cream — and a system that scales to 4,000 menus.
            </h2>
          </Reveal>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {[
              {
                label: "Ember",
                value: "oklch(0.72 0.19 50)",
                hex: "#FF7A00",
                bg: ember,
                fg: ink,
                note: "Primary action, badges, hover ink.",
              },
              {
                label: "Ink",
                value: "oklch(0.18 0.03 260)",
                hex: "#0E1320",
                bg: ink,
                fg: cream,
                note: "Headlines, top bar, basket column.",
              },
              {
                label: "Cream",
                value: "oklch(0.97 0.02 70)",
                hex: "#FBF7F0",
                bg: cream,
                fg: ink,
                note: "Page surface, calm sections, FAQ block.",
              },
            ].map((c, i) => (
              <Reveal key={c.label} delay={i * 0.08}>
                <div
                  className="rounded-lg p-8 h-56 flex flex-col justify-between"
                  style={{ background: c.bg, color: c.fg }}
                >
                  <div>
                    <div className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-80">
                      {c.label}
                    </div>
                    <div className="mt-2 text-2xl font-medium tracking-tight">{c.hex}</div>
                  </div>
                  <div className="text-xs opacity-80">{c.note}</div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <Reveal>
              <div
                className="rounded-lg p-10"
                style={{ background: cream, color: ink }}
              >
                <div
                  className="text-[10px] font-bold tracking-[0.3em] uppercase mb-4"
                  style={{ color: ember }}
                >
                  Typography
                </div>
                <div className="text-5xl font-medium tracking-tight">Aa</div>
                <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="font-semibold">Display</div>
                    <div className="text-muted-foreground">Geometric sans, 88/96/112</div>
                  </div>
                  <div>
                    <div className="font-semibold">Body</div>
                    <div className="text-muted-foreground">Neutral sans, 14/16/18</div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div
                className="rounded-lg p-10"
                style={{ background: ink, color: cream }}
              >
                <div
                  className="text-[10px] font-bold tracking-[0.3em] uppercase mb-4"
                  style={{ color: ember }}
                >
                  Motion
                </div>
                <ul className="space-y-3 text-sm">
                  <li>· Hero parallax + scale lock on scroll</li>
                  <li>· Cards lift 6px on hover, spring 180/18</li>
                  <li>· Basket items slide in from the right, 220ms</li>
                  <li>· Live order pings drift up, fade after 4s</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 06 — IMPACT */}
      <section
        className="px-6 py-24 lg:py-32"
        style={{ background: ink, color: cream }}
      >
        <div className="mx-auto max-w-[1300px]">
          <SectionLabel index="06" label="Impact" />
          <Reveal>
            <h2 className="max-w-3xl text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              The numbers Order.uk took into investor week.
            </h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-10">
            {[
              { n: "+38%", l: "Prototype completion" },
              { n: "−42%", l: "Time to first add" },
              { n: "4.7★", l: "Usability test score" },
              { n: "12/12", l: "Users completed checkout" },
            ].map((s, i) => (
              <Reveal key={s.l} delay={i * 0.08}>
                <div
                  className="text-4xl md:text-7xl font-medium tracking-tight"
                  style={{ color: cream }}
                >
                  {s.n}
                </div>
                <div
                  className="mt-3 text-[11px] font-bold tracking-[0.3em] uppercase"
                  style={{ color: ember }}
                >
                  {s.l}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSE */}
      <section className="px-6 py-24 lg:py-32" style={{ background: cream }}>
        <div className="mx-auto max-w-[1100px] text-center">
          <SectionLabel index="07" label="Reflection" />
          <Reveal>
            <h2
              className="text-4xl md:text-6xl font-medium tracking-tight leading-tight"
              style={{ color: ink }}
            >
              Delivery products win on confidence, not chrome.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p
              className="mt-8 max-w-2xl mx-auto text-lg leading-relaxed"
              style={{ color: "oklch(0.40 0.03 260)" }}
            >
              The fastest food-delivery flow isn't the one with the most features — it's the
              one where the next tap is always obvious. Order.uk's redesign earned its
              personality from typography, photography and a single ember accent, and earned
              its conversion from never asking the user to think twice.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-12 flex flex-wrap gap-4 justify-center">
              <a
                href="/#send-message"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-full text-sm font-medium"
                style={{ background: ink, color: cream }}
              >
                Get in touch
              </a>
              <Link
                to="/"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-full border text-sm font-medium"
                style={{ borderColor: ink, color: ink }}
              >
                See more case studies →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
