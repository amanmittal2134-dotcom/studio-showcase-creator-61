import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import resumeAsset from "@/assets/Aman Resume.pdf.asset.json";
import { getResumeInfo } from "@/lib/admin.functions";

/**
 * Returns the best available download URL for the resume:
 * - the admin-uploaded copy from Lovable Cloud storage (with cache-buster) if present
 * - otherwise the bundled asset shipped with the site
 */
export function useResumeUrl() {
  const fetchInfo = useServerFn(getResumeInfo);
  const [url, setUrl] = useState<string>(
    `${resumeAsset.url}?v=${resumeAsset.asset_id}`,
  );
  const filename = resumeAsset.original_filename;

  useEffect(() => {
    let cancelled = false;
    fetchInfo()
      .then((info) => {
        if (cancelled) return;
        if (info.hasUpload) {
          const v = info.updatedAt
            ? encodeURIComponent(info.updatedAt)
            : Date.now().toString();
          setUrl(`/api/public/resume?v=${v}`);
        }
      })
      .catch(() => {
        // Keep bundled asset fallback silently.
      });
    return () => {
      cancelled = true;
    };
  }, [fetchInfo]);

  return { url, filename };
}
