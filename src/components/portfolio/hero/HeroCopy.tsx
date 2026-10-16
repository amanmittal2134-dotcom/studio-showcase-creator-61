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
          className={`inline-flex min-h-12 items-center justify-center rounded-full px-7 text-sm font-bold text-accent-foreground active:scale-[0.98] transition-transform ${focusRing}`}
          style={{ background: "var(--gradient-cta)" }}
        >
          View case studies
        </Link>
        <a
          href={url}
          download={filename}
          onClick={() => trackResumeDownload("hero")}
          className={`inline-flex min-h-12 items-center justify-center rounded-full border border-foreground/30 px-7 text-sm font-bold text-foreground active:bg-secondary transition-colors ${focusRing}`}
        >
          Download CV
        </a>
      </div>
    </div>
  );
}
