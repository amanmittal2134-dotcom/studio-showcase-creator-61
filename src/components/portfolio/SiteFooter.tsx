/**
 * Site-wide footer: logo, three link groups (Work, Blog, Contact), and the
 * copyright line with a "Back to top" link. The year is computed at render
 * time so it stays fresh without a rebuild.
 *
 * Layout notes:
 *  - The logo and the three groups share one grid so the block collapses
 *    cleanly on narrow screens instead of wrapping mid-label.
 *  - Links use `min-h-11` (44px) hit areas and a visible focus ring drawn in
 *    the panel's text colour, since this panel inverts the page palette.
 *  - "Back to top" is a real anchor to `#top` (browsers scroll to the top of
 *    the document for that fragment without JS) and is enhanced with a
 *    smooth scroll that respects prefers-reduced-motion.
 */
import type { MouseEvent } from "react";
import { useSocialLinks, DEFAULT_SOCIAL_LINKS } from "@/lib/use-social-links";
import { Link } from "@tanstack/react-router";

/** Focus ring sized and coloured for this inverted (dark-on-light) panel. */
const focusRing =
  "rounded-md outline-none focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-offset-2 focus-visible:ring-offset-foreground";

/** Shared link styling: 44px hit area, comfortable line spacing, clear focus. */
const footerLink =
  `inline-flex min-h-11 items-center text-background/70 transition-colors hover:text-accent ${focusRing}`;

const GROUP_HEADING =
  "text-xs uppercase tracking-[0.2em] text-background/75";

export function SiteFooter() {
  const socialLinks = useSocialLinks();
  const linkedin =
    socialLinks.find((s) => /linked\s*in/i.test(s.label)) ?? DEFAULT_SOCIAL_LINKS[0];
  const year = new Date().getFullYear();

  const backToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Keep the native `#top` jump when the smooth scroll can't run.
    if (typeof window === "undefined") return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <footer className="px-6 pb-10">
      <div className="mx-auto max-w-[1400px] rounded-[2rem] bg-foreground text-background px-8 md:px-14 py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <Link
              to="/"
              className={`font-display text-3xl md:text-4xl font-semibold tracking-tight ${focusRing}`}
            >
              aman<span className="text-accent">uxui</span>
            </Link>
          </div>

          <nav aria-label="Footer" className="md:col-span-9 grid gap-10 sm:grid-cols-3">
            <div>
              <h2 className={GROUP_HEADING}>Work</h2>
              <ul className="mt-4 space-y-1">
                <li>
                  <Link to="/work" className={footerLink}>All case studies</Link>
                </li>
                <li>
                  <Link to="/work/gallery" className={footerLink}>Case study gallery</Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className={GROUP_HEADING}>Blog</h2>
              <ul className="mt-4 space-y-1">
                <li>
                  <Link to="/blog" className={footerLink}>All posts</Link>
                </li>
                <li>
                  <Link to="/blog/how-to-write-ui-ux-case-study" className={footerLink}>
                    Writing a case study
                  </Link>
                </li>
                <li>
                  <Link to="/blog/ux-case-study-examples" className={footerLink}>
                    Case study examples
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className={GROUP_HEADING}>Contact</h2>
              <ul className="mt-4 space-y-1">
                <li>
                  <a href="mailto:work@uxaman.space" className={footerLink}>
                    work@uxaman.space
                  </a>
                </li>
                <li>
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noreferrer"
                    className={footerLink}
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-14 pt-8 border-t border-background/10 flex flex-wrap items-center justify-between gap-4 text-sm text-background/55">
          <div>© {year} amanuxui, Product Design Portfolio of Aman Mittal</div>
          <a href="#top" onClick={backToTop} className={`min-h-11 ${focusRing}`}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
