import logo from "@/assets/brand/logo-minimal.png";
import { Link } from "@tanstack/react-router";

export function Nav() {
  const links = [
    { label: "About", href: "#about" },
    { label: "Process", href: "#process" },
    { label: "Experience", href: "#experience" },
    { label: "Work", href: "#work" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/60">
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-2">
        <Link to="/" className="flex items-center font-display font-semibold tracking-tight text-lg">
          <img src={logo} alt="Aman Mittal — UI/UX Designer portfolio" width={448} height={112} className="h-14 w-auto object-contain" />
        </Link>


        <ul className="hidden md:flex items-center gap-1 text-sm font-medium">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="px-4 py-2 hover:text-accent transition-colors">{l.label}</a>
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
