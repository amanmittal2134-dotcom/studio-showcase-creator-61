import { useEffect, useState } from "react";
import logo from "@/assets/amanux-logo.png.asset.json";
import { Link } from "@tanstack/react-router";

const links = [
  { label: "About", href: "#about", id: "about" },
  { label: "Process", href: "#process", id: "process" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Work", href: "#work", id: "work" },
];

export function Nav() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top that is intersecting.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/60">
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-2">
        <Link
          to="/"
          className="flex items-center font-display font-semibold tracking-tight text-lg transition-opacity hover:opacity-80"
        >
          <img
            src={logo.url}
            alt="Aman Mittal — UI/UX Designer portfolio"
            width={448}
            height={112}
            className="h-10 sm:h-12 w-auto object-contain"
          />
        </Link>

        <ul className="hidden md:flex items-center gap-1 text-sm font-medium">
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative px-4 py-2 transition-colors duration-200 hover:text-accent ${
                    isActive ? "text-accent" : "text-foreground"
                  }`}
                >
                  {l.label}
                  <span
                    className={`pointer-events-none absolute left-4 right-4 -bottom-0.5 h-px bg-accent origin-left transition-transform duration-300 ease-out ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href="#contact"
          className="hero-cta inline-flex items-center rounded-full px-6 py-3 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/30"
          style={{ background: "var(--gradient-cta)" }}
        >
          START A PROJECT
        </a>
      </nav>
    </header>
  );
}
