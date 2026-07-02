/**
 * Admin resume-upload panel.
 *
 * Shows metadata about the currently-served resume (size, updated time)
 * and provides a PDF picker + upload button. Uploads go through the
 * `uploadResume` server function, which validates size/type and stores the
 * file at `resumes/current.pdf`. Successful uploads refresh the display
 * so the new size/timestamp appear immediately.
 */
import { useCallback, useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { getResumeInfo, uploadResume } from "@/lib/admin.functions";
import { describeError, devLog } from "@/lib/error-messages";
import { SectionErrorBoundary } from "@/components/SectionErrorBoundary";

type ResumeInfoState = {
  hasUpload: boolean;
  updatedAt: string | null;
  size: number | null;
} | null;

export function ResumeUploadPanel({
  onSessionExpired,
}: {
  onSessionExpired: () => void;
}) {
  const fetchResumeInfo = useServerFn(getResumeInfo);
  const uploadResumeFn = useServerFn(uploadResume);

  const [resumeInfo, setResumeInfo] = useState<ResumeInfoState>(null);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeUploading, setResumeUploading] = useState(false);

  const loadResumeInfo = useCallback(() => {
    fetchResumeInfo()
      .then((info) => setResumeInfo(info))
      .catch((e: unknown) => devLog("loadResumeInfo failed", e));
  }, [fetchResumeInfo]);

  useEffect(() => {
    loadResumeInfo();
  }, [loadResumeInfo]);

  const handleUpload = async () => {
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
      if (category === "auth") onSessionExpired();
    } finally {
      setResumeUploading(false);
    }
  };

  return (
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
              {resumeInfo.size != null && <> · {(resumeInfo.size / 1024).toFixed(0)} KB</>}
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
            onClick={handleUpload}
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
  );
}
