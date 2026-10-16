/**
 * Fixed top navigation.
 *
 * - Renders in-page anchor links on the home route and cross-route Links
 *   (with hash targets) everywhere else.
 * - Uses an IntersectionObserver to highlight the section closest to the
 *   viewport top as the user scrolls.
 * - Exposes a resume-download CTA and a "Start a project" contact CTA,
 *   plus the light/dark theme toggle.
 */
import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ThemeToggle } from "./ThemeToggle";
import { trackResumeDownload } from "@/lib/track-resume";
import { useResumeUrl } from "@/lib/use-resume-url";



const links = [
  { label: "About", href: "#about", id: "about" },
  { label: "Process", href: "#process", id: "process" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Work", href: "/work", id: "work", route: true as const },
];

export function Nav() {
  const [active, setActive] = useState<string>("");
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const { url: resumeUrl, filename: resumeFilename } = useResumeUrl();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);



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
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between gap-2 px-4 py-2 sm:px-6">
        <Link
          to="/"
          className="font-display font-bold tracking-tight text-[1.65rem] leading-none transition-opacity hover:opacity-80 sm:text-3xl"
          aria-label="amanuxui, Aman Mittal, UI/UX Designer"
        >
          <span className="text-foreground">aman</span>
          <span style={{ color: "oklch(0.55 0.22 265)" }}>uxui</span>
        </Link>

        <ul className="hidden lg:flex items-center gap-0.5 whitespace-nowrap text-sm font-medium">
          {links.map((l) => {
            const isRouteLink = "route" in l && l.route;
            const isActive = !isRouteLink && isHome && active === l.id;
            const className = `relative whitespace-nowrap px-3 py-2 xl:px-4 transition-colors duration-200 hover:text-accent ${
              isActive ? "text-accent" : "text-foreground"
            }`;
            const underline = (
              <span
                className={`pointer-events-none absolute left-3 right-3 xl:left-4 xl:right-4 -bottom-0.5 h-px bg-accent origin-left transition-transform duration-300 ease-out ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
              />
            );
            return (
              <li key={l.href}>
                {isRouteLink ? (
                  <Link to={l.href} className={className}>
                    {l.label}
                    {underline}
                  </Link>
                ) : isHome ? (
                  <a
                    href={l.href}
                    aria-current={isActive ? "true" : undefined}
                    className={className}
                  >
                    {l.label}
                    {underline}
                  </a>
                ) : (
                  <Link to="/" hash={l.id} hashScrollIntoView className={className}>
                    {l.label}
                    {underline}
                  </Link>
                )}
              </li>
            );
          })}

          <li>
            <Link
              to="/blog"
              className="relative whitespace-nowrap px-3 py-2 xl:px-4 transition-colors duration-200 hover:text-accent text-foreground"
            >
              Blog
            </Link>
          </li>



        </ul>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <a
            href={resumeUrl}
            download={resumeFilename}
            onClick={() => trackResumeDownload("nav")}
            aria-label="Download CV"
            data-analytics="resume-download"
            data-analytics-location="nav"
            className="inline-flex h-9 items-center gap-2 rounded-full border border-border px-3 text-sm font-medium text-foreground transition-colors hover:border-foreground/50 lg:h-auto lg:px-4 lg:py-2"
          >
            <span className="hidden lg:inline">Download CV</span>
            <span aria-hidden>↓</span>
          </a>

          {isHome ? (
            <a
              href="#contact"
              className="hero-cta inline-flex items-center whitespace-nowrap rounded-full px-3 py-2 text-[11px] font-semibold text-accent-foreground shadow-lg shadow-accent/30 sm:px-6 sm:py-3 sm:text-sm"
              style={{ background: "var(--gradient-cta)" }}
            >
              <span className="sm:hidden">Start Project</span>
              <span className="hidden sm:inline">START A PROJECT</span>
            </a>
          ) : (
            <Link
              to="/"
              hash="contact"
              hashScrollIntoView
              className="hero-cta inline-flex items-center whitespace-nowrap rounded-full px-3 py-2 text-[11px] font-semibold text-accent-foreground shadow-lg shadow-accent/30 sm:px-6 sm:py-3 sm:text-sm"
              style={{ background: "var(--gradient-cta)" }}
            >
              <span className="sm:hidden">Start Project</span>
              <span className="hidden sm:inline">START A PROJECT</span>
            </Link>
          )}

        </div>
      </nav>
    </header>
  );
}
