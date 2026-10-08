/**
 * SearchConsolePanel, admin view of Google Search Console performance.
 *
 * Reads via the admin-only `getSearchConsoleStats` server function, which
 * queries the Search Console API through the connector gateway. Shows the
 * chosen range (7/28/90 days, device, country): totals, a daily trend, top queries, and top pages.
 * Data lags ~2 days on Google's side, so "no data yet" is normal for a
 * freshly verified site.
 */
import { useEffect, useState } from "react";
import { MousePointerClick, Eye, Percent, Trophy } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { getSearchConsoleStats, type SearchConsoleData } from "@/lib/gsc.functions";
import { SectionErrorBoundary } from "@/components/SectionErrorBoundary";

function fmtPct(v: number): string {
  return `${(v * 100).toFixed(1)}%`;
}

function Sparkline({ points }: { points: number[] }) {
  if (points.length < 2) return null;
  const max = Math.max(...points, 1);
  const w = 100;
  const h = 28;
  const step = w / (points.length - 1);
  const d = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${(i * step).toFixed(1)},${(h - (p / max) * h).toFixed(1)}`)
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-7" aria-hidden="true" preserveAspectRatio="none">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent" />
    </svg>
  );
}

function SearchConsolePanelInner() {
  const [data, setData] = useState<SearchConsoleData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<"queries" | "pages">("queries");
  const [days, setDays] = useState<7 | 28 | 90>(28);
  const [device, setDevice] = useState<"all" | "DESKTOP" | "MOBILE" | "TABLET">("all");
  const [country, setCountry] = useState("all");
  const [countries, setCountries] = useState<string[]>([]);

  const fetchStats = useServerFn(getSearchConsoleStats);
  useEffect(() => {
    let cancelled = false;
    setData(null);
    setError(null);
    fetchStats({ data: { days, device, country } })
      .then((res) => {
        if (cancelled) return;
        if (!res.authenticated) setError("Session expired");
        else {
          setData(res.data);
          if (res.data.countries.length) setCountries(res.data.countries);
        }
      })
      .catch((e: unknown) => {
        if (!cancelled) setError(e instanceof Error ? e.message : "Could not load Search Console data");
      });
    return () => {
      cancelled = true;
    };
  }, [fetchStats, days, device, country]);

  const rows = tab === "queries" ? data?.topQueries : data?.topPages;
  const hasData = data && (data.totals.clicks > 0 || data.totals.impressions > 0);

  return (
    <section className="mb-10 rounded-3xl border border-border bg-card p-6 md:p-8">
      <header className="flex items-start justify-between gap-4 flex-wrap mb-6">
        <div>
          <h2 className="text-xl md:text-2xl font-medium tracking-tight">
            Google Search Console
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {data
              ? `${data.startDate} → ${data.endDate} · ${data.siteUrl}`
              : `Last ${days} days of search performance.`}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <select aria-label="Date range" value={days} onChange={(e) => setDays(Number(e.target.value) as 7 | 28 | 90)} className="h-8 rounded-full border border-border bg-background px-3">
            <option value={7}>Last 7 days</option>
            <option value={28}>Last 28 days</option>
            <option value={90}>Last 90 days</option>
          </select>
          <select aria-label="Device" value={device} onChange={(e) => setDevice(e.target.value as typeof device)} className="h-8 rounded-full border border-border bg-background px-3">
            <option value="all">All devices</option>
            <option value="MOBILE">Mobile</option>
            <option value="DESKTOP">Desktop</option>
            <option value="TABLET">Tablet</option>
          </select>
          <select aria-label="Country" value={country} onChange={(e) => setCountry(e.target.value)} className="h-8 rounded-full border border-border bg-background px-3">
            <option value="all">All countries</option>
            {countries.map((c) => (
              <option key={c} value={c}>{c.toUpperCase()}</option>
            ))}
          </select>
        </div>
      </header>

      {error && <p className="text-sm text-destructive">Couldn't load Search Console data: {error}</p>}
      {!error && !data && <p className="text-sm text-muted-foreground">Loading…</p>}

      {data && !hasData && (
        <p className="text-sm text-muted-foreground">
          No search data yet. Google typically needs a few days after verification before clicks and
          impressions appear here.
        </p>
      )}

      {data && hasData && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {[
              { icon: MousePointerClick, label: "Clicks", value: data.totals.clicks.toLocaleString() },
              { icon: Eye, label: "Impressions", value: data.totals.impressions.toLocaleString() },
              { icon: Percent, label: "Avg CTR", value: fmtPct(data.totals.ctr) },
              { icon: Trophy, label: "Avg position", value: data.totals.position.toFixed(1) },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-2xl border border-border p-4">
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  {label}
                </p>
                <p className="mt-1 text-xl font-medium tabular-nums">{value}</p>
              </div>
            ))}
          </div>

          <div className="mb-6">
            <p className="text-xs text-muted-foreground mb-1">Daily clicks</p>
            <Sparkline points={data.byDate.map((r) => r.clicks)} />
          </div>

          <div className="flex items-center gap-2 mb-4 text-xs">
            {(["queries", "pages"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`px-3 h-7 rounded-full border transition-colors ${
                  tab === key
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {key === "queries" ? "Top queries" : "Top pages"}
              </button>
            ))}
          </div>

          {rows && rows.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-xs uppercase tracking-wider text-muted-foreground">
                  <tr className="border-b border-border">
                    <th className="text-left py-2 pr-4 font-medium">
                      {tab === "queries" ? "Query" : "Page"}
                    </th>
                    <th className="text-right py-2 px-4 font-medium">Clicks</th>
                    <th className="text-right py-2 px-4 font-medium">Impressions</th>
                    <th className="text-right py-2 px-4 font-medium">CTR</th>
                    <th className="text-right py-2 pl-4 font-medium">Position</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => {
                    const label = "query" in r ? r.query : r.page;
                    return (
                      <tr key={label} className="border-b border-border/50 last:border-none">
                        <td className="py-2.5 pr-4 font-medium break-all">{label}</td>
                        <td className="py-2.5 px-4 text-right tabular-nums">{r.clicks.toLocaleString()}</td>
                        <td className="py-2.5 px-4 text-right tabular-nums">{r.impressions.toLocaleString()}</td>
                        <td className="py-2.5 px-4 text-right tabular-nums">{fmtPct(r.ctr)}</td>
                        <td className="py-2.5 pl-4 text-right tabular-nums">{r.position.toFixed(1)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No {tab} recorded yet.</p>
          )}
        </>
      )}
    </section>
  );
}

export function SearchConsolePanel() {
  return (
    <SectionErrorBoundary label="search console stats">
      <SearchConsolePanelInner />
    </SectionErrorBoundary>
  );
}
