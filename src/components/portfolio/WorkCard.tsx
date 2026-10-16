/**
 * Card for a single project inside the Work grid.
 *
 * Renders either a mobile-mockup fan or a laptop-window preview depending
 * on `p.kind`, plus industry and platform tags and a one-line outcome. For internal case studies, the
 * click handler defers navigation until a short LaborIllusion sequence
 * finishes, providing perceived-progress feedback. External projects open
 * in a new tab. Modifier-clicks and middle-clicks bypass the intercept.
 */
import { Link } from "@tanstack/react-router";
import type { WorkItem } from "./work-data";

export function WorkCard({ p }: { p: WorkItem }) {
  const cardInner = (
    <>
      <div
        className="relative overflow-hidden rounded-xl aspect-[4/3] flex items-end justify-center"
        style={{ background: p.bg }}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-60 mix-blend-soft-light"
          style={{
            background:
              "radial-gradient(120% 80% at 20% 0%, rgba(255,255,255,0.55), transparent 60%)",
          }}
        />
        {p.kind === "mobile" ? (
          <div className="relative mt-6 h-[90%] w-full flex items-end justify-center gap-3">
            {p.imgs.slice(0, 3).map((src, i, arr) => {
              const center = (arr.length - 1) / 2;
              const offset = i - center;
              const rotate = offset * 6;
              const translateY = Math.abs(offset) * 10;
              const z = 10 - Math.abs(offset);
              return (
                <div
                  key={src + i}
                  className="relative w-[26%] aspect-[9/19] rounded-[20px] bg-black p-[4px] shadow-[0_28px_50px_-18px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-out"
                  style={{ transform: `translateY(${translateY}px) rotate(${rotate}deg)`, zIndex: z }}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[16px] bg-background" style={{ containerType: "size" } as React.CSSProperties}>
                    <img
                      src={src}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="absolute top-0 left-0 w-full h-auto translate-y-0 group-hover:[transform:translateY(calc(-100%+100cqh))] transition-transform duration-[12000ms] ease-in-out"
                    />

                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="relative mt-6 mx-6 w-[88%]">
            {p.imgs[1] && (
              <div
                className="absolute -right-3 -top-3 w-[55%] rounded-lg bg-background shadow-[0_20px_40px_-15px_rgba(0,0,0,0.4)] overflow-hidden rotate-3 transition-transform duration-700 ease-out group-hover:translate-x-2 group-hover:-translate-y-1"
                style={{ zIndex: 1 }}
              >
                <div className="aspect-[16/10] overflow-hidden" style={{ containerType: "size" } as React.CSSProperties}>
                  <img src={p.imgs[1]} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute top-0 left-0 w-full h-auto" />
                </div>
              </div>
            )}
            <div
              className="relative w-full rounded-t-xl bg-background shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] overflow-hidden origin-bottom transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              style={{ zIndex: 2 }}
            >
              <div className="flex items-center gap-1.5 border-b border-border/60 bg-secondary/80 px-2.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-red-400/70" />
                <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
              </div>
              <div className="relative aspect-[16/10] overflow-hidden" style={{ containerType: "size" } as React.CSSProperties}>
                <img
                  src={p.imgs[0]}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="absolute top-0 left-0 w-full h-auto translate-y-0 group-hover:[transform:translateY(calc(-100%+100cqh))] transition-transform duration-[12000ms] ease-in-out"
                />

              </div>
            </div>
          </div>
        )}
        <span className="absolute bottom-3 left-3 h-7 px-2.5 inline-flex items-center rounded-lg bg-background/95 backdrop-blur text-[12px] font-medium text-foreground/80 z-10">
          {p.year}
        </span>
        {p.internal && (
          <span className="absolute top-3 right-3 h-7 px-2.5 inline-flex items-center rounded-lg bg-accent text-accent-foreground text-[11px] font-semibold tracking-wide uppercase z-10">
            Case study
          </span>
        )}
      </div>
      <div className="pt-4">
        <div data-testid="card-tags" className="flex flex-wrap items-center gap-2 mb-3">
          {p.tags.map((t) => (
            <span
              key={t}
              className="h-8 px-3 inline-flex items-center rounded-lg border border-border bg-background text-[13px] font-medium text-foreground/80 leading-none"
            >
              {t}
            </span>
          ))}
        </div>
        <h3 className="text-[22px] leading-snug font-medium tracking-tight text-foreground transition-colors duration-200 group-hover:text-accent">
          {p.title}
        </h3>
        <p data-testid="card-outcome" className="mt-3 pt-3 border-t border-border text-[13px] leading-relaxed text-muted-foreground">
          {p.outcome}
        </p>

      </div>
    </>
  );

  // `content-visibility:auto` lets the browser skip layout/paint for
  // off-screen cards, and `contain-intrinsic-size` reserves space so
  // scroll position and CLS stay stable. Massive win on the /work grid,
  // which renders 14 image-heavy cards on mobile.
  const linkClass =
    "group flex flex-col cursor-pointer transition-all duration-500 ease-out hover:-translate-y-1.5 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [content-visibility:auto] [contain-intrinsic-size:auto_520px]";

  return (
    <>
      {p.internal && p.href ? (
        <Link to={p.href} aria-label={`${p.title}, ${p.tags.join(", ")} case study (${p.year})`} className={linkClass}>
          {cardInner}
        </Link>
      ) : (
        <a
          href={p.href ?? "https://www.linkedin.com/in/aman-mittal-30867a360/"}
          target="_blank"
          rel="noreferrer"
          aria-label={`${p.title}, ${p.tags.join(", ")} case study (${p.year})`}
          className={linkClass}
        >
          {cardInner}
        </a>
      )}
    </>
  );
}
