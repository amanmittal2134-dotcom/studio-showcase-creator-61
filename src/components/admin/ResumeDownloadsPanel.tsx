import { useCallback, useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import {
  exportResumeDownloadsCsv,
  getResumeDownloads,
  getResumeDownloadSources,
} from "@/lib/admin.functions";
import { describeError, devLog } from "@/lib/error-messages";
import { SectionErrorBoundary } from "@/components/SectionErrorBoundary";

type Download = {
  id: string;
  location: string;
  page_path: string | null;
  user_agent: string | null;
  referrer: string | null;
  created_at: string;
};

type RangePreset = "all" | "7d" | "30d" | "90d" | "custom";

const PAGE_SIZE = 20;

export function ResumeDownloadsPanel({
  onSessionExpired,
}: {
  onSessionExpired: () => void;
}) {
  const fetchDownloads = useServerFn(getResumeDownloads);
  const fetchDownloadSources = useServerFn(getResumeDownloadSources);
  const exportCsvFn = useServerFn(exportResumeDownloadsCsv);

  const [downloads, setDownloads] = useState<Download[] | null>(null);
  const [downloadsTotal, setDownloadsTotal] = useState<number>(0);
  const [downloadsPage, setDownloadsPage] = useState<number>(1);
  const [downloadsSort, setDownloadsSort] = useState<"newest" | "oldest">("newest");
  const [downloadsRange, setDownloadsRange] = useState<RangePreset>("all");
  const [downloadsFrom, setDownloadsFrom] = useState<string>("");
  const [downloadsTo, setDownloadsTo] = useState<string>("");
  const [downloadsSource, setDownloadsSource] = useState<string>("all");
  const [downloadsSources, setDownloadsSources] = useState<string[]>([]);
  const [downloadsError, setDownloadsError] = useState<{
    title: string;
    description: string;
    category: string;
  } | null>(null);
  const [csvExporting, setCsvExporting] = useState(false);

  const computeRangeIso = useCallback((): { from?: string; to?: string } => {
    if (downloadsRange === "all") return {};
    if (downloadsRange === "custom") {
      const range: { from?: string; to?: string } = {};
      if (downloadsFrom) {
        const d = new Date(`${downloadsFrom}T00:00:00`);
        if (!Number.isNaN(d.getTime())) range.from = d.toISOString();
      }
      if (downloadsTo) {
        const d = new Date(`${downloadsTo}T23:59:59.999`);
        if (!Number.isNaN(d.getTime())) range.to = d.toISOString();
      }
      return range;
    }
    const days = downloadsRange === "7d" ? 7 : downloadsRange === "30d" ? 30 : 90;
    const from = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    return { from: from.toISOString() };
  }, [downloadsRange, downloadsFrom, downloadsTo]);

  const loadDownloads = useCallback(() => {
    setDownloads(null);
    setDownloadsError(null);
    const range = computeRangeIso();
    fetchDownloads({
      data: {
        page: downloadsPage,
        pageSize: PAGE_SIZE,
        sort: downloadsSort,
        ...range,
        ...(downloadsSource !== "all" ? { source: downloadsSource } : {}),
      },
    })
      .then((res) => {
        if (!res.authenticated) {
          onSessionExpired();
          return;
        }
        setDownloads(res.data.downloads as Download[]);
        setDownloadsTotal(res.data.total);
      })
      .catch((e: unknown) => {
        devLog("loadDownloads failed", e);
        const info = describeError(e);
        toast.error(info.title, { description: info.description });
        setDownloadsError({
          title: info.title,
          description: info.description,
          category: info.category,
        });
        if (info.category === "auth") onSessionExpired();
      });
  }, [
    fetchDownloads,
    downloadsPage,
    downloadsSort,
    downloadsSource,
    computeRangeIso,
    onSessionExpired,
  ]);

  const loadDownloadSources = useCallback(() => {
    fetchDownloadSources()
      .then((res) => {
        if (!res.authenticated) return;
        setDownloadsSources(res.data.sources);
      })
      .catch((e: unknown) => devLog("loadDownloadSources failed", e));
  }, [fetchDownloadSources]);

  useEffect(() => {
    loadDownloads();
  }, [loadDownloads]);

  useEffect(() => {
    loadDownloadSources();
  }, [loadDownloadSources]);

  const handleExportCsv = async () => {
    setCsvExporting(true);
    try {
      const res = await exportCsvFn({
        data: {
          ...computeRangeIso(),
          ...(downloadsSource !== "all" ? { source: downloadsSource } : {}),
        },
      });
      if (!res.authenticated) {
        onSessionExpired();
        return;
      }
      if (res.data.rowCount === 0) {
        toast.info("Nothing to export yet");
        return;
      }
      const blob = new Blob([res.data.csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = res.data.filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast.success(`Exported ${res.data.rowCount} downloads`);
    } catch (e: unknown) {
      devLog("exportResumeDownloadsCsv failed", e);
      const { title, description, category } = describeError(e);
      toast.error(title, { description });
      if (category === "auth") onSessionExpired();
    } finally {
      setCsvExporting(false);
    }
  };

  return (
    <SectionErrorBoundary label="resume downloads" onRetry={loadDownloads}>
      <section className="mb-10 rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-baseline justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-lg font-medium tracking-tight">Resume downloads</h2>
            <p className="text-xs text-muted-foreground mt-1">
              People who downloaded your CV.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <label className="inline-flex items-center gap-2 text-xs text-muted-foreground">
              <span className="uppercase tracking-widest">Range</span>
              <select
                value={downloadsRange}
                onChange={(e) => {
                  setDownloadsRange(e.target.value as RangePreset);
                  setDownloadsPage(1);
                }}
                className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-foreground hover:border-foreground/40 focus:outline-none focus:ring-1 focus:ring-foreground/30 transition"
              >
                <option value="all">All time</option>
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="custom">Custom…</option>
              </select>
            </label>
            {downloadsRange === "custom" && (
              <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                <input
                  type="date"
                  value={downloadsFrom}
                  max={downloadsTo || undefined}
                  onChange={(e) => {
                    setDownloadsFrom(e.target.value);
                    setDownloadsPage(1);
                  }}
                  className="rounded-md border border-border bg-background px-2 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-foreground/30"
                  aria-label="From date"
                />
                <span>→</span>
                <input
                  type="date"
                  value={downloadsTo}
                  min={downloadsFrom || undefined}
                  onChange={(e) => {
                    setDownloadsTo(e.target.value);
                    setDownloadsPage(1);
                  }}
                  className="rounded-md border border-border bg-background px-2 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-foreground/30"
                  aria-label="To date"
                />
              </div>
            )}
            <label className="inline-flex items-center gap-2 text-xs text-muted-foreground">
              <span className="uppercase tracking-widest">Source</span>
              <select
                value={downloadsSource}
                onChange={(e) => {
                  setDownloadsSource(e.target.value);
                  setDownloadsPage(1);
                }}
                className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-foreground hover:border-foreground/40 focus:outline-none focus:ring-1 focus:ring-foreground/30 transition capitalize"
              >
                <option value="all">All sources</option>
                {downloadsSources.map((s) => (
                  <option key={s} value={s} className="capitalize">
                    {s}
                  </option>
                ))}
                {downloadsSource !== "all" && !downloadsSources.includes(downloadsSource) && (
                  <option value={downloadsSource}>{downloadsSource}</option>
                )}
              </select>
            </label>
            <label className="inline-flex items-center gap-2 text-xs text-muted-foreground">
              <span className="uppercase tracking-widest">Sort</span>
              <select
                value={downloadsSort}
                onChange={(e) => {
                  setDownloadsSort(e.target.value as "newest" | "oldest");
                  setDownloadsPage(1);
                }}
                className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-foreground hover:border-foreground/40 focus:outline-none focus:ring-1 focus:ring-foreground/30 transition"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </label>
            <button
              type="button"
              onClick={loadDownloads}
              disabled={!downloads}
              aria-label="Refresh resume downloads"
              title="Refresh"
              className="rounded-full border border-border px-3 py-1.5 text-xs hover:border-foreground/40 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {downloads ? "Refresh" : "Refreshing…"}
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={csvExporting || !downloads || downloadsTotal === 0}
              className="rounded-full border border-border px-3 py-1.5 text-xs hover:border-foreground/40 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {csvExporting ? "Exporting…" : "Export CSV"}
            </button>
            <div className="text-right">
              <div className="text-3xl font-semibold tabular-nums">
                {downloads ? downloadsTotal : ", "}
              </div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                Total
              </div>
            </div>
          </div>
        </div>
        {downloadsError && (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-destructive/40 bg-destructive/5 p-5"
          >
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="min-w-0">
                <p className="text-sm font-medium text-destructive">
                  {downloadsError.title}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {downloadsError.description}
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-widest text-muted-foreground">
                  Category · {downloadsError.category}
                </p>
              </div>
              <button
                type="button"
                onClick={loadDownloads}
                className="rounded-full border border-destructive/40 px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10 transition"
              >
                Retry
              </button>
            </div>
          </div>
        )}
        {!downloadsError && downloads && downloads.length > 0 && (
          <ul className="mt-5 divide-y divide-border pr-1">
            {downloads.map((d) => (
              <li
                key={d.id}
                className="py-2.5 flex items-center justify-between gap-4 text-sm"
              >
                <span className="inline-block rounded-full border border-border px-2 py-0.5 text-[11px] uppercase tracking-wide text-muted-foreground">
                  {d.location || "unknown"}
                </span>
                <time className="text-xs text-muted-foreground shrink-0">
                  {new Date(d.created_at).toLocaleString()}
                </time>
              </li>
            ))}
          </ul>
        )}
        {!downloadsError && downloads && downloads.length === 0 && downloadsPage === 1 && (
          <div className="mt-5 rounded-xl border border-dashed border-border p-8 text-center">
            <p className="text-sm font-medium">No resume downloads yet</p>
            <p className="mt-1 text-xs text-muted-foreground">
              When someone downloads your CV, it will show up here with the source and timestamp.
            </p>
            <button
              type="button"
              onClick={loadDownloads}
              className="mt-4 rounded-full border border-border px-3 py-1.5 text-xs hover:border-foreground/40 transition"
            >
              Check again
            </button>
          </div>
        )}
        {!downloadsError && !downloads && (
          <ul
            className="mt-5 divide-y divide-border pr-1"
            aria-busy="true"
            aria-label="Loading resume downloads"
          >
            {Array.from({ length: Math.min(PAGE_SIZE, 6) }).map((_, i) => (
              <li
                key={i}
                className="py-2.5 flex items-center justify-between gap-4"
              >
                <span className="h-5 w-20 rounded-full bg-muted animate-pulse" />
                <span className="h-3 w-40 rounded bg-muted animate-pulse" />
              </li>
            ))}
          </ul>
        )}
        {downloadsTotal > PAGE_SIZE && (() => {
          const totalPages = Math.max(1, Math.ceil(downloadsTotal / PAGE_SIZE));
          const from = (downloadsPage - 1) * PAGE_SIZE + 1;
          const to = Math.min(downloadsPage * PAGE_SIZE, downloadsTotal);
          return (
            <div className="mt-4 flex items-center justify-between gap-3 text-xs text-muted-foreground flex-wrap">
              <span>
                Showing {from}, {to} of {downloadsTotal}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="First page"
                  disabled={downloadsPage <= 1 || !downloads}
                  onClick={() => setDownloadsPage(1)}
                  className="rounded-full border border-border px-2.5 py-1.5 hover:border-foreground/40 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  «
                </button>
                <button
                  type="button"
                  disabled={downloadsPage <= 1 || !downloads}
                  onClick={() => setDownloadsPage((p) => Math.max(1, p - 1))}
                  className="rounded-full border border-border px-3 py-1.5 hover:border-foreground/40 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <div className="inline-flex items-center gap-1">
                  <span>Page</span>
                  <input
                    type="number"
                    min={1}
                    max={totalPages}
                    value={downloadsPage}
                    disabled={!downloads}
                    onChange={(e) => {
                      const n = Number(e.target.value);
                      if (!Number.isFinite(n)) return;
                      const clamped = Math.min(totalPages, Math.max(1, Math.floor(n)));
                      setDownloadsPage(clamped);
                    }}
                    className="w-14 rounded-md border border-border bg-background px-2 py-1 text-center text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-foreground/30"
                  />
                  <span>of {totalPages}</span>
                </div>
                <button
                  type="button"
                  disabled={!downloads || downloadsPage >= totalPages}
                  onClick={() =>
                    setDownloadsPage((p) => Math.min(totalPages, p + 1))
                  }
                  className="rounded-full border border-border px-3 py-1.5 hover:border-foreground/40 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next
                </button>
                <button
                  type="button"
                  aria-label="Last page"
                  disabled={!downloads || downloadsPage >= totalPages}
                  onClick={() => setDownloadsPage(totalPages)}
                  className="rounded-full border border-border px-2.5 py-1.5 hover:border-foreground/40 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  »
                </button>
              </div>
            </div>
          );
        })()}
      </section>
    </SectionErrorBoundary>
  );
}
