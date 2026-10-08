/**
 * Server-only Google Search Console helpers (connector gateway).
 * Every per-site call re-lists verified properties and picks the one
 * covering uxaman.space, so no property identifier is hardcoded.
 */
const GATEWAY = "https://connector-gateway.lovable.dev/google_search_console";
export const SITE_HOST = "uxaman.space";
export const SITE_ORIGIN = `https://${SITE_HOST}`;
export const SITEMAP_URL = `${SITE_ORIGIN}/sitemap.xml`;

export class GscError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

function headers(): Record<string, string> {
  const lovableKey = process.env.LOVABLE_API_KEY;
  const connectionKey = process.env.GOOGLE_SEARCH_CONSOLE_API_KEY;
  if (!lovableKey || !connectionKey) {
    throw new Error("Search Console is not connected to this project yet");
  }
  return { Authorization: `Bearer ${lovableKey}`, "X-Connection-Api-Key": connectionKey };
}

export async function gscFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${GATEWAY}${path}`, {
    ...init,
    headers: { ...headers(), "Content-Type": "application/json", ...(init.headers ?? {}) },
  });
  if (!res.ok) {
    const text = await res.text();
    if (res.status === 403) {
      throw new GscError("Your Google account can't access this Search Console property", 403);
    }
    throw new GscError(`Search Console request failed [${res.status}]: ${text}`, res.status);
  }
  if (res.status === 204) return undefined as T;
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

export async function resolveSiteUrl(): Promise<string> {
  const { siteEntry = [] } = await gscFetch<{
    siteEntry?: Array<{ siteUrl: string; permissionLevel?: string }>;
  }>("/webmasters/v3/sites");
  const match = siteEntry.find(
    (e) =>
      e.permissionLevel !== "siteUnverifiedUser" &&
      (e.siteUrl === `sc-domain:${SITE_HOST}` ||
        e.siteUrl === `${SITE_ORIGIN}/` ||
        e.siteUrl === `https://www.${SITE_HOST}/`),
  );
  if (!match) throw new Error(`No verified Search Console property covers ${SITE_HOST}`);
  return match.siteUrl;
}

export const enc = encodeURIComponent;

/** Only allow inspecting URLs on the site itself. */
export function assertOwnUrl(url: string): string {
  const u = new URL(url);
  if (u.protocol !== "https:" || (u.hostname !== SITE_HOST && u.hostname !== `www.${SITE_HOST}`)) {
    throw new Error(`Only ${SITE_HOST} pages can be checked`);
  }
  return u.href;
}

export type InspectionResult = {
  url: string;
  verdict: string;
  coverageState: string;
  indexingState: string;
  pageFetchState: string;
  robotsTxtState: string;
  lastCrawlTime: string | null;
  googleCanonical: string | null;
  userCanonical: string | null;
  crawledAs: string | null;
  mobileVerdict: string | null;
  mobileIssues: string[];
  richResultsVerdict: string | null;
  richResultTypes: string[];
  inspectionLink: string | null;
};

type RawInspection = {
  inspectionResult?: {
    inspectionResultLink?: string;
    indexStatusResult?: {
      verdict?: string;
      coverageState?: string;
      indexingState?: string;
      pageFetchState?: string;
      robotsTxtState?: string;
      lastCrawlTime?: string;
      googleCanonical?: string;
      userCanonical?: string;
      crawledAs?: string;
    };
    mobileUsabilityResult?: { verdict?: string; issues?: Array<{ message?: string; issueType?: string }> };
    richResultsResult?: { verdict?: string; detectedItems?: Array<{ richResultType?: string }> };
  };
};

export async function inspect(siteUrl: string, url: string): Promise<InspectionResult> {
  const raw = await gscFetch<RawInspection>("/v1/urlInspection/index:inspect", {
    method: "POST",
    body: JSON.stringify({ inspectionUrl: url, siteUrl }),
  });
  const r = raw.inspectionResult ?? {};
  const i = r.indexStatusResult ?? {};
  return {
    url,
    verdict: i.verdict ?? "UNKNOWN",
    coverageState: i.coverageState ?? "Unknown",
    indexingState: i.indexingState ?? "",
    pageFetchState: i.pageFetchState ?? "",
    robotsTxtState: i.robotsTxtState ?? "",
    lastCrawlTime: i.lastCrawlTime ?? null,
    googleCanonical: i.googleCanonical ?? null,
    userCanonical: i.userCanonical ?? null,
    crawledAs: i.crawledAs ?? null,
    mobileVerdict: r.mobileUsabilityResult?.verdict ?? null,
    mobileIssues: (r.mobileUsabilityResult?.issues ?? []).map((x) => x.message ?? x.issueType ?? "Issue"),
    richResultsVerdict: r.richResultsResult?.verdict ?? null,
    richResultTypes: (r.richResultsResult?.detectedItems ?? []).map((x) => x.richResultType ?? "Item"),
    inspectionLink: r.inspectionResultLink ?? null,
  };
}

export async function readSitemapUrls(): Promise<string[]> {
  const res = await fetch(SITEMAP_URL);
  if (!res.ok) throw new Error(`Could not read sitemap [${res.status}]`);
  const xml = await res.text();
  const urls = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
  return [...new Set(urls)].filter((u) => {
    try {
      assertOwnUrl(u);
      return true;
    } catch {
      return false;
    }
  });
}
