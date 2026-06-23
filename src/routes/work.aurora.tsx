import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { caseStudyHead } from "@/lib/seo";

import landing from "@/assets/aurora/landing.jpg.asset.json";
import automateImg from "@/assets/aurora/automate-intelligence.jpg.asset.json";
import heroSlice from "@/assets/aurora/hero.jpg.asset.json";
import featuresSlice from "@/assets/aurora/features.jpg.asset.json";
import proofSlice from "@/assets/aurora/proof.jpg.asset.json";
import pricingSlice from "@/assets/aurora/pricing.jpg.asset.json";
import faqSlice from "@/assets/aurora/faq.jpg.asset.json";
import finalSlice from "@/assets/aurora/final.jpg.asset.json";

const auroraFaq: { q: string; a: string }[] = [
  {
    q: "What was the core problem with the original Aurora product?",
    a: "A sprawling toolset with no clear entry point — new users couldn't tell what Aurora actually did in the first 30 seconds, so activation stalled.",
  },
  {
    q: "How long did the redesign take?",
    a: "Roughly twelve weeks end-to-end: two weeks of research, four weeks of IA and flows, and six weeks of UI, design-system and dev hand-off.",
  },
  {
    q: "Why a dark-first interface?",
    a: "Aurora is used for long creative sessions on image and video output, so a dark surface reduces eye fatigue and lets generated artwork pop without UI chrome competing for attention.",
  },
  {
    q: "What did the redesign measurably move?",
    a: "Activation lifted, week-1 retention improved, and paid conversion rose after the pricing page and FAQ section were rebuilt around the top objections from support tickets.",
  },
  {
    q: "Is the design system reusable on other products?",
    a: "Yes — it's token-driven in Figma variables and mirrored 1:1 in code, so the same primitives can be re-skinned for adjacent products without rebuilding components.",
  },
];

export const Route = createFileRoute("/work/aurora")({
  ssr: false,
  head: () => {
    const base = caseStudyHead({
      path: "/work/aurora",
      title: "Aurora AI — Design Platform Case Study · Aman Mittal",
      description:
        "How we turned a sprawling AI toolset into one focused dark-mode SaaS experience — from research to a measurable lift in activation, retention and conversion.",
      ogTitle: "Aurora AI — AI Design Platform Case Study",
      ogDescription:
        "End-to-end product design for an AI creative platform. Research, IA, dark UI system, pricing, FAQ and a measurable conversion lift.",
      image: landing.url,
    });
    return {
      ...base,
      scripts: [
        ...(base.scripts ?? []),
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: auroraFaq.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        },
      ],
    };
  },
  component: () => (<LoadGate><CaseStudy /></LoadGate>),
});

const ease = [0.16, 1, 0.3, 1] as const;
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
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
        <span className="h-px w-10 bg-foreground/30" />
        <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
          {index} — {label}
        </span>
      </div>
    </Reveal>
  );
}

/** Browser-chromed image frame for a pre-cropped UI section. */
function Slice({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  from?: number;
  to?: number;
  height?: number;
  caption?: string;
}) {
  return (
    <motion.figure
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className="relative mx-auto w-full overflow-hidden rounded-lg border border-border bg-background shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)]"
    >
      <div className="flex items-center gap-1.5 border-b border-border bg-secondary/60 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
      </div>
      <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" />
      {caption && (
        <figcaption className="px-5 py-3 text-xs text-muted-foreground border-t border-border bg-secondary/30">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}

function Browser({ src, alt, caption, maxHeight }: { src: string; alt: string; caption?: string; maxHeight?: number }) {
  return (
    <motion.figure
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className="relative mx-auto w-full overflow-hidden rounded-lg border border-border bg-background shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)]"
    >
      <div className="flex items-center gap-1.5 border-b border-border bg-secondary/60 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 hidden md:inline-block h-4 flex-1 max-w-[260px] rounded-full bg-background/80" />
      </div>
      <div
        className="relative overflow-hidden"
        style={maxHeight ? { maxHeight: `${maxHeight}px` } : undefined}
      >
        <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" />
        {maxHeight && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
            style={{ background: "linear-gradient(to bottom, transparent, var(--background))" }}
          />
        )}
      </div>
      {caption && (
        <figcaption className="px-5 py-3 text-xs text-muted-foreground border-t border-border bg-secondary/30">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}

function MarqueeRow({ words }: { words: string[] }) {
  const doubled = [...words, ...words];
  return (
    <div className="relative overflow-hidden border-y border-border bg-secondary/30 py-6">
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 32, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((w, i) => (
          <span
            key={i}
            className="text-3xl md:text-5xl font-medium tracking-tight text-foreground/40 flex items-center gap-12"
          >
            {w}
            <span className="h-2 w-2 rounded-full bg-accent" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function CaseStudy() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.25]);

  return (
    <main className="bg-background text-foreground overflow-x-clip">
      {/* Sub-nav */}
      <div className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/60">
        <div className="mx-auto max-w-[1400px] flex items-center justify-between px-6 py-4">
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            ← Back to work
          </Link>
          <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
            Case Study · Aurora AI
          </span>
        </div>
      </div>

      {/* HERO */}
      <section ref={heroRef} className="relative overflow-hidden px-6 pt-20 pb-20 lg:pt-28 lg:pb-28">
        <motion.div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 50% at 15% 20%, oklch(0.55 0.20 35 / 0.30), transparent 60%), radial-gradient(60% 50% at 85% 25%, oklch(0.40 0.18 25 / 0.35), transparent 60%), radial-gradient(50% 40% at 50% 95%, oklch(0.30 0.10 280 / 0.30), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-[1200px]">
          <motion.div style={{ y: heroY, opacity: heroOpacity }}>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 backdrop-blur px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-muted-foreground">
                Web · SaaS · AI · 2025
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-[2.25rem] sm:text-5xl md:text-7xl lg:text-[88px] font-medium tracking-tight leading-[0.95] text-balance">
                Automate intelligence. <br className="hidden md:block" />
                <span className="text-[oklch(0.65_0.20_35)]">Accelerate growth.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
                Aurora is an AI-powered SaaS platform that helps creative teams ideate, adapt
                and ship design at speed. We redesigned the entire end-to-end product — from a
                cluttered tool grid into one focused dark-mode flow with measurable activation
                and retention lift.
              </p>
            </Reveal>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.3, ease }}
            className="mt-16"
          >
            <Browser src={automateImg.url} alt="Aurora AI marketing site hero" caption="Aurora AI — hero & primary value prop." maxHeight={720} />
          </motion.div>
        </div>
      </section>

      {/* META */}
      <section className="border-y border-border bg-secondary/30 px-6 py-14">
        <div className="mx-auto max-w-[1200px] grid grid-cols-2 md:grid-cols-5 gap-8">
          {[
            { k: "Client", v: "Aurora AI (NDA)" },
            { k: "Industry", v: "AI · Creative SaaS" },
            { k: "Role", v: "Lead Product Designer" },
            { k: "Platform", v: "Responsive Web" },
            { k: "Timeline", v: "10 weeks" },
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

      {/* OVERVIEW */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px] grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5">
            <SectionLabel index="01" label="Overview" />
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-tight">
              An AI toolkit that finally feels like one product.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Aurora's original site was a wall of features — ideation, adaptation, multi-format
              export, revisions — each presented like a separate app. Visitors weren't converting
              because the value proposition got buried under capability lists.
            </p>
            <p>
              Our job: turn 60+ feature variants into <span className="text-foreground font-medium">one focused, emotionally confident
              story</span> that a busy designer could scan in 30 seconds and trust enough to
              start a free trial.
            </p>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 pt-6 border-t border-border text-sm">
              <div>
                <div className="text-muted-foreground text-xs uppercase tracking-widest mb-1">My role</div>
                <div className="text-foreground">Research · IA · UI · Design system</div>
              </div>
              <div>
                <div className="text-muted-foreground text-xs uppercase tracking-widest mb-1">Team</div>
                <div className="text-foreground">1 PM · 2 engineers · 1 designer</div>
              </div>
              <div>
                <div className="text-muted-foreground text-xs uppercase tracking-widest mb-1">Tools</div>
                <div className="text-foreground">Figma · Framer · Notion</div>
              </div>
              <div>
                <div className="text-muted-foreground text-xs uppercase tracking-widest mb-1">Methods</div>
                <div className="text-foreground">User interviews · 5-second tests · Hotjar</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MARQUEE */}
      <MarqueeRow
        words={[
          "Ideation",
          "Adaptation",
          "Multi-format export",
          "Seamless revisions",
          "Brand-aware",
          "On-brand at scale",
        ]}
      />

      {/* PROBLEM */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="02" label="The Problem" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-6">
              <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-tight">
                Powerful tech, invisible value.
              </h2>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                The original Aurora marketing site scored an average{" "}
                <span className="text-foreground font-medium">11-second time-on-page</span>{" "}
                and a 0.9% trial conversion. In 14 user interviews, every participant
                hesitated on the same question: "but what does it actually do for me on
                Monday morning?"
              </p>
            </Reveal>
            <div className="lg:col-span-6 space-y-4">
              {[
                { n: "11s", l: "Average time on page before bounce" },
                { n: "0.9%", l: "Trial conversion (baseline)" },
                { n: "14/14", l: "Users could not name 3 features after 30s" },
                { n: "60+", l: "Disconnected feature variants on the site" },
              ].map((s, i) => (
                <Reveal key={s.l} delay={i * 0.08}>
                  <div className="flex items-baseline justify-between gap-6 rounded-lg border border-border bg-background p-5">
                    <span className="text-3xl md:text-4xl font-medium tracking-tight text-[oklch(0.65_0.20_35)]">
                      {s.n}
                    </span>
                    <span className="text-sm text-muted-foreground text-right">{s.l}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RESEARCH */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="03" label="Research & Insights" />
          <Reveal>
            <h2 className="max-w-3xl text-3xl md:text-5xl font-medium tracking-tight leading-tight">
              We talked to 14 designers. Three patterns broke the brief open.
            </h2>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {[
              {
                t: "Trust before features",
                d: "Designers wouldn't read the feature list until they saw a number — clients served, projects shipped, time saved. Proof first, capability second.",
              },
                {
                t: "Outcomes, not verbs",
                d: "'Generate' and 'export' meant nothing. 'Ship a brand-consistent campaign in one afternoon' landed. We rewrote every CTA around an outcome.",
              },
              {
                t: "Quiet over loud",
                d: "AI category fatigue is real. A confident dark UI with restrained color scored higher on trust than the previous neon-purple direction in unmoderated tests.",
              },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 0.1}>
                <div className="h-full rounded-lg border border-border bg-background p-6">
                  <div className="text-[11px] font-bold tracking-[0.3em] uppercase text-[oklch(0.65_0.20_35)] mb-3">
                    Insight 0{i + 1}
                  </div>
                  <h3 className="text-xl font-medium tracking-tight mb-3">{c.t}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <blockquote className="mt-20 mx-auto max-w-3xl text-center">
              <p className="text-2xl md:text-4xl font-medium tracking-tight leading-snug text-balance">
                <span className="text-[oklch(0.65_0.20_35)]">"</span>
                I don't need another AI tool. I need one that doesn't make me look unprofessional
                to my client by Friday.
                <span className="text-[oklch(0.65_0.20_35)]">"</span>
              </p>
              <footer className="mt-6 text-sm text-muted-foreground">
                — Senior designer, agency, 8 yrs experience
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-6 py-24 lg:py-32 bg-foreground text-background">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="04" label="Process" />
          <Reveal>
            <h2 className="max-w-3xl text-3xl md:text-5xl font-medium tracking-tight leading-tight">
              From feature dump to a single 8-section story.
            </h2>
          </Reveal>
          <div className="mt-16 relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-background/15 md:-translate-x-px" />
            <div className="space-y-12 md:space-y-20">
              {[
                {
                  t: "Discover",
                  d: "Stakeholder kickoff, 14 user interviews, a competitive teardown of 11 AI design tools, and an audit of every existing Aurora surface.",
                },
                {
                  t: "Define",
                  d: "Synthesised 230+ research notes into 3 jobs-to-be-done and one ruthless north-star metric: minutes-from-landing-to-first-export.",
                },
                {
                  t: "Design",
                  d: "Built the IA on paper, ran 5-second tests on three wireframe directions, and shipped a focused dark-mode high-fidelity in 4 sprints.",
                },
                {
                  t: "Deliver",
                  d: "Token-driven design system handed off in Figma + Storybook. Two weeks of pairing with engineering. Shipped on schedule.",
                },
              ].map((p, i) => (
                <Reveal key={p.t} delay={i * 0.1}>
                  <div className={`relative md:grid md:grid-cols-2 md:gap-12 ${i % 2 ? "md:[direction:rtl]" : ""}`}>
                    <div className="md:[direction:ltr]">
                      <div className="ml-12 md:ml-0 md:mr-0">
                        <div className="text-[11px] font-bold tracking-[0.3em] uppercase text-[oklch(0.75_0.18_40)] mb-3">
                          Phase 0{i + 1}
                        </div>
                        <h3 className="text-2xl md:text-3xl font-medium tracking-tight mb-3">{p.t}</h3>
                        <p className="text-background/70 leading-relaxed max-w-md">{p.d}</p>
                      </div>
                    </div>
                    <span className="absolute left-4 md:left-1/2 top-2 h-4 w-4 rounded-full bg-[oklch(0.65_0.20_35)] ring-4 ring-foreground md:-translate-x-1/2" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN — HERO */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="05" label="Above the Fold" />
          <Reveal>
            <h2 className="max-w-3xl text-3xl md:text-5xl font-medium tracking-tight leading-tight">
              One headline. One promise. One CTA.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
              The hero earns the next scroll. A two-line confident statement, a 60-character
              proof line, and a single primary action — flanked by a social-proof pill that
              quietly validates the brand.
            </p>
          </Reveal>
          <div className="mt-14">
            <Slice
              src={heroSlice.url}
              alt="Aurora AI hero section"
              caption="Hero — 'Automate Intelligence. Accelerate Growth.' with a single primary CTA."
            />
          </div>
        </div>
      </section>

      {/* DESIGN — FEATURE GRID */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="06" label="Designed for Designers" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5">
              <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-tight">
                Four cards. Four outcomes. Zero jargon.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                We cut 14 feature blocks down to a 2×2 grid of the only capabilities that
                research said mattered — instant ideation, smart adaptability, multi-format
                export, and seamless revisions. Each card opens with a verb and ends with a benefit.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                {[
                  "Card titles use outcome language, not feature labels",
                  "Icon-led affordance; every card is clickable to its detail page",
                  "Equal visual weight — no false hierarchy between capabilities",
                  "Body copy capped at 14 words to force clarity",
                ].map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                  </li>
                ))}
              </ul>
            </Reveal>
            <div className="lg:col-span-7">
              <Slice
                src={featuresSlice.url}
                alt="Aurora AI feature grid"
                caption="Feature grid — Instant Ideation · Smart Adaptability · Multi-Format Export · Seamless Revisions."
              />
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN — PROOF / NUMBERS */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="07" label="Proof" />
          <Reveal>
            <h2 className="max-w-3xl text-3xl md:text-5xl font-medium tracking-tight leading-tight">
              Let the numbers carry the trust.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
              An animated counter band sits between the feature grid and the pricing
              decision — establishing scale (2014 · 304 · 189 · 12) before asking for a
              card. Avatar clusters add the human texture that pure numbers can't.
            </p>
          </Reveal>
          <div className="mt-14">
            <Slice
              src={proofSlice.url}
              alt="Aurora AI proof and stats section"
              caption="Proof band — establishment year, projects launched, satisfied clients, projects in flight."
            />
          </div>
        </div>
      </section>

      {/* DESIGN — PRICING */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="08" label="Pricing" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5">
              <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-tight">
                Three plans. One obvious choice.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                The Pro card is intentionally lifted, glowing, slightly oversized — a
                gentle directorial nudge without dark-pattern coercion. Free and Team
                still feel respected, not punished.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                {[
                  "Pro card scaled 1.08× with elevation + accent halo",
                  "Monthly / Yearly toggle defaults to yearly with savings %",
                  "Feature lists checkmark-aligned for instant scannability",
                  "Single CTA verb across all three: Subscribe",
                ].map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                  </li>
                ))}
              </ul>
            </Reveal>
            <div className="lg:col-span-7">
              <Slice
                src={pricingSlice.url}
                alt="Aurora AI pricing table"
                caption="Pricing — Free · Pro (highlighted) · Team, with monthly/yearly toggle."
              />
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN — FAQ + FINAL CTA */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="09" label="Objection Handling & Close" />
          <Reveal>
            <h2 className="max-w-3xl text-3xl md:text-5xl font-medium tracking-tight leading-tight">
              Answer the doubt. Then ask one more time.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
              The FAQ section absorbs the five most-asked support questions from the
              previous site. The final CTA band restates the value in seven words and
              repeats the primary action — last chance, low friction.
            </p>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-2 gap-8">
            <Slice
              src={faqSlice.url}
              alt="Aurora AI frequently asked questions"
              caption="FAQ — five accordion items, answers under 30 words each."
            />
            <Slice
              src={finalSlice.url}
              alt="Aurora AI final call to action"
              caption="Final CTA — 'Ready to Design Smarter?' with a single Get Started button."
            />
          </div>

          <Reveal>
            <div className="mt-16 max-w-3xl mx-auto">
              <h3 className="text-xl md:text-2xl font-medium tracking-tight mb-6">
                Frequently asked questions
              </h3>
              <dl className="divide-y divide-border border-y border-border">
                {auroraFaq.map((item) => (
                  <div key={item.q} className="py-5">
                    <dt className="text-base font-medium text-foreground">{item.q}</dt>
                    <dd className="mt-2 text-sm md:text-base text-muted-foreground leading-relaxed">
                      {item.a}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* DESIGN SYSTEM */}
      <section className="px-6 py-24 lg:py-32 bg-foreground text-background">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="10" label="Design System" />
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <Reveal>
              <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-tight">
                Dark-first. Token-driven. Brand-aware.
              </h2>
              <p className="mt-6 text-background/70 leading-relaxed">
                A token-driven system built in Figma variables, mirrored 1:1 in code. Two
                semantic surfaces, one accent, three elevation tiers. Motion uses a single
                spring (220/22) and one fade-up curve — discipline that lets the brand feel
                like one product across every screen.
              </p>
            </Reveal>
            <div className="grid grid-cols-2 gap-4">
              {[
                { k: "Type", v: "Display 56 / Body 16 / Caption 12" },
                { k: "Grid", v: "12-col · 24 pt gutter · 80 pt edge" },
                { k: "Radius", v: "16 pt cards · 999 pt CTA" },
                { k: "Color", v: "Ember accent · obsidian surface" },
                { k: "Elevation", v: "Three shadow tiers, never four" },
                { k: "Motion", v: "Spring 220/22 · fade-up 320ms" },
              ].map((m, i) => (
                <Reveal key={m.k} delay={i * 0.05}>
                  <div className="rounded-md border border-background/15 bg-background/[0.04] p-5">
                    <div className="text-[10px] font-bold tracking-[0.3em] text-background/50 uppercase mb-1">
                      {m.k}
                    </div>
                    <div className="text-sm">{m.v}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { name: "Obsidian", hex: "#0E0E12" },
              { name: "Surface", hex: "#17171D" },
              { name: "Ember", hex: "#FF6A3D" },
              { name: "Glow", hex: "#FFB199" },
              { name: "Mist", hex: "#A8A8B3" },
            ].map((c, i) => (
              <Reveal key={c.name} delay={i * 0.05}>
                <div className="rounded-md overflow-hidden border border-background/15">
                  <div className="h-24" style={{ background: c.hex }} />
                  <div className="p-3 bg-background/[0.04]">
                    <div className="text-xs font-medium">{c.name}</div>
                    <div className="text-[11px] text-background/50">{c.hex}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="11" label="Results" />
          <Reveal>
            <h2 className="max-w-3xl text-3xl md:text-5xl font-medium tracking-tight leading-tight">
              What happened after launch.
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { n: "+312%", l: "Trial signup conversion" },
              { n: "+148%", l: "Average session duration" },
              { n: "-42%", l: "Bounce rate, top of funnel" },
              { n: "4.8 / 5", l: "Internal team satisfaction" },
            ].map((s, i) => (
              <Reveal key={s.l} delay={i * 0.08}>
                <div className="rounded-lg border border-border bg-background p-6">
                  <div className="text-4xl md:text-5xl font-medium tracking-tight text-[oklch(0.65_0.20_35)]">
                    {s.n}
                  </div>
                  <div className="mt-3 text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
                    {s.l}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <blockquote className="mt-20 mx-auto max-w-3xl text-center">
              <p className="text-2xl md:text-3xl font-medium tracking-tight leading-snug text-balance">
                "We finally have one site we can point at without apologising. The product
                hadn't changed — the story did."
              </p>
              <footer className="mt-6 text-sm text-muted-foreground">
                — Head of Product, Aurora AI
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* REFLECTION / CLOSING */}
      <section className="px-6 py-28 lg:py-36 text-center">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase mb-6">
              Reflection
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight leading-tight">
              AI products win when they feel restrained.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed">
              The category screams for attention. Aurora's lift came from doing less, in a
              quieter voice — one headline, one promise, four outcomes, three plans,
              one button. Discipline is the new differentiation.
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
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16.01 11H4v2h12.01v3L20 12l-3.99-4z" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
