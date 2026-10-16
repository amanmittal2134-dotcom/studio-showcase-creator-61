import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { PageShell } from "@/components/layout/PageShell";
import {
  ClusterNav,
  CASE_STUDY_EXAMPLES_CLUSTER,
} from "@/components/blog/ClusterNav";
import { blogArticleHead } from "@/lib/seo";

const TITLE =
  "How to Write a UX Case Study: A Section-by-Section Guide (with Examples)";
const DESCRIPTION =
  "A reusable structure for UX case studies, problem, role, research, decisions, outcomes, with rules pulled from ten shipped examples on this site.";
const PUBLISHED = "2026-06-18";

export const Route = createFileRoute("/blog/ux-case-study-examples-guide")({
  head: () =>
    blogArticleHead({
      path: "/blog/ux-case-study-examples-guide",
      title: TITLE,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      section: "Portfolio",
      keywords: [
        "how to write a UX case study",
        "UX case study template",
        "UX case study structure",
        "portfolio case study guide",
      ],
    }),
  component: () => (
    <LoadGate>
      <GuidePage />
    </LoadGate>
  ),
});

type Section = {
  n: number;
  name: string;
  purpose: string;
  rule: string;
  example: { to: string; label: string; note: string };
};

const SECTIONS: Section[] = [
  {
    n: 1,
    name: "The one-line problem",
    purpose:
      "Give the reader the whole story in a single sentence before any screenshot appears.",
    rule:
      "Name the business problem, not the deliverable. If the sentence works without your name in it, it earns its place.",
    example: {
      to: "/work/aurora",
      label: "Aurora AI",
      note: "Opens with the positioning problem, not the redesign scope.",
    },
  },
  {
    n: 2,
    name: "Role, team, and constraints",
    purpose:
      "Set expectations for what the reader is about to credit you with.",
    rule:
      "List what you owned, what you shared, and what was fixed (timeline, stack, market). Vague roles kill trust faster than weak visuals.",
    example: {
      to: "/work/propease",
      label: "Propease",
      note: "Clear split between IA, component work, and engineering handoff.",
    },
  },
  {
    n: 3,
    name: "The research artefact that unlocked the design",
    purpose:
      "Show the one thing that made the rest of the case study inevitable.",
    rule:
      "Pick one artefact, a journey map, a funnel, a pricing matrix, and let it do the heavy lifting. Ten artefacts feel like a dump; one feels like a decision.",
    example: {
      to: "/work/propease",
      label: "Propease",
      note: "Role-based journey map reframes the whole IA discussion.",
    },
  },
  {
    n: 4,
    name: "Decisions, in the order the user meets them",
    purpose:
      "Walk the reader through the product the way a first-time user would.",
    rule:
      "Every screenshot carries a decision. If you can delete the caption without losing meaning, delete the screenshot too.",
    example: {
      to: "/work/orderuk",
      label: "Order.uk",
      note: "Cart-flow rebuild narrated screen-by-screen, in funnel order.",
    },
  },
  {
    n: 5,
    name: "Outcomes tied to the opening problem",
    purpose:
      "Close the loop the first sentence opened.",
    rule:
      "Repeat the problem statement, then answer it with numbers or before/after evidence. Traffic, activation, ticket volume, revenue, pick what the business actually cared about.",
    example: {
      to: "/work/aurora",
      label: "Aurora AI",
      note: "Pre/post screenshots sit next to the metric that moved.",
    },
  },
  {
    n: 6,
    name: "What you'd do next",
    purpose:
      "Signal taste and self-awareness without undermining the work.",
    rule:
      "Two or three lines. Name a risk the current design carries and the experiment you would run first if the project continued.",
    example: {
      to: "/work/fastpay",
      label: "Fastpay",
      note: "Ends on the next KYC test, not on a victory lap.",
    },
  },
];

function GuidePage() {
  return (
    <PageShell variant="blog">
      <article className="tap-44 px-6 pt-28 pb-24 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <span>←</span> All writing
          </Link>

          <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            Portfolio · Guide
          </div>
          <h1 className="mt-3 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-balance leading-[1.05]">
            How to write a UX case study, section by section.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
            Most portfolio case studies fail in the same places: no problem
            statement, too many artefacts, no outcome. This is the structure we
            use on every study under{" "}
            <Link
              to="/work"
              className="underline decoration-accent underline-offset-4 hover:text-foreground"
            >
              /work
            </Link>
            , with the rule that keeps each section honest and a live example
            you can open in a new tab.
          </p>

          <p className="mt-5 text-base text-muted-foreground leading-relaxed">
            If you would rather see the finished examples first, the companion
            piece{" "}
            <Link
              to="/blog/ux-case-study-examples"
              className="underline decoration-accent underline-offset-4 hover:text-foreground"
            >
              10 UX case study examples
            </Link>{" "}
            annotates ten shipped studies, and the{" "}
            <Link
              to="/work/gallery"
              className="underline decoration-accent underline-offset-4 hover:text-foreground"
            >
              case studies gallery
            </Link>{" "}
            lets you filter every /work page by industry or tag.
          </p>

          <ol className="mt-14 space-y-14">
            {SECTIONS.map((s) => (
              <li key={s.n} id={`section-${s.n}`} className="scroll-mt-28">
                <div className="flex items-baseline gap-4">
                  <span className="text-4xl md:text-5xl font-medium tracking-tight text-muted-foreground tabular-nums">
                    {String(s.n).padStart(2, "0")}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-foreground">
                    {s.name}
                  </h2>
                </div>

                <div className="mt-5 space-y-4 text-base md:text-lg leading-relaxed text-muted-foreground">
                  <p>
                    <strong className="text-foreground font-medium">
                      Why it&rsquo;s there , {" "}
                    </strong>
                    {s.purpose}
                  </p>
                  <p>
                    <strong className="text-foreground font-medium">
                      The rule , {" "}
                    </strong>
                    {s.rule}
                  </p>
                  <p className="rounded-xl border border-border/60 bg-muted/20 p-4 text-sm md:text-base">
                    <strong className="text-foreground font-medium">
                      See it live , {" "}
                    </strong>
                    <Link
                      to={s.example.to}
                      className="underline decoration-accent underline-offset-4 hover:text-foreground"
                    >
                      {s.example.label}
                    </Link>
                    . {s.example.note}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <ClusterNav
            current="/blog/ux-case-study-examples-guide"
            nodes={CASE_STUDY_EXAMPLES_CLUSTER}
          />
        </div>
      </article>
    </PageShell>
  );
}
