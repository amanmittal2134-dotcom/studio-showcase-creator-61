import { motion } from "framer-motion";

const steps = [
  { n: "01", w: "Week 1", t: "Discover", d: "Stakeholder interviews, competitive audits, and primary research to frame the real problem before pixels.", items: ["Research notes", "Competitive audit", "Stakeholder map"] },
  { n: "02", w: "Week 1–2", t: "Define", d: "Synthesize insights into journey maps, personas, and a single sharp problem statement everyone aligns on.", items: ["User journeys", "Personas", "Problem brief"] },
  { n: "03", w: "Week 2", t: "Ideate", d: "Sketches, lo-fi flows, and rapid concepts — explore broadly, kill bad ideas early, double down on the best.", items: ["Wireframes", "Flow diagrams", "Concept reviews"] },
  { n: "04", w: "Week 3–4", t: "Design", d: "Hi-fi screens in Figma grounded in a scalable design system, accessibility, and crisp visual hierarchy.", items: ["Hi-fi UI", "Design tokens", "Component library"] },
  { n: "05", w: "Week 4", t: "Prototype", d: "Interactive prototypes for usability testing and stakeholder alignment — validate before engineers touch it.", items: ["Clickable proto", "Usability sessions", "Iteration log"] },
  { n: "06", w: "Week 5+", t: "Deliver", d: "Dev-ready specs, tokens, and close collaboration with engineering through ship — then measure & refine.", items: ["Handoff specs", "QA reviews", "Post-launch audit"] },
];

export function Process() {
  return (
    <section id="process" className="px-6 py-28 bg-foreground text-background">
      <div className="mx-auto max-w-6xl">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-background/60">
          <span className="h-px w-8 bg-background/40" />
          Design Process
        </div>
        <div className="mt-6 grid md:grid-cols-12 gap-10 items-end">
          <h2 className="md:col-span-7 text-4xl md:text-6xl font-medium tracking-tight text-balance">
            From discovery to delivery.
          </h2>
          <p className="md:col-span-5 text-background/60 text-lg">
            A flexible six-step framework I follow to turn ambiguous problems into focused,
            shipped products.
          </p>
        </div>

        <motion.ol
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-background/10 border border-background/10 rounded-3xl overflow-hidden"
        >
          {steps.map((s) => (
            <motion.li
              key={s.n}
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }}
              whileHover={{ y: -4 }}
              className="group relative bg-foreground p-8 flex flex-col gap-4 transition-colors duration-500 hover:bg-background/[0.03] cursor-default overflow-hidden"
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out origin-left" />
              <span className="pointer-events-none absolute -inset-px bg-gradient-to-br from-accent/0 via-accent/0 to-accent/[0.06] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative flex items-center justify-between text-xs uppercase tracking-widest text-background/50 group-hover:text-background/80 transition-colors duration-300">
                <span>Step {s.n}</span>
                <span>{s.w}</span>
              </div>
              <h3 className="relative text-3xl font-medium flex items-baseline gap-3 transition-transform duration-500 group-hover:translate-x-1">
                {s.t}
                <span className="h-2 w-2 rounded-full bg-accent transition-all duration-500 group-hover:scale-150 group-hover:shadow-[0_0_12px_2px_hsl(var(--accent)/0.6)]" />
              </h3>
              <p className="relative text-background/70 text-sm leading-relaxed group-hover:text-background/90 transition-colors duration-300">{s.d}</p>
              <ul className="relative mt-auto pt-4 flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <li key={it} className="rounded-full border border-background/15 px-3 py-1 text-xs text-background/70 transition-all duration-300 hover:border-accent/60 hover:text-background hover:-translate-y-0.5">
                    {it}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </motion.ol>

        <p className="mt-10 text-sm text-background/50 text-center">
          Iterative loops at every step — research never really stops.
        </p>
      </div>
    </section>
  );
}
