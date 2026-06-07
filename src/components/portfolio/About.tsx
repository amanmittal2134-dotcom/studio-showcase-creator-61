import { Reveal } from "./Reveal";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
      <span className="h-px w-8 bg-foreground/30" />
      {children}
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="px-6 py-28">
      <div className="mx-auto max-w-6xl grid md:grid-cols-12 gap-12">
        <Reveal className="md:col-span-4">
          <SectionLabel>About</SectionLabel>
          <h2 className="mt-6 text-4xl md:text-5xl font-medium tracking-tight text-balance">
            Research-driven design with a human pulse.
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="md:col-span-7 md:col-start-6 space-y-6 text-lg text-muted-foreground">
          <p>
            I'm a UI/UX designer with 1+ year of professional experience designing end-to-end
            digital products across real estate, logistics and SaaS. I love translating user
            research into high-fidelity prototypes and scalable design systems.
          </p>
          <p>
            I've owned the full design lifecycle — from discovery and wireframing to developer
            handoff — collaborating closely with cross-functional teams to deliver intuitive,
            accessible and visually consistent experiences.
          </p>

          <dl className="grid grid-cols-2 gap-x-8 gap-y-6 pt-8 border-t border-border text-sm">
            {[
              ["Based in", "Meerut, India"],
              ["Education", "B.Tech CS · 2025"],
              ["Tools", "Figma · Adobe"],
              ["Focus", "UI / UX / Systems"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="mt-1 text-foreground font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
