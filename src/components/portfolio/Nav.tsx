export function Nav() {
  const links = [
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
  ];
  return (
    <header className="fixed top-4 left-1/2 z-50 -translate-x-1/2 w-[min(96%,1100px)]">
      <nav className="flex items-center justify-between rounded-full border border-border bg-background/80 px-3 py-2 pl-6 backdrop-blur-md shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)]">
        <a href="#top" className="flex items-center gap-2 font-display font-semibold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-foreground text-background text-xs">A</span>
          aman.
        </a>
        <ul className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-foreground transition-colors">{l.label}</a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="group inline-flex items-center gap-2 rounded-full bg-foreground py-2 pl-5 pr-2 text-sm font-medium text-background"
        >
          Contact
          <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-accent-foreground transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </a>
      </nav>
    </header>
  );
}
