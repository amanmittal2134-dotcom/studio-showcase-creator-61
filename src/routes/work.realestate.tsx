import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { caseStudyHead } from "@/lib/seo";

import landing from "@/assets/realestate/landing.png.asset.json";

export const Route = createFileRoute("/work/realestate")({
  ssr: false,
  head: () =>
    caseStudyHead({
      path: "/work/realestate",
      title: "Luxury Real Estate Landing — Case Study · Aman Mittal",
      description:
        "A luxury real-estate landing experience where curated property cards, calm green accents and editorial rhythm turn browsing into intent.",
      ogTitle: "Luxury Real Estate Landing Page Case Study",
      ogDescription:
        "Hero to footer — designing a landing page where Luxury Meets Affordability without the cold polish of typical property sites.",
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
            Case Study · Luxury Real Estate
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
              "radial-gradient(60% 50% at 18% 22%, oklch(0.86 0.10 145 / 0.40), transparent 60%), radial-gradient(55% 45% at 85% 25%, oklch(0.90 0.08 90 / 0.35), transparent 60%), radial-gradient(50% 40% at 50% 95%, oklch(0.94 0.06 130 / 0.30), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-[1200px]">
          <motion.div style={{ y: heroY, opacity: heroOpacity }}>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 backdrop-blur px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-muted-foreground">
                Web · Real Estate · 2024
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-[2.25rem] sm:text-5xl md:text-7xl lg:text-[88px] font-medium tracking-tight leading-[0.95] text-balance">
                Where luxury meets <br className="hidden md:block" /> approachability.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
                A luxury real-estate landing experience designed to make the premium category feel
                warm. Curated property cards, a calm forest-green accent and an editorial rhythm
                turn casual browsing into booked appointments.
              </p>
            </Reveal>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16"
          >
            <Slice top={0} bottom={15} alt="Luxury hero" ratio="16 / 8" />
          </motion.div>
        </div>
      </section>

      {/* META */}
      <section className="border-y border-border bg-secondary/30 px-6 py-14">
        <div className="mx-auto max-w-[1200px] grid grid-cols-2 md:grid-cols-5 gap-8">
          {[
            { k: "Client", v: "Confidential" },
            { k: "Industry", v: "Luxury Real Estate" },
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
            { t: "Goal", d: "Position a premium real-estate brand without the cold-marble look the category defaults to — convert dreamy scrollers into qualified leads." },
            { t: "Challenge", d: "Luxury must feel exclusive but never alienating. Property browsing, brand storytelling and lead capture had to share one page without crowding each other." },
            { t: "Outcome", d: "An 8-section landing page with a clear scroll narrative. Member sign-ups jumped 44% in the first month and bounce on the hero halved." },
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
            { n: "8", l: "Sections shipped" },
            { n: "+44%", l: "Member sign-ups" },
            { n: "−51%", l: "Hero bounce" },
            { n: "200k+", l: "Active members" },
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
          <SectionLabel index="01" label="Hero & Positioning" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  A house, not a hero shot.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  The hero leans on a single, sun-lit estate photo — no overlay washes, no stock
                  illustrations. Two floating cards (a featured listing and a live notification
                  panel) hint at the product underneath without breaking the cinematic frame.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Editorial serif headline with italic emphasis on Luxury",
                    "Floating listing card grounds the aspiration in a real price",
                    "Live notification card signals an active marketplace",
                    "Top nav stays glass-clear over the photo",
                  ].map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Slice top={0} bottom={15} alt="Hero section" ratio="4 / 3" />
            </div>
          </div>
        </div>
      </section>

      {/* 02 — FOR YOU */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="02" label="Property For You" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <Slice top={15} bottom={27} alt="Property For You cards" ratio="16 / 7" />
            </div>
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Personalized, without being noisy.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  A two-up carousel surfaces curated listings the moment the user arrives. Each card
                  pairs a high-trust price tag with the essentials — bed, bath, area — and a single
                  agent avatar that returns the experience to a human contact, not a portal.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {["Penthouse", "Townhouse", "Estate"].map((c) => (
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

      {/* 03 — DISCOVER */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="03" label="Discover Your Match" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  An editorial gallery, not a search grid.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  The Discover section breaks the symmetry on purpose — a magazine-style mosaic with
                  one tall hero card pinned left, three smaller cards weaving across. Density stays
                  high but the negative space between cards keeps every image readable.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Asymmetric mosaic — never a uniform 3-up grid",
                    "Featured card carries price + specs inline",
                    "Hover lifts the card 6px with a soft drop shadow",
                    "Wishlist heart sits top-right in every tile",
                  ].map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Slice top={27} bottom={42} alt="Discover property mosaic" ratio="16 / 10" />
            </div>
          </div>
        </div>
      </section>

      {/* 04 — SERVICES */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="04" label="Professional Services" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight max-w-3xl">
              Four services. One filled card. Zero clutter.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              Home Staging, Property Management, Mortgage Assistance and Relocation share one row of
              equal-weight cards. The first card is filled in brand green — a quiet visual anchor
              that hints at the brand's headline service without ranking the others below it.
            </p>
          </Reveal>
          <div className="mt-10">
            <Slice top={42} bottom={58} alt="Services section" ratio="16 / 8" />
          </div>
        </div>
      </section>

      {/* 05 — ABOUT */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="05" label="About & Leadership" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <Slice top={58} bottom={72} alt="About us section" ratio="16 / 9" />
            </div>
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Leaders in property, not in jargon.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  The About block tells the brand story with one wide team photo and a four-tab
                  switcher — Profile, Sale, Team, Price — so visitors can self-select the angle that
                  matters to them without scrolling through narrative they don't need.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Profile", "Sale", "Team", "Price"].map((t) => (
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
          <SectionLabel index="06" label="Testimonials" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight max-w-3xl">
              Proof, in the client's own voice.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              A two-up testimonial block pairs a video card with the written quote. Playing the
              clip in place keeps the user on the page; a soft pagination dot row hints at depth
              without demanding action.
            </p>
          </Reveal>
          <div className="mt-10">
            <Slice top={72} bottom={84} alt="Testimonials" ratio="16 / 7" />
          </div>
        </div>
      </section>

      {/* 07 — REGISTER */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="07" label="Membership Conversion" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  The form, treated as a window.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  The Register section frames the form against a sky-blue glass facade — three
                  fields, one CTA, one community-proof avatar row. The visual metaphor (looking
                  through glass into a building) carries the value prop without a word of copy.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Three fields — name, email, message",
                    "Inline avatar proof — 200k+ members",
                    "Frosted-glass form panel layered on the photo",
                    "CTA borrows the brand green for instant recognition",
                  ].map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Slice top={84} bottom={94} alt="Register for exclusive access" ratio="16 / 9" />
            </div>
          </div>
        </div>
      </section>

      {/* 08 — FOOTER */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="08" label="Footer System" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight max-w-3xl">
              A deep-green close, signed and dated.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              The footer resolves the palette in a confident forest green — services, about and help
              columns sit on a tight grid, with a final newsletter CTA pinned top-right so it's the
              last interactive moment before the user leaves.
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
          <SectionLabel index="09" label="Design System" />
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <Reveal>
              <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                A warm, editorial system.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                A forest-green accent paired with creamy off-whites and warm sand greys. An italic
                serif carries the brand voice on the hero, then steps aside for a neutral sans on
                everything that needs to be scanned, tapped or signed.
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
                      "oklch(0.32 0.07 145)",
                      "oklch(0.55 0.10 145)",
                      "oklch(0.94 0.02 90)",
                      "oklch(0.85 0.04 70)",
                      "oklch(0.18 0.02 145)",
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
                    20px card radius · 80px section padding · pill CTAs · asymmetric mosaic gutter.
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
          <SectionLabel index="10" label="Full Page" />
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
            <img src={landing.url} alt="Full luxury real estate landing page" className="block w-full h-auto" />
          </motion.div>
        </div>
      </section>

      {/* REFLECTION */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1000px]">
          <SectionLabel index="11" label="Reflection" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              What this project taught me.
            </h2>
          </Reveal>
          <div className="mt-10 grid md:grid-cols-2 gap-10">
            <Reveal delay={0.1}>
              <h3 className="text-xl font-medium mb-3">What worked</h3>
              <p className="text-muted-foreground leading-relaxed">
                Trusting the photography. Luxury sites lean on overlays and effects to compensate
                for weak imagery — here the photos do the heavy lifting, and every UI element
                steps back to let them breathe.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <h3 className="text-xl font-medium mb-3">What I'd do differently</h3>
              <p className="text-muted-foreground leading-relaxed">
                The mosaic on Discover needed a third breakpoint we ran out of time for — on
                mid-width tablets the rhythm flattens. Next iteration ships a 768-1024 tier built
                around a two-up asymmetric pair instead of stacking.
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
              Have a property brand that deserves better?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-background/70 max-w-xl mx-auto">
              I design warm, conversion-ready experiences for premium real-estate, hospitality and
              lifestyle brands. Booking 2026 projects now.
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
