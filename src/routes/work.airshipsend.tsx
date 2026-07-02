import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { caseStudyHead } from "@/lib/seo";

import home from "@/assets/airship/home.jpg.asset.json";
import onboarding1 from "@/assets/airship/onboarding1.png.asset.json";
import onboarding4 from "@/assets/airship/onboarding4.png.asset.json";
import food from "@/assets/airship/food.png.asset.json";
import food2 from "@/assets/airship/food-2.png.asset.json";
import orderPlaced from "@/assets/airship/order-placed.png.asset.json";
import errands from "@/assets/airship/errands.png.asset.json";
import billPayment from "@/assets/airship/bill-payment.png.asset.json";
import customRequest from "@/assets/airship/custom-request.png.asset.json";
import shopping from "@/assets/airship/shopping.png.asset.json";
import flowerSelection from "@/assets/airship/flower-selection.png.asset.json";
import orderSummary from "@/assets/airship/order-summary.png.asset.json";
import transportation from "@/assets/airship/transportation.png.asset.json";
import lookingForDriver from "@/assets/airship/looking-for-driver.png.asset.json";
import dashboard from "@/assets/airship/dashboard.png.asset.json";
import dispatch from "@/assets/airship/dispatch.png.asset.json";
import routesMonitoring from "@/assets/airship/routes-monitoring.png.asset.json";
import routesCreating from "@/assets/airship/routes-creating.png.asset.json";
import riderHome from "@/assets/airship/rider-home.png.asset.json";
import riderOrderDetails from "@/assets/airship/rider-order-details.png.asset.json";
import riderVerify from "@/assets/airship/rider-verify.png.asset.json";
import { Reveal } from "@/components/case-study/Reveal";

export const Route = createFileRoute("/work/airshipsend")({
  head: () =>
    caseStudyHead({
      path: "/work/airshipsend",
      title: "AirshipSend — Multi-Service On-Demand App · Case Study",
      description:
        "Designing a multi-service on-demand platform across customer app, admin web panel and rider app — Food, Errands, Shopping, Transport and Pickup & Delivery.",
      ogTitle: "AirshipSend — Multi-Service On-Demand App Case Study",
      ogDescription:
        "One app. Five services. Zero friction. 175+ screens, 3 platforms, 1 design system.",
      image: home.url,
    }),
  component: () => (<LoadGate><CaseStudy /></LoadGate>),
});

/* ---------- Tiny presentational helpers ---------- */

function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="inline-flex items-center gap-3 mb-8">
      <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
        {index} — {label}
      </span>
    </div>
  );
}

function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative mx-auto w-full max-w-[260px] self-start rounded-[2.2rem] bg-foreground p-[6px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)]">
      <div className="absolute top-2 left-1/2 -translate-x-1/2 h-5 w-24 rounded-full bg-foreground z-10" />
      <div className="relative w-full overflow-hidden rounded-[1.9rem] bg-white">
        <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" />
      </div>
    </div>
  );
}

function Browser({ src, alt, label }: { src: string; alt: string; label?: string }) {
  return (
    <div className="rounded-lg overflow-hidden border border-border bg-background shadow-[0_30px_80px_-40px_rgba(0,0,0,0.4)]">
      <div className="flex items-center gap-2 px-4 h-9 border-b border-border bg-secondary/60">
        <span className="w-2.5 h-2.5 rounded-full bg-[oklch(0.7_0.18_27)]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[oklch(0.78_0.15_85)]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[oklch(0.72_0.17_145)]" />
        {label && (
          <span className="ml-3 text-[11px] font-medium text-muted-foreground tracking-wide">{label}</span>
        )}
      </div>
      <img src={src} alt={alt} loading="lazy" className="w-full block" />
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight">{value}</span>
      <span className="mt-2 text-[12px] uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
    </div>
  );
}

function Feature({ title, body }: { title: string; body: string }) {
  return (
    <div className="border-t border-border pt-5">
      <h4 className="text-lg font-medium tracking-tight">{title}</h4>
      <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
}

/* ---------- Page ---------- */

function CaseStudy() {
  return (
    <main className="bg-background text-foreground overflow-x-clip">
      {/* Top nav */}
      <header className="px-6 pt-8">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <Link to="/" className="text-sm font-medium tracking-tight hover:text-accent transition-colors">
            ← Aman Mittal
          </Link>
          <Link
            to="/"
            hash="contact"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Get in touch
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 pt-20 pb-24 lg:pt-28 lg:pb-32">
        <div className="mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-3 mb-10">
            <span className="h-px w-12 bg-foreground/20" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
              Case Study · 2025
            </span>
          </div>
          <h1 className="text-[2.25rem] sm:text-5xl md:text-7xl lg:text-[88px] font-medium tracking-tight leading-[0.95] text-balance max-w-5xl">
            One app. Five services. <span className="text-accent">Zero friction.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
            Designing a multi-service on-demand platform — from customer mobile app to admin web panel
            and rider app — across Food Delivery, Errands, Shopping, Transport, and Pickup & Delivery.
          </p>

          <dl className="mt-16 grid grid-cols-2 md:grid-cols-5 gap-8 border-t border-border pt-10">
            {[
              ["Product", "AirshipSend"],
              ["Role", "UI / UX Designer"],
              ["Modules", "3 Platforms"],
              ["Screens", "175+"],
              ["Services", "5 Verticals"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
                  {k}
                </dt>
                <dd className="mt-3 text-base font-medium tracking-tight">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Hero device row */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl rounded-md bg-[oklch(0.96_0.02_265)] py-20 px-6 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-60 pointer-events-none"
            style={{
              background:
                "radial-gradient(60% 50% at 50% 40%, oklch(0.85 0.12 265 / 0.5) 0%, transparent 70%)",
            }}
          />
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 items-center max-w-5xl mx-auto">
            <Phone src={onboarding1.url} alt="AirshipSend onboarding" />
            <div className="md:-mt-10">
              <Phone src={home.url} alt="AirshipSend home screen" />
            </div>
            <Phone src={onboarding4.url} alt="AirshipSend onboarding location" />
          </div>
        </div>
      </section>

      {/* 00 Overview */}
      <section className="px-6 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionLabel index="00" label="Overview" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <h2 className="lg:col-span-7 text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.05] text-balance">
              A platform that does it all — designed to feel effortless.
            </h2>
            <div className="lg:col-span-5 space-y-5 text-[16px] leading-relaxed text-muted-foreground lg:pt-2">
              <p>
                AirshipSend is a comprehensive on-demand platform that consolidates five distinct
                service categories into a single, unified experience. Users can order food, book
                transport, send parcels, hire errand runners, or shop from local stores — all from
                one app.
              </p>
              <p>
                Five service verticals, three distinct user types, and a need for visual consistency
                across mobile and web — without overwhelming any single user group. Every decision
                was driven by reducing cognitive load while keeping the full platform accessible.
              </p>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border pt-10">
            <Stat value="5" label="Service verticals" />
            <Stat value="3" label="Platforms" />
            <Stat value="175+" label="Unique screens" />
            <Stat value="1" label="Design system" />
          </div>
        </div>
      </section>

      {/* 01 Problem */}
      <section className="px-6 py-24 lg:py-28 bg-secondary/40">
        <div className="mx-auto max-w-7xl">
          <SectionLabel index="01" label="Problem Space" />
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.05] text-balance max-w-3xl">
            Serving everyone without confusing anyone.
          </h2>
          <p className="mt-8 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
            Multi-service platforms have a well-known UX trap: trying to serve too many users leads
            to cluttered interfaces that serve none of them well. AirshipSend needed to avoid this
            while feeling cohesive, not cobbled together.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-lg bg-background border border-border p-8">
              <span className="text-[10px] font-bold tracking-[0.3em] text-accent uppercase">The Goal</span>
              <p className="mt-4 text-[15px] leading-relaxed text-foreground/80">
                Design a unified experience for customers, admins, and riders — each with radically
                different needs — that felt native to their context and scaled across five service
                categories.
              </p>
            </div>
            <div className="rounded-lg bg-background border border-border p-8">
              <span className="text-[10px] font-bold tracking-[0.3em] text-accent uppercase">The Challenge</span>
              <p className="mt-4 text-[15px] leading-relaxed text-foreground/80">
                Each service vertical has its own order flow, item types, and interaction patterns.
                The interface had to adapt to all of them without a context switch that jarred the
                user.
              </p>
            </div>
          </div>

          <p className="mt-10 max-w-2xl text-base italic text-foreground/70">
            Core design principle: <span className="text-foreground font-medium not-italic">one
            visual language, five adaptive experiences.</span> The service changes; the mental model
            stays constant.
          </p>
        </div>
      </section>

      {/* 02 Process */}
      <section className="px-6 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionLabel index="02" label="Process" />
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.05] text-balance max-w-3xl">
            How the work unfolded.
          </h2>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              ["Phase 01", "Discovery & IA", "User flows, IA, service taxonomy across all five verticals."],
              ["Phase 02", "Design System", "Shared components, tokens, and adaptive patterns across mobile and web."],
              ["Phase 03", "Customer App", "Onboarding, home, service flows, checkout, and live order tracking."],
              ["Phase 04", "Admin + Rider", "Web dashboard with dispatch and routes, plus a mobile rider app."],
            ].map(([phase, title, body]) => (
              <div key={phase} className="rounded-lg border border-border p-7 bg-background">
                <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
                  {phase}
                </span>
                <h3 className="mt-4 text-xl font-medium tracking-tight">{title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Module 01 — Customer App */}
      <section className="px-6 py-24 lg:py-28 bg-foreground text-background">
        <div className="mx-auto max-w-7xl">
          <span className="text-[10px] font-bold tracking-[0.3em] text-background/60 uppercase">
            Module 01 · Customer App
          </span>
          <h2 className="mt-6 text-4xl md:text-6xl font-medium tracking-tight leading-[1] text-balance max-w-4xl">
            A home screen that knows what you need.
          </h2>
          <p className="mt-8 max-w-2xl text-[16px] leading-relaxed text-background/70">
            The home screen consolidates all five service entry points into a scannable icon row,
            with contextual content below — featured restaurants, nearby shops, personalised picks —
            pulled together without feeling chaotic.
          </p>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="grid grid-cols-2 gap-6">
              <Feature
                title="Unified service hub"
                body="All five verticals accessible from a single persistent icon row, no deep navigation."
              />
              <Feature
                title="Contextual content"
                body="Home adapts: food shows restaurants, errands shows bill dues, shopping shows nearby stores."
              />
              <Feature
                title="Live order banner"
                body="Persistent bottom strip shows active order ETA without interrupting browsing."
              />
              <Feature
                title="Promotions & nudges"
                body="Carousel for active deals plus a “Because you bought” section for repeat ordering."
              />
            </div>
            <div className="flex justify-center">
              <Phone src={home.url} alt="AirshipSend home screen" />
            </div>
          </div>
        </div>
      </section>

      {/* Food */}
      <section className="px-6 py-24 lg:py-28" style={{ background: "oklch(0.97 0.025 65)" }}>
        <div className="mx-auto max-w-7xl">
          <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
            Vertical · Food Delivery
          </span>
          <h2 className="mt-6 text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.05] text-balance max-w-3xl">
            Restaurant discovery to doorstep delivery.
          </h2>
          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
            Familiar delivery patterns with a cleaner execution. Restaurant cards surface rating,
            ETA and distance without a tap. The order flow is linear and low-friction.
          </p>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            <Phone src={food.url} alt="Food browse" />
            <Phone src={food2.url} alt="Food checkout" />
            <Phone src={orderPlaced.url} alt="Order placed" />
          </div>
        </div>
      </section>

      {/* Errands */}
      <section className="px-6 py-24 lg:py-28" style={{ background: "oklch(0.97 0.03 155)" }}>
        <div className="mx-auto max-w-7xl">
          <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
            Vertical · Errands
          </span>
          <h2 className="mt-6 text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.05] text-balance max-w-3xl">
            From bill payments to home repairs, on demand.
          </h2>
          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
            Errands was the most unique to design. It spans completely different task types — so the
            solution was a category-first layout with a smart Bill Due section and a custom request
            flow for tasks that don't fit a preset.
          </p>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <Phone src={errands.url} alt="Errands home" />
            <Phone src={billPayment.url} alt="Bill payment" />
            <Phone src={customRequest.url} alt="Custom request" />
          </div>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Feature title="Smart Bill Due" body="Proactively surfaces upcoming payments with due dates and amounts." />
            <Feature title="Custom Request" body="Describe any task that doesn't fit a category, free from rigid forms." />
            <Feature title="Repeat payment" body="One-tap repeat for recent payments reduces friction for recurring tasks." />
          </div>
        </div>
      </section>

      {/* Shopping */}
      <section className="px-6 py-24 lg:py-28" style={{ background: "oklch(0.97 0.025 45)" }}>
        <div className="mx-auto max-w-7xl">
          <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
            Vertical · Shopping & Pickup-Delivery
          </span>
          <h2 className="mt-6 text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.05] text-balance max-w-3xl">
            Local stores, delivered.
          </h2>
          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
            Shopping covers groceries, pharmacies, flower shops, retail and traditional markets.
            Discovery first, with rich category browsing, product detail, and a checkout adapted
            for physical goods — quantity, variants, and prescription uploads where needed.
          </p>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            <Phone src={shopping.url} alt="Shopping home" />
            <Phone src={flowerSelection.url} alt="Flower selection" />
            <Phone src={orderSummary.url} alt="Order summary" />
          </div>
        </div>
      </section>

      {/* Transport */}
      <section className="px-6 py-24 lg:py-28" style={{ background: "oklch(0.96 0.02 240)" }}>
        <div className="mx-auto max-w-7xl">
          <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
            Vertical · Transportation
          </span>
          <h2 className="mt-6 text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.05] text-balance max-w-3xl">
            Book a ride in three taps.
          </h2>
          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
            The familiar ride-booking pattern — map, pins, vehicle selection — adapted into the
            AirshipSend visual language. The “looking for driver” state gives animated feedback so
            users know the system is working.
          </p>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 max-w-3xl mx-auto">
            <Phone src={transportation.url} alt="Vehicle selection" />
            <Phone src={lookingForDriver.url} alt="Looking for driver" />
          </div>
        </div>
      </section>

      {/* Module 02 — Admin */}
      <section className="px-6 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
            Module 02 · Admin Web Panel
          </span>
          <h2 className="mt-6 text-4xl md:text-6xl font-medium tracking-tight leading-[1] text-balance max-w-4xl">
            Control at a glance.
          </h2>
          <p className="mt-8 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
            The operational backbone for business owners and dispatchers — manage orders, assign
            riders, monitor live dispatch, and configure every aspect of the service without
            getting lost in complexity.
          </p>

          {/* Dashboard */}
          <div className="mt-16">
            <div className="flex items-baseline justify-between mb-6">
              <h3 className="text-2xl md:text-3xl font-medium tracking-tight">Dashboard</h3>
              <span className="text-sm text-muted-foreground">Real-time business overview</span>
            </div>
            <Browser src={dashboard.url} alt="Admin dashboard" label="airshipsend.app / dashboard" />
          </div>

          {/* Dispatch */}
          <div className="mt-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-8 items-end">
              <div className="lg:col-span-7">
                <h3 className="text-2xl md:text-3xl font-medium tracking-tight">
                  Dispatch — the hardest screen to design, and the most critical.
                </h3>
              </div>
              <p className="lg:col-span-5 text-[15px] leading-relaxed text-muted-foreground">
                A three-panel layout: live map on the left, rider list in the middle, the selected
                rider's queue on the right. Admins can batch-assign with route paths overlaid in
                real time. v4 of four iterations.
              </p>
            </div>
            <Browser src={dispatch.url} alt="Live dispatch view" label="● Live · Dispatch" />
          </div>

          {/* Routes */}
          <div className="mt-24">
            <div className="flex items-baseline justify-between mb-6">
              <h3 className="text-2xl md:text-3xl font-medium tracking-tight">Routes</h3>
              <span className="text-sm text-muted-foreground">
                From chaos to optimised delivery corridors
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Browser src={routesMonitoring.url} alt="Routes monitoring" label="Monitoring Mode" />
              <Browser src={routesCreating.url} alt="Routes creating" label="Creating Mode" />
            </div>
          </div>

          {/* Settings features */}
          <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Feature title="Per-service config" body="Food, Shopping and Transport each have their own modifiers, categories and pricing rules." />
            <Feature title="Role management" body="Create sub-roles with granular permission levels." />
            <Feature title="Branding controls" body="Color picker and logo upload for white-label deployments." />
            <Feature title="Billing & plans" body="Subscription plan overview with feature comparison and upgrade flow." />
          </div>
        </div>
      </section>

      {/* Module 03 — Rider */}
      <section
        className="px-6 py-24 lg:py-28 text-background"
        style={{ background: "oklch(0.28 0.06 260)" }}
      >
        <div className="mx-auto max-w-7xl">
          <span className="text-[10px] font-bold tracking-[0.3em] text-background/60 uppercase">
            Module 03 · Rider App
          </span>
          <h2 className="mt-6 text-4xl md:text-6xl font-medium tracking-tight leading-[1] text-balance max-w-4xl">
            Designed for eyes on the road.
          </h2>
          <p className="mt-8 max-w-2xl text-[16px] leading-relaxed text-background/70">
            The most operationally critical module. Riders use it while moving — every screen was
            designed for glanceability: large touch targets, high-contrast text, and a ruthlessly
            simplified flow.
          </p>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
            <Phone src={riderHome.url} alt="Rider home" />
            <Phone src={riderOrderDetails.url} alt="Rider order details" />
            <Phone src={riderVerify.url} alt="Verify delivery" />
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              ["Performance-first", "Riders see weekly stats first — motivation through visibility."],
              ["Large touch targets", "Primary actions are full-width buttons at minimum 56px height."],
              ["Proof of delivery", "Photo or OTP confirms handoff, protecting rider and customer."],
              ["Pending orders tab", "Separate view for orders awaiting acceptance lowers load on the main flow."],
            ].map(([t, b]) => (
              <div key={t} className="border-t border-background/15 pt-5">
                <h4 className="text-lg font-medium tracking-tight">{t}</h4>
                <p className="mt-2 text-[14px] leading-relaxed text-background/70">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 Design system */}
      <section className="px-6 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionLabel index="04" label="Design System" />
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.05] text-balance max-w-3xl">
            One system. Three surfaces.
          </h2>
          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
            175+ screens across mobile, admin web and rider app — held together by a core token
            set: a primary blue, a consistent spacing scale, a shared icon library, and adaptive
            typography that works at both mobile and desktop scales.
          </p>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-lg border border-border p-8 bg-background">
              <h4 className="text-lg font-medium tracking-tight">Visual language</h4>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                Clean and minimal with brand blue as the dominant accent. White surfaces with
                subtle grey backgrounds create information hierarchy. Color is used sparingly —
                only for status, CTAs and navigation.
              </p>
              <div className="mt-6 flex gap-2">
                {[
                  "oklch(0.55 0.28 265)",
                  "oklch(0.13 0 0)",
                  "oklch(0.96 0 0)",
                  "oklch(0.99 0 0)",
                  "oklch(0.68 0.2 38)",
                ].map((c) => (
                  <span
                    key={c}
                    className="h-10 w-10 rounded-full border border-border"
                    style={{ background: c }}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-border p-8 bg-background">
              <h4 className="text-lg font-medium tracking-tight">Component architecture</h4>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                Shared card components, filter chips, and bottom-sheet patterns used consistently
                across all five verticals — reducing the learning curve when users switch between
                services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 05 Outcome */}
      <section className="px-6 py-24 lg:py-28 bg-secondary/40">
        <div className="mx-auto max-w-7xl">
          <SectionLabel index="05" label="Outcome" />
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.05] text-balance max-w-3xl">
            What was delivered.
          </h2>
          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
            A complete, production-ready design covering every touchpoint of a multi-service
            on-demand platform — from first-time onboarding through complex multi-stop dispatch.
          </p>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-border pt-10">
            <Stat value="175+" label="Screens delivered" />
            <Stat value="5" label="Distinct verticals" />
            <Stat value="1" label="Cohesive system" />
          </div>
        </div>
      </section>

      {/* 06 Reflection */}
      <section className="px-6 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionLabel index="06" label="Reflection" />
          <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.05] text-balance max-w-3xl">
            What I learned shipping AirshipSend.
          </h2>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              [
                "What worked well",
                "Adaptive service patterns",
                "Designing a service template early — a structure each vertical could inherit — meant adding a new service didn't require reinventing the wheel.",
              ],
              [
                "The hard part",
                "Dispatch view complexity",
                "Redesigned four times. Too sparse and dispatchers miss things; too dense and they freeze. v4 solved this with a collapsible panel pattern.",
              ],
              [
                "Key insight",
                "The rider is the toughest user",
                "Designing for someone moving, often outdoors, time-pressured — simplicity isn't a style preference, it's a safety requirement.",
              ],
              [
                "What I'd do differently",
                "Earlier usability testing",
                "More structured testing of the order flow for each vertical earlier — particularly the Errands custom request flow.",
              ],
            ].map(([tag, title, body]) => (
              <div key={title} className="rounded-lg border border-border p-8 bg-background">
                <span className="text-[10px] font-bold tracking-[0.3em] text-accent uppercase">{tag}</span>
                <h3 className="mt-4 text-xl font-medium tracking-tight">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA footer */}
      <section className="px-6 pb-32">
        <div className="mx-auto max-w-7xl rounded-md bg-foreground text-background p-12 md:p-20">
          <h3 className="text-3xl md:text-5xl font-medium tracking-tight leading-[1.05] max-w-3xl">
            Got a multi-surface product that needs to feel like one thing?
          </h3>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/#send-message"
              className="inline-flex h-14 items-center rounded-full bg-accent px-8 text-accent-foreground text-sm font-medium tracking-tight hover:opacity-90 transition-opacity"
            >
              Get in touch
            </a>
            <Link
              to="/"
              className="inline-flex h-14 items-center rounded-full border border-background/30 px-8 text-sm font-medium tracking-tight hover:bg-background/10 transition-colors"
            >
              ← Back to portfolio
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
