export function Contact() {
  return (
    <section id="contact" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-[2rem] bg-foreground text-background p-10 md:p-16 relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative">
            <div className="text-xs uppercase tracking-widest text-background/60">
              Let's build something
            </div>
            <h2 className="mt-6 text-5xl md:text-7xl font-medium tracking-tight text-balance">
              Have a product worth <span className="text-accent">designing?</span>
            </h2>
            <p className="mt-6 max-w-xl text-background/70 text-lg">
              Open for freelance and full-time UI/UX engagements. Quick replies, clear scope,
              design that ships.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a href="mailto:work@uxaman.space" className="m3-btn m3-filled-inverse">
                work@uxaman.space
                <span aria-hidden>→</span>
              </a>
              <a href="#" className="m3-btn m3-outlined-inverse">
                Download CV
              </a>
            </div>

            <div className="mt-14 grid sm:grid-cols-3 gap-6 pt-10 border-t border-background/10">
              {[
                { l: "LinkedIn", v: "aman-mittal", h: "https://www.linkedin.com/in/aman-mittal-30867a360/" },
                { l: "Behance", v: "@amanmittal17", h: "https://www.behance.net/amanmittal17" },
                { l: "Phone", v: "+91 70606 84462", h: "tel:+917060684462" },
              ].map((c) => (
                <a key={c.l} href={c.h} className="group block">
                  <div className="text-xs uppercase tracking-widest text-background/50">{c.l}</div>
                  <div className="mt-1 text-lg font-medium flex items-center gap-2">
                    {c.v}
                    <span className="text-background/40 group-hover:text-accent transition-colors">↗</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <div>© {new Date().getFullYear()} Aman Mittal. Designed in Figma, built with care.</div>
          <div>Meerut, India</div>
        </footer>
      </div>
    </section>
  );
}
