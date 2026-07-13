import resumeAsset from "@/assets/Aman Resume.pdf.asset.json";

/**
 * Returns the resume download URL + filename.
 *
 * Uses the stable `/api/public/resume` endpoint which serves the
 * admin-uploaded copy from Lovable Cloud storage when present and
 * transparently falls back (302) to the bundled asset shipped with
 * the site. Kept as a hook (rather than a const) so callers keep
 * their existing API and we can reintroduce dynamic state later
 * without touching every call site.
 *
 * This intentionally avoids importing `admin.functions` — doing so
 * pulled the admin server-function chunk (and its Supabase auth
 * middleware transitives) into every page that shows a "Download
 * CV" button, hurting mobile LCP.
 */
export function useResumeUrl() {
  return {
    url: "/api/public/resume",
    filename: resumeAsset.original_filename,
  };
}
