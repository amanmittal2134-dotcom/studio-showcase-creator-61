/**
 * First-party site analytics: a public page-view tracker plus an
 * admin-only aggregate read for the /admin "Analytics" tab.
 */
import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import type { AdminReadResult } from "./admin-read-types";

function sourceFromReferrer(ref: string, host: string): string {
  if (!ref) return "Direct";
  if (ref.startsWith("utm:")) {
    const v = ref.slice(4).trim().slice(0, 40);
    return v ? v.charAt(0).toUpperCase() + v.slice(1) : "Direct";
  }
  try {
    const h = new URL(ref).hostname.replace(/^www\./, "");
    if (!h || h === host.replace(/^www\./, "") || /lovable(project)?\.(com|app|dev)$/.test(h)) return "Direct";
    if (/google\./.test(h)) return "Google";
    if (/bing\./.test(h)) return "Bing";
    if (/linkedin\./.test(h)) return "LinkedIn";
    if (/(chatgpt|openai|perplexity|claude)\./.test(h)) return "AI search";
    return h;
  } catch {
    return ref.startsWith("android-app://") ? ref.replace("android-app://", "").split("/")[0] : "Direct";
  }
}

export const trackPageView = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      path: z.string().min(1).max(300),
      referrer: z.string().max(500).optional().default(""),
      sessionId: z.string().max(64).optional(),
    }),
  )
  .handler(async ({ data }) => {
    if (data.path.startsWith("/admin")) return { ok: true };
    const ua = getRequestHeader("user-agent") ?? "";
    if (/bot|crawl|spider|lighthouse|headless/i.test(ua)) return { ok: true };
    const host = getRequestHeader("host") ?? "";
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin.from("page_views").insert({
      path: data.path.split("?")[0],
      source: sourceFromReferrer(data.referrer, host),
      country: getRequestHeader("cf-ipcountry") ?? null,
      device: /mobi|android|iphone|ipad/i.test(ua) ? "Mobile" : "Desktop",
      session_id: data.sessionId ?? null,
    });
    return { ok: true };
  });

type Count = { label: string; count: number };
export type SiteAnalytics = {
  visits: number;
  pageviews: number;
  sources: Count[];
  pages: Count[];
  countries: Count[];
  devices: Count[];
};

export const getSiteAnalytics = createServerFn({ method: "POST" })
  .inputValidator(z.object({ days: z.number().int().min(1).max(365) }))
  .handler(async ({ data }): Promise<AdminReadResult<SiteAnalytics>> => {
    const empty: SiteAnalytics = { visits: 0, pageviews: 0, sources: [], pages: [], countries: [], devices: [] };
    const { withAdminRead } = await import("./admin-read.server");
    return withAdminRead(empty, "getSiteAnalytics", async () => {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const since = new Date(Date.now() - data.days * 86400000).toISOString();
      const { data: rows, error } = await supabaseAdmin
        .from("page_views")
        .select("path, source, country, device, session_id")
        .gte("created_at", since)
        .limit(50000);
      if (error) throw new Error(error.message);
      const r = rows ?? [];
      const sessions = new Map<string, (typeof r)[number]>();
      r.forEach((v, i) => {
        const k = v.session_id ?? `x${i}`;
        if (!sessions.has(k)) sessions.set(k, v);
      });
      const tally = (items: string[]) => {
        const m = new Map<string, number>();
        items.forEach((x) => m.set(x, (m.get(x) ?? 0) + 1));
        return [...m].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count).slice(0, 10);
      };
      const first = [...sessions.values()];
      const pagesPerSession = new Set(r.map((v, i) => `${v.session_id ?? i}|${v.path}`));
      return {
        visits: first.length,
        pageviews: r.length,
        sources: tally(first.map((v) => v.source)),
        pages: tally([...pagesPerSession].map((k) => k.split("|")[1])),
        countries: tally(first.map((v) => v.country || "Unknown")),
        devices: tally(first.map((v) => v.device)),
      };
    });
  });
