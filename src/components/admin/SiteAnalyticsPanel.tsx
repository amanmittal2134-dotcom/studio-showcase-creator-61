/** Admin view of first-party visits: sources, pages, countries, devices. */
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getSiteAnalytics, type SiteAnalytics } from "@/lib/analytics.functions";

const RANGES = [7, 30, 90] as const;

function Bars({ title, items, percent }: { title: string; items: { label: string; count: number }[]; percent?: number }) {
  const max = Math.max(1, ...items.map((i) => i.count));
  return (
    <section className="rounded-3xl border border-border bg-card p-6">
      <h3 className="font-medium mb-4">{title}</h3>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">No data yet.</p>
      ) : (
        <ul className="space-y-2">
          {items.map((i) => (
            <li key={i.label} className="flex items-center gap-3 text-sm">
              <div className="relative flex-1 min-w-0">
                <div className="absolute inset-y-0 left-0 rounded-md bg-secondary" style={{ width: `${(i.count / max) * 100}%` }} />
                <span className="relative block truncate px-2 py-1">{i.label}</span>
              </div>
              <span className="tabular-nums w-14 text-right">
                {percent ? `${((i.count / percent) * 100).toFixed(1)}%` : i.count}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function SiteAnalyticsPanel({ onSessionExpired }: { onSessionExpired: () => void }) {
  const fetchStats = useServerFn(getSiteAnalytics);
  const [days, setDays] = useState<number>(7);
  const [data, setData] = useState<SiteAnalytics | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    fetchStats({ data: { days } })
      .then((res) => {
        if (cancelled) return;
        if (!res.authenticated) onSessionExpired();
        else setData(res.data);
      })
      .catch(() => !cancelled && setError("Could not load analytics"));
    return () => {
      cancelled = true;
    };
  }, [days, fetchStats, onSessionExpired]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {RANGES.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDays(d)}
            className={`min-h-11 rounded-full border px-4 text-sm ${days === d ? "bg-foreground text-background border-foreground" : "border-border"}`}
          >
            Last {d} days
          </button>
        ))}
      </div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      {!data ? (
        <p className="text-muted-foreground">Loading…</p>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl border border-border bg-card p-6">
              <p className="text-sm text-muted-foreground">Visits</p>
              <p className="text-3xl font-medium tabular-nums">{data.visits}</p>
            </div>
            <div className="rounded-3xl border border-border bg-card p-6">
              <p className="text-sm text-muted-foreground">Page views</p>
              <p className="text-3xl font-medium tabular-nums">{data.pageviews}</p>
            </div>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <Bars title="Sources" items={data.sources} />
            <Bars title="Pages" items={data.pages} />
            <Bars title="Countries" items={data.countries} />
            <Bars title="Devices" items={data.devices} percent={data.visits} />
          </div>
          <p className="text-xs text-muted-foreground">Your own admin visits and bots are not counted. Tracking started today, so older visits are not included.</p>
        </>
      )}
    </div>
  );
}
