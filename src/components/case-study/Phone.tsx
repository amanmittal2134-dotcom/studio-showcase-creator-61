/**
 * Mobile-phone mockup frame for case studies.
 *
 * Renders a screenshot inside a realistic iPhone-style device shell with
 * a thick outer bezel, dynamic island, side buttons, and an inner screen
 * border. Used whenever a case study presents a mobile screen alongside
 * <Browser/> desktop frames.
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
      {/* Side buttons — silence switch + volume (left), power (right) */}
      <span
        aria-hidden="true"
        className="absolute left-[-3px] top-[14%] h-[3.5%] w-[3px] rounded-l-sm bg-neutral-800"
      />
      <span
        aria-hidden="true"
        className="absolute left-[-4px] top-[22%] h-[7%] w-[4px] rounded-l-md bg-neutral-800"
      />
      <span
        aria-hidden="true"
        className="absolute left-[-4px] top-[32%] h-[7%] w-[4px] rounded-l-md bg-neutral-800"
      />
      <span
        aria-hidden="true"
        className="absolute right-[-4px] top-[26%] h-[11%] w-[4px] rounded-r-md bg-neutral-800"
      />

      {/* Outer bezel */}
      <div className="relative rounded-[2.6rem] bg-neutral-900 p-[10px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55),inset_0_0_0_1px_rgba(255,255,255,0.06)]">
        {/* Inner screen frame (thin metallic ring) */}
        <div className="relative overflow-hidden rounded-[2.05rem] bg-black p-[2px]">
          <div className="relative overflow-hidden rounded-[1.95rem] bg-white">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="block h-auto w-full"
            />

            {/* Dynamic island — sits on top of the screen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[10px] z-10 flex h-[22px] w-[80px] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-2"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-700 ring-1 ring-neutral-800" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
