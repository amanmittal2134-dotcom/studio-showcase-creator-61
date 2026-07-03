/**
 * SEO-focused intro block.
 *
 * Sits between the hero and the About section on the home page. Its job
 * is search-visibility rather than visual storytelling: an H2 carrying
 * the primary keyword ("UI/UX portfolio"), body copy naming the niches
 * and the designer's base + remote availability, and a short link grid
 * that gives crawlers a direct, keyword-rich path into `/work` (the
 * case-study index + three flagship case studies) and `/blog` (three
 * flagship posts). Every anchor uses TanStack's `<Link>` so preloading
 * + SPA nav still work — no `<a href>` interpolation.
 *
 * Keep this block above the fold on tall viewports; search snippets
 * often pull from the first ~200 words after the H1.
 */
import { Link } from "@tanstack/react-router";

const WORK_LINKS = [
  { to: "/work", label: "All case studies", desc: "Fifteen shipped projects across product, web and mobile." },
  { to: "/work/propease", label: "Propease — real-estate app", desc: "Seventy-screen MVP covering buyers, renters, owners and agents." },
  { to: "/work/orderuk", label: "OrderUK — food delivery", desc: "Ordering and courier ops for a delivery service that had outgrown its old app." },
  { to: "/work/fastpay", label: "Fastpay — fintech", desc: "A consumer wallet with the kind of guardrails a regulator would nod at." },
] as const;

const BLOG_LINKS = [
  { to: "/blog", label: "Design writing", desc: "Short pieces on portfolios, case studies and design systems." },
  { to: "/blog/how-to-write-ui-ux-case-study", label: "How to write a UI/UX case study", desc: "The structure I use — the one recruiters actually finish." },
  { to: "/blog/ux-case-study-template", label: "UX case study template", desc: "The exact outline behind every /work page here. Free Figma file." },
  { to: "/blog/figma-design-system-guide", label: "Figma design system guide", desc: "Tokens, components, handoff — one file, no drama." },
] as const;

export function SeoIntro() {
  return (
    <section
      id="ux-portfolio"
      aria-labelledby="ux-portfolio-heading"
      className="px-6 py-20 lg:py-28 border-y border-border/60"
    >
      <div className="mx-auto max-w-[1200px] grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            UI/UX Portfolio · Meerut, India · Remote worldwide
          </p>
          <h2
            id="ux-portfolio-heading"
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.05] text-balance"
          >
            A UI/UX product designer's portfolio — case studies, process, and things I've written along the way.
          </h2>
          <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
            I'm <strong className="text-foreground font-medium">Aman Mittal</strong>. I design
            products out of Meerut, India for teams pretty much anywhere. On this site
            you'll find{" "}
            <Link to="/work" className="underline decoration-accent underline-offset-4 hover:text-foreground">
              15 case studies
            </Link>{" "}
            from real estate, food delivery, fintech, SaaS, healthcare and hospitality
            projects — plus a{" "}
            <Link to="/blog" className="underline decoration-accent underline-offset-4 hover:text-foreground">
              small design blog
            </Link>{" "}
            with the templates and shortcuts I wish I'd had when I started.
          </p>
        </div>

        <div className="lg:col-span-7 grid gap-8 sm:grid-cols-2">
          <div>
            <div className="text-xs font-bold tracking-[0.25em] uppercase text-muted-foreground mb-4">
              Case studies
            </div>
            <ul className="space-y-4">
              {WORK_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="group block rounded-xl border border-border/60 p-4 hover:border-foreground/40 hover:bg-secondary/30 transition-colors"
                  >
                    <div className="text-sm font-medium group-hover:text-accent transition-colors">
                      {l.label} <span aria-hidden>→</span>
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground leading-relaxed">
                      {l.desc}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs font-bold tracking-[0.25em] uppercase text-muted-foreground mb-4">
              Design blog
            </div>
            <ul className="space-y-4">
              {BLOG_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="group block rounded-xl border border-border/60 p-4 hover:border-foreground/40 hover:bg-secondary/30 transition-colors"
                  >
                    <div className="text-sm font-medium group-hover:text-accent transition-colors">
                      {l.label} <span aria-hidden>→</span>
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground leading-relaxed">
                      {l.desc}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
