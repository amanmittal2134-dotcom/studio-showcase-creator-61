export function Hero() {
  return (
    <section id="top" className="relative pt-36 pb-20 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Available for freelance · Dec 2025
        </div>

        <h1 className="mt-8 text-[clamp(2.75rem,8.5vw,8rem)] leading-[0.95] font-medium tracking-[-0.04em]">
          <span className="block">Research-driven.</span>
          <span className="flex items-center gap-[0.25em] flex-wrap">
            <span>Design-focused.</span>
            <span
              aria-hidden
              className="inline-grid grid-cols-3 gap-[6px] shrink-0"
              style={{ width: "clamp(48px,7vw,96px)" }}
            >
              {Array.from({ length: 9 }).map((_, i) => {
                const accent = [2, 5].includes(i);
                const filled = [0, 3, 6, 7, 8].includes(i);
                return (
                  <span
                    key={i}
                    className={`aspect-square rounded-full ${
                      accent ? "bg-accent" : filled ? "bg-foreground" : "border border-foreground/30"
                    }`}
                  />
                );
              })}
            </span>
          </span>
        </h1>


        <p className="mt-8 max-w-xl text-lg text-muted-foreground text-balance">
          I'm <span className="text-foreground font-medium">Aman Mittal</span>, a UI/UX designer
          crafting end-to-end products across real estate, logistics, fintech and SaaS — from
          research to scalable design systems.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="group inline-flex items-center gap-3 rounded-full bg-foreground py-3 pl-6 pr-3 text-sm font-medium text-background"
          >
            View selected work
            <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-accent-foreground transition-transform group-hover:translate-x-0.5">
              ↓
            </span>
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-secondary transition-colors"
          >
            Download CV
          </a>
          <a
            href="https://www.behance.net/amanmittal17"
            target="_blank"
            rel="noreferrer"
            className="px-3 py-3 text-sm text-muted-foreground hover:text-foreground"
          >
            Behance ↗
          </a>
        </div>

        <dl className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border pt-10">
          {[
            ["11+", "Case studies"],
            ["40+", "Screens shipped"],
            ["1.5y", "Industry XP"],
            ["731", "Behance views"],
          ].map(([n, l]) => (
            <div key={l}>
              <dt className="font-display text-4xl md:text-5xl font-medium tracking-tight">{n}</dt>
              <dd className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
