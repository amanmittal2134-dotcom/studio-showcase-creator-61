import logo from "@/assets/brand/logo.png";

export function Nav() {
  const links = [
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
  ];
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/60">
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-display font-semibold tracking-tight text-lg">
          <img src={logo} alt="Aman Mittal" width={36} height={36} className="h-9 w-9 object-contain" />
          <span className="leading-none">
            aman<span className="block text-[10px] font-normal text-muted-foreground">.design</span>
          </span>
        </a>


        <ul className="hidden md:flex items-center gap-1 text-sm font-medium">
          {links.map((l, i) => (
            <li key={l.href} className="flex items-center gap-1">
              <a href={l.href} className="px-4 py-2 hover:text-accent transition-colors">{l.label}</a>
              {i < links.length - 1 && <span className="text-border">/</span>}
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hero-cta inline-flex items-center rounded-full px-6 py-3 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5"
          style={{ background: "var(--gradient-cta)" }}
        >
          INQUIRY NOW
        </a>
      </nav>
    </header>
  );
}
