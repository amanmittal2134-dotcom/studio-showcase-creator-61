export function PageSkeleton() {
  return (
    <div className="min-h-screen bg-background animate-pulse">
      {/* Nav */}
      <div className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
        <div className="h-8 w-32 rounded-md bg-muted" />
        <div className="hidden md:flex gap-6">
          <div className="h-4 w-16 rounded bg-muted" />
          <div className="h-4 w-16 rounded bg-muted" />
          <div className="h-4 w-16 rounded bg-muted" />
          <div className="h-4 w-16 rounded bg-muted" />
        </div>
        <div className="h-10 w-28 rounded-full bg-muted" />
      </div>

      {/* Hero */}
      <div className="px-6 pt-16 pb-24 max-w-7xl mx-auto">
        <div className="h-4 w-40 rounded bg-muted mb-8" />
        <div className="space-y-4">
          <div className="h-12 md:h-16 w-3/4 rounded-lg bg-muted" />
          <div className="h-12 md:h-16 w-2/3 rounded-lg bg-muted" />
          <div className="h-12 md:h-16 w-1/2 rounded-lg bg-muted" />
        </div>
        <div className="mt-10 flex gap-3">
          <div className="h-12 w-40 rounded-full bg-muted" />
          <div className="h-12 w-32 rounded-full bg-muted" />
        </div>
      </div>

      {/* Cards row */}
      <div className="px-6 pb-24 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="aspect-[4/3] rounded-2xl bg-muted" />
        <div className="aspect-[4/3] rounded-2xl bg-muted" />
      </div>
    </div>
  );
}
