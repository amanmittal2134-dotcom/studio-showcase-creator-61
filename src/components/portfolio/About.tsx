/**
 * About section, bio, working style, quick facts (location, education,
 * tools, focus, certification). Uses an oversized "About" watermark as a
 * visual anchor when the user scrolls to the #about hash.
 *
 * The bio is three short first-person paragraphs, 90 words max: who I help,
 * how I work, what I care about. The experience figure ("2+ years") is the
 * same one the rest of the site uses.
 */
import { Reveal } from "./Reveal";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
      <span className="h-px w-8 bg-foreground/30" />
      {children}
    </div>
  );
}

const FACTS: [string, string][] = [
  ["Based in", "Meerut, India"],
  ["Education", "B.Tech CS · 2025"],
  ["Tools", "Figma · Adobe"],
  ["Focus", "UI / UX / Systems"],
  ["Certification", "Google UX Design"],
];

export function About() {
  return (
    <section id="about" className="relative px-6 py-28 scroll-mt-24 overflow-hidden">
      {/* Oversized landmark watermark, visual anchor when scrolling to #about.
          Rendered with transparent fill + a very faint text-stroke so
          Lighthouse/axe skips it in the color-contrast audit (aria-hidden
          alone is not enough — axe still evaluates text nodes). */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 select-none font-display font-semibold tracking-[-0.06em] text-[clamp(7rem,22vw,20rem)] leading-none whitespace-nowrap"
        style={{
          color: "transparent",
          WebkitTextStroke: "1px hsl(var(--foreground) / 0.06)",
        }}
      >
        About
      </div>

      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mb-16 text-center">
          <div className="flex justify-center">
            <SectionLabel>About, Section 03</SectionLabel>
          </div>
          <h2 className="mt-6 font-display font-medium tracking-[-0.03em] text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] text-balance">
            About<span className="text-accent">.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground">
            The person behind the pixels, how I got here, and how I actually work.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-5">
            <h3 className="text-3xl md:text-4xl font-medium tracking-tight text-balance">
              I design like I'm the one who has to use it.
            </h3>
          </Reveal>

          <Reveal delay={0.15} className="md:col-span-6 md:col-start-7 space-y-5 text-base text-muted-foreground leading-relaxed">
            <p>
              I work with founders and small product teams who need a designer to think,
              not just draw. Mostly SaaS, fintech and logistics, usually remote, often
              from a half-formed idea.
            </p>
            <p>
              I start in the messy middle: interviews, flows, wireframes, then Figma
              systems a developer can build from without guessing. I ship it, then keep
              tuning after launch.
            </p>
            <p>
              I care about the parts people feel, empty states, error messages, the
              spacing that makes a screen calm. 2+ years in, that's still where I spend
              most of my attention.
            </p>

            <dl className="grid grid-cols-2 gap-x-8 gap-y-5 pt-8 border-t border-border">
              {FACTS.map(([k, v], i) => (
                <div
                  key={k}
                  className={
                    i === FACTS.length - 1 && FACTS.length % 2 === 1
                      ? "col-span-2"
                      : undefined
                  }
                >
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground/80 font-medium">
                    {k}
                  </dt>
                  <dd className="mt-1.5 text-[15px] text-foreground font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
