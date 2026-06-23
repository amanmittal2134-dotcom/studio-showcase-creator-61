import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { caseStudyHead } from "@/lib/seo";

import dashboard1 from "@/assets/visionhub/dashboard-1.png.asset.json";
import dashboard2 from "@/assets/visionhub/dashboard-2.png.asset.json";
import dashboard3 from "@/assets/visionhub/dashboard-3.png.asset.json";
import vacanciesList from "@/assets/visionhub/vacancies-list.png.asset.json";
import vacanciesCard from "@/assets/visionhub/vacancies-card.png.asset.json";
import addVacancy from "@/assets/visionhub/add-vacancy.png.asset.json";
import vacancyDetails from "@/assets/visionhub/vacancy-details.png.asset.json";
import vacancyCandidates from "@/assets/visionhub/vacancy-candidates.png.asset.json";
import applicants from "@/assets/visionhub/applicants.png.asset.json";
import applicantDetail from "@/assets/visionhub/applicant-detail.png.asset.json";
import employeesList from "@/assets/visionhub/employees-list.png.asset.json";
import employeesGrid from "@/assets/visionhub/employees-grid.png.asset.json";
import employeeDetail from "@/assets/visionhub/employee-detail.png.asset.json";
import profileCreate from "@/assets/visionhub/profile-create-employee.png.asset.json";
import leaves from "@/assets/visionhub/leaves.png.asset.json";
import createLeave from "@/assets/visionhub/create-leave.png.asset.json";
import payroll from "@/assets/visionhub/payroll.png.asset.json";
import payrollAdd from "@/assets/visionhub/payroll-add-salary.png.asset.json";
import calendar from "@/assets/visionhub/calendar.png.asset.json";
import signIn from "@/assets/visionhub/sing-in.png.asset.json";

export const Route = createFileRoute("/work/visionhub")({
  ssr: false,
  head: () =>
    caseStudyHead({
      path: "/work/visionhub",
      title: "Vision Hub — HR Dashboard Case Study · Aman Mittal",
      description:
        "Designing Vision Hub — a modern HR platform unifying hiring, employees, payroll and leave into one calm, data-rich dashboard.",
      ogTitle: "Vision Hub — HR Dashboard SaaS Case Study",
      ogDescription:
        "From hiring funnel to payroll runs — 20 screens, one HR operating system. A deep dive into the design.",
      image: dashboard1.url,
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

function Browser({ src, alt, label }: { src: string; alt: string; label?: string }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
      className="rounded-lg overflow-hidden border border-border bg-background shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-center gap-2 px-4 h-9 border-b border-border bg-secondary/60">
        <span className="w-2.5 h-2.5 rounded-full bg-[oklch(0.7_0.18_27)]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[oklch(0.78_0.15_85)]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[oklch(0.72_0.17_145)]" />
        {label && (
          <span className="ml-3 text-[11px] font-medium text-muted-foreground tracking-wide">
            {label}
          </span>
        )}
      </div>
      <img src={src} alt={alt} loading="lazy" className="w-full block" />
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
            Case Study · Vision Hub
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
              "radial-gradient(60% 50% at 18% 22%, oklch(0.86 0.12 240 / 0.35), transparent 60%), radial-gradient(55% 45% at 85% 25%, oklch(0.88 0.14 160 / 0.30), transparent 60%), radial-gradient(50% 40% at 50% 95%, oklch(0.90 0.10 60 / 0.28), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-[1200px]">
          <motion.div style={{ y: heroY, opacity: heroOpacity }}>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 backdrop-blur px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-muted-foreground">
                Web · SaaS · HR Tech · 2025
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-[2.25rem] sm:text-5xl md:text-7xl lg:text-[88px] font-medium tracking-tight leading-[0.95] text-balance">
                One dashboard for <br className="hidden md:block" />the whole people org.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
                Vision Hub is a modern HR platform that brings hiring, employees, payroll and leave
                management into one calm, data-rich workspace — designed for HR teams who refuse to
                live in spreadsheets.
              </p>
            </Reveal>
          </motion.div>

          {/* layered hero shots */}
          <div className="relative mt-16 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <Browser src={dashboard1.url} alt="Vision Hub dashboard" label="visionhub.app / dashboard" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 60, y: 40 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="hidden md:block absolute -right-6 -bottom-12 w-[55%]"
            >
              <Browser src={vacanciesList.url} alt="Vacancies list" label="/vacancies" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* META */}
      <section className="border-y border-border bg-secondary/30 px-6 py-14 mt-20 lg:mt-28">
        <div className="mx-auto max-w-[1200px] grid grid-cols-2 md:grid-cols-5 gap-8">
          {[
            { k: "Client", v: "Vision Hub" },
            { k: "Industry", v: "HR Tech / SaaS" },
            { k: "Role", v: "UI/UX Designer" },
            { k: "Surface", v: "Web Dashboard" },
            { k: "Timeline", v: "8 weeks" },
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
              d: "Replace the patchwork of HR tools — ATS, HRIS, payroll, leave tracker — with one cohesive product where HR can run their entire week without context-switching.",
            },
            {
              t: "Challenge",
              d: "Five distinct workflows (hiring, people, leave, payroll, calendar) and three personas (HR lead, recruiter, finance) had to share one navigation, one type system, and one density model — without anyone feeling crowded out.",
            },
            {
              t: "Outcome",
              d: "A 20-screen MVP shipped to internal pilot. Time-to-create a vacancy fell from 6 minutes to 90 seconds. Payroll review cycle dropped a full day. The dashboard became the team's default browser tab.",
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
            { n: "20+", l: "Screens shipped" },
            { n: "5", l: "Core modules" },
            { n: "−75%", l: "Time per vacancy" },
            { n: "1 tab", l: "Replaces 4 tools" },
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

      {/* 01 — DASHBOARD */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="01" label="The Dashboard" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  A morning view of the entire people org.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  The dashboard is the first thing HR opens with their coffee. It surfaces the four
                  things they need before standup: who's joining, who's leaving, who's missing, and
                  what payroll looks like this cycle. Everything else is one click away.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Headcount + attrition with a 12-month trend",
                    "Live hiring funnel grouped by stage",
                    "Pending leave approvals routed to the viewer",
                    "Payroll countdown with anomaly flags",
                  ].map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-foreground" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-7 space-y-6">
              {[dashboard1, dashboard2, dashboard3].map((s, i) => (
                <motion.div
                  key={s.url}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.9, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Browser src={s.url} alt={`Dashboard view ${i + 1}`} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02 — HIRING */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="02" label="Hiring & Vacancies" />
          <Reveal>
            <h2 className="max-w-3xl text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              From open role to first interview, in one continuous flow.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              Vacancies live in two views: a dense, sortable list for recruiters running the funnel,
              and an editorial card grid for hiring managers reviewing demand. Creating a role uses a
              focused single-column form so JD work doesn't fight with metadata work.
            </p>
          </Reveal>

          <div className="mt-14 grid lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <Browser src={vacanciesList.url} alt="Vacancies list" label="/vacancies" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Browser src={vacanciesCard.url} alt="Vacancies card grid" label="/vacancies?view=grid" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <Browser src={addVacancy.url} alt="Add a vacancy" label="/vacancies/new" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <Browser src={vacancyDetails.url} alt="Vacancy detail" label="/vacancies/:id" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 03 — APPLICANTS */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="03" label="Applicants & Pipeline" />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <Browser src={vacancyCandidates.url} alt="Vacancy candidates" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <Browser src={applicants.url} alt="Applicants list" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <Browser src={applicantDetail.url} alt="Applicant detail" />
              </motion.div>
            </div>
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  Every candidate, one click from a decision.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  The candidate surface is built around the action — advance, reject, schedule. CV,
                  notes, scorecard and history sit in a side rail so the decision context never goes
                  more than a glance away. Bulk actions live at the list level for funnel hygiene.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-8 grid grid-cols-2 gap-6">
                  {[
                    { k: "Stages", v: "Configurable pipeline · 6 default" },
                    { k: "Scorecards", v: "Per-stage, per-interviewer" },
                    { k: "Bulk ops", v: "Reject, move, tag, message" },
                    { k: "Audit", v: "Every action timestamped" },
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

      {/* 04 — EMPLOYEES */}
      <section className="px-6 py-24 lg:py-32 bg-foreground text-background">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="04" label="Employees" />
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                  The people directory, taken seriously.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-background/70 leading-relaxed">
                  Two views, same data — a dense list for ops queries, a humanized grid for
                  org-wide browsing. Employee profiles deepen into experience, documents and a
                  history timeline. Onboarding new joiners is a 3-step form that never asks for the
                  same field twice.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-8 flex flex-wrap gap-2">
                  {["Org chart", "Documents", "Experience", "Compensation", "Equipment"].map(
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
            <div className="lg:col-span-7 space-y-6">
              {[employeesList, employeesGrid, employeeDetail, profileCreate].map((s, i) => (
                <motion.div
                  key={s.url}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Browser src={s.url} alt="Employees view" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 — LEAVE & PAYROLL */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="05" label="Leave & Payroll" />
          <Reveal>
            <h2 className="max-w-3xl text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              The two flows nobody loves, made boring on purpose.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
              Leave and payroll are high-stakes, low-glamour. The design optimizes for predictability
              — no surprises, no hidden state, every approval one tap. Anomalies bubble up; happy
              paths stay quiet.
            </p>
          </Reveal>
          <div className="mt-14 grid lg:grid-cols-2 gap-6">
            {[
              { src: leaves, label: "/leaves" },
              { src: createLeave, label: "/leaves/new" },
              { src: payroll, label: "/payroll" },
              { src: payrollAdd, label: "/payroll/salary" },
            ].map((s, i) => (
              <motion.div
                key={s.src.url}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <Browser src={s.src.url} alt={s.label} label={s.label} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — CALENDAR & AUTH */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="06" label="Calendar & Access" />
          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <Browser src={calendar.url} alt="Team calendar" label="/calendar" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Browser src={signIn.url} alt="Sign in" label="/sign-in" />
            </motion.div>
          </div>
          <Reveal delay={0.2}>
            <p className="mt-10 max-w-2xl text-muted-foreground leading-relaxed">
              The team calendar overlays leave, holidays, interviews and onboarding events on a
              single month grid — so HR sees coverage gaps the same way they see the day. Sign-in
              uses a quiet split-screen with a single primary action.
            </p>
          </Reveal>
        </div>
      </section>

      {/* DESIGN SYSTEM */}
      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px]">
          <SectionLabel index="07" label="Design System" />
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <Reveal>
              <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                One token set. Twenty screens. Zero drift.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Vision Hub is built on a deliberately small system — 4 text sizes, 8px spatial grid,
                a single brand blue with a green accent for positive deltas. Every table, chart,
                card and dialog routes through the same primitives so the dashboard stays calm even
                as data volume grows.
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
                      "oklch(0.55 0.18 250)",
                      "oklch(0.72 0.16 160)",
                      "oklch(0.78 0.14 60)",
                      "oklch(0.96 0.01 240)",
                      "oklch(0.20 0.02 250)",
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
                    <div className="text-3xl font-medium tracking-tight">Display · 28 / 36</div>
                    <div className="text-xl">Title · 18 / 26</div>
                    <div className="text-base text-muted-foreground">Body · 14 / 22</div>
                    <div className="text-xs text-muted-foreground">Caption · 12 / 16</div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <div>
                  <div className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase mb-3">
                    Grid
                  </div>
                  <div className="text-sm text-muted-foreground">
                    8px base · 12-column layout · 240px sticky sidebar · 1240px content cap.
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* REFLECTION */}
      <section className="px-6 py-24 lg:py-32 bg-secondary/40">
        <div className="mx-auto max-w-[1000px]">
          <SectionLabel index="08" label="Reflection" />
          <Reveal>
            <h2 className="text-[1.75rem] sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              What Vision Hub taught me.
            </h2>
          </Reveal>
          <div className="mt-10 grid md:grid-cols-2 gap-10">
            <Reveal delay={0.1}>
              <h3 className="text-xl font-medium mb-3">What worked</h3>
              <p className="text-muted-foreground leading-relaxed">
                Treating the dashboard as a morning ritual — not a kitchen sink — kept it useful.
                Locking the table component early meant every list (vacancies, applicants,
                employees, payroll) inherited the same sorting, density and empty-state behavior
                for free.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <h3 className="text-xl font-medium mb-3">What I'd do differently</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'd test the payroll flow with finance earlier. Visual density and approval mental
                models are very different from recruiting; the first iteration borrowed too much
                from the hiring views and had to be rebuilt around the approval ladder.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-28 pt-10">
        <div className="mx-auto max-w-[1200px] rounded-md bg-foreground text-background p-12 md:p-20 text-center">
          <Reveal>
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight leading-tight">
              Building something HR-shaped?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-background/70 max-w-xl mx-auto">
              I take on a small number of product design collaborations each quarter. Bring me
              messy spreadsheets — I'll bring you a product.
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
