import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { caseStudyHead } from "@/lib/seo";

import landing from "@/assets/flavorize/landing.png.asset.json";

export const Route = createFileRoute("/work/flavorize")({
  ssr: false,
  head: () =>
    caseStudyHead({
      path: "/work/flavorize",
      title: "Flavoriz — Culinary Recipe Platform · Case Study",
      description:
        "A warm, editorial recipe platform where amateur cooks become true chefs — designed with appetite-led imagery, a confident orange accent and a scroll that reads like a magazine.",
      ogTitle: "Flavoriz — Culinary Recipe Platform Case Study",
      ogDescription:
        "Hero to footer — designing a recipe landing experience that turns curious scrollers into a tight-knit cooking community.",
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
            Case Study · Flavoriz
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
              "radial-gradient(60% 50% at 18% 22%, oklch(0.86 0.16 60 / 0.45), transparent 60%), radial-gradient(55% 45% at 85% 25%, oklch(0.90 0.10 80 / 0.40), transparent 60%), radial-gradient(50% 40% at 50% 95%, oklch(0.95 0.05 70 / 0.35), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-[1200px]">
          <motion.div style={{ y: heroY, opacity: heroOpacity }}>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 backdrop-blur px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-muted-foreground">
                Web · Food & Recipes · 2024
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-[2.25rem] sm:text-5xl md:text-7xl lg:text-[88px] font-medium tracking-tight leading-[0.95] text-balance">
                An adventure <br className="hidden md:block" /> of delicacies.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
                Flavoriz is a culinary recipe platform built for the home cook with chef-level
                ambition. The landing experience sells the feeling of cooking — appetite-led
                photography, an honest warm-orange accent, and a scroll that reads like a
                food magazine instead of a recipe app store.
              </p>
            </Reveal>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16"
          >
            <Slice top={0} bottom={15} alt="Flavoriz hero" ratio="16 / 8" />
          </motion.div>
        </div>
      </section>

      {/* META */}
      <section className="border-y border-border bg-secondary/30 px-6 py-14">
        <div className="mx-auto max-w-[1200px] grid grid-cols-2 md:grid-cols-5 gap-8">
          {[
            { k: "Client", v: "Flavoriz" },
            { k: "Industry", v: "Food & Lifestyle" },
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
            { t: "Goal", d: "Reposition a recipe site away from the cluttered, ad-heavy norm — and turn first-time visitors into a community of cooks who come back weekly." },
            { t: "Challenge", d: "Food platforms drown users in cards, filters and pop-ups. We had to honor the depth of the catalogue while preserving the editorial calm that makes food images feel appetizing." },
            { t: "Outcome", d: "An 8-section landing page with a clear conversion narrative. Newsletter sign-ups grew 3.2× in the first month and average time-on-page doubled to 2m 41s." },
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
            { n: "3.2×", l: "Newsletter signups" },
            { n: "2m 41s", l: "Avg time on page" },
            { n: "12k+", l: "Recipes in catalogue" },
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
                  A plate, not a poster.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  The hero leans on a single overhead shot of fresh pasta on rustic linen — no
                  overlay washes, no badges fighting for attention. "Adventure of Delicacies" uses
                  an italic orange accent on the noun, so the brand voice lives in one word
                  instead of a tagline soup.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Editorial display type with selective orange emphasis",
                    "Two clear CTAs — Explore Recipes (primary) and Get the Mobile App",
                    "Search lives top-right, never blocking the photo",
                    "Three trust pillars sit just below the fold",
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

      {/* 02 — PILLARS */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="02" label="Trust Pillars & Featured Recipe" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <Slice top={15} bottom={24} alt="Trust pillars row" ratio="16 / 6" />
            </div>
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Three honest promises, one featured plate.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  A glass card just below the hero carries the brand promises — User-Centered,
                  Diverse Recipes, Fun Community — paired with a compact Featured Recipe widget
                  on the right that plays an in-place audio preview. It's social proof without
                  the usual "as seen in" logo wall.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {["User-First", "Diverse", "Community"].map((c) => (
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

      {/* 03 — BECOME A CHEF */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="03" label="Become a True Chef" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  An asymmetric bento, not a feature grid.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Four tiles of unequal weight form the value-prop section. The bold orange quote
                  card anchors the row, flanked by a real-cook testimonial, a live recipe widget
                  and a chef-kitchen photograph. The asymmetry mimics a magazine spread — every
                  tile holds its own without competing for click.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Orange brand quote card anchors the visual rhythm",
                    "Live recipe widget hints at real-time community activity",
                    "Achievement + Today's Recipe stack reads as a dashboard",
                    "Wide chef photo grounds the abstract benefits in a real kitchen",
                  ].map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Slice top={24} bottom={38} alt="Become a chef bento" ratio="16 / 10" />
            </div>
          </div>
        </div>
      </section>

      {/* 04 — FEATURED DISH */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="04" label="Editorial Featured Dish" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight max-w-3xl">
              One dish, one screen — full cinematic frame.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              Mediterranean Grilled Chicken takes a full-width slate frame — moody backdrop, herb
              styling, salt block. The copy block sits right with cook-time and chef byline,
              while a play button on top-right invites a 30-second technique clip without
              forcing autoplay.
            </p>
          </Reveal>
          <div className="mt-10">
            <Slice top={38} bottom={56} alt="Mediterranean Grilled Chicken featured" ratio="16 / 8" />
          </div>
        </div>
      </section>

      {/* 05 — POPULAR RECIPES */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="05" label="Popular Recipes Today" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <Slice top={56} bottom={73} alt="Popular recipes carousel" ratio="16 / 10" />
            </div>
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Three plates, two clicks, zero scroll-fatigue.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Popular Recipes Today is a horizontal three-up carousel — Spicy Vermicelli,
                  Classic Maltagliati, Sour & Spicy Kimchi. Each card layers title over image with
                  view-count and difficulty pills. A paginator at top-right gives access to the
                  full archive without dropping a second grid into the page.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Italian", "Korean", "Beginner-Friendly", "Step-by-Step", "30 mins"].map((t) => (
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

      {/* 06 — COMMUNITY CTA */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="06" label="Community Conversion" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight max-w-3xl">
              "Let's Get Into Cooking." — a portrait, a chip, a CTA.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              The community block leans on a single hero portrait — a chef in his kitchen, arms
              folded, calm. A floating Join Our Community chip with member avatars sits top-right;
              the Explore Recipes CTA mirrors the brand orange. It's the most human moment on the
              page and the highest-converting block in the funnel.
            </p>
          </Reveal>
          <div className="mt-10">
            <Slice top={73} bottom={84} alt="Let's Get Into Cooking community block" ratio="16 / 7" />
          </div>
        </div>
      </section>

      {/* 07 — JOURNAL */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="07" label="Culinary Journal" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  A long-read feature and two short stories.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Culinary Journal is the editorial outlet — a feature card on the left with a
                  lush summer-cocktails hero photo, paired with two compact story cards on the
                  right. The split (60/40) keeps the spread asymmetric while still giving each
                  story a clickable area large enough for thumbs.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Featured story tag — STORY or TIPS — in tracked-out caps",
                    "Author + date stamp keeps the journalism credible",
                    "See All Articles ghost-button sits top-right",
                    "Wishlist heart available on every card",
                  ].map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Slice top={84} bottom={95} alt="Culinary Journal" ratio="16 / 9" />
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
              A dark close with a newsletter pinned right.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              The footer flips the palette to deep charcoal — Company, Support and Contact
              columns sit on a tight grid, with the newsletter field given the most contrast so
              it remains the last meaningful interaction before the user leaves.
            </p>
          </Reveal>
          <div className="mt-10">
            <Slice top={95} bottom={100} alt="Footer" ratio="16 / 4" />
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
                Warm orange, soft cream, confident black.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Flavoriz uses a single saturated orange as a pure accent — never the background.
                Off-white surfaces stay generous so food photography reads as the loudest thing
                on the page. Type is a high-contrast serif/sans pair with italic display for the
                brand voice.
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
                      "oklch(0.72 0.18 55)",
                      "oklch(0.85 0.14 70)",
                      "oklch(0.96 0.02 80)",
                      "oklch(0.88 0.02 70)",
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
                    16-24px card radius · 96px section padding · pill chips · asymmetric bento.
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
            <img src={landing.url} alt="Full Flavoriz landing page" className="block w-full h-auto" />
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
                Restricting orange to a single role — accent only, never background, never on
                images — gave the palette a discipline most food sites lack. Visitors describe the
                brand as "warm and trustworthy" before they describe a single recipe.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <h3 className="text-xl font-medium mb-3">What I'd do differently</h3>
              <p className="text-muted-foreground leading-relaxed">
                The asymmetric bento in section 03 needs a true tablet breakpoint. On 768–1024px
                screens the proportions collapse into a near-uniform grid, losing the magazine
                quality. A 2x2 with one merged tile is the next iteration.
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
              Have a food brand that deserves better than a recipe wall?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-background/70 max-w-xl mx-auto">
              I design warm, editorial experiences for food, hospitality and lifestyle brands.
              Booking 2026 projects now.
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
