/**
 * SearchConsoleTools, admin actions for Google Search Console:
 * check one page's index status, view/resubmit the sitemap, and check
 * every sitemap page at once. "Request indexing" is not available through
 * Google's API, so results link out to Search Console for that step.
 */
import { useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, XCircle, AlertCircle, ExternalLink, RefreshCw } from "lucide-react";
import {
  getSitemapStatus,
  resubmitSitemap,
  inspectPage,
  inspectAllPages,
  type InspectionResult,
  type SitemapStatus,
  type BulkInspection,
} from "@/lib/gsc.functions";
import { SectionErrorBoundary } from "@/components/SectionErrorBoundary";

const fmtDate = (s: string | null) => (s ? new Date(s).toLocaleString() : "Never");

function Verdict({ v }: { v: string | null }) {
  if (v === "PASS") return <CheckCircle2 className="w-4 h-4 text-accent" aria-label="Pass" />;
  if (v === "FAIL") return <XCircle className="w-4 h-4 text-destructive" aria-label="Fail" />;
  return <AlertCircle className="w-4 h-4 text-muted-foreground" aria-label={v ?? "Unknown"} />;
}

const btn =
  "inline-flex items-center gap-1.5 h-9 px-4 rounded-full border border-border text-sm hover:bg-muted disabled:opacity-50 transition-colors";

function SitemapCard() {
  const load = useServerFn(getSitemapStatus);
  const resubmit = useServerFn(resubmitSitemap);
  const [s, setS] = useState<SitemapStatus | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    load()
      .then((r) => (r.authenticated ? setS(r.data) : setErr("Session expired")))
      .catch((e: unknown) => setErr(e instanceof Error ? e.message : "Failed"));
  }, [load]);

  const onResubmit = async () => {
    setBusy(true);
    setMsg(null);
    try {
      const r = await resubmit();
      if (r.authenticated) {
        setS(r.data);
        setMsg("Sitemap sent to Google.");
      }
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-2xl border border-border p-5">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h3 className="font-medium">Sitemap</h3>
          <p className="text-xs text-muted-foreground break-all">{s?.path || "sitemap.xml"}</p>
        </div>
        <button type="button" onClick={onResubmit} disabled={busy} className={btn}>
          <RefreshCw className={`w-3.5 h-3.5 ${busy ? "animate-spin" : ""}`} aria-hidden="true" />
          Resubmit
        </button>
      </div>
      {err && <p className="mt-3 text-sm text-destructive">{err}</p>}
      {msg && <p className="mt-3 text-sm text-accent">{msg}</p>}
      {s && (
        <dl className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
          {[
            ["Pages listed", s.submittedUrls],
            ["Errors", s.errors],
            ["Warnings", s.warnings],
            ["Last sent", fmtDate(s.lastSubmitted)],
            ["Last read by Google", s.isPending ? "Pending" : fmtDate(s.lastDownloaded)],
          ].map(([k, v]) => (
            <div key={k as string}>
              <dt className="text-xs text-muted-foreground">{k}</dt>
              <dd className="tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

function InspectionDetail({ r }: { r: InspectionResult }) {
  return (
    <div className="mt-4 rounded-xl border border-border p-4 text-sm space-y-2">
      <p className="flex items-center gap-2 font-medium">
        <Verdict v={r.verdict} /> {r.coverageState}
      </p>
      <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5">
        <Row k="Last crawled" v={fmtDate(r.lastCrawlTime)} />
        <Row k="Crawled as" v={r.crawledAs ?? "—"} />
        <Row k="Page fetch" v={r.pageFetchState || "—"} />
        <Row k="Robots.txt" v={r.robotsTxtState || "—"} />
        <Row k="Google's canonical" v={r.googleCanonical ?? "—"} />
        <Row k="Your canonical" v={r.userCanonical ?? "—"} />
        <Row k="Mobile" v={r.mobileVerdict ?? "—"} />
        <Row k="Rich results" v={r.richResultTypes.length ? r.richResultTypes.join(", ") : r.richResultsVerdict ?? "—"} />
      </dl>
      {r.mobileIssues.length > 0 && (
        <ul className="list-disc pl-5 text-destructive">
          {r.mobileIssues.map((m) => <li key={m}>{m}</li>)}
        </ul>
      )}
      {r.inspectionLink && (
        <a href={r.inspectionLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-accent underline-offset-4 hover:underline">
          Open in Search Console to request indexing <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex gap-2">
      <dt className="text-muted-foreground shrink-0">{k}:</dt>
      <dd className="break-all">{v}</dd>
    </div>
  );
}

function InspectCard() {
  const run = useServerFn(inspectPage);
  const [url, setUrl] = useState("https://uxaman.space/");
  const [r, setR] = useState<InspectionResult | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    setR(null);
    try {
      const res = await run({ data: { url } });
      if (!res.authenticated) setErr("Session expired");
      else setR(res.data);
    } catch (e2) {
      setErr(e2 instanceof Error ? e2.message : "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-2xl border border-border p-5">
      <h3 className="font-medium">Check a page</h3>
      <p className="text-xs text-muted-foreground">See how Google currently has this page in its index.</p>
      <form onSubmit={onSubmit} className="mt-3 flex gap-2 flex-wrap">
        <input
          type="url"
          required
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          aria-label="Page link"
          className="flex-1 min-w-[220px] h-9 rounded-full border border-border bg-background px-4 text-sm"
        />
        <button type="submit" disabled={busy} className={btn}>
          {busy ? "Checking…" : "Check"}
        </button>
      </form>
      {err && <p className="mt-3 text-sm text-destructive">{err}</p>}
      {r && <InspectionDetail r={r} />}
    </div>
  );
}

function BulkCard() {
  const run = useServerFn(inspectAllPages);
  const [res, setRes] = useState<BulkInspection | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  const onRun = async () => {
    setBusy(true);
    setErr(null);
    try {
      const r = await run();
      if (!r.authenticated) setErr("Session expired");
      else setRes(r.data);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Failed");
    } finally {
      setBusy(false);
    }
  };

  const sorted = res ? [...res.checked].sort((a, b) => (a.verdict === "PASS" ? 1 : 0) - (b.verdict === "PASS" ? 1 : 0)) : [];
  const indexed = res?.checked.filter((c) => c.verdict === "PASS").length ?? 0;

  return (
    <div className="rounded-2xl border border-border p-5">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h3 className="font-medium">Check all pages</h3>
          <p className="text-xs text-muted-foreground">Checks every page in your sitemap. Takes about a minute.</p>
        </div>
        <button type="button" onClick={onRun} disabled={busy} className={btn}>
          {busy ? "Checking…" : "Run check"}
        </button>
      </div>
      {err && <p className="mt-3 text-sm text-destructive">{err}</p>}
      {res && (
        <>
          <p className="mt-4 text-sm">
            <span className="font-medium tabular-nums">{indexed}</span> of {res.checked.length} pages indexed
            {res.failed.length > 0 && ` · ${res.failed.length} couldn't be checked`}
          </p>
          {res.stoppedEarly && <p className="mt-1 text-sm text-destructive">{res.stoppedEarly}</p>}
          <ul className="mt-3 divide-y divide-border/50 text-sm">
            {sorted.map((c) => (
              <li key={c.url} className="py-2">
                <button type="button" onClick={() => setOpen(open === c.url ? null : c.url)} className="w-full flex items-center gap-2 text-left">
                  <Verdict v={c.verdict} />
                  <span className="flex-1 break-all">{c.url.replace("https://uxaman.space", "") || "/"}</span>
                  <span className="text-xs text-muted-foreground">{c.coverageState}</span>
                </button>
                {open === c.url && <InspectionDetail r={c} />}
              </li>
            ))}
            {res.failed.map((f) => (
              <li key={f.url} className="py-2 flex items-center gap-2 text-muted-foreground">
                <AlertCircle className="w-4 h-4" aria-hidden="true" />
                <span className="flex-1 break-all">{f.url}</span>
                <span className="text-xs">Not checked</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export function SearchConsoleTools() {
  return (
    <SectionErrorBoundary label="search console tools">
      <section className="mb-10 rounded-3xl border border-border bg-card p-6 md:p-8 space-y-4">
        <header>
          <h2 className="text-xl md:text-2xl font-medium tracking-tight">Search Console tools</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Check indexing and manage your sitemap. To request indexing, use the Search Console link on a page result.
          </p>
        </header>
        <SitemapCard />
        <InspectCard />
        <BulkCard />
      </section>
    </SectionErrorBoundary>
  );
}
