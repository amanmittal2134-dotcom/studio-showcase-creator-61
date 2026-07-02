/**
 * Mobile-phone mockup frame for case studies.
 *
 * Renders a screenshot inside a rounded, notched device shell. Used
 * whenever a case study needs to present a mobile screen alongside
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
      className="relative mx-auto w-full self-start rounded-[2.2rem] bg-foreground p-[6px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)]"
      style={{ maxWidth: `${maxWidth}px` }}
    >
      <div className="absolute top-2 left-1/2 -translate-x-1/2 h-5 w-24 rounded-full bg-foreground z-10" />
      <div className="relative w-full overflow-hidden rounded-[1.9rem] bg-white">
        <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" />
      </div>
    </div>
  );
}
