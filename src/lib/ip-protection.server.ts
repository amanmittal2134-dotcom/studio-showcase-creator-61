import { visitorIp, detectAiCrawler } from "./ip-protection";

/** Private enforcement reads only; no IP data is returned to visitors. */
export async function checkIpProtection(request: Request): Promise<Response | null> {
  const ip = visitorIp(request.headers);
  if (!ip) return null;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.from("blocked_ips").select("ip").eq("ip", ip).maybeSingle();
  if (error) {
    console.error("[ip-protection] Block lookup unavailable");
    return new Response("Temporarily unavailable. Please try again.", { status: 503, headers: { "cache-control": "no-store", "retry-after": "60" } });
  }
  if (data) {
    // A verified admin can still reach controls to undo an accidental/shared-IP block.
    const { getSessionCookieFromHeader, verifySessionToken } = await import("./admin.server");
    const token = getSessionCookieFromHeader(request.headers.get("cookie"));
    if (!token || !(await verifySessionToken(token))) {
      return new Response("Access denied.", { status: 403, headers: { "cache-control": "no-store", "content-type": "text/plain; charset=utf-8" } });
    }
  }
  const userAgent = request.headers.get("user-agent") ?? "";
  const bot = detectAiCrawler(userAgent);
  if (bot) {
    // Await the write: workers may stop background promises after the response.
    const { error: logError } = await supabaseAdmin.rpc("record_ai_bot_sighting", {
      _ip: ip, _bot: bot, _user_agent: userAgent.slice(0, 500), _path: new URL(request.url).pathname.slice(0, 500),
    });
    if (logError) console.error("[ip-protection] Crawler log unavailable");
  }
  return null;
}