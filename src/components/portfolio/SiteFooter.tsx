export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="px-6 pb-10">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-foreground text-background px-8 md:px-14 py-14 md:py-20">
        <div aria-hidden className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-accent/40 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-accent/30 blur-3xl" />
        <div className="glass-strong relative rounded-[1.5rem] px-6 md:px-10 py-10 md:py-14 text-background">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
              aman<span className="text-accent">uxui</span>
            </div>
            <p className="mt-6 max-w-sm text-background/60 text-base leading-relaxed">
              Independent product designer for SaaS, fintech and mobile teams.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-[0.2em] text-background/75">Contact</div>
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

          <div className="md:col-span-2">
            <div className="text-xs uppercase tracking-[0.2em] text-background/75">Navigate</div>
            <ul className="mt-6 space-y-4 text-base">
              <li><a href="#work" className="hover:text-accent transition-colors">Work</a></li>
              <li><a href="#process" className="hover:text-accent transition-colors">Process</a></li>
              <li><a href="#about" className="hover:text-accent transition-colors">About</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-xs uppercase tracking-[0.2em] text-background/75">Elsewhere</div>
            <ul className="mt-6 space-y-4 text-base">
              <li>
                <a href="https://www.linkedin.com/in/aman-mittal-30867a360/" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://www.behance.net/amanmittal17" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">
                  Behance
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/amanuxui" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-background/10 flex flex-wrap items-center justify-between gap-4 text-sm text-background/55">
          <div>© {year} amanuxui — Product Design Portfolio of Aman Mittal</div>
          <div>Meerut · Available worldwide</div>
        </div>
        </div>
      </div>
    </footer>
  );
}
