import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import resumeAsset from "@/assets/Aman Resume.pdf.asset.json";
import { getResumeInfo } from "@/lib/admin.functions";

/**
 * Returns the best available download URL for the resume:
 * - the admin-uploaded copy from Lovable Cloud storage (with cache-buster) if present
 * - otherwise the bundled asset shipped with the site
 *
 * Uses React Query so multiple callers on the same page share one request.
 */
export function useResumeUrl() {
  const fetchInfo = useServerFn(getResumeInfo);
  const fallbackUrl = `${resumeAsset.url}?v=${resumeAsset.asset_id}`;
  const filename = resumeAsset.original_filename;

  const { data } = useQuery({
    queryKey: ["resume-info"],
    queryFn: () => fetchInfo(),
    staleTime: 5 * 60 * 1000, // 5 min — resume changes rarely
    gcTime: 30 * 60 * 1000,
    retry: 1,
  });

  const url = data?.hasUpload
    ? `/api/public/resume?v=${data.updatedAt ? encodeURIComponent(data.updatedAt) : Date.now()}`
    : fallbackUrl;

  return { url, filename };
}
