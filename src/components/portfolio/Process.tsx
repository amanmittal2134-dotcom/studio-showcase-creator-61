/**
 * Design-process accordion — six steps from Discover to Deliver, each with
 * a rough duration, description, and deliverables. Uses the shadcn
 * Accordion primitive; the first step is expanded by default.
 */
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const steps = [
  {
    n: "01",
    w: "Week 1",
    t: "Discover",
    d: "I start by talking to the people who actually use the thing — plus a hard look at whoever's already solving this. The goal is to name the real problem before anyone opens Figma.",
    items: ["Research notes", "Competitive audit", "Stakeholder map"],
  },
  {
    n: "02",
    w: "Week 1–2",
    t: "Define",
    d: "Pile of notes turns into a one-line problem statement, a rough journey, and one or two personas we all agree on. If we can't say it in a sentence, we're not done here.",
    items: ["User journeys", "Personas", "Problem brief"],
  },
  {
    n: "03",
    w: "Week 2",
    t: "Ideate",
    d: "Cheap sketches and lo-fi flows. I make a lot, throw most out, and keep the two or three ideas that still feel right after a night's sleep.",
    items: ["Wireframes", "Flow diagrams", "Concept reviews"],
  },
  {
    n: "04",
    w: "Week 3–4",
    t: "Design",
    d: "Hi-fi screens in Figma sitting on top of tokens and components, so the tenth screen doesn't drift from the first. Accessibility isn't a pass at the end — it's baked in.",
    items: ["Hi-fi UI", "Design tokens", "Component library"],
  },
  {
    n: "05",
    w: "Week 4",
    t: "Prototype",
    d: "Clickable Figma prototypes I put in front of five real users. Watching someone stumble beats any opinion, mine included. I document what changed and why.",
    items: ["Clickable proto", "Usability sessions", "Iteration log"],
  },
  {
    n: "06",
    w: "Week 5+",
    t: "Deliver",
    d: "I stay in the Slack channel with engineering until the thing ships. Then I go back a few weeks later, look at how it's actually being used, and fix what's off.",
    items: ["Handoff specs", "QA reviews", "Post-launch audit"],
  },
];

export function Process() {
  return (
    <section id="process" className="px-6 py-28 bg-foreground text-background scroll-mt-24">
      <div className="mx-auto max-w-5xl">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-background/60">
          <span className="h-px w-8 bg-background/40" />
          Design Process
        </div>
        <div className="mt-6 grid md:grid-cols-12 gap-10 items-end">
          <h2 className="md:col-span-7 text-4xl md:text-6xl font-medium tracking-tight text-balance">
            How I actually get from brief to ship.
          </h2>
          <p className="md:col-span-5 text-background/60 text-base">
            Six steps I keep coming back to. It's not a religion — I bend it depending on the
            project — but this is roughly what a five-to-six-week engagement looks like.
            Tap any step to open it.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 border-y border-background/10"
        >
          <Accordion type="single" collapsible defaultValue="01" className="w-full">
            {steps.map((s) => (
              <AccordionItem
                key={s.n}
                value={s.n}
                className="border-b border-background/10 last:border-b-0"
              >
                <AccordionTrigger className="group py-6 hover:no-underline">
                  <div className="flex flex-1 items-center gap-6 text-left">
                    <span className="font-display text-sm tabular-nums text-background/75 transition-colors group-hover:text-accent">
                      {s.n}
                    </span>
                    <span className="font-display text-2xl md:text-3xl font-medium transition-transform duration-500 group-hover:translate-x-1">
                      {s.t}
                    </span>
                    <span className="ml-auto pr-4 text-[11px] uppercase tracking-[0.18em] text-background/75">
                      {s.w}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-8">
                  <div className="grid md:grid-cols-12 gap-8 pl-12">
                    <p className="md:col-span-7 text-base leading-relaxed text-background/80">
                      {s.d}
                    </p>
                    <ul className="md:col-span-5 flex flex-wrap content-start gap-2">
                      {s.items.map((it) => (
                        <li
                          key={it}
                          className="rounded-full border border-background/20 px-3 py-1 text-xs text-background/75 transition-all duration-200 hover:border-accent/60 hover:text-background hover:-translate-y-0.5"
                        >
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <p className="mt-10 text-sm text-background/75 text-center">
          I keep looping back — usability tests, dev conversations, live data — nothing ever
          really ends at "delivered".
        </p>
      </div>
    </section>
  );
}
