import { useEffect, useState, useCallback } from "react";
import { createFileRoute, useRouter } from "@tanstack/react-router";

import { useServerFn } from "@tanstack/react-start";
import { Copy, Check, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  adminLogin,
  adminLogout,
  adminMe,
  getContactMessages,
  markMessageRead,
  deleteMessage,
  getResumeDownloads,
  getResumeDownloadSources,
  getAdminActivityLog,
  getResumeInfo,
  uploadResume,
  exportResumeDownloadsCsv,
} from "@/lib/admin.functions";
import type { AdminActivityEntry } from "@/lib/admin-activity.server";

import { describeError, devLog } from "@/lib/error-messages";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { LaborIllusion, type LaborStep } from "@/components/portfolio/LaborIllusion";
import { SectionErrorBoundary } from "@/components/SectionErrorBoundary";

const LOGIN_STEPS: LaborStep[] = [
  { label: "Verifying credentials", ms: 700 },
  { label: "Checking permissions", ms: 650 },
  { label: "Loading dashboard", ms: 600 },
];

function AdminErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    devLog("Admin route error", error);
  }, [error]);
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-6 py-12">
      <div
        role="alert"
        className="w-full max-w-md rounded-3xl border border-destructive/40 bg-card p-8 shadow-sm text-center"
      >
        <h1 className="text-xl font-medium tracking-tight">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The admin page hit an unexpected error. You can try again — your session should still be
          valid.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              reset();
              router.invalidate();
            }}
            className="rounded-full bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 transition"
          >
            Try again
          </button>
          <a
            href="/"
            className="rounded-full border border-border px-4 py-2 text-sm hover:border-foreground/40 transition"
          >
            Go home
          </a>
        </div>
      </div>
    </main>
  );
}

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Contact Messages" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
  errorComponent: AdminErrorComponent,
  notFoundComponent: () => (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <p className="text-muted-foreground">Not found.</p>
    </main>
  ),
});


type Message = {
  id: string;
  name: string;
  email: string;
  description: string;
  created_at: string;
  read_at: string | null;
};

type Download = {
  id: string;
  location: string;
  page_path: string | null;
  user_agent: string | null;
  referrer: string | null;
  created_at: string;
};

function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<Message[] | null>(null);
  const [downloads, setDownloads] = useState<Download[] | null>(null);
  const [downloadsTotal, setDownloadsTotal] = useState<number>(0);
  const [downloadsPage, setDownloadsPage] = useState<number>(1);
  const [downloadsSort, setDownloadsSort] = useState<"newest" | "oldest">("newest");
  const [downloadsRange, setDownloadsRange] = useState<"all" | "7d" | "30d" | "90d" | "custom">("all");
  const [downloadsFrom, setDownloadsFrom] = useState<string>(""); // yyyy-mm-dd
  const [downloadsTo, setDownloadsTo] = useState<string>(""); // yyyy-mm-dd
  const [downloadsSource, setDownloadsSource] = useState<string>("all");
  const [downloadsSources, setDownloadsSources] = useState<string[]>([]);
  const [downloadsError, setDownloadsError] = useState<{
    title: string;
    description: string;
    category: string;
  } | null>(null);
  const downloadsPageSize = 20;
  const [activity, setActivity] = useState<AdminActivityEntry[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [resumeInfo, setResumeInfo] = useState<{
    hasUpload: boolean;
    updatedAt: string | null;
    size: number | null;
  } | null>(null);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeUploading, setResumeUploading] = useState(false);


  const login = useServerFn(adminLogin);
  const logout = useServerFn(adminLogout);
  const me = useServerFn(adminMe);
  const fetchMessages = useServerFn(getContactMessages);
  const markRead = useServerFn(markMessageRead);
  const removeMessage = useServerFn(deleteMessage);
  const fetchDownloads = useServerFn(getResumeDownloads);
  const fetchDownloadSources = useServerFn(getResumeDownloadSources);
  const fetchActivity = useServerFn(getAdminActivityLog);
  const fetchResumeInfo = useServerFn(getResumeInfo);
  const uploadResumeFn = useServerFn(uploadResume);
  const exportCsvFn = useServerFn(exportResumeDownloadsCsv);
  const [csvExporting, setCsvExporting] = useState(false);


  const loadMessages = useCallback(() => {
    setLoading(true);
    setError(null);
    fetchMessages()
      .then((res) => {
        if (!res.authenticated) {
          setAuthed(false);
          return;
        }
        setMessages(res.data.messages as Message[]);
      })
      .catch((e: unknown) => {
        devLog("loadMessages failed", e);
        const { description, category } = describeError(e);
        setError(description);
        if (category === "auth") setAuthed(false);
      })
      .finally(() => setLoading(false));
  }, [fetchMessages]);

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
        pageSize: downloadsPageSize,
        sort: downloadsSort,
        ...range,
        ...(downloadsSource !== "all" ? { source: downloadsSource } : {}),
      },
    })
      .then((res) => {
        if (!res.authenticated) {
          setAuthed(false);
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
        if (info.category === "auth") setAuthed(false);
      });
  }, [fetchDownloads, downloadsPage, downloadsSort, downloadsSource, computeRangeIso]);

  const loadDownloadSources = useCallback(() => {
    fetchDownloadSources()
      .then((res) => {
        if (!res.authenticated) return;
        setDownloadsSources(res.data.sources);
      })
      .catch((e: unknown) => {
        devLog("loadDownloadSources failed", e);
      });
  }, [fetchDownloadSources]);

  const loadActivity = useCallback(() => {
    fetchActivity()
      .then((res) => {
        if (!res.authenticated) {
          setAuthed(false);
          return;
        }
        setActivity(res.data.entries);
      })
      .catch((e: unknown) => {
        devLog("loadActivity failed", e);
        const { category } = describeError(e);
        if (category === "auth") setAuthed(false);
      });
  }, [fetchActivity]);

  const loadResumeInfo = useCallback(() => {
    fetchResumeInfo()
      .then((info) => setResumeInfo(info))
      .catch((e: unknown) => {
        devLog("loadResumeInfo failed", e);
      });
  }, [fetchResumeInfo]);

  useEffect(() => {
    me()
      .then((res) => setAuthed(res.authenticated))
      .catch(() => setAuthed(false));
  }, [me]);

  useEffect(() => {
    if (authed) {
      loadMessages();
      loadDownloads();
      loadDownloadSources();
      loadActivity();
      loadResumeInfo();
    }
  }, [authed, loadMessages, loadDownloads, loadDownloadSources, loadActivity, loadResumeInfo]);

  const handleResumeUpload = async () => {
    if (!resumeFile) return;
    if (resumeFile.type && resumeFile.type !== "application/pdf") {
      toast.error("Only PDF files are allowed");
      return;
    }
    setResumeUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", resumeFile);
      await uploadResumeFn({ data: fd });
      toast.success("Resume updated");
      setResumeFile(null);
      loadResumeInfo();
    } catch (e: unknown) {
      devLog("uploadResume failed", e);
      const { title, description, category } = describeError(e);
      toast.error(title, { description });
      if (category === "auth") setAuthed(false);
    } finally {
      setResumeUploading(false);
    }
  };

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
        setAuthed(false);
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
      if (category === "auth") setAuthed(false);
    } finally {
      setCsvExporting(false);
    }
  };




  const handleCopyEmail = async (id: string, email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedId(id);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1500);
    } catch {
      toast.error("Couldn't copy email");
    }
  };

  const handleMarkRead = async (id: string) => {
    const msg = messages?.find((m) => m.id === id);
    if (!msg || msg.read_at) return;
    const stamp = new Date().toISOString();
    setMessages((prev) =>
      prev ? prev.map((m) => (m.id === id ? { ...m, read_at: stamp } : m)) : prev,
    );
    try {
      await markRead({ data: { id } });
    } catch (e: unknown) {
      devLog("markRead failed", e);
      const { title, description, category } = describeError(e);
      toast.error(title, { description });
      setMessages((prev) =>
        prev ? prev.map((m) => (m.id === id ? { ...m, read_at: null } : m)) : prev,
      );
      if (category === "auth") setAuthed(false);
    }
  };

  const handleDelete = async (id: string) => {
    const snapshot = messages;
    setMessages((cur) => (cur ? cur.filter((m) => m.id !== id) : cur));
    try {
      await removeMessage({ data: { id } });
      toast.success("Message deleted");
    } catch (e: unknown) {
      devLog("deleteMessage failed", e);
      const { title, description, category } = describeError(e);
      toast.error(title, { description });
      setMessages(snapshot);
      if (category === "auth") setAuthed(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Signed out");
    } catch (e: unknown) {
      devLog("logout failed", e);
      const { title, description } = describeError(e);
      toast.error(title, { description });
    } finally {
      // Always drop local session state — even a failed server logout
      // shouldn't leave the UI stuck in an authenticated view.
      setAuthed(false);
      setMessages(null);
      setDownloads(null);
      setActivity(null);
      setResumeInfo(null);
      setResumeFile(null);
    }
  };


  if (authed === null) {
    return (
      <main className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <p className="text-muted-foreground">Loading…</p>
      </main>
    );
  }

  if (!authed) {
    return (
      <LoginForm
        onLogin={async (email, password) => {
          await login({ data: { email, password } });
          setAuthed(true);
        }}
      />
    );
  }

  const unreadCount = messages?.filter((m) => !m.read_at).length ?? 0;

  return (
    <main className="min-h-screen bg-background text-foreground px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-medium tracking-tight">
              Contact messages
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {messages
                ? `${messages.length} total · ${unreadCount} unread`
                : "Loading…"}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-full border border-border px-4 py-2 text-sm hover:border-foreground/40 transition-colors"
          >
            Sign out
          </button>

        </header>

        <SectionErrorBoundary label="resume upload" onRetry={loadResumeInfo}>
        <section className="mb-10 rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <div>
              <h2 className="text-lg font-medium tracking-tight">Resume file</h2>
              <p className="text-xs text-muted-foreground mt-1">
                Upload a PDF to replace the CV shown on the site. Max 10&nbsp;MB.
              </p>
            </div>
            {resumeInfo?.hasUpload && (
              <a
                href={`/api/public/resume?v=${encodeURIComponent(
                  resumeInfo.updatedAt ?? Date.now().toString(),
                )}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border px-3 py-1.5 text-xs hover:border-foreground/40 transition"
              >
                View current
              </a>
            )}
          </div>

          <div className="mt-4 text-xs text-muted-foreground">
            {resumeInfo === null && "Loading current version…"}
            {resumeInfo && !resumeInfo.hasUpload && (
              <>No custom upload yet — the site is serving the bundled default CV.</>
            )}
            {resumeInfo?.hasUpload && (
              <>
                Current: <span className="font-mono">current.pdf</span>
                {resumeInfo.size != null && (
                  <> · {(resumeInfo.size / 1024).toFixed(0)} KB</>
                )}
                {resumeInfo.updatedAt && (
                  <> · updated {new Date(resumeInfo.updatedAt).toLocaleString()}</>
                )}
              </>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm cursor-pointer hover:border-foreground/40 transition">
              <input
                type="file"
                accept="application/pdf,.pdf"
                className="sr-only"
                onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
              />
              <span>{resumeFile ? "Change file" : "Choose PDF"}</span>
            </label>
            {resumeFile && (
              <span className="text-xs text-muted-foreground truncate max-w-[220px]">
                {resumeFile.name} · {(resumeFile.size / 1024).toFixed(0)} KB
              </span>
            )}
            <button
              type="button"
              onClick={handleResumeUpload}
              disabled={!resumeFile || resumeUploading}
              className="rounded-full bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {resumeUploading ? "Uploading…" : "Upload & replace"}
            </button>
            {resumeFile && !resumeUploading && (
              <button
                type="button"
                onClick={() => setResumeFile(null)}
                className="text-xs text-muted-foreground hover:text-foreground transition"
              >
                Clear
              </button>
            )}
          </div>
        </section>
        </SectionErrorBoundary>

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
                    setDownloadsRange(e.target.value as typeof downloadsRange);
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
                  {downloads ? downloadsTotal : "—"}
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
              {Array.from({ length: Math.min(downloadsPageSize, 6) }).map((_, i) => (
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
          {downloadsTotal > downloadsPageSize && (() => {
            const totalPages = Math.max(1, Math.ceil(downloadsTotal / downloadsPageSize));
            const from = (downloadsPage - 1) * downloadsPageSize + 1;
            const to = Math.min(downloadsPage * downloadsPageSize, downloadsTotal);
            return (
              <div className="mt-4 flex items-center justify-between gap-3 text-xs text-muted-foreground flex-wrap">
                <span>
                  Showing {from}–{to} of {downloadsTotal}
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

        <SectionErrorBoundary label="admin activity" onRetry={loadActivity}>
        <section className="mb-10 rounded-2xl border border-border bg-card p-6 shadow-sm">

          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <div>
              <h2 className="text-lg font-medium tracking-tight">Admin activity</h2>
              <p className="text-xs text-muted-foreground mt-1">
                Login, logout, and forbidden access attempts (in-memory, most recent first).
              </p>
            </div>
            <button
              type="button"
              onClick={loadActivity}
              className="rounded-full border border-border px-3 py-1.5 text-xs hover:border-foreground/40 transition"
            >
              Refresh
            </button>
          </div>
          {!activity && (
            <p className="mt-5 text-sm text-muted-foreground">Loading activity…</p>
          )}
          {activity && activity.length === 0 && (
            <p className="mt-5 text-sm text-muted-foreground">No activity recorded yet.</p>
          )}
          {activity && activity.length > 0 && (
            <ul className="mt-5 max-h-96 overflow-y-auto divide-y divide-border pr-1 font-mono text-xs">
              {activity.map((a, i) => {
                const bad = a.event === "forbidden" || a.event === "login_failed" || a.event === "login_rate_limited" || a.event === "session_expired" || a.event === "session_missing";
                return (
                  <li key={`${a.timestamp}-${i}`} className="py-2 flex items-start gap-3">
                    <time className="text-muted-foreground shrink-0 w-44">
                      {new Date(a.timestamp).toLocaleString()}
                    </time>
                    <span
                      className={`inline-block rounded px-1.5 py-0.5 shrink-0 uppercase tracking-wide ${
                        bad
                          ? "bg-destructive/10 text-destructive"
                          : "bg-foreground/5 text-foreground/80"
                      }`}
                    >
                      {a.event}
                    </span>
                    <span className="text-muted-foreground truncate">
                      ip={a.ip}
                      {a.path ? ` · ${a.path}` : ""}
                      {a.email ? ` · ${a.email}` : ""}
                      {a.detail ? ` · ${a.detail}` : ""}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
        </SectionErrorBoundary>

        <SectionErrorBoundary label="contact messages" onRetry={loadMessages}>



        {loading && <p className="text-muted-foreground">Loading messages…</p>}
        {error && <p className="text-destructive">{error}</p>}

        {messages && messages.length === 0 && (
          <div className="rounded-2xl border border-border p-10 text-center text-muted-foreground">
            No messages yet.
          </div>
        )}

        {messages && messages.length > 0 && (
          <ul className="space-y-4">
            {messages.map((m) => {
              const unread = !m.read_at;
              return (
                <li
                  key={m.id}
                  onClick={() => handleMarkRead(m.id)}
                  className={`rounded-2xl border p-6 shadow-sm transition-colors cursor-pointer ${
                    unread
                      ? "border-foreground/30 bg-card ring-1 ring-foreground/10"
                      : "border-border bg-card/60"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        {unread && (
                          <span
                            aria-label="Unread"
                            className="inline-block h-2.5 w-2.5 rounded-full bg-red-500 shrink-0"
                          />
                        )}
                        <div
                          className={`text-base ${
                            unread ? "font-bold" : "font-medium text-muted-foreground"
                          }`}
                        >
                          {m.name}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <a
                          href={`mailto:${m.email}`}
                          onClick={(e) => e.stopPropagation()}
                          className={`text-sm hover:text-foreground ${
                            unread ? "text-foreground font-medium" : "text-muted-foreground"
                          }`}
                        >
                          {m.email}
                        </a>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopyEmail(m.id, m.email);
                          }}
                          aria-label="Copy email"
                          title="Copy email"
                          className="inline-flex items-center justify-center h-7 w-7 rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-foreground/40 transition"
                        >
                          {copiedId === m.id ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <time className="text-xs text-muted-foreground">
                        {new Date(m.created_at).toLocaleString()}
                      </time>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteTargetId(m.id);
                        }}
                        aria-label="Delete message"
                        title="Delete message"
                        className="inline-flex items-center justify-center h-8 w-8 rounded-md border border-border text-muted-foreground hover:text-destructive hover:border-destructive/50 transition"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p
                    className={`mt-4 whitespace-pre-wrap text-sm leading-relaxed ${
                      unread ? "text-foreground font-medium" : "text-muted-foreground"
                    }`}
                  >
                    {m.description}
                  </p>
                </li>
              );
            })}
          </ul>

        )}
        </SectionErrorBoundary>
      </div>
      <AlertDialog

        open={deleteTargetId !== null}
        onOpenChange={(open) => !open && setDeleteTargetId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this message?</AlertDialogTitle>
            <AlertDialogDescription>
              Do you really want to delete this message? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>No</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (deleteTargetId) handleDelete(deleteTargetId);
                setDeleteTargetId(null);
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Yes, delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}

function LoginForm({
  onLogin,
}: {
  onLogin: (email: string, password: string) => Promise<void>;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-6 py-12">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError(null);
          try {
            await onLogin(email, password);
          } catch (err) {
            devLog("admin login failed", err);
            const { description } = describeError(err);
            setError(description);
          } finally {
            setBusy(false);
          }
        }}
        className="w-full max-w-sm rounded-3xl border border-border bg-card p-8 shadow-sm space-y-5"
      >
        <div>
          <h1 className="text-2xl font-medium tracking-tight">Admin sign in</h1>
          <p className="text-sm text-muted-foreground mt-1">Restricted area.</p>
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-muted-foreground">
            Email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-foreground/10"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-muted-foreground">
            Password
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-foreground/10"
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        {busy && (
          <LaborIllusion steps={LOGIN_STEPS} active={busy} />
        )}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-full bg-foreground text-background py-3 text-sm font-medium hover:opacity-90 transition disabled:opacity-50"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
