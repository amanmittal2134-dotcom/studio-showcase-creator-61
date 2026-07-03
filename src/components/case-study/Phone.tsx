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

      {/* Outer bezel — uniform ~3% padding on all sides matches modern
          iPhone (15/16) "borderless" bezel proportions (~2.2% real, +margin
          for legibility at small render sizes). */}
      <div className="relative rounded-[13.5%/6.5%] bg-neutral-900 p-[3%] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55),inset_0_0_0_1px_rgba(255,255,255,0.06)]">
        {/* Inner screen frame — thin metallic ring around the display glass.
            `container-type: inline-size` turns the screen into a container
            query root so children can offset in `cqw` (percent of screen
            width). This lets the dynamic island honor iPhone's ~11px top
            safe-area inset (≈0.9% of screen width) independent of the
            screenshot's aspect ratio — including short/wide screenshots
            where a height-based `top: 0.8%` would collapse to a hairline. */}
        <div className="relative overflow-hidden rounded-[10.5%/5%] bg-black p-[0.6%] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] [container-type:inline-size]">
          <div className="relative overflow-hidden rounded-[10%/4.8%] bg-white">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="block h-auto w-full"
            />

            {/* Dynamic island — offsets and size scale with screen width
                via container query units (cqw), so placement matches real
                iPhone 15/16 sensor geometry regardless of screenshot
                aspect ratio or viewport height. Real device: island is
                ~125×37px, sitting ~11px below the top edge on an ~1179px
                wide display → top ≈ 0.93cqw, width ≈ 10.6cqw. Rendered at
                ~31% of frame width to stay legible at 260–430px mockups. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[0.9cqw] z-10 flex aspect-[125/37] w-[31%] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-[6%]"
            >
              <span className="h-[42%] aspect-square rounded-full bg-neutral-700 ring-1 ring-neutral-800" />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
