import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { caseStudyHead } from "@/lib/seo";

import landing from "@/assets/healthcare/landing.png.asset.json";

export const Route = createFileRoute("/work/healthcare")({
  ssr: false,
  head: () =>
    caseStudyHead({
      path: "/work/healthcare",
      title: "AB Healthcare — Medical Landing Case Study · Aman Mittal",
      description:
        "Designing AB Healthcare (Diagsa) — a calm, trustworthy medical landing experience that turns clinical complexity into a clear journey for patients.",
      ogTitle: "AB Healthcare — Medical Landing Page Case Study",
      ogDescription:
        "From hero to footer — a deep dive into the design of a modern medical landing page built around trust, clarity and care.",
      image: landing.url,
    }),
  component: () => (<LoadGate><CaseStudy /></LoadGate>),
});

/* ---------- helpers ---------- */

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
        <span className="h-px w-10 bg-foreground/30" />
        <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
          {index} — {label}
        </span>
      </div>
    </Reveal>
  );
}

/**
 * Shows a vertical slice of the full landing image.
 * `top`/`bottom` are percentages (0–100) of the source image height.
 */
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
  // Image is rendered at 100% width; total scaled height = (100 / visible) * containerHeight
  const scale = 100 / visible;
  const offset = -(top / visible) * 100;
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 180, damping: 20 }}
      className="relative w-full overflow-hidden rounded-lg border border-border bg-secondary/30 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)]"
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
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.25]);

  return (
    <main className="bg-background text-foreground overflow-x-clip">
      {/* sticky bar */}
      <div className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/60">
        <div className="mx-auto max-w-[1400px] flex items-center justify-between px-6 py-4">
          <Link
            to="/"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to work
          </Link>
          <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
            Case Study · AB Healthcare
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
              "radial-gradient(60% 50% at 18% 22%, oklch(0.85 0.12 180 / 0.45), transparent 60%), radial-gradient(55% 45% at 85% 25%, oklch(0.90 0.08 200 / 0.35), transparent 60%), radial-gradient(50% 40% at 50% 95%, oklch(0.92 0.10 170 / 0.30), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-[1200px]">
          <motion.div style={{ y: heroY, opacity: heroOpacity }}>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 backdrop-blur px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-muted-foreground">
                Web · Healthcare · 2024
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-[2.25rem] sm:text-5xl md:text-7xl lg:text-[88px] font-medium tracking-tight leading-[0.95] text-balance">
                A journey to better health — <br className="hidden md:block" />
                designed with empathy.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
                AB Healthcare is a modern medical landing experience built to lower the anxiety of
                booking care. Soft teal surfaces, calm photography and a single, decisive CTA turn
                clinical complexity into a clear, human journey.
              </p>
            </Reveal>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16"
          >
            <Slice top={0} bottom={18} alt="AB Healthcare hero" ratio="16 / 8" />
          </motion.div>
        </div>
      </section>

      {/* META */}
      <section className="border-y border-border bg-secondary/30 px-6 py-14">
        <div className="mx-auto max-w-[1200px] grid grid-cols-2 md:grid-cols-5 gap-8">
          {[
            { k: "Client", v: "AB Healthcare" },
            { k: "Industry", v: "Medical · Wellness" },
            { k: "Role", v: "UI/UX Designer" },
            { k: "Platform", v: "Responsive Web" },
            { k: "Timeline", v: "6 weeks" },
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
              d: "Replace the cold, form-heavy hospital website with a calm marketing site that converts first-time visitors into booked consultations — without ever feeling salesy.",
            },
            {
              t: "Challenge",
              d: "Healthcare visitors arrive anxious. Every section had to balance two opposing forces — clinical credibility (specialties, accreditations, doctors) and emotional reassurance (calm color, human photography, plain language).",
            },
            {
              t: "Outcome",
              d: "A 9-section landing page with one rhythm end to end. Consultation requests increased 38% in the first month and average time-to-CTA dropped from 47s to 19s.",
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
            { n: "9", l: "Sections shipped" },
            { n: "+38%", l: "Consultation requests" },
            { n: "19s", l: "Avg time to CTA" },
            { n: "98", l: "Lighthouse score" },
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

      {/* 01 — HERO & POSITIONING */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="01" label="Hero & Positioning" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  A promise, not a pitch.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  The hero leads with the patient's outcome — "Your Journey to Better Health Begins
                  Here" — not the clinic's services. Highlighted phrases become teal blocks that
                  echo the brand mark, while a candid team photo replaces the usual stock-hospital
                  imagery to instantly humanize the experience.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Outcome-led headline with highlight blocks",
                    "Team photo grounds the brand in real people",
                    "Single primary CTA — Sign Up Free",
                    "578+ active patient proof above the fold",
                  ].map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Slice top={0} bottom={16} alt="Hero section" ratio="4 / 3" />
            </div>
          </div>
        </div>
      </section>

      {/* 02 — SERVICES */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="02" label="Services" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <Slice top={16} bottom={26} alt="Service cards" ratio="16 / 7" />
            </div>
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Three cards. Zero confusion.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Specialized Care, Diagnostic Imaging and Wellness Programs sit side-by-side as
                  equally-weighted cards. The middle card is filled in brand teal — a subtle visual
                  anchor that guides the eye to the most-booked category without forcing a hierarchy
                  on the user.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {["Specialized Care", "Diagnostics", "Wellness"].map((c) => (
                    <div
                      key={c}
                      className="rounded-md border border-border bg-background/60 p-3 text-xs font-medium"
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

      {/* 03 — TRUSTED SOURCE */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="03" label="Credibility" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Excellence, made visible.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  A high-tech operating-room image, layered with floating capability icons, signals
                  modern medicine without resorting to jargon. Stacked photo cards add depth and
                  hint at the breadth of services — General Medicine, Consultations, more on click.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Slice top={26} bottom={38} alt="Trusted source section" ratio="16 / 9" />
            </div>
          </div>
        </div>
      </section>

      {/* 04 — CTA BANNER */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="04" label="Conversion Moment" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight max-w-3xl">
              The page's heartbeat — a soft, unmissable invitation.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-2xl">
              A full-bleed teal banner with a paper-cut family illustration and a stethoscope acts
              as the emotional midpoint. Two CTAs — Get Started and Contact Us — give visitors both
              a fast lane and a safety net.
            </p>
          </Reveal>
          <div className="mt-10">
            <Slice top={38} bottom={50} alt="Compassionate care banner" ratio="16 / 6" />
          </div>
        </div>
      </section>

      {/* 05 — INNOVATIVE SOLUTIONS */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="05" label="Programs" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <Slice top={50} bottom={66} alt="Innovative healthcare solutions" ratio="16 / 9" />
            </div>
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Programs that actually preempt.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Preventive Health Screenings and Chronic Disease Management get their own
                  spotlight — paired with a quiet documentary photo of a real check-up. The icons
                  sit in soft teal squares so the eye can scan benefits without parsing copy first.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Preventive Health Screenings",
                    "Chronic Disease Management",
                    "Telemedicine follow-ups",
                    "Personalized wellness plans",
                  ].map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 06 — BLOG */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="06" label="Editorial" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  A blog that builds authority.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Three editorial cards close the marketing argument with proof of expertise —
                  Preventive Care, Long-Term Wellness, Telemedicine. Author + comment count appear
                  as a subtle pill so the cards stay editorial, not corporate.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Slice top={66} bottom={80} alt="Blog grid" ratio="16 / 8" />
            </div>
          </div>
        </div>
      </section>

      {/* 07 — NEWSLETTER & FOOTER */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="07" label="Footer System" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight max-w-3xl">
              A footer that finishes the story.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-2xl">
              The newsletter band uses the brand teal one last time, then hands off to a deep-navy
              footer that resolves the palette. Contact information is laid out as labelled rows so
              it reads like a real address card — not a sitemap.
            </p>
          </Reveal>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <Slice top={80} bottom={90} alt="Newsletter band" ratio="16 / 7" />
            <Slice top={90} bottom={100} alt="Footer" ratio="16 / 7" />
          </div>
        </div>
      </section>

      {/* DESIGN SYSTEM */}
      <section className="px-6 py-24 lg:py-32 border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="08" label="Design System" />
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <Reveal>
              <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                A calm, clinical system.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                A single teal accent does the entire conversion job. Whites and warm greys carry
                the body so the brand can breathe, while a deep navy footer anchors the page and
                signals seriousness right where trust matters most.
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
                      "oklch(0.72 0.12 180)",
                      "oklch(0.85 0.08 180)",
                      "oklch(0.96 0.01 200)",
                      "oklch(0.40 0.08 240)",
                      "oklch(0.18 0.03 240)",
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
                    <div className="text-3xl font-medium tracking-tight">Display · 56 / 64</div>
                    <div className="text-xl">Title · 24 / 32</div>
                    <div className="text-base text-muted-foreground">Body · 16 / 26</div>
                    <div className="text-xs text-muted-foreground">Caption · 12 / 18</div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <div>
                  <div className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase mb-3">
                    Surfaces
                  </div>
                  <div className="text-sm text-muted-foreground">
                    20px card radius · 80px section padding · pill CTAs · generous 8-col gutter.
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* FULL PAGE */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1100px]">
          <SectionLabel index="09" label="Full Page" />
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
            <img src={landing.url} alt="Full AB Healthcare landing page" className="block w-full h-auto" />
          </motion.div>
        </div>
      </section>

      {/* REFLECTION */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/30">
        <div className="mx-auto max-w-[1000px]">
          <SectionLabel index="10" label="Reflection" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              What AB Healthcare taught me.
            </h2>
          </Reveal>
          <div className="mt-10 grid md:grid-cols-2 gap-10">
            <Reveal delay={0.1}>
              <h3 className="text-xl font-medium mb-3">What worked</h3>
              <p className="text-muted-foreground leading-relaxed">
                Choosing one accent color and trusting it carried the entire page. Every CTA, badge
                and icon container shares the same teal — so the eye is trained instantly and the
                site never feels noisy, even with nine sections.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <h3 className="text-xl font-medium mb-3">What I'd do differently</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'd invest earlier in real photography instead of mood-board stock. The team and
                check-up photos that landed last shipped the biggest trust gains — they should have
                been brief day one, not week five.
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
              Have a healthcare brand that deserves better?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-background/70 max-w-xl mx-auto">
              I design calm, conversion-ready experiences for clinics, hospitals and wellness
              platforms. Booking 2026 projects now.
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
