/**
 * Lightweight skeleton placeholder for a WorkCard while the real card is
 * outside the InView root margin. Matches the card's aspect ratio and
 * meta rows so there's zero layout shift when the real content mounts.
 */
import { Skeleton } from "@/components/ui/skeleton";

export function WorkCardSkeleton() {
  return (
    <div className="flex flex-col" aria-hidden="true">
      <Skeleton className="rounded-xl aspect-[4/3] w-full" />
      <div className="pt-4">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Skeleton className="h-8 w-16 rounded-lg" />
          <Skeleton className="h-8 w-20 rounded-lg" />
        </div>
        <Skeleton className="h-6 w-3/4 rounded-md" />
        <div className="mt-3 pt-3 border-t border-border flex items-center gap-5">
          <Skeleton className="h-4 w-16 rounded" />
          <Skeleton className="h-4 w-16 rounded" />
        </div>
      </div>
    </div>
  );
}
