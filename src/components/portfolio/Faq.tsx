/**
 * FAQ section for the home page.
 *
 * Client-facing questions: cost, timeline, preparation, timezone, revisions
 * and handoff. Every answer is plain text under 40 words so it can be read
 * in one glance and reused verbatim in the structured data.
 *
 * Uses native `<details>/<summary>` for accessibility and zero-JS
 * expand/collapse. The parent route (`/`) emits a matching `FAQPage`
 * JSON-LD block from `FAQ_ITEMS`, so these Q&As stay eligible for rich
 * results in Google.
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
    q: "How much does a project cost?",
    a: "Every project is quoted after a call, because price follows scope rather than a page count. Tell me what you're building and I'll send a fixed fee broken into milestones, so nothing grows mid-project.",
    render: () => (
      <>
        Every project is quoted after a call, because price follows scope rather than a
        page count.{" "}
        <Link
          to="/"
          hash="contact"
          className="underline decoration-accent underline-offset-4 hover:text-foreground"
        >
          Tell me what you're building
        </Link>{" "}
        and I'll send a fixed fee broken into milestones, so nothing grows mid-project.
      </>
    ),
  },
  {
    q: "How long does a typical project take?",
    a: "Most projects run three to four weeks from kickoff to handoff. A single flow or landing page lands sooner; research-heavy work runs longer, and I'll say so before we start.",
    render: () => (
      <>
        Most projects run three to four weeks from kickoff to handoff. A single flow or
        landing page lands sooner; research-heavy work runs longer, and I'll say so before
        we start.
      </>
    ),
  },
  {
    q: "What do I need to prepare before we start?",
    a: "Access to the product or any existing design, the goal in one sentence, and who signs off. A rough Figma file or a napkin sketch is fine, I'd rather see the mess than guess.",
    render: () => (
      <>
        Access to the product or any existing design, the goal in one sentence, and who
        signs off. A rough Figma file or a napkin sketch is fine, I'd rather see the mess
        than guess.
      </>
    ),
  },
  {
    q: "Do you work with my timezone?",
    a: "I'm based in Meerut, India (IST, UTC+5:30), and I work remotely with teams worldwide. We'll pick a call slot that suits you; the rest moves as written updates you can read any hour.",
    render: () => (
      <>
        I'm based in Meerut, India (IST, UTC+5:30), and I work remotely with teams
        worldwide. We'll pick a call slot that suits you; the rest moves as written updates
        you can read any hour.
      </>
    ),
  },
  {
    q: "How many revisions are included?",
    a: "Two rounds per milestone. You review, I adjust, we lock it and move on. If the brief changes later, that becomes a new milestone rather than an open-ended loop.",
    render: () => (
      <>
        Two rounds per milestone. You review, I adjust, we lock it and move on. If the
        brief changes later, that becomes a new milestone rather than an open-ended loop.
      </>
    ),
  },
  {
    q: "What do I receive at handoff?",
    a: "The Figma source file, yours to keep and edit, with layers named and screens organized so your developer isn't guessing. Happy to walk your team through it if that helps.",
    render: () => (
      <>
        The Figma source file, yours to keep and edit, with layers named and screens
        organized so your developer isn't guessing. Happy to{" "}
        <Link
          to="/blog/designer-developer-handoff"
          className="underline decoration-accent underline-offset-4 hover:text-foreground"
        >
          walk your team through it
        </Link>{" "}
        if that helps.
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
          What working together actually looks like.
        </h2>
        <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
          The six questions product teams ask me before we start. Short answers, no
          surprises once the work is underway.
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
