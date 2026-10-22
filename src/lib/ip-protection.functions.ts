import { createServerFn } from "@tanstack/react-start";
import { getRequest, getRequestHeader, setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { canBlockIp, normalizeIp, visitorIp } from "./ip-protection";

const ipInput = z.string().trim().max(50).transform((value, ctx) => {
  const ip = normalizeIp(value);
  if (!ip) { ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Enter a valid IPv4 or IPv6 address" }); return z.NEVER; }
  return ip;
});

export const getIpProtection = createServerFn({ method: "POST" }).handler(async () => {
  setResponseHeader("Cache-Control", "no-store");
  const { withAdminRead } = await import("./admin-read.server");
  return withAdminRead({ blocked: [] as { ip: string; reason: string; created_at: string }[], sightings: [] as { ip: string; bot: string; path: string; last_seen: string; requests: number; user_agent: string }[], currentIp: null as string | null }, "getIpProtection", async () => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const [blocked, sightings] = await Promise.all([
      supabaseAdmin.from("blocked_ips").select("ip, reason, created_at").order("created_at", { ascending: false }),
      supabaseAdmin.from("ai_bot_sightings").select("ip, bot, path, last_seen, requests, user_agent").gte("last_seen", new Date(Date.now() - 30 * 86400000).toISOString()).order("last_seen", { ascending: false }).limit(100),
    ]);
    if (blocked.error || sightings.error) throw new Error("Unable to load IP protection");
    return {
      blocked: (blocked.data ?? []).map((row) => ({ ...row, ip: String(row.ip) })),
      sightings: (sightings.data ?? []).map((row) => ({ ...row, ip: String(row.ip) })),
      currentIp: visitorIp(getRequest().headers),
    };
  });
});

export const setIpBlock = createServerFn({ method: "POST" })
  .inputValidator(z.object({ ip: ipInput, blocked: z.boolean(), reason: z.string().trim().max(200).default("") }))
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "no-store");
    const origin = getRequestHeader("origin");
    if (origin && origin !== new URL(getRequest().url).origin) throw new Error("Forbidden");
    const { getSessionCookieFromHeader, verifySessionToken } = await import("./admin.server");
    if (!(await verifySessionToken(getSessionCookieFromHeader(getRequestHeader("cookie"))))) throw new Error("Unauthorized");
    if (data.blocked && !canBlockIp(data.ip, visitorIp(getRequest().headers))) throw new Error("You cannot block your current IP address");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const result = data.blocked
      ? await supabaseAdmin.from("blocked_ips").upsert({ ip: data.ip, reason: data.reason })
      : await supabaseAdmin.from("blocked_ips").delete().eq("ip", data.ip);
    if (result.error) throw new Error("Unable to update IP block");
    const { recordAdminActivity } = await import("./admin-activity.server");
    recordAdminActivity({ event: data.blocked ? "ip_blocked" : "ip_unblocked", ip: visitorIp(getRequest().headers) ?? "unknown", detail: data.ip });
    return { ok: true };
  });