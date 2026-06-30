export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="px-6 pb-10">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-foreground text-background px-8 md:px-14 py-14 md:py-20">
        <div aria-hidden className="pointer-events-none absolute -top-32 -left-24 h-80 w-80 rounded-full bg-accent/30 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute top-1/3 right-1/4 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-accent/25 blur-3xl" />

        <div className="relative grid gap-6 md:grid-cols-12">
          <div className="md:col-span-5 rounded-2xl p-7 md:p-8 border border-background/10 bg-background/5 backdrop-blur-xl">
            <div className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
              aman<span className="text-accent">uxui</span>
            </div>
            <p className="mt-6 max-w-sm text-background/70 text-base leading-relaxed">
              Independent product designer for SaaS, fintech and mobile teams.
            </p>
          </div>

          <div className="md:col-span-3 rounded-2xl p-7 md:p-8 border border-background/10 bg-background/5 backdrop-blur-xl">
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

          <div className="md:col-span-2 rounded-2xl p-7 md:p-8 border border-background/10 bg-background/5 backdrop-blur-xl">
            <div className="text-xs uppercase tracking-[0.2em] text-background/75">Navigate</div>
            <ul className="mt-6 space-y-4 text-base">
              <li><a href="#work" className="hover:text-accent transition-colors">Work</a></li>
              <li><a href="#process" className="hover:text-accent transition-colors">Process</a></li>
              <li><a href="#about" className="hover:text-accent transition-colors">About</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 rounded-2xl p-7 md:p-8 border border-background/10 bg-background/5 backdrop-blur-xl">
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

        <div className="relative mt-10 rounded-2xl px-6 md:px-8 py-5 border border-background/10 bg-background/5 backdrop-blur-xl flex flex-wrap items-center justify-between gap-4 text-sm text-background/65">
          <div>© {year} amanuxui — Product Design Portfolio of Aman Mittal</div>
          <div>Meerut · Available worldwide</div>
        </div>
      </div>
    </footer>
  );
}
