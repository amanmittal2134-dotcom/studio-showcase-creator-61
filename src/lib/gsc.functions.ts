/**
 * Admin-only Google Search Console server functions: performance stats with
 * date range / device / country filters, single-URL inspection, sitemap
 * status + resubmit, and a bulk check of every sitemap URL.
 * All go through `withAdminRead`, which rejects requests without a valid
 * admin session. Server helpers are imported dynamically.
 */
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { AdminReadResult } from "./admin-read-types";
import type { InspectionResult } from "./gsc.server";

export type { InspectionResult } from "./gsc.server";

type Metric = { clicks: number; impressions: number; ctr: number; position: number };
export type SearchConsoleData = {
  siteUrl: string;
  startDate: string;
  endDate: string;
  totals: Metric;
  byDate: Array<Metric & { date: string }>;
  topQueries: Array<Metric & { query: string }>;
  topPages: Array<Metric & { page: string }>;
  countries: string[];
};

const EMPTY: SearchConsoleData = {
  siteUrl: "",
  startDate: "",
  endDate: "",
  totals: { clicks: 0, impressions: 0, ctr: 0, position: 0 },
  byDate: [],
  topQueries: [],
  topPages: [],
  countries: [],
};

type Row = { keys?: string[]; clicks?: number; impressions?: number; ctr?: number; position?: number };
const metric = (r: Row): Metric => ({
  clicks: r.clicks ?? 0,
  impressions: r.impressions ?? 0,
  ctr: r.ctr ?? 0,
  position: r.position ?? 0,
});

const statsInput = z.object({
  days: z.union([z.literal(7), z.literal(28), z.literal(90)]).default(28),
  device: z.enum(["all", "DESKTOP", "MOBILE", "TABLET"]).default("all"),
  country: z.string().regex(/^(all|[a-z]{3})$/).default("all"),
});

export const getSearchConsoleStats = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => statsInput.parse(d ?? {}))
  .handler(async ({ data }): Promise<AdminReadResult<SearchConsoleData>> => {
    const { withAdminRead } = await import("./admin-read.server");
    return withAdminRead(EMPTY, "getSearchConsoleStats", async () => {
      const { gscFetch, resolveSiteUrl, enc } = await import("./gsc.server");
      const siteUrl = await resolveSiteUrl();
      const end = new Date(Date.now() - 2 * 86400000);
      const start = new Date(end.getTime() - (data.days - 1) * 86400000);
      const fmt = (d: Date) => d.toISOString().slice(0, 10);
      const filters: Array<{ dimension: string; expression: string }> = [];
      if (data.device !== "all") filters.push({ dimension: "device", expression: data.device });
      if (data.country !== "all") filters.push({ dimension: "country", expression: data.country });
      const base = {
        startDate: fmt(start),
        endDate: fmt(end),
        rowLimit: 1000,
        ...(filters.length ? { dimensionFilterGroups: [{ filters }] } : {}),
      };
      const q = (body: Record<string, unknown>) =>
        gscFetch<{ rows?: Row[] }>(`/webmasters/v3/sites/${enc(siteUrl)}/searchAnalytics/query`, {
          method: "POST",
          body: JSON.stringify({ ...base, ...body }),
        }).then((r) => r?.rows ?? []);

      const [dates, queries, pages, countries] = await Promise.all([
        q({ dimensions: ["date"] }),
        q({ dimensions: ["query"], rowLimit: 25 }),
        q({ dimensions: ["page"], rowLimit: 25 }),
        // Country list ignores the country filter so the picker stays complete.
        gscFetch<{ rows?: Row[] }>(`/webmasters/v3/sites/${enc(siteUrl)}/searchAnalytics/query`, {
          method: "POST",
          body: JSON.stringify({ startDate: base.startDate, endDate: base.endDate, dimensions: ["country"], rowLimit: 50 }),
        }).then((r) => r?.rows ?? []),
      ]);

      const byDate = dates
        .map((r) => ({ date: r.keys?.[0] ?? "", ...metric(r) }))
        .sort((a, b) => a.date.localeCompare(b.date));
      const clicks = byDate.reduce((s, r) => s + r.clicks, 0);
      const impressions = byDate.reduce((s, r) => s + r.impressions, 0);
      return {
        siteUrl,
        startDate: base.startDate,
        endDate: base.endDate,
        totals: {
          clicks,
          impressions,
          ctr: impressions > 0 ? clicks / impressions : 0,
          position: byDate.length ? byDate.reduce((s, r) => s + r.position, 0) / byDate.length : 0,
        },
        byDate,
        topQueries: queries.map((r) => ({ query: r.keys?.[0] ?? "", ...metric(r) })),
        topPages: pages.map((r) => ({ page: r.keys?.[0] ?? "", ...metric(r) })),
        countries: countries.map((r) => r.keys?.[0] ?? "").filter(Boolean),
      };
    });
  });

export const inspectPage = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ url: z.string().url().max(500) }).parse(d))
  .handler(async ({ data }): Promise<AdminReadResult<InspectionResult | null>> => {
    const { withAdminRead } = await import("./admin-read.server");
    return withAdminRead<InspectionResult | null>(null, "inspectPage", async () => {
      const { inspect, resolveSiteUrl, assertOwnUrl } = await import("./gsc.server");
      const url = assertOwnUrl(data.url);
      return inspect(await resolveSiteUrl(), url);
    });
  });

export type SitemapStatus = {
  path: string;
  lastSubmitted: string | null;
  lastDownloaded: string | null;
  isPending: boolean;
  errors: number;
  warnings: number;
  submittedUrls: number;
};

type RawSitemap = {
  path?: string;
  lastSubmitted?: string;
  lastDownloaded?: string;
  isPending?: boolean;
  errors?: string;
  warnings?: string;
  contents?: Array<{ submitted?: string }>;
};

async function loadSitemap(): Promise<SitemapStatus> {
  const { gscFetch, resolveSiteUrl, enc, SITEMAP_URL } = await import("./gsc.server");
  const siteUrl = await resolveSiteUrl();
  const s = await gscFetch<RawSitemap>(
    `/webmasters/v3/sites/${enc(siteUrl)}/sitemaps/${enc(SITEMAP_URL)}`,
  );
  return {
    path: s.path ?? SITEMAP_URL,
    lastSubmitted: s.lastSubmitted ?? null,
    lastDownloaded: s.lastDownloaded ?? null,
    isPending: !!s.isPending,
    errors: Number(s.errors ?? 0),
    warnings: Number(s.warnings ?? 0),
    submittedUrls: (s.contents ?? []).reduce((n, c) => n + Number(c.submitted ?? 0), 0),
  };
}

const EMPTY_SITEMAP: SitemapStatus = {
  path: "",
  lastSubmitted: null,
  lastDownloaded: null,
  isPending: false,
  errors: 0,
  warnings: 0,
  submittedUrls: 0,
};

export const getSitemapStatus = createServerFn({ method: "POST" }).handler(
  async (): Promise<AdminReadResult<SitemapStatus>> => {
    const { withAdminRead } = await import("./admin-read.server");
    return withAdminRead(EMPTY_SITEMAP, "getSitemapStatus", loadSitemap);
  },
);

export const resubmitSitemap = createServerFn({ method: "POST" }).handler(
  async (): Promise<AdminReadResult<SitemapStatus>> => {
    const { withAdminRead } = await import("./admin-read.server");
    return withAdminRead(EMPTY_SITEMAP, "resubmitSitemap", async () => {
      const { gscFetch, resolveSiteUrl, enc, SITEMAP_URL } = await import("./gsc.server");
      const siteUrl = await resolveSiteUrl();
      await gscFetch(`/webmasters/v3/sites/${enc(siteUrl)}/sitemaps/${enc(SITEMAP_URL)}`, {
        method: "PUT",
      });
      return loadSitemap();
    });
  },
);

export type BulkInspection = {
  checked: InspectionResult[];
  failed: Array<{ url: string; error: string }>;
  stoppedEarly: string | null;
};

export const inspectAllPages = createServerFn({ method: "POST" }).handler(
  async (): Promise<AdminReadResult<BulkInspection>> => {
    const { withAdminRead } = await import("./admin-read.server");
    return withAdminRead<BulkInspection>(
      { checked: [], failed: [], stoppedEarly: null },
      "inspectAllPages",
      async () => {
        const { inspect, resolveSiteUrl, readSitemapUrls, GscError } = await import("./gsc.server");
        const siteUrl = await resolveSiteUrl();
        const urls = (await readSitemapUrls()).slice(0, 60);
        const out: BulkInspection = { checked: [], failed: [], stoppedEarly: null };
        // Small batches; stop the whole run on 403 (access) or 429 (rate limit).
        for (let i = 0; i < urls.length; i += 4) {
          const batch = urls.slice(i, i + 4);
          const results = await Promise.allSettled(batch.map((u) => inspect(siteUrl, u)));
          for (let j = 0; j < results.length; j++) {
            const r = results[j];
            if (r.status === "fulfilled") out.checked.push(r.value);
            else {
              const err = r.reason;
              if (err instanceof GscError && (err.status === 403 || err.status === 429)) {
                out.stoppedEarly =
                  err.status === 429
                    ? "Google's daily check limit was reached. Try again later."
                    : err.message;
              }
              out.failed.push({ url: batch[j], error: err instanceof Error ? err.message : String(err) });
            }
          }
          if (out.stoppedEarly) break;
        }
        return out;
      },
    );
  },
);
