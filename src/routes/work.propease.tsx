import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { caseStudyHead } from "@/lib/seo";

import mainPage from "@/assets/propease/propease-main-page.png.asset.json";
import loginMain from "@/assets/propease/propease-login-main-page.png.asset.json";
import loginScreen from "@/assets/propease/propeaseloginscreen.png.asset.json";
import signUp from "@/assets/propease/sign-up.png.asset.json";
import otp from "@/assets/propease/otp-verification.png.asset.json";
import forgetPwd from "@/assets/propease/forget-password.png.asset.json";
import resetPwd from "@/assets/propease/reset-password.png.asset.json";
import updatePwd from "@/assets/propease/update-password.png.asset.json";
import listing1 from "@/assets/propease/listing-1.png.asset.json";
import listing2 from "@/assets/propease/listing-2.png.asset.json";
import propList from "@/assets/propease/property-list-2.png.asset.json";
import propRentList from "@/assets/propease/property-rent-list-2.png.asset.json";
import propDetail from "@/assets/propease/property-detail.png.asset.json";
import propRentDetail from "@/assets/propease/property-rent-details.png.asset.json";
import propNotFound from "@/assets/propease/property-not-found.png.asset.json";
import viewPhotos1 from "@/assets/propease/view-photos1.png.asset.json";
import viewPhotos2 from "@/assets/propease/view-photos2.png.asset.json";
import viewPhotos3 from "@/assets/propease/view-photos3.png.asset.json";
import videos from "@/assets/propease/videos.png.asset.json";
import videosUpload from "@/assets/propease/videos-after-upload.png.asset.json";
import postProp1 from "@/assets/propease/post-property1.png.asset.json";
import postProp2 from "@/assets/propease/post-property2.png.asset.json";
import rentFeatures from "@/assets/propease/post-property-rent-features.png.asset.json";
import rentLocation from "@/assets/propease/post-property-rent-location.png.asset.json";
import uploadImage from "@/assets/propease/upload-image.png.asset.json";
import uploadDocs1 from "@/assets/propease/upload-documents-1.png.asset.json";
import uploadDocs2 from "@/assets/propease/upload-documents-2.png.asset.json";
import uploadDocs3 from "@/assets/propease/upload-documents-3.png.asset.json";
import rentCalc from "@/assets/propease/rent-calculator.png.asset.json";
import rentCalc1 from "@/assets/propease/rent-calculator-1.png.asset.json";
import rentAgreement from "@/assets/propease/rent-agreement1.png.asset.json";
import rentAgreementPrev from "@/assets/propease/rent-agreement-preview.png.asset.json";
import projectListing from "@/assets/propease/project-listing.png.asset.json";
import projectDetail from "@/assets/propease/project-detail.png.asset.json";
import quickService from "@/assets/propease/quick-service.png.asset.json";
import quickThanks from "@/assets/propease/quickservice-thanks-popup.png.asset.json";
import message from "@/assets/propease/message.png.asset.json";

import faq from "@/assets/propease/faq.png.asset.json";
import contactUs from "@/assets/propease/contact-us.png.asset.json";
import terms from "@/assets/propease/terms-and-condition.png.asset.json";
import personal1 from "@/assets/propease/personal-detail-1.png.asset.json";
import personal2 from "@/assets/propease/personal-detail-2.png.asset.json";
import profession from "@/assets/propease/profession.png.asset.json";
import address from "@/assets/propease/address.png.asset.json";

import category from "@/assets/propease/category.png.asset.json";
import registrationPopup from "@/assets/propease/registration-popup.png.asset.json";
import submitPopup from "@/assets/propease/submit-popup.png.asset.json";
import propSubmitThanks from "@/assets/propease/property-submit-thanks.png.asset.json";
import rentSubmitThanks from "@/assets/propease/rent-submit-thanks.png.asset.json";
import thankRentAgreement from "@/assets/propease/thankyou-rent-agreement.png.asset.json";

export const Route = createFileRoute("/work/propease")({
  ssr: false,
  head: () =>
    caseStudyHead({
      path: "/work/propease",
      title: "Propease — Real Estate Mobile App Case Study · Aman Mittal",
      description:
        "Propease — a complete real-estate mobile experience for discovering, listing, renting and managing property in one place.",
      ogTitle: "Propease — Real Estate Mobile App Case Study",
      ogDescription:
        "70+ screens. Buy, rent, post, calculate, and sign — Propease turns the messy property journey into a single, intuitive flow.",
      image: mainPage.url,
    }),
  component: () => (<LoadGate><CaseStudy /></LoadGate>),
});

/* ----------------- Helpers ----------------- */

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

function Browser({ src, alt, compact = false }: { src: string; alt: string; compact?: boolean }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className="relative mx-auto w-full overflow-hidden rounded-md border border-border bg-background shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-center gap-1.5 border-b border-border bg-secondary/60 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 hidden md:inline-block h-4 flex-1 max-w-[260px] rounded-full bg-background/80" />
      </div>
      {compact ? (
        <div className="relative h-[280px] md:h-[320px] overflow-hidden">
          <motion.img
            src={src}
            alt={alt}
            loading="lazy"
            className="block w-full h-auto"
            animate={{ y: ["0%", "-65%", "0%"] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          />
        </div>
      ) : (
        <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" />
      )}
    </motion.div>
  );
}

function ScreenGrid({ items, cols = 2, compact = false, compactUrls }: { items: { url: string }[]; cols?: 1 | 2 | 3; compact?: boolean; compactUrls?: string[] }) {
  const colClass = cols === 1 ? "md:grid-cols-1" : cols === 2 ? "md:grid-cols-2" : "md:grid-cols-3";
  return (
    <div className={`grid grid-cols-1 ${colClass} gap-6 md:gap-8`}>
      {items.map((s, i) => (
        <motion.div
          key={s.url}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
        >
          <Browser src={s.url} alt="Propease screen" compact={compactUrls ? compactUrls.includes(s.url) : compact} />
        </motion.div>
      ))}
    </div>
  );
}



/* ----------------- Page ----------------- */

function CaseStudy() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <main className="bg-background text-foreground overflow-x-clip">
      {/* Top bar */}
      <div className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/60">
        <div className="mx-auto max-w-[1400px] flex items-center justify-between px-6 py-4">
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            ← Back to work
          </Link>
          <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
            Case Study · Propease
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
              "radial-gradient(60% 50% at 15% 20%, oklch(0.85 0.14 200 / 0.35), transparent 60%), radial-gradient(60% 50% at 85% 25%, oklch(0.88 0.16 145 / 0.30), transparent 60%), radial-gradient(50% 40% at 50% 95%, oklch(0.90 0.10 60 / 0.30), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-[1200px]">
          <motion.div style={{ y: heroY, opacity: heroOpacity }}>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 backdrop-blur px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-muted-foreground">
                Mobile · Real Estate · 2024
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-[2.25rem] sm:text-5xl md:text-7xl lg:text-[88px] font-medium tracking-tight leading-[0.95] text-balance">
                The whole property journey, <br className="hidden md:block" /> in one calm app.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
                Propease is a complete real-estate platform — discover homes to buy or rent, list
                your own property, calculate rent, sign agreements and order quick services. One
                product, every step of the journey.
              </p>
            </Reveal>
          </motion.div>

          <div className="mt-16 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <Browser src={mainPage.url} alt="Propease home page" />
            </motion.div>
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <Browser src={listing1.url} alt="Browse listings" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <Browser src={propDetail.url} alt="Property detail" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* META */}
      <section className="border-y border-border bg-secondary/30 px-6 py-14">
        <div className="mx-auto max-w-[1200px] grid grid-cols-2 md:grid-cols-5 gap-8">
          {[
            { k: "Client", v: "Propease" },
            { k: "Industry", v: "Real Estate" },
            { k: "Role", v: "Lead Product Designer" },
            { k: "Platform", v: "Responsive Web" },
            { k: "Timeline", v: "14 weeks" },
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
              d: "Replace the half-dozen apps people juggle when buying, renting or listing property with one cohesive product — from browsing to signed agreement.",
            },
            {
              t: "Challenge",
              d: "Five user types (buyer, renter, owner, agent, service-pro) sharing seventy-plus screens. Every flow needed to feel native, never bolted on.",
            },
            {
              t: "Outcome",
              d: "A 70-screen MVP organised around five hub journeys. Time to first contact with an owner dropped from 9 to 3 taps; listing-creation completion hit 71%.",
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
            { n: "100+", l: "Screens shipped" },
            { n: "5", l: "User journeys" },
            { n: "3 taps", l: "Browse → contact" },
            { n: "71%", l: "Listing completion" },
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

      {/* 01 — AUTH */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="01" label="Onboarding & Auth" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Get in fast, verify gently.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Property apps usually push KYC before value. Propease flips that — browse instantly,
                  authenticate only when you act. Sign-up, OTP, password recovery and reset all share
                  one rhythmic, four-step pattern.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Browse first, sign up only on intent moments",
                    "OTP verification with auto-paste and resend timer",
                    "Forget → Reset → Update password as one unified flow",
                    "Single registration popup, contextual triggers",
                  ].map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <ScreenGrid items={[loginMain, loginScreen, signUp, otp, forgetPwd, resetPwd, updatePwd, registrationPopup]} cols={2} compactUrls={[loginMain.url]} />
            </div>
          </div>
        </div>
      </section>

      {/* 02 — DISCOVERY */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="02" label="Discovery & Browsing" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <ScreenGrid items={[mainPage, category, listing1, listing2, propList, propRentList]} cols={2} compactUrls={[mainPage.url]} />
            </div>
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Home, with a map in your pocket.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  The home surface mixes hero categories, curated collections and a location-aware
                  bar so users land on the right city, the right intent — buy, rent or invest — in
                  under a second. Listing cards balance media, price and trust signals.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-8 grid grid-cols-2 gap-6">
                  {[
                    { k: "Cards", v: "Image-led with price + key facts" },
                    { k: "Filters", v: "Persistent chips, sheet for advanced" },
                    { k: "Location", v: "GPS chip + manual city switcher" },
                    { k: "Density", v: "1.8 cards visible per viewport" },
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

      {/* 03 — PROPERTY DETAIL */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="03" label="Property Detail" />
          <Reveal>
            <h2 className="max-w-3xl text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              Everything you'd ask before visiting, answered upfront.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              The detail screen is structured as a long, scannable narrative — hero gallery, key
              specs, amenities, neighborhood and a sticky CTA that follows the user. Photos and
              videos open into immersive lightboxes; empty states never feel like dead ends.
            </p>
          </Reveal>

          <div className="mt-14">
            <ScreenGrid items={[propDetail, propRentDetail, viewPhotos1, viewPhotos2, viewPhotos3, videos, videosUpload, propNotFound]} cols={2} />
          </div>
        </div>
      </section>

      {/* 04 — POST PROPERTY */}
      <section className="px-6 py-24 lg:py-32 bg-foreground text-background">
        <div className="mx-auto max-w-[1200px] grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <SectionLabel index="04" label="List Your Property" />
            <Reveal>
              <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                A long form that doesn't feel long.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-background/70 leading-relaxed">
                Listing is split into bite-sized steps — basics, features, location, media,
                documents — each with a clear progress signal. Drafts auto-save. Owners can publish
                in one sitting or come back tomorrow without losing a tap.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Auto-save drafts", "Step progress", "Media upload", "Document KYC", "Submit & verify"].map(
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
          <div className="lg:col-span-7">
            <ScreenGrid items={[postProp1, postProp2, rentFeatures, rentLocation, uploadImage, uploadDocs1, uploadDocs2, uploadDocs3]} cols={2} />
          </div>
        </div>
      </section>

      {/* 05 — TOOLS */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="05" label="Rent Calculator & Agreements" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Tools that turn intent into decision.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  A rent calculator helps tenants budget before they shortlist. The agreement
                  builder generates a legally clean draft from the listing — preview, edit, sign,
                  done. No PDFs emailed back and forth.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Rent calculator with monthly breakdown",
                    "One-tap agreement generation from a listing",
                    "In-app preview before signing",
                    "Confirmation that doubles as a celebratory state",
                  ].map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <ScreenGrid items={[rentCalc, rentCalc1, rentAgreement, rentAgreementPrev, thankRentAgreement, rentSubmitThanks]} cols={2} />
            </div>
          </div>
        </div>
      </section>

      {/* 06 — PROJECTS & SERVICES */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="06" label="Projects & Quick Services" />
          <Reveal>
            <h2 className="max-w-3xl text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              Beyond a transaction — a relationship.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              New project launches and on-demand home services live one tab away. The same card
              language extends naturally — discover, request, get a confirmation, done.
            </p>
          </Reveal>
          <div className="mt-14">
            <ScreenGrid items={[projectListing, projectDetail, quickService, quickThanks, submitPopup, propSubmitThanks]} cols={2} />
          </div>
        </div>
      </section>

      {/* 07 — ACCOUNT */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="07" label="Account, Profile & Support" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  A profile that grows with the user.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  Profile, professional details and address are layered progressively — required at
                  the moment of value, never upfront. Messages, FAQ and Contact form a calm support
                  trio for any moment of doubt.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <ScreenGrid items={[personal1, personal2, profession, address, message, faq, contactUs, terms]} cols={2} />
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN SYSTEM */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="08" label="Design System" />
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <Reveal>
              <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                One language across 70 screens.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                A teal-led palette, generous 8-point spacing, and a single type ramp keep the app
                feeling unified even as flows diverge. Cards, sheets, chips and CTAs all derive
                from the same primitive set.
              </p>
            </Reveal>
            <div className="grid grid-cols-2 gap-6">
              {[
                { k: "Type", v: "Display 36 / Body 16 / Caption 12" },
                { k: "Grid", v: "8 pt, 16 pt gutters, 24 pt edges" },
                { k: "Radius", v: "14 pt cards · 999 pt CTA" },
                { k: "Color", v: "Teal primary · sand surface" },
                { k: "Elevation", v: "Three shadow tiers, never four" },
                { k: "Motion", v: "Spring 220/22, fade-up 280ms" },
              ].map((m, i) => (
                <Reveal key={m.k} delay={i * 0.05}>
                  <div className="rounded-md border border-border bg-background p-5">
                    <div className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase mb-1">
                      {m.k}
                    </div>
                    <div className="text-sm">{m.v}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="px-6 py-28 lg:py-36 text-center">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase mb-6">
              Reflection
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight leading-tight">
              Real estate is anxious. The app shouldn't be.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed">
              Propease proved that a single, calm product can hold an entire industry. The win
              wasn't the screen count — it was the silence between them.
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
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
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
