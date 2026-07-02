/**
 * FAQ section for the home page.
 *
 * Answers high-intent search queries ("how to build a UI/UX portfolio",
 * "UX case study template", "how long should a case study be", etc.) with
 * concise, keyword-rich answers that link into the relevant blog posts
 * and case studies. Uses native `<details>/<summary>` for accessibility
 * and zero-JS expand/collapse.
 *
 * The parent route (`/`) emits a matching `FAQPage` JSON-LD block so
 * these Q&As are eligible for rich results in Google.
 */
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export type FaqItem = {
  q: string;
  /** Plain-text answer used for the JSON-LD `acceptedAnswer.text`. */
  a: string;
  /** Rich JSX answer rendered in the UI (may include internal links). */
  render: () => ReactNode;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "How do I build a UI/UX portfolio from scratch?",
    a: "Start with 3–5 case studies that each tell one story: the problem, your research, the design decisions, and the measurable outcome. Publish on your own domain, keep the writing tight, and lead with visuals. My guide walks through the exact structure I use for every /work page.",
    render: () => (
      <>
        Start with three to five case studies that each tell one story — problem, research,
        design decisions, and measurable outcome. Publish on your own domain, keep the writing
        tight, and lead with visuals. My step-by-step walkthrough is in{" "}
        <Link to="/blog/how-to-write-ui-ux-case-study" className="underline decoration-accent underline-offset-4 hover:text-foreground">
          How to write a UI/UX case study
        </Link>
        , with real examples pulled from{" "}
        <Link to="/work/propease" className="underline decoration-accent underline-offset-4 hover:text-foreground">
          Propease
        </Link>{" "}
        and{" "}
        <Link to="/work/aurora" className="underline decoration-accent underline-offset-4 hover:text-foreground">
          Aurora
        </Link>
        .
      </>
    ),
  },
  {
    q: "Do you have a free UX case study template?",
    a: "Yes — a free Figma UX case study template built around a 7-part framework (context, problem, research, ideation, design, hand-off, outcomes). Duplicate it, drop in your work, and you have a portfolio-ready page in a weekend.",
    render: () => (
      <>
        Yes. Grab the{" "}
        <Link to="/blog/ux-case-study-template" className="underline decoration-accent underline-offset-4 hover:text-foreground">
          free Figma UX case study template
        </Link>{" "}
        — it's the same 7-part framework (context, problem, research, ideation, design,
        hand-off, outcomes) I use for every case study on this site. Duplicate it, drop in
        your work, and you have a portfolio-ready page in a weekend.
      </>
    ),
  },
  {
    q: "How long should a UX case study be?",
    a: "Long enough to explain your thinking, short enough that a hiring manager will finish it. Aim for 800–1,500 words plus visuals — roughly a 6–10 minute read. Cut anything that doesn't move the story from problem to outcome.",
    render: () => (
      <>
        Long enough to explain your thinking, short enough that a hiring manager will finish
        it. Aim for 800–1,500 words plus visuals — roughly a 6–10 minute read. If you're
        cutting, start with the tools list and process diagrams; keep the decisions and the
        outcomes. See{" "}
        <Link to="/blog/ux-portfolio-mistakes" className="underline decoration-accent underline-offset-4 hover:text-foreground">
          UX portfolio mistakes to avoid
        </Link>{" "}
        for the shortcuts that quietly cost you interviews.
      </>
    ),
  },
  {
    q: "How do I run UX research on a budget?",
    a: "Talk to five real users, watch what they do, and write down the exact quotes. You don't need a research ops team — a Calendly link, a Loom recording, and a shared doc will get you 80% of the insight for zero budget.",
    render: () => (
      <>
        Talk to five real users, watch what they do, and write down the exact quotes. You
        don't need a research ops team — a Calendly link, a Loom recording, and a shared
        doc get you 80% of the insight for zero budget. Full playbook:{" "}
        <Link to="/blog/ux-research-on-a-budget" className="underline decoration-accent underline-offset-4 hover:text-foreground">
          UX research on a budget
        </Link>
        .
      </>
    ),
  },
  {
    q: "How do I build a Figma design system that developers actually use?",
    a: "Start with tokens (color, spacing, type), then components, then patterns. Keep the file small enough to load fast, mirror the token names 1:1 with your codebase, and pair every component with a hand-off checklist so engineering trust doesn't leak.",
    render: () => (
      <>
        Start with tokens (color, spacing, type), then components, then patterns. Keep the
        Figma file small enough to load fast, mirror token names 1:1 with your codebase, and
        pair every component with a hand-off checklist. The full stack is in{" "}
        <Link to="/blog/figma-design-system-guide" className="underline decoration-accent underline-offset-4 hover:text-foreground">
          Build a Figma design system from scratch
        </Link>{" "}
        and the{" "}
        <Link to="/blog/designer-developer-handoff" className="underline decoration-accent underline-offset-4 hover:text-foreground">
          designer–developer handoff checklist
        </Link>
        .
      </>
    ),
  },
  {
    q: "Are you available for freelance UI/UX projects?",
    a: "Yes — I take on a small number of remote engagements at a time from Meerut, India, working with product teams worldwide. Real estate, delivery, fintech, SaaS, and healthcare are my strongest domains.",
    render: () => (
      <>
        Yes. I take on a small number of remote engagements at a time from Meerut, India,
        working with product teams worldwide. Real estate, delivery, fintech, SaaS, and
        healthcare are the domains I've shipped in most — see{" "}
        <Link to="/work" className="underline decoration-accent underline-offset-4 hover:text-foreground">
          the case study index
        </Link>{" "}
        or{" "}
        <Link to="/" hash="contact" className="underline decoration-accent underline-offset-4 hover:text-foreground">
          get in touch
        </Link>
        .
      </>
    ),
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="px-6 py-20 lg:py-28 border-t border-border/60"
    >
      <div className="mx-auto max-w-[900px]">
        <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
          Frequently asked
        </p>
        <h2
          id="faq-heading"
          className="mt-4 text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.05] text-balance"
        >
          Portfolio, case study, and process questions — answered.
        </h2>
        <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
          Common questions I get from designers writing their first case study and from
          product teams evaluating a design engagement. Each answer links to a longer guide
          or a real case study on this site.
        </p>

        <ul className="mt-12 divide-y divide-border/60 border-y border-border/60">
          {FAQ_ITEMS.map((item, i) => (
            <li key={item.q}>
              <details className="group py-6" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                  <h3 className="text-lg md:text-xl font-medium tracking-tight text-foreground">
                    {item.q}
                  </h3>
                  <span
                    aria-hidden
                    className="mt-1 shrink-0 text-xl text-muted-foreground transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
                  {item.render()}
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
