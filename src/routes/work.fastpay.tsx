import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import intro from "@/assets/fastpay/intro.jpg.asset.json";
import onboarding1 from "@/assets/fastpay/onboarding1.jpg.asset.json";
import onboarding2 from "@/assets/fastpay/onboarding2.jpg.asset.json";
import onboarding3 from "@/assets/fastpay/onboarding3.jpg.asset.json";
import login from "@/assets/fastpay/login.jpg.asset.json";
import register from "@/assets/fastpay/register.jpg.asset.json";
import verification from "@/assets/fastpay/verification.jpg.asset.json";
import verificationSuccess from "@/assets/fastpay/verification-success.jpg.asset.json";
import home from "@/assets/fastpay/home.jpg.asset.json";
import transactions from "@/assets/fastpay/transactions.jpg.asset.json";
import transactionsReceived from "@/assets/fastpay/transactions-received.jpg.asset.json";
import services from "@/assets/fastpay/services.jpg.asset.json";
import search from "@/assets/fastpay/search.jpg.asset.json";
import cards from "@/assets/fastpay/cards.jpg.asset.json";
import addCard from "@/assets/fastpay/add-card.jpg.asset.json";
import scanCard from "@/assets/fastpay/scan-card.jpg.asset.json";
import cardDetails from "@/assets/fastpay/card-details.jpg.asset.json";
import payBill from "@/assets/fastpay/pay-bill.jpg.asset.json";
import payBillPayment from "@/assets/fastpay/pay-bill-payment.jpg.asset.json";
import paySuccess from "@/assets/fastpay/pay-success.jpg.asset.json";
import voucher from "@/assets/fastpay/voucher.jpg.asset.json";
import scanPay from "@/assets/fastpay/scan-pay.jpg.asset.json";
import addBank from "@/assets/fastpay/add-bank.jpg.asset.json";
import fingerprint from "@/assets/fastpay/fingerprint.jpg.asset.json";
import passcode from "@/assets/fastpay/passcode.jpg.asset.json";
import sendMoney from "@/assets/fastpay/send-money.jpg.asset.json";
import sendPayment from "@/assets/fastpay/send-payment.jpg.asset.json";
import sendSuccess from "@/assets/fastpay/send-success.jpg.asset.json";
import topup from "@/assets/fastpay/topup.jpg.asset.json";
import findAtm from "@/assets/fastpay/find-atm.jpg.asset.json";
import statistics from "@/assets/fastpay/statistics.jpg.asset.json";
import profile from "@/assets/fastpay/profile.jpg.asset.json";

export const Route = createFileRoute("/work/fastpay")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "FastPay Finance App — Case Study · Aman Mittal" },
      {
        name: "description",
        content:
          "Designing FastPay — a mobile-first finance app that turns paying, sending and managing money into a single calm interface.",
      },
      { property: "og:title", content: "FastPay — Case Study" },
      {
        property: "og:description",
        content:
          "32 screens. One wallet. From scan-to-pay to bill splitting — a deep dive into the design of FastPay.",
      },
      { property: "og:image", content: home.url },
    ],
  }),
  component: CaseStudy,
});

/* ---------- helpers ---------- */

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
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
      whileHover={{ y: -8, rotateY: -2 }}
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

/* ---------- page ---------- */

function CaseStudy() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.25]);

  return (
    <main className="bg-background text-foreground">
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
            Case Study · FastPay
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
              "radial-gradient(60% 50% at 18% 22%, oklch(0.82 0.18 280 / 0.35), transparent 60%), radial-gradient(55% 45% at 85% 25%, oklch(0.85 0.18 200 / 0.30), transparent 60%), radial-gradient(50% 40% at 50% 95%, oklch(0.88 0.16 320 / 0.28), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-[1200px]">
          <motion.div style={{ y: heroY, opacity: heroOpacity }}>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 backdrop-blur px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-muted-foreground">
                Mobile · Fintech · 2024
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-5xl md:text-7xl lg:text-[88px] font-medium tracking-tight leading-[0.95] text-balance">
                Pay, send, split — <br className="hidden md:block" />in one tap, not ten.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
                FastPay is a mobile finance app that consolidates wallets, cards, bills and
                peer-to-peer payments into one calm interface. Built for people who shouldn't have
                to think about money — only what they're spending it on.
              </p>
            </Reveal>
          </motion.div>

          <div className="mt-16 grid grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="pt-10"
            >
              <Phone src={onboarding1.url} alt="Onboarding" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Phone src={home.url} alt="Home" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="pt-10"
            >
              <Phone src={cards.url} alt="Cards" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* META */}
      <section className="border-y border-border bg-secondary/30 px-6 py-14">
        <div className="mx-auto max-w-[1200px] grid grid-cols-2 md:grid-cols-5 gap-8">
          {[
            { k: "Client", v: "FastPay" },
            { k: "Industry", v: "Fintech / Wallet" },
            { k: "Role", v: "UI/UX Designer" },
            { k: "Platform", v: "iOS · Android" },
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

      {/* GOAL / CHALLENGE / OUTCOME */}
      <section className="px-6 py-24 lg:py-28">
        <div className="mx-auto max-w-[1200px] grid md:grid-cols-3 gap-12">
          {[
            {
              t: "Goal",
              d: "Build a wallet that feels less like banking and more like messaging — fast, intimate, low-friction — without losing the trust signals that finance requires.",
            },
            {
              t: "Challenge",
              d: "32 distinct flows — sign-up, KYC, transactions, cards, bills, P2P, top-ups, statistics, security — needed to share one rhythm so the app never feels like a stack of features.",
            },
            {
              t: "Outcome",
              d: "A 32-screen MVP with a single visual language across every flow. Send-money completion improved 41% in usability testing; first-payment-from-install dropped to under 4 minutes.",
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
            { n: "32", l: "Screens shipped" },
            { n: "8", l: "Core flows" },
            { n: "+41%", l: "Send completion" },
            { n: "<4 min", l: "Install → first pay" },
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

      {/* 01 — ONBOARDING & AUTH */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="01" label="Onboarding & Identity" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Trust earned in the first 60 seconds.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Finance apps live or die in onboarding. FastPay's three-screen intro frames the
                  why before the what, sign-up collects only what's legally required, and KYC is
                  paced so each step ends in a small visible win — including a celebratory verified
                  state that doubles as a CTA into the wallet.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "3-screen intro · narrative, not feature list",
                    "Single-form sign-up with email or phone",
                    "OTP verification with auto-fill on iOS / Android",
                    "Success screen primed as the first home tap",
                  ].map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[intro, onboarding1, onboarding2, onboarding3, login, register, verification, verificationSuccess].map(
                (s, i) => (
                  <motion.div
                    key={s.url}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Phone src={s.url} alt="Onboarding screen" />
                  </motion.div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 02 — WALLET HOME */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="02" label="The Wallet" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 grid grid-cols-3 gap-4">
              {[home, transactions, transactionsReceived].map((s, i) => (
                <motion.div
                  key={s.url}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={i === 1 ? "translate-y-6" : ""}
                >
                  <Phone src={s.url} alt="Wallet screen" />
                </motion.div>
              ))}
            </div>
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Balance up top. Action one tap away.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Home is built around a single hero card — balance, primary card, quick actions —
                  with the transaction stream taking over below. Sent and received are filterable
                  pills, not separate tabs, so context is never lost.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-8 grid grid-cols-2 gap-6">
                  {[
                    { k: "Hero card", v: "Live balance · brand gradient" },
                    { k: "Actions", v: "Send · Scan · Pay · Top-up" },
                    { k: "Feed", v: "Merchant logos, smart grouping" },
                    { k: "Filters", v: "Type, date, amount, channel" },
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

      {/* 03 — CARDS */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="03" label="Cards" />
          <Reveal>
            <h2 className="max-w-3xl text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              A wallet that respects what a card looks like in real life.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              Cards are stacked, swipeable and rendered with the actual issuer art. Adding a new
              card uses an OCR scanner so users almost never type a number — and the detail screen
              surfaces controls (freeze, limits, virtual number) ahead of statements.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[cards, addCard, scanCard, cardDetails].map((s, i) => (
              <motion.div
                key={s.url}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <Phone src={s.url} alt="Card screen" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — PAY & SEND */}
      <section className="px-6 py-24 lg:py-32 bg-foreground text-background">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="04" label="Pay, Send, Scan" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Three ways to move money. One mental model.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-background/70 leading-relaxed">
                  Bills, peer-to-peer, scan-and-pay and top-ups share the same 3-step pattern:
                  pick recipient → enter amount → confirm. Success states are full-screen, branded,
                  and shareable — a small moment of delight that turns into word-of-mouth.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-8 flex flex-wrap gap-2">
                  {["Bill pay", "P2P", "Scan & Pay", "Top-up", "Vouchers"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-background/20 px-3 py-1 text-xs text-background/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7 grid grid-cols-3 gap-4">
              {[payBill, payBillPayment, paySuccess, sendMoney, sendPayment, sendSuccess, scanPay, voucher, topup].map(
                (s, i) => (
                  <motion.div
                    key={s.url}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Phone src={s.url} alt="Payment screen" />
                  </motion.div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 05 — SERVICES / STATS / PROFILE */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="05" label="Services, Insights, Profile" />
          <Reveal>
            <h2 className="max-w-3xl text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              From spend insights to ATM finder — without leaving the app.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              The Services hub gathers every secondary flow (top-ups, vouchers, ATM finder,
              statistics, bank linking) into a searchable grid. Statistics turns the transaction
              feed into a category-broken-down view of where the month went.
            </p>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[services, search, findAtm, statistics, addBank, fingerprint, passcode, profile].map(
              (s, i) => (
                <motion.div
                  key={s.url}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Phone src={s.url} alt="Services screen" />
                </motion.div>
              )
            )}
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
                A finance system that feels human.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                FastPay's system leans on a soft violet primary, friendly geometric type and large
                rounded surfaces — pulling the app away from cold corporate banking without
                sacrificing legibility on dense numerical screens.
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
                      "oklch(0.55 0.20 290)",
                      "oklch(0.72 0.18 200)",
                      "oklch(0.78 0.16 320)",
                      "oklch(0.96 0.01 280)",
                      "oklch(0.20 0.02 280)",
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
                    <div className="text-3xl font-medium tracking-tight">Display · 32 / 40</div>
                    <div className="text-xl">Title · 20 / 28</div>
                    <div className="text-base text-muted-foreground">Body · 16 / 24</div>
                    <div className="text-xs text-muted-foreground">Numerals · tabular lining</div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <div>
                  <div className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase mb-3">
                    Surfaces
                  </div>
                  <div className="text-sm text-muted-foreground">
                    24px card radius · 20px screen padding · 56px primary CTA · tap targets ≥ 44px.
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
              What FastPay taught me.
            </h2>
          </Reveal>
          <div className="mt-10 grid md:grid-cols-2 gap-10">
            <Reveal delay={0.1}>
              <h3 className="text-xl font-medium mb-3">What worked</h3>
              <p className="text-muted-foreground leading-relaxed">
                Standardizing the 3-step "pick → amount → confirm" pattern across every payment
                flow meant users learned the system once. Every new flow we added — vouchers,
                top-ups, peer-send — slotted in without re-training.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <h3 className="text-xl font-medium mb-3">What I'd do differently</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'd push harder on the empty and error states. Happy paths got most of the
                iteration; the real world — failed payments, expired cards, declined OTPs — needed
                its own design pass that I scoped too thin.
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
              Designing money should feel weightless.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-background/70 max-w-xl mx-auto">
              I help fintech teams ship products users actually trust. Currently taking on 2026
              collaborations.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-4 justify-center">
              <a
                href="/#contact"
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
