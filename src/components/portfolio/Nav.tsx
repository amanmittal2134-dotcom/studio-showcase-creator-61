/**
 * Fixed top navigation.
 *
 * - "Skip to content" link is the first focusable element; it focuses the
 *   first sibling rendered after the header (the page content).
 * - Inline links from 768px (md) up; below that a hamburger opens a
 *   full-height slide-in panel with a focus trap, Esc to close and focus
 *   restore to the toggle.
 * - "Start a project" is the only filled button; "Download CV" is a text link.
 */
import { useEffect, useRef, useState, type MouseEvent } from "react";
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

const focusRing =
  "rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function Nav() {
  const [active, setActive] = useState<string>("");
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const { url: resumeUrl, filename: resumeFilename } = useResumeUrl();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Focus trap, Esc to close, scroll lock, focus restore.
  useEffect(() => {
    if (!menuOpen) return;
    const panel = panelRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const getFocusable = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [],
      );
    getFocusable()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const items = getFocusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = prevOverflow;
      toggleRef.current?.focus();
    };
  }, [menuOpen]);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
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

  const skipToContent = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = headerRef.current?.nextElementSibling as HTMLElement | null;
    if (!target) return;
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start" });
  };

  const close = () => setMenuOpen(false);

  const renderLink = (
    l: (typeof links)[number],
    className: string,
    extra?: { onClick?: () => void; isActive?: boolean; underline?: React.ReactNode },
  ) => {
    const isRouteLink = "route" in l && l.route;
    if (isRouteLink)
      return (
        <Link to={l.href} className={className} onClick={extra?.onClick}>
          {l.label}
          {extra?.underline}
        </Link>
      );
    if (isHome)
      return (
        <a
          href={l.href}
          aria-current={extra?.isActive ? "true" : undefined}
          className={className}
          onClick={extra?.onClick}
        >
          {l.label}
          {extra?.underline}
        </a>
      );
    return (
      <Link to="/" hash={l.id} hashScrollIntoView className={className} onClick={extra?.onClick}>
        {l.label}
        {extra?.underline}
      </Link>
    );
  };

  const ctaClass = `hero-cta inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-4 text-xs leading-none font-semibold text-accent-foreground sm:px-6 sm:text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:rounded-full`;
  const ctaInner = (
    <>
      <span className="min-[360px]:hidden">Contact</span>
      <span className="hidden min-[360px]:inline sm:hidden">Start a project</span>
      <span className="hidden sm:inline">START A PROJECT</span>
    </>
  );

  const panelItem = `block px-2 py-4 text-lg font-medium text-foreground transition-colors hover:text-accent ${focusRing}`;

  return (
    <>
      <a
        href="#content"
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
      >
        Skip to content
      </a>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/60"
      >
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-[1400px] items-center justify-between gap-2 px-4 py-2 sm:px-6"
        >
          <Link
            to="/"
            className={`tap-44 font-display font-bold tracking-tight text-[1.65rem] leading-none transition-opacity hover:opacity-80 sm:text-3xl ${focusRing}`}
            aria-label="amanuxui, Aman Mittal, UI/UX Designer"
          >
            <span className="text-foreground">aman</span>
            <span style={{ color: "oklch(0.55 0.22 265)" }}>uxui</span>
          </Link>

          <ul className="hidden md:flex items-center gap-0.5 whitespace-nowrap text-sm font-medium">
            {links.map((l) => {
              const isRouteLink = "route" in l && l.route;
              const isActive = !isRouteLink && isHome && active === l.id;
              const className = `relative whitespace-nowrap px-2.5 py-2 lg:px-3 xl:px-4 transition-colors duration-200 hover:text-accent ${focusRing} ${
                isActive ? "text-accent" : "text-foreground"
              }`;
              const underline = (
                <span
                  className={`pointer-events-none absolute left-2.5 right-2.5 lg:left-3 lg:right-3 xl:left-4 xl:right-4 -bottom-0.5 h-px bg-accent origin-left transition-transform duration-300 ease-out ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              );
              return <li key={l.href}>{renderLink(l, className, { isActive, underline })}</li>;
            })}
            <li>
              <Link
                to="/blog"
                className={`relative whitespace-nowrap px-2.5 py-2 lg:px-3 xl:px-4 transition-colors duration-200 hover:text-accent text-foreground ${focusRing}`}
              >
                Blog
              </Link>
            </li>
            <li className="hidden lg:block">
              <a
                href={resumeUrl}
                download={resumeFilename}
                onClick={() => trackResumeDownload("nav")}
                data-analytics="resume-download"
                data-analytics-location="nav"
                className={`whitespace-nowrap px-3 py-2 xl:px-4 text-foreground underline-offset-4 transition-colors hover:text-accent hover:underline ${focusRing}`}
              >
                Download CV
              </a>
            </li>
          </ul>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <ThemeToggle />
            {isHome ? (
              <a href="#contact" aria-label="Start a project" className={ctaClass} style={{ background: "var(--gradient-cta)" }}>
                {ctaInner}
              </a>
            ) : (
              <Link
                to="/"
                hash="contact"
                hashScrollIntoView
                aria-label="Start a project"
                className={ctaClass}
                style={{ background: "var(--gradient-cta)" }}
              >
                {ctaInner}
              </Link>
            )}
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-foreground/50 md:hidden ${focusRing} focus-visible:rounded-full`}
            >
              <span className="flex h-3.5 w-4 flex-col justify-between" aria-hidden>
                <span className="h-px w-full bg-foreground" />
                <span className="h-px w-full bg-foreground" />
                <span className="h-px w-full bg-foreground" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Full-height slide-in panel, below 768px. */}
      <div
        className={`fixed inset-0 z-[60] md:hidden ${menuOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <div
          onClick={close}
          className={`absolute inset-0 bg-background/70 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          inert={!menuOpen || undefined}
          className={`absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col border-l border-border bg-background shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-border/60 px-4 py-2">
            <span className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Menu
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-xl text-foreground hover:border-foreground/50 ${focusRing} focus-visible:rounded-full`}
            >
              <span aria-hidden>×</span>
            </button>
          </div>
          <ul className="flex-1 overflow-y-auto px-4 py-2">
            {links.map((l) => (
              <li key={l.href} className="border-b border-border/40">
                {renderLink(l, panelItem, { onClick: close })}
              </li>
            ))}
            <li className="border-b border-border/40">
              <Link to="/blog" className={panelItem} onClick={close}>
                Blog
              </Link>
            </li>
            <li>
              <a
                href={resumeUrl}
                download={resumeFilename}
                onClick={() => {
                  trackResumeDownload("nav-mobile");
                  close();
                }}
                data-analytics="resume-download"
                data-analytics-location="nav-mobile"
                className={`block px-2 py-4 text-base font-medium text-accent underline underline-offset-4 hover:opacity-80 ${focusRing}`}
              >
                Download CV
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
