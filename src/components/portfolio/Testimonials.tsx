const quotes = [
  {
    q: "Aman owned the design end-to-end and shipped a polished product faster than we expected. His Figma library cut our handoff time dramatically.",
    name: "Product Lead",
    role: "UpGlocal · Propease",
  },
  {
    q: "Calm under pressure and obsessive about consistency. Our driver app went from messy flows to something the team is genuinely proud of.",
    name: "Engineering Manager",
    role: "Airship Send",
  },
  {
    q: "Strong sense of hierarchy and typography. Aman thinks about the user before the pixels — exactly what we needed.",
    name: "Founder",
    role: "Freelance client",
  },
];

export function Testimonials() {
  return (
    <section className="px-6 py-28 bg-secondary/60">
      <div className="mx-auto max-w-6xl">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
          <span className="h-px w-8 bg-foreground/30" />
          Kind Words
        </div>
        <h2 className="mt-6 text-4xl md:text-6xl font-medium tracking-tight">
          What collaborators say.
        </h2>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {quotes.map((t) => (
            <figure key={t.name + t.role} className="rounded-3xl bg-background border border-border p-8 flex flex-col gap-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg hover:border-foreground/20">
              <span className="text-5xl leading-none text-accent font-display">"</span>
              <blockquote className="text-lg leading-relaxed text-foreground/90">
                {t.q}
              </blockquote>
              <figcaption className="mt-auto pt-6 border-t border-border">
                <div className="font-medium">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
