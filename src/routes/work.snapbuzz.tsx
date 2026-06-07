import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import splash from "@/assets/snapbuzz/splash-screen.png.asset.json";
import onboarding from "@/assets/snapbuzz/on-boarding.png.asset.json";
import login from "@/assets/snapbuzz/login.png.asset.json";
import register from "@/assets/snapbuzz/register.png.asset.json";
import registerSuccess from "@/assets/snapbuzz/register-success.png.asset.json";
import homeScreen from "@/assets/snapbuzz/home-screen.png.asset.json";
import postDetail from "@/assets/snapbuzz/post-detail.png.asset.json";
import profile from "@/assets/snapbuzz/profile.png.asset.json";
import messagesList from "@/assets/snapbuzz/messages-list.png.asset.json";
import conversation from "@/assets/snapbuzz/conversation.png.asset.json";
import notifications from "@/assets/snapbuzz/notifications.png.asset.json";
import setting from "@/assets/snapbuzz/setting.png.asset.json";
import search from "@/assets/snapbuzz/search.png.asset.json";
import story from "@/assets/snapbuzz/story.png.asset.json";
import post from "@/assets/snapbuzz/post.png.asset.json";
import post1 from "@/assets/snapbuzz/post-1.png.asset.json";

export const Route = createFileRoute("/work/snapbuzz")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Snapbuzz Case Study — Aman Mittal" },
      {
        name: "description",
        content:
          "Designing Snapbuzz — a social mobile app where stories, conversations, and creators come together in one effortless feed.",
      },
      { property: "og:title", content: "Snapbuzz — Case Study" },
      {
        property: "og:description",
        content:
          "From onboarding to chat — crafting a social app that feels alive. 16 screens, one cohesive system, zero friction.",
      },
      { property: "og:image", content: homeScreen.url },
    ],
  }),
  component: CaseStudy,
});

/* ----------------- Helpers ----------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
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
      className={className}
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

function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <motion.div
      whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className="relative mx-auto w-full max-w-[260px] self-start rounded-[2.2rem] bg-foreground p-[6px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)]"
      style={{ perspective: 1000 }}
    >
      <div className="absolute top-2 left-1/2 -translate-x-1/2 h-5 w-24 rounded-full bg-foreground z-10" />
      <div className="relative w-full overflow-hidden rounded-[1.9rem] bg-white">
        <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" />
      </div>
    </motion.div>
  );
}

/* ----------------- Page ----------------- */

function CaseStudy() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <main className="bg-background text-foreground">
      {/* Top bar */}
      <div className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/60">
        <div className="mx-auto max-w-[1400px] flex items-center justify-between px-6 py-4">
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            ← Back to work
          </Link>
          <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
            Case Study · Snapbuzz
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
              "radial-gradient(60% 50% at 20% 20%, oklch(0.85 0.15 320 / 0.35), transparent 60%), radial-gradient(60% 50% at 85% 30%, oklch(0.85 0.18 25 / 0.30), transparent 60%), radial-gradient(50% 40% at 50% 90%, oklch(0.88 0.12 230 / 0.30), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-[1200px]">
          <motion.div style={{ y: heroY, opacity: heroOpacity }}>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 backdrop-blur px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-muted-foreground">
                Mobile · Social · 2024
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-5xl md:text-7xl lg:text-[88px] font-medium tracking-tight leading-[0.95] text-balance">
                A social app that <br className="hidden md:block" /> actually feels social.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
                Snapbuzz is a mobile-first social platform where stories, posts and conversations
                live side by side — designed to bring back the joy of scrolling without the noise.
              </p>
            </Reveal>
          </motion.div>

          {/* Hero phones */}
          <div className="mt-16 grid grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="pt-10"
            >
              <Phone src={onboarding.url} alt="Onboarding" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Phone src={homeScreen.url} alt="Home feed" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="pt-10"
            >
              <Phone src={profile.url} alt="Profile" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* META */}
      <section className="border-y border-border bg-secondary/30 px-6 py-14">
        <div className="mx-auto max-w-[1200px] grid grid-cols-2 md:grid-cols-5 gap-8">
          {[
            { k: "Client", v: "Snapbuzz" },
            { k: "Industry", v: "Social Media" },
            { k: "Role", v: "UI/UX Designer" },
            { k: "Platform", v: "iOS · Android" },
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
              d: "Build a social experience that prioritizes meaningful connection — stories, conversations, and creator-led discovery — without the dopamine traps of legacy platforms.",
            },
            {
              t: "Challenge",
              d: "Stories, feed, chat, search, notifications, profile — five distinct surfaces that needed to feel like one coherent product, not a collage of features.",
            },
            {
              t: "Outcome",
              d: "A 16-screen MVP with a single, expressive design language. Onboarding completion in test bumped 38%, and the feed-to-chat tap path dropped to 2 taps.",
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
            { n: "16", l: "Screens shipped" },
            { n: "5", l: "Core flows" },
            { n: "38%", l: "Onboarding lift" },
            { n: "2 taps", l: "Feed → chat" },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08}>
              <div className="text-5xl md:text-6xl font-medium tracking-tight">{s.n}</div>
              <div className="mt-2 text-[11px] font-bold tracking-[0.3em] uppercase text-background/60">
                {s.l}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 01 — ONBOARDING */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="01" label="Onboarding" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  First impressions, before the feed.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  The splash and onboarding sequence sets the tone — warm gradients, confident type,
                  zero friction. Sign-up is one form, three fields, one tap. The success state
                  doubles as a celebratory moment, not a dead end.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Single-screen onboarding with progressive disclosure",
                    "Social sign-in collapsed below the primary email path",
                    "Success screen as a primed CTA into the feed",
                  ].map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[splash, onboarding, login, register].map((s, i) => (
                <motion.div
                  key={s.url}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Phone src={s.url} alt="Onboarding screen" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02 — FEED */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="02" label="The Feed" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 grid grid-cols-3 gap-4">
              {[homeScreen, story, postDetail].map((s, i) => (
                <motion.div
                  key={s.url}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={i === 1 ? "translate-y-6" : ""}
                >
                  <Phone src={s.url} alt="Feed screen" />
                </motion.div>
              ))}
            </div>
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Stories on top. Substance below.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  The home screen pairs an ephemeral story strip with a content-dense post feed.
                  Posts are tall, image-led cards that respect breathing room while keeping likes,
                  comments and shares one tap away.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-8 grid grid-cols-2 gap-6">
                  {[
                    { k: "Cards", v: "Edge-to-edge media, soft 16px radius" },
                    { k: "Stories", v: "Gradient ring · auto-advance · 7s" },
                    { k: "Actions", v: "Persistent action rail, no menus" },
                    { k: "Density", v: "1.4 posts visible at viewport" },
                  ].map((m) => (
                    <div key={m.k}>
                      <div className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase mb-1">
                        {m.k}
                      </div>
                      <div className="text-sm">{m.v}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — DISCOVERY */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="03" label="Discovery & Posts" />
          <Reveal>
            <h2 className="max-w-3xl text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              Search that surfaces moments, not just accounts.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              Discovery is a visual-first grid — posts, people and tags share the same canvas, with
              search collapsing into a sticky pill at the top once the user scrolls.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[search, post, post1, postDetail].map((s, i) => (
              <motion.div
                key={s.url}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <Phone src={s.url} alt="Discovery screen" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — CHAT */}
      <section className="px-6 py-24 lg:py-32 bg-foreground text-background">
        <div className="mx-auto max-w-[1200px] grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <SectionLabel index="04" label="Conversations" />
            <Reveal>
              <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                Chat that disappears into the conversation.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-background/70 leading-relaxed">
                Messages list and conversation views share a tight typographic system — bubble
                radii, timestamps and reaction affordances all derive from the same 4px grid. Read
                receipts, typing states and attachments slide in with spring motion.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Read receipts", "Reactions", "Voice notes", "Attachments", "Typing dots"].map(
                  (t) => (
                    <span
                      key={t}
                      className="rounded-full border border-background/20 px-3 py-1 text-xs text-background/80"
                    >
                      {t}
                    </span>
                  )
                )}
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 gap-6">
            {[messagesList, conversation].map((s, i) => (
              <motion.div
                key={s.url}
                initial={{ opacity: 0, x: i === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Phone src={s.url} alt="Chat screen" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — PROFILE & SETTINGS */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="05" label="Profile · Notifications · Settings" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Your space, on your terms.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Profile is built around a 3-column post grid with a sticky meta header. Settings
                  is grouped into intent — Account, Privacy, Notifications — using a single
                  consistent list pattern. Notifications cluster by time, with high-signal events
                  surfaced first.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-7 grid grid-cols-3 gap-4">
              {[profile, notifications, setting].map((s, i) => (
                <motion.div
                  key={s.url}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Phone src={s.url} alt="Profile / settings" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN SYSTEM */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="06" label="Design System" />
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <Reveal>
              <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                One token set. Every surface.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Snapbuzz runs on a small, opinionated system — three type sizes for body, a single
                accent gradient, and a 4px spatial grid. Every component, from action sheets to
                story rings, derives from these primitives.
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
                      "oklch(0.62 0.22 25)",
                      "oklch(0.72 0.18 320)",
                      "oklch(0.78 0.14 230)",
                      "oklch(0.96 0.02 90)",
                      "oklch(0.20 0.02 270)",
                    ].map((c) => (
                      <motion.div
                        key={c}
                        whileHover={{ scale: 1.1, y: -4 }}
                        className="h-16 w-16 rounded-2xl border border-border shadow-sm"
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
                    <div className="text-3xl font-medium tracking-tight">Display · 32 / 36</div>
                    <div className="text-xl">Title · 20 / 28</div>
                    <div className="text-base text-muted-foreground">Body · 16 / 24</div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <div>
                  <div className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase mb-3">
                    Radius & Spacing
                  </div>
                  <div className="text-sm text-muted-foreground">
                    16px card radius · 24px screen padding · 4px micro-grid for tap targets ≥ 44px.
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* REFLECTION */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1000px]">
          <SectionLabel index="07" label="Reflection" />
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              What I took away from Snapbuzz.
            </h2>
          </Reveal>
          <div className="mt-10 grid md:grid-cols-2 gap-10">
            <Reveal delay={0.1}>
              <h3 className="text-xl font-medium mb-3">What worked</h3>
              <p className="text-muted-foreground leading-relaxed">
                Locking the system early — type ramp, color, spacing — meant every new screen
                slotted in without re-litigating fundamentals. The 4px grid kept dense surfaces
                like the chat and notifications feeling calm, not crowded.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <h3 className="text-xl font-medium mb-3">What I'd do differently</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'd prototype motion earlier. Several transitions — story-open, post-detail, chat
                bubble entry — only revealed their cadence when wired in code. Building a motion
                spec alongside the static screens would have shortcut that loop.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-28">
        <div className="mx-auto max-w-[1200px] rounded-3xl bg-foreground text-background p-12 md:p-20 text-center">
          <Reveal>
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight leading-tight">
              Got a product worth designing?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-background/70 max-w-xl mx-auto">
              I'm currently taking on new product and brand collaborations for 2026.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-4 justify-center">
              <Link
                to="/"
                hash="contact"
                className="inline-flex items-center rounded-full bg-background text-foreground px-7 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Get in touch
              </Link>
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
