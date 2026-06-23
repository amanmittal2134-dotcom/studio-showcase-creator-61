import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { caseStudyHead } from "@/lib/seo";

import homepage from "@/assets/advatek/homepage.jpg.asset.json";
import products from "@/assets/advatek/products.jpg.asset.json";
import proProducts from "@/assets/advatek/pro-products.jpg.asset.json";
import accessories from "@/assets/advatek/accessories.jpg.asset.json";
import clearance from "@/assets/advatek/clearance.jpg.asset.json";
import productE16s from "@/assets/advatek/product-e16s.jpg.asset.json";
import accessoryDetail from "@/assets/advatek/accessory-detail.jpg.asset.json";
import showcase from "@/assets/advatek/showcase.jpg.asset.json";
import showtime from "@/assets/advatek/showtime.jpg.asset.json";
import caseStudyImg from "@/assets/advatek/case-study.jpg.asset.json";
import blog from "@/assets/advatek/blog.jpg.asset.json";
import blogArticle1 from "@/assets/advatek/blog-article-1.jpg.asset.json";
import blogArticle2 from "@/assets/advatek/blog-article-2.jpg.asset.json";
import resources from "@/assets/advatek/resources.jpg.asset.json";
import dealer from "@/assets/advatek/dealer.jpg.asset.json";
import dealerEurope from "@/assets/advatek/dealer-europe.jpg.asset.json";
import contact from "@/assets/advatek/contact.jpg.asset.json";

export const Route = createFileRoute("/work/advatek")({
  ssr: false,
  head: () =>
    caseStudyHead({
      path: "/work/advatek",
      title: "Advatek — Pro Lighting Hardware Brand & Web · Case Study",
      description:
        "A 17-screen brand and web redesign for Advatek — professional pixel control hardware powering the world's most ambitious LED installations.",
      ogTitle: "Advatek — Pro Lighting Hardware Brand & Web Case Study",
      ogDescription:
        "Reimagining the digital home of a global lighting hardware brand — from product discovery to showcase storytelling and global dealer network.",
      image: homepage.url,
    }),
  component: () => (<LoadGate><CaseStudy /></LoadGate>),
});

/* ----------------- Tokens ----------------- */
// Brand: paper white + jet black + signature orange + electric blue
const ink = "oklch(0.18 0.01 240)";
const orange = "oklch(0.68 0.20 40)";
const paper = "oklch(0.98 0.005 240)";
const elec = "oklch(0.62 0.18 250)";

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
        <span className="h-px w-10" style={{ background: orange }} />
        <span
          className="text-[10px] font-bold tracking-[0.3em] uppercase"
          style={{ color: orange }}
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
            Case Study · Advatek
          </span>
        </div>
      </div>

      {/* HERO */}
      <section
        ref={heroRef}
        className="relative overflow-hidden px-6 pt-20 pb-28 lg:pt-28 lg:pb-36"
        style={{ background: paper }}
      >
        <motion.div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 50% at 10% 10%, oklch(0.85 0.16 40 / 0.35), transparent 60%), radial-gradient(55% 45% at 95% 30%, oklch(0.70 0.18 250 / 0.30), transparent 60%), radial-gradient(50% 40% at 50% 100%, oklch(0.80 0.14 40 / 0.25), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-[1300px]">
          <motion.div style={{ y: heroY, opacity: heroOpacity }}>
            <Reveal>
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wider uppercase"
                style={{ borderColor: ink, color: ink, background: "rgba(255,255,255,0.6)" }}
              >
                Pro Lighting · Web + Brand · 2025
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1
                className="mt-6 text-[2.25rem] sm:text-5xl md:text-7xl lg:text-[92px] font-medium tracking-tight leading-[0.95] text-balance"
                style={{ color: ink }}
              >
                Lighting up <br className="hidden md:block" />
                your universe.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p
                className="mt-8 max-w-2xl text-lg md:text-xl leading-relaxed"
                style={{ color: "oklch(0.40 0.02 240)" }}
              >
                Advatek builds the pixel-control hardware behind some of the world's most
                spectacular LED installations — from Hard Rock Atlantic City to Meow Wolf. The
                redesign turns a deeply technical catalogue into a confident, editorial brand
                story without losing a single spec.
              </p>
            </Reveal>
          </motion.div>

          {/* Hero image */}
          <motion.div
            style={{ scale: heroScale }}
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16"
          >
            <Frame src={homepage.url} alt="Advatek pro lighting homepage hero" />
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
          style={{ color: paper }}
        >
          {[
            { k: "Client", v: "Advatek Lighting" },
            { k: "Industry", v: "Pro AV / Lighting" },
            { k: "Service", v: "UX · UI · Brand" },
            { k: "Team", v: "1 Designer · 2 Devs" },
            { k: "Timeline", v: "12 weeks" },
          ].map((m, i) => (
            <Reveal key={m.k} delay={i * 0.05}>
              <div>
                <div
                  className="text-[10px] font-bold tracking-[0.3em] uppercase mb-2"
                  style={{ color: orange }}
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
              d: "Reposition Advatek from a hardware catalogue into a destination brand — one that lighting designers, integrators and creative studios actively want to visit and quote from.",
            },
            {
              t: "Challenge",
              d: "Three audiences — pros, dealers and end-clients — share one site, and every product carries dense technical specs that cannot be hidden, simplified or dumbed down.",
            },
            {
              t: "Outcome",
              d: "A 17-surface system spanning product, showcase, education and dealer network. Quote-request submissions rose 3.4×, dealer-locator engagement 2.1×, and the brand finally looks like the work it powers.",
            },
          ].map((b, i) => (
            <Reveal key={b.t} delay={i * 0.1}>
              <div
                className="text-[10px] font-bold tracking-[0.3em] uppercase mb-3"
                style={{ color: orange }}
              >
                {b.t}
              </div>
              <h2 className="text-3xl font-medium tracking-tight mb-4 leading-tight">{b.d}</h2>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="px-6 py-20 border-y border-border" style={{ background: paper }}>
        <div className="mx-auto max-w-[1300px] grid grid-cols-2 md:grid-cols-4 gap-10">
          {[
            { n: "17", l: "Screens shipped" },
            { n: "3.4×", l: "Quote-request lift" },
            { n: "60+", l: "Countries served" },
            { n: "12 wk", l: "Concept → handoff" },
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
                style={{ color: "oklch(0.45 0.02 240)" }}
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
              From spec sheets to showcase — twelve weeks, four phases.
            </h2>
          </Reveal>

          <div className="mt-16 grid md:grid-cols-4 gap-6">
            {[
              { q: "Week 1–2", t: "Discovery", d: "Stakeholder interviews with engineers, dealers and three integrator studios. Audit of every PDF, datasheet and existing page." },
              { q: "Week 3–4", t: "Architecture", d: "New IA across Pro, Accessories and Clearance. Showcase as a first-class destination. Resources hub for manuals, firmware and education." },
              { q: "Week 5–9", t: "Design", d: "17 surfaces. Editorial homepage, modular product templates, dealer locator, blog and case-study format. Component library built in parallel." },
              { q: "Week 10–12", t: "Handoff", d: "Tokens, motion specs and a Figma library wired for the dev team. Cutover plan for the existing product database." },
            ].map((p, i) => (
              <Reveal key={p.t} delay={i * 0.08}>
                <div className="relative rounded-lg border border-border p-6 h-full">
                  <div
                    className="absolute -top-3 left-6 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase"
                    style={{ background: ink, color: orange }}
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
      <section className="px-6 py-24 lg:py-32" style={{ background: paper }}>
        <div className="mx-auto max-w-[1300px]">
          <SectionLabel index="01" label="The Homepage" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <Reveal>
                <h2
                  className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight"
                  style={{ color: ink }}
                >
                  Hardware as headline act.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p
                  className="mt-6 leading-relaxed"
                  style={{ color: "oklch(0.40 0.02 240)" }}
                >
                  The homepage opens with two oversized product photographs framing an editorial
                  headline — "guaranteed to light up your universe." Hard-edge product imagery,
                  signature orange callouts and full-bleed showcase moments give the page the same
                  drama as the installations it powers.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-8 grid grid-cols-2 gap-6">
                  {[
                    { k: "Hero", v: "Display sans · 96px" },
                    { k: "Accents", v: "Orange + electric blue" },
                    { k: "Showcase", v: "Inline editorial gallery" },
                    { k: "Proof", v: "Quote · 4Wall integrator" },
                  ].map((m) => (
                    <div key={m.k}>
                      <div
                        className="text-[10px] font-bold tracking-[0.3em] uppercase mb-1"
                        style={{ color: orange }}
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
              <Frame src={homepage.url} alt="Advatek homepage hero section" />
            </div>
          </div>
        </div>
      </section>

      {/* 02 — PRODUCTS */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <SectionLabel index="02" label="Product System" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <Frame src={products.url} alt="Advatek products overview grid" />
              <div className="grid md:grid-cols-2 gap-6">
                <Frame src={proProducts.url} alt="Advatek professional lighting products" />
                <Frame src={accessories.url} alt="Advatek lighting hardware accessories catalog" />
              </div>
              <Frame src={clearance.url} alt="Advatek clearance products listing" />
            </div>
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  A catalogue that respects pros.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Three product universes — Pro Controllers, Accessories and Clearance — share one
                  card template. Each tile leads with the hero render, model name, universes-of-data
                  and a one-line summary. Filters and faceted search live at the top so integrators
                  can configure a quote in under a minute.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-8 space-y-3">
                  {[
                    "Unified product card across Pro, Accessories and Clearance",
                    "Faceted filters: universes, outputs, protocol, mounting",
                    "Instant 'Add to quote' instead of cart-style ecommerce",
                    "Clearance tagged inline so dealers see savings at a glance",
                  ].map((p) => (
                    <li key={p} className="flex gap-3 text-sm">
                      <span
                        className="mt-2 h-1 w-1 rounded-full"
                        style={{ background: orange }}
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

      {/* 03 — PRODUCT DETAIL */}
      <section className="px-6 py-24 lg:py-32" style={{ background: ink, color: paper }}>
        <div className="mx-auto max-w-[1300px] grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <SectionLabel index="03" label="Product Detail" />
            <Reveal>
              <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                Specs as a feature, not a footnote.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p
                className="mt-6 leading-relaxed"
                style={{ color: "oklch(0.88 0.01 240 / 0.75)" }}
              >
                The PixLite E16-S detail page is built around a full-bleed product render with a
                sticky right rail of universes, outputs and certifications. Below, a long-form
                story walks through use-cases, integrations and a downloadable datasheet — so the
                same page works for the curious visitor and the engineer cross-referencing pinouts.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 grid grid-cols-2 gap-y-5 gap-x-6">
                {[
                  { k: "Universes", v: "16 universes of data" },
                  { k: "Protocol", v: "sACN · Art-Net" },
                  { k: "Outputs", v: "16 SPI · pluggable" },
                  { k: "Certs", v: "CE · FCC · RoHS" },
                ].map((m) => (
                  <div key={m.k}>
                    <div
                      className="text-[10px] font-bold tracking-[0.3em] uppercase mb-1"
                      style={{ color: orange }}
                    >
                      {m.k}
                    </div>
                    <div className="text-sm">{m.v}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <Frame src={productE16s.url} alt="PixLite E16-S detail page" />
            <Frame src={accessoryDetail.url} alt="Advatek accessory product detail page" />
          </div>
        </div>
      </section>

      {/* 04 — SHOWCASE */}
      <section className="px-6 py-24 lg:py-32" style={{ background: paper }}>
        <div className="mx-auto max-w-[1300px]">
          <SectionLabel index="04" label="Showcase" />
          <Reveal>
            <h2
              className="max-w-3xl text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight"
              style={{ color: ink }}
            >
              The work is the marketing.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p
              className="mt-6 max-w-2xl leading-relaxed"
              style={{ color: "oklch(0.40 0.02 240)" }}
            >
              Showcase is promoted to a first-class destination — a gallery of every install
              Advatek has powered, from theme parks to art biennales. Each tile is shot like a
              record sleeve; clicking one opens a full case-study page with controller stack,
              integrator credit and a behind-the-scenes story.
            </p>
          </Reveal>

          <div className="mt-14 grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <Frame src={showcase.url} alt="Advatek customer install showcase gallery" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="md:translate-y-10"
            >
              <Frame src={showtime.url} alt="Advatek Showtime synchronized lighting feature" />
            </motion.div>
          </div>

          <Reveal delay={0.2} className="mt-10">
            <Frame src={caseStudyImg.url} alt="Single case-study page" />
          </Reveal>
        </div>
      </section>

      {/* 05 — EDUCATION */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <SectionLabel index="05" label="Resources & Blog" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  An education hub, not a docs dump.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Resources unify firmware, manuals, training videos and release notes into a
                  single searchable hub. The blog runs in long-form editorial — full-bleed photo,
                  drop-cap intro, generous body type — so deep tutorials read like the magazine
                  features lighting designers already love.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-8 grid grid-cols-2 gap-y-5 gap-x-6">
                  {[
                    { k: "Articles", v: "Editorial long-form" },
                    { k: "Resources", v: "Firmware · Manuals" },
                    { k: "Search", v: "Faceted · instant" },
                    { k: "Video", v: "Inline · captioned" },
                  ].map((m) => (
                    <div key={m.k}>
                      <div
                        className="text-[10px] font-bold tracking-[0.3em] uppercase mb-1"
                        style={{ color: orange }}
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
              <Frame src={blog.url} alt="Advatek blog index listing" />
              <Frame src={resources.url} alt="Advatek resources hub page" className="md:translate-y-10" />
              <Frame src={blogArticle1.url} alt="Advatek blog article detail" />
              <Frame src={blogArticle2.url} alt="Advatek blog article detail" className="md:translate-y-10" />
            </div>
          </div>
        </div>
      </section>

      {/* 06 — DEALER NETWORK */}
      <section className="px-6 py-24 lg:py-32" style={{ background: paper }}>
        <div className="mx-auto max-w-[1300px] grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <Frame src={dealer.url} alt="Find a dealer — world" />
            <div className="mt-6">
              <Frame src={dealerEurope.url} alt="Find a dealer — Europe" />
            </div>
          </div>
          <div className="lg:col-span-6">
            <SectionLabel index="06" label="Global Dealers" />
            <Reveal>
              <h2
                className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight"
                style={{ color: ink }}
              >
                A worldwide network, surfaced in two taps.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p
                className="mt-6 leading-relaxed"
                style={{ color: "oklch(0.40 0.02 240)" }}
              >
                The dealer locator drops the visitor onto a world map with regional drill-down,
                contact details and direct quote actions. Every dealer card mirrors the product
                card layout — so the same visual language carries from discovery to procurement.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <ul className="mt-8 space-y-3">
                {[
                  "World view → continental view → city list",
                  "Direct quote and contact actions from every card",
                  "60+ countries, refreshed from a single CMS feed",
                ].map((p) => (
                  <li key={p} className="flex gap-3 text-sm">
                    <span
                      className="mt-2 h-1 w-1 rounded-full"
                      style={{ background: orange }}
                    />
                    <span className="text-muted-foreground">{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 07 — CONTACT */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1300px] grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <SectionLabel index="07" label="Contact" />
            <Reveal>
              <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                A single page for every conversation.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Contact replaces five legacy forms with one progressive surface — pick a reason
                (sales, support, dealer, press, careers) and the page re-routes its fields, copy
                and team photo in place. No form-overwhelm, no Bermuda-triangle inbox.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Frame src={contact.url} alt="Advatek contact page form" />
          </div>
        </div>
      </section>

      {/* DESIGN SYSTEM */}
      <section className="px-6 py-24 lg:py-32" style={{ background: paper }}>
        <div className="mx-auto max-w-[1300px]">
          <SectionLabel index="08" label="Design System" />
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <Reveal>
              <h2
                className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight"
                style={{ color: ink }}
              >
                Built for engineers, dressed for designers.
              </h2>
              <p className="mt-6 leading-relaxed" style={{ color: "oklch(0.40 0.02 240)" }}>
                Four brand colors, two type families, one 8px grid. Every component — from the
                product card to the dealer pin to the blog drop cap — derives from the same
                primitives. The system makes Advatek feel like one product across 17 surfaces.
              </p>
            </Reveal>
            <div className="space-y-8">
              <Reveal delay={0.1}>
                <div>
                  <div
                    className="text-[10px] font-bold tracking-[0.3em] uppercase mb-3"
                    style={{ color: orange }}
                  >
                    Palette
                  </div>
                  <div className="flex gap-3">
                    {[
                      { c: paper, n: "Paper" },
                      { c: ink, n: "Ink" },
                      { c: orange, n: "Signal" },
                      { c: elec, n: "Electric" },
                      { c: "oklch(0.55 0.02 240)", n: "Steel" },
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
                    style={{ color: orange }}
                  >
                    Type
                  </div>
                  <div className="space-y-2">
                    <div
                      className="text-4xl font-medium tracking-tight"
                      style={{ color: ink }}
                    >
                      Display Sans · 64 / 72
                    </div>
                    <div className="text-xl">Body Sans · 18 / 28</div>
                    <div
                      className="text-sm text-muted-foreground"
                      style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}
                    >
                      Mono · 13 / 18 — used for specs &amp; codes
                    </div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <div>
                  <div
                    className="text-[10px] font-bold tracking-[0.3em] uppercase mb-3"
                    style={{ color: orange }}
                  >
                    Spacing &amp; Radius
                  </div>
                  <div className="text-sm text-muted-foreground">
                    8px base grid · 20px card radius · max-width 1300px · 12-column gutter at 32px.
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* REFLECTION */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1100px]">
          <SectionLabel index="09" label="Reflection" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              What Advatek taught me.
            </h2>
          </Reveal>
          <div className="mt-10 grid md:grid-cols-2 gap-10">
            <Reveal delay={0.1}>
              <h3 className="text-xl font-medium mb-3">What worked</h3>
              <p className="leading-relaxed text-muted-foreground">
                Promoting showcase to a first-class destination. Lighting buyers don't shortlist
                by spec sheet — they shortlist by the installations they've seen. Letting the work
                lead converted casual visitors into qualified leads faster than any feature page
                ever did.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <h3 className="text-xl font-medium mb-3">What I&apos;d change</h3>
              <p className="leading-relaxed text-muted-foreground">
                I&apos;d invest earlier in a configurator. Engineers want to assemble a stack —
                controller + accessories + power — and walk out with a quote. Building that
                interaction in week three instead of post-launch would have collapsed the lead
                cycle dramatically.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-28">
        <div
          className="mx-auto max-w-[1300px] rounded-md p-12 md:p-20 text-center"
          style={{ background: ink, color: paper }}
        >
          <Reveal>
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight leading-tight">
              Got a universe to light up?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p
              className="mt-6 max-w-xl mx-auto"
              style={{ color: "oklch(0.88 0.01 240 / 0.75)" }}
            >
              I take on a small number of brand-led product and hardware-marketing projects each
              quarter. Always happy to talk lighting, manufacturing or pro AV.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-4 justify-center">
              <a
                href="/#send-message"
                className="inline-flex items-center rounded-full px-7 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
                style={{ background: orange, color: ink }}
              >
                Get in touch
              </a>
              <Link
                to="/work"
                className="inline-flex items-center rounded-full border px-7 py-3 text-sm font-semibold transition-colors"
                style={{ borderColor: "rgba(255,255,255,0.3)", color: paper }}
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
