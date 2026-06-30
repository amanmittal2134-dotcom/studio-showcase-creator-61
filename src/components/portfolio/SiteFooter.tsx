export function SiteFooter() {
  const year = new Date().getFullYear();

  const pane =
    "relative rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-2xl backdrop-saturate-150 " +
    "shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(255,255,255,0.05),0_24px_60px_-30px_rgba(0,0,0,0.6)] " +
    "before:pointer-events-none before:absolute before:inset-x-6 before:top-0 before:h-px " +
    "before:bg-gradient-to-r before:from-transparent before:via-white/60 before:to-transparent";

  return (
    <footer className="px-6 pb-10">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-foreground text-background px-6 md:px-12 py-14 md:py-20">
        {/* Ambient color so the glass has something to refract */}
        <div aria-hidden className="pointer-events-none absolute -top-40 -left-32 h-[420px] w-[420px] rounded-full bg-accent/40 blur-[120px]" />
        <div aria-hidden className="pointer-events-none absolute top-1/4 left-1/2 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-fuchsia-500/25 blur-[120px]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-40 -right-24 h-[460px] w-[460px] rounded-full bg-sky-400/30 blur-[130px]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay [background-image:radial-gradient(rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:3px_3px]" />

        <div className="relative grid gap-5 md:grid-cols-12">
          <div className={`${pane} md:col-span-5 p-7 md:p-9`}>
            <div className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
              aman<span className="text-accent">uxui</span>
            </div>
            <p className="mt-6 max-w-sm text-background/75 text-base leading-relaxed">
              Independent product designer for SaaS, fintech and mobile teams.
            </p>
          </div>

          <div className={`${pane} md:col-span-3 p-7 md:p-9`}>
            <div className="text-xs uppercase tracking-[0.2em] text-background/70">Contact</div>
            <ul className="mt-6 space-y-4 text-base">
              <li>
                <a href="mailto:work@uxaman.space" className="hover:text-accent transition-colors">
                  work@uxaman.space
                </a>
              </li>
              <li>
                <a href="tel:+917060684462" className="hover:text-accent transition-colors">
                  +91 70606 84462
                </a>
              </li>
            </ul>
          </div>

          <div className={`${pane} md:col-span-2 p-7 md:p-9`}>
            <div className="text-xs uppercase tracking-[0.2em] text-background/70">Navigate</div>
            <ul className="mt-6 space-y-4 text-base">
              <li><a href="#work" className="hover:text-accent transition-colors">Work</a></li>
              <li><a href="#process" className="hover:text-accent transition-colors">Process</a></li>
              <li><a href="#about" className="hover:text-accent transition-colors">About</a></li>
            </ul>
          </div>

          <div className={`${pane} md:col-span-2 p-7 md:p-9`}>
            <div className="text-xs uppercase tracking-[0.2em] text-background/70">Elsewhere</div>
            <ul className="mt-6 space-y-4 text-base">
              <li><a href="https://www.linkedin.com/in/aman-mittal-30867a360/" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">LinkedIn</a></li>
              <li><a href="https://www.behance.net/amanmittal17" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">Behance</a></li>
              <li><a href="https://www.instagram.com/amanuxui" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">Instagram</a></li>
            </ul>
          </div>
        </div>

        <div className={`${pane} relative mt-6 px-6 md:px-8 py-5 flex flex-wrap items-center justify-between gap-4 text-sm text-background/70`}>
          <div>© {year} amanuxui — Product Design Portfolio of Aman Mittal</div>
          <div>Meerut · Available worldwide</div>
        </div>
      </div>
    </footer>
  );
}
