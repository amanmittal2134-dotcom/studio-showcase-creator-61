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
    d: "Stakeholder interviews, competitive audits, and primary research to frame the real problem before pixels.",
    items: ["Research notes", "Competitive audit", "Stakeholder map"],
  },
  {
    n: "02",
    w: "Week 1–2",
    t: "Define",
    d: "Synthesize insights into journey maps, personas, and a single sharp problem statement everyone aligns on.",
    items: ["User journeys", "Personas", "Problem brief"],
  },
  {
    n: "03",
    w: "Week 2",
    t: "Ideate",
    d: "Sketches, lo-fi flows, and rapid concepts — explore broadly, kill bad ideas early, double down on the best.",
    items: ["Wireframes", "Flow diagrams", "Concept reviews"],
  },
  {
    n: "04",
    w: "Week 3–4",
    t: "Design",
    d: "Hi-fi screens in Figma grounded in a scalable design system, accessibility, and crisp visual hierarchy.",
    items: ["Hi-fi UI", "Design tokens", "Component library"],
  },
  {
    n: "05",
    w: "Week 4",
    t: "Prototype",
    d: "Interactive prototypes for usability testing and stakeholder alignment — validate before engineers touch it.",
    items: ["Clickable proto", "Usability sessions", "Iteration log"],
  },
  {
    n: "06",
    w: "Week 5+",
    t: "Deliver",
    d: "Dev-ready specs, tokens, and close collaboration with engineering through ship — then measure & refine.",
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
            From discovery to delivery.
          </h2>
          <p className="md:col-span-5 text-background/60 text-base">
            A flexible six-step framework I follow to turn ambiguous problems into focused,
            shipped products. Tap any step to expand.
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
          Iterative loops at every step — research never really stops.
        </p>
      </div>
    </section>
  );
}
