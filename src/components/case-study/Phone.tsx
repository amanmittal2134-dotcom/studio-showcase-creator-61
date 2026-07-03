/**
 * Mobile-phone mockup frame for case studies.
 *
 * Renders a screenshot inside a realistic iPhone-style device shell with
 * a thick outer bezel, dynamic island, side buttons, and an inner screen
 * border. All chrome (bezel padding, corner radii, dynamic island, side
 * buttons) is sized relative to the frame width so proportions stay true
 * to a real iPhone at any rendered size — including small mobile viewports.
 */
export function Phone({
  src,
  alt,
  maxWidth = 260,
}: {
  src: string;
  alt: string;
  /** Max phone width in px. Defaults to 260, matching the airshipsend variant. */
  maxWidth?: number;
}) {
  return (
    <div
      className="relative mx-auto w-full self-start"
      style={{ maxWidth: `${maxWidth}px` }}
    >
      {/* Side buttons — silence switch + volume (left), power (right).
          Widths use % of frame width so they scale on small screens. */}
      <span
        aria-hidden="true"
        className="absolute left-[-1.2%] top-[13%] h-[3.5%] w-[1.2%] rounded-l-sm bg-neutral-800"
      />
      <span
        aria-hidden="true"
        className="absolute left-[-1.6%] top-[21%] h-[7%] w-[1.6%] rounded-l-md bg-neutral-800"
      />
      <span
        aria-hidden="true"
        className="absolute left-[-1.6%] top-[31%] h-[7%] w-[1.6%] rounded-l-md bg-neutral-800"
      />
      <span
        aria-hidden="true"
        className="absolute right-[-1.6%] top-[25%] h-[11%] w-[1.6%] rounded-r-md bg-neutral-800"
      />

      {/* Outer bezel — padding scales with width so bezel thickness reads
          correctly at 160px and 320px alike (real iPhone bezel ≈ 4% of width). */}
      <div className="relative rounded-[12%/6.2%] bg-neutral-900 p-[3.8%] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55),inset_0_0_0_1px_rgba(255,255,255,0.06)]">
        {/* Inner screen frame (thin metallic ring) */}
        <div className="relative overflow-hidden rounded-[9%/4.8%] bg-black p-[0.8%]">
          <div className="relative overflow-hidden rounded-[8.4%/4.5%] bg-white">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="block h-auto w-full"
            />

            {/* Dynamic island — width as % of frame; aspect-ratio locks its
                iPhone shape (≈125×37) regardless of screenshot proportions. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[2.8%] z-10 flex aspect-[125/37] w-[32%] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-[6%]"
            >
              <span className="h-[45%] aspect-square rounded-full bg-neutral-700 ring-1 ring-neutral-800" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
