import { Link } from "@tanstack/react-router";
import { trackResumeDownload } from "@/lib/track-resume";
import { useResumeUrl } from "@/lib/use-resume-url";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function HeroCopy() {
  const { url, filename } = useResumeUrl();
  return (
    <div data-testid="hero-copy" className="text-center lg:text-left">
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1.5 text-xs font-medium">
        <span aria-hidden className="h-2 w-2 rounded-full bg-emerald-500" />
        Open to freelance projects
      </span>

      <p className="mt-5 text-base sm:text-lg font-medium uppercase tracking-[0.12em] text-muted-foreground">
        Aman Mittal · Product designer · Meerut, India
      </p>

      <h1 className="mt-4 font-display font-semibold leading-[1.08] tracking-[-0.02em] text-[clamp(1.75rem,3.4vw,2.6rem)] text-balance lg:text-wrap lg:text-[min(2.6vw,2.5rem)]">
        I design SaaS, fintech and logistics products people finish using.
      </h1>

      <p className="mx-auto lg:mx-0 mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground text-balance">
        Research, UI and Figma systems for teams that need a product shipped, not a pretty
        mockup. Remote, worldwide.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
        <Link
          to="/work"
          className={`hero-btn group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-bold text-accent-foreground transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 active:translate-y-0 active:scale-[0.98] ${focusRing}`}
          style={{ background: "var(--gradient-cta)" }}
        >
          View case studies
          <span
            aria-hidden
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            ↗
          </span>
        </Link>
        <a
          href={url}
          download={filename}
          onClick={() => trackResumeDownload("hero")}
          className={`hero-btn group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-foreground/30 px-7 text-sm font-bold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/60 hover:bg-secondary active:translate-y-0 active:scale-[0.98] ${focusRing}`}
        >
          Download CV
          <span
            aria-hidden
            className="transition-transform duration-200 group-hover:translate-y-0.5"
          >
            ↓
          </span>
        </a>
      </div>
    </div>
  );
}
