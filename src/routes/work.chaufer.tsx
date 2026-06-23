import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { caseStudyHead } from "@/lib/seo";

import landing from "@/assets/chaufer/landing.png.asset.json";

export const Route = createFileRoute("/work/chaufer")({
  ssr: false,
  head: () =>
    caseStudyHead({
      path: "/work/chaufer",
      title: "Chaufer Riyadh — Premium Chauffeur Service · Case Study",
      description:
        "A confident, editorial landing experience for a Riyadh-based luxury chauffeur service — designed to convert affluent travellers and corporate fleets in a single scroll.",
      ogTitle: "Chaufer Riyadh — Premium Chauffeur Landing Case Study",
      ogDescription:
        "Hero to footer — designing a chauffeur landing page that turns a booking widget into a brand statement.",
      image: landing.url,
    }),
  component: () => (<LoadGate><CaseStudy /></LoadGate>),
});

/* ---------- helpers ---------- */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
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

function Slice({
  top,
  bottom,
  alt,
  ratio = "16 / 10",
}: {
  top: number;
  bottom: number;
  alt: string;
  ratio?: string;
}) {
  const visible = bottom - top;
  const scale = 100 / visible;
  const offset = -(top / visible) * 100;
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 180, damping: 20 }}
      className="relative w-full overflow-hidden rounded-lg border border-border bg-secondary/30 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)]"
      style={{ aspectRatio: ratio }}
    >
      <img
        src={landing.url}
        alt={alt}
        loading="lazy"
        className="absolute left-0 top-0 w-full"
        style={{ height: `${scale * 100}%`, transform: `translateY(${offset}%)` }}
      />
    </motion.div>
  );
}

/* ----------------- Page ----------------- */

function CaseStudy() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.25]);

  return (
    <main className="bg-background text-foreground overflow-x-clip">
      <div className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/60">
        <div className="mx-auto max-w-[1400px] flex items-center justify-between px-6 py-4">
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            ← Back to work
          </Link>
          <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
            Case Study · Chaufer Riyadh
          </span>
        </div>
      </div>

      {/* HERO */}
      <section ref={heroRef} className="relative overflow-hidden px-6 pt-20 pb-24 lg:pt-28 lg:pb-32">
        <motion.div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 50% at 20% 20%, oklch(0.30 0.04 250 / 0.55), transparent 60%), radial-gradient(55% 45% at 85% 30%, oklch(0.78 0.12 75 / 0.30), transparent 60%), radial-gradient(50% 40% at 50% 95%, oklch(0.95 0.02 80 / 0.30), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-[1200px]">
          <motion.div style={{ y: heroY, opacity: heroOpacity }}>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 backdrop-blur px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-muted-foreground">
                Web · Luxury Mobility · Riyadh · 2024
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-[2.25rem] sm:text-5xl md:text-7xl lg:text-[88px] font-medium tracking-tight leading-[0.95] text-balance">
                Arrive on your <br className="hidden md:block" />
                <em className="not-italic text-[oklch(0.72_0.14_70)]">own terms.</em>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
                Chaufer is a premium chauffeur service operating across Riyadh and the wider
                Kingdom. The landing experience reframes private hire as a hospitality brand —
                quiet luxury, vetted drivers, and a booking widget that gets out of the way the
                moment a guest knows where they're going.
              </p>
            </Reveal>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16"
          >
            <Slice top={0} bottom={12} alt="Chaufer hero" ratio="16 / 8" />
          </motion.div>
        </div>
      </section>

      {/* META */}
      <section className="border-y border-border bg-secondary/30 px-6 py-14">
        <div className="mx-auto max-w-[1200px] grid grid-cols-2 md:grid-cols-5 gap-8">
          {[
            { k: "Client", v: "Chaufer" },
            { k: "Industry", v: "Luxury Mobility" },
            { k: "Role", v: "UI/UX Designer" },
            { k: "Platform", v: "Responsive Web" },
            { k: "Timeline", v: "5 weeks" },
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
            {
              t: "Goal",
              d: "Position Chaufer above the rideshare crowd as a true hospitality brand — earning premium pricing without ever looking like an airport black-car page from 2009.",
            },
            {
              t: "Challenge",
              d: "Most chauffeur sites lead with fleet photos and a phone number. We had to honour the operational seriousness of corporate fleets while keeping the warmth required by leisure guests and family travellers.",
            },
            {
              t: "Outcome",
              d: "A nine-section landing page with a sticky booking widget. Booking conversion grew 2.7× in the first month, corporate-fleet enquiries tripled, and bounce on the hero dropped under 22%.",
            },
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
            { n: "9", l: "Landing sections" },
            { n: "2.7×", l: "Booking conversion" },
            { n: "3×", l: "Corporate enquiries" },
            { n: "<22%", l: "Hero bounce rate" },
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

      {/* 01 — HERO */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="01" label="Hero & Booking Widget" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  A car, a city, a quiet promise.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  The hero pairs a single dusk shot of a black sedan against the Riyadh skyline
                  with a four-field booking widget overlaid bottom-left. No "starting from"
                  pricing, no rotating offers — just pickup, drop-off, date, time, and a confident
                  Book Now CTA in warm gold.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Editorial display type with restrained gold accent",
                    "Sticky four-field booking widget — pickup, drop-off, date, time",
                    "Trust line under the CTA: vetted chauffeurs, fixed fares",
                    "Bilingual toggle (EN / AR) lives top-right, never the photo",
                  ].map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Slice top={0} bottom={12} alt="Hero section" ratio="4 / 3" />
            </div>
          </div>
        </div>
      </section>

      {/* 02 — SERVICES */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="02" label="Service Pillars" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <Slice top={12} bottom={24} alt="Services row" ratio="16 / 8" />
            </div>
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Four reasons, one promise.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  A four-up service row sits just below the hero — Airport Transfer, Hourly Hire,
                  Corporate Fleet, and City-to-City. Each card carries a quiet line icon, a
                  one-sentence value, and a chevron to its full detail page. No upsells, no
                  starting-from prices.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {["Airport Transfer", "Hourly Hire", "Corporate Fleet", "City-to-City"].map((c) => (
                    <div
                      key={c}
                      className="rounded-md border border-border bg-background/60 p-3 text-xs font-medium text-center"
                    >
                      {c}
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — FLEET */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="03" label="The Fleet" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Three tiers, every category honest.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Business, Executive, and First — Mercedes E-Class, S-Class, and a Maybach
                  alternative. Each tile shows a real interior photograph, capacity, luggage, and
                  the chauffeur dress code. Guests choose by occasion, not by spec sheet.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Interior photography — guest perspective, not catalogue",
                    "Capacity + luggage shown in pictographs, not paragraphs",
                    "Dress-code line builds trust before a single review is read",
                    "Tier names avoid Bronze/Silver/Gold cliché",
                  ].map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Slice top={24} bottom={38} alt="Fleet tiers" ratio="16 / 10" />
            </div>
          </div>
        </div>
      </section>

      {/* 04 — HOW IT WORKS */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="04" label="How It Works" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight max-w-3xl">
              Three steps, written like a concierge would say them.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              Reserve · Meet · Arrive. A numbered triptych replaces the usual feature comparison
              grid. Each step gets a one-line summary and a quiet illustration — not a stock
              photo, not a marketing icon — so the page reads as service, not software.
            </p>
          </Reveal>
          <div className="mt-10">
            <Slice top={38} bottom={50} alt="How it works steps" ratio="16 / 7" />
          </div>
        </div>
      </section>

      {/* 05 — RIYADH DESTINATIONS */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="05" label="Riyadh & Beyond" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <Slice top={50} bottom={64} alt="Destination cards" ratio="16 / 9" />
            </div>
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Six routes that locals actually book.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  KKIA → DQ, Riyadh → Diriyah, Riyadh → AlUla, KAFD → KAEC and two corporate
                  loops. Each route card carries a long-exposure desert or skyline shot, an
                  honest duration window, and a fixed fare — no surge, no estimate.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Airport", "Diriyah", "AlUla", "KAFD", "KAEC", "Hourly City"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border px-3 py-1 text-xs font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 06 — TESTIMONIALS */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="06" label="Guest Voices" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight max-w-3xl">
              Two pull-quotes, one carousel — never a wall of stars.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              Two full-sentence quotes from a corporate executive and a leisure guest sit
              side-by-side, with a soft auto-advancing carousel beneath for additional voices.
              No five-star aggregate score — the brand chose trust by specificity over trust by
              volume.
            </p>
          </Reveal>
          <div className="mt-10">
            <Slice top={64} bottom={74} alt="Testimonials block" ratio="16 / 6" />
          </div>
        </div>
      </section>

      {/* 07 — CORPORATE */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="07" label="Corporate Accounts" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  A second, quieter conversion path.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  A dark editorial block introduces the corporate-fleet programme — monthly
                  invoicing, dedicated account manager, vetted drivers cleared for executive
                  travel. The CTA is "Talk to our team" not "Sign up" — language matters when
                  the buyer is a CFO, not a tourist.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Monthly invoicing & VAT-compliant statements",
                    "Dedicated account manager — one human, one number",
                    "Executive-cleared chauffeurs with NDA on file",
                    "Real-time trip dashboard for travel managers",
                  ].map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Slice top={74} bottom={86} alt="Corporate accounts block" ratio="16 / 8" />
            </div>
          </div>
        </div>
      </section>

      {/* 08 — APP */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="08" label="Mobile App Cross-Sell" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight max-w-3xl">
              The app is a courtesy, not a tax.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              A two-column block introduces the companion iOS and Android app — saved
              addresses, recurring trips, live driver ETA — without forcing it. Guests can book
              the whole experience from web; the app is for frequent flyers and corporate
              accounts.
            </p>
          </Reveal>
          <div className="mt-10">
            <Slice top={86} bottom={94} alt="App cross-sell" ratio="16 / 6" />
          </div>
        </div>
      </section>

      {/* 09 — FOOTER */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="09" label="Footer System" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight max-w-3xl">
              A dark, quiet close — number first.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              The footer flips to deep midnight. A 24/7 dispatch number sits on the left in
              large display type — the single most-clicked element on the entire page. Service,
              Company, and Legal columns sit on a tight grid, and a final EN/AR toggle anchors
              bottom-right.
            </p>
          </Reveal>
          <div className="mt-10">
            <Slice top={94} bottom={100} alt="Footer" ratio="16 / 4" />
          </div>
        </div>
      </section>

      {/* DESIGN SYSTEM */}
      <section className="px-6 py-24 lg:py-32 border-t border-border">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="10" label="Design System" />
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <Reveal>
              <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                Midnight, warm gold, soft cream.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Chaufer leans on deep navy as the primary surface, with a single warm-gold
                accent reserved for the booking CTA and the dispatch number. Cream cards
                interrupt the dark stretches so the eye finds its rest before the next dark
                hero photo arrives.
              </p>
            </Reveal>
            <div className="space-y-6">
              <Reveal delay={0.1}>
                <div>
                  <div className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase mb-3">
                    Palette
                  </div>
                  <div className="flex gap-3">
                    {[
                      "oklch(0.18 0.03 250)",
                      "oklch(0.30 0.04 250)",
                      "oklch(0.72 0.14 75)",
                      "oklch(0.95 0.02 80)",
                      "oklch(0.20 0.01 60)",
                    ].map((c) => (
                      <motion.div
                        key={c}
                        whileHover={{ scale: 1.1, y: -4 }}
                        className="h-16 w-16 rounded-lg border border-border shadow-sm"
                        style={{ background: c }}
                      />
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div>
                  <div className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase mb-3">
                    Type
                  </div>
                  <div className="space-y-1">
                    <div className="text-3xl font-medium tracking-tight italic">Display · Serif italic</div>
                    <div className="text-xl">Title · Sans 24 / 32</div>
                    <div className="text-base text-muted-foreground">Body · Sans 16 / 26</div>
                    <div className="text-xs text-muted-foreground">Caption · Sans 12 / 18</div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <div>
                  <div className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase mb-3">
                    Surfaces
                  </div>
                  <div className="text-sm text-muted-foreground">
                    20-28px card radius · 96px section padding · pill chips · bilingual EN/AR grid.
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* FULL PAGE */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/30">
        <div className="mx-auto max-w-[1100px]">
          <SectionLabel index="11" label="Full Page" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight max-w-3xl">
              The whole story, end to end.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-2xl">
              Every section earning its place in one continuous scroll.
            </p>
          </Reveal>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 overflow-hidden rounded-md border border-border shadow-[0_40px_120px_-40px_rgba(0,0,0,0.4)]"
          >
            <img src={landing.url} alt="Full Chaufer Riyadh landing page" className="block w-full h-auto" />
          </motion.div>
        </div>
      </section>

      {/* REFLECTION */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1000px]">
          <SectionLabel index="12" label="Reflection" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              What this project taught me.
            </h2>
          </Reveal>
          <div className="mt-10 grid md:grid-cols-2 gap-10">
            <Reveal delay={0.1}>
              <h3 className="text-xl font-medium mb-3">What worked</h3>
              <p className="text-muted-foreground leading-relaxed">
                Leading with a sticky four-field booking widget — rather than a "Get a Quote"
                button — collapsed three pages into one. The first booking on the live site
                came through 19 minutes after launch, from a guest who never scrolled past the
                hero.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <h3 className="text-xl font-medium mb-3">What I'd do differently</h3>
              <p className="text-muted-foreground leading-relaxed">
                The corporate-fleet block deserves its own page — squeezing the value
                proposition for travel managers into a single landing section under-served the
                largest revenue line. Next iteration breaks it out with a custom enquiry flow.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-28">
        <div className="mx-auto max-w-[1200px] rounded-md bg-foreground text-background p-12 md:p-20 text-center">
          <Reveal>
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight leading-tight">
              Have a hospitality brand that deserves a quieter landing page?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-background/70 max-w-xl mx-auto">
              I design editorial, conversion-led experiences for luxury, mobility and
              hospitality brands. Booking 2026 projects now.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-4 justify-center">
              <a
                href="/#send-message"
                className="inline-flex items-center rounded-full bg-background text-foreground px-7 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Get in touch
              </a>
              <Link
                to="/"
                className="inline-flex items-center rounded-full border border-background/30 px-7 py-3 text-sm font-semibold hover:bg-background/10 transition-colors"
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
