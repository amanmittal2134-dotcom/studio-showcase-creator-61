import ipaddr from "ipaddr.js";

export function normalizeIp(value: string): string | null {
  if (!value || value.includes("/") || !ipaddr.isValid(value)) return null;
  return ipaddr.process(value).toString();
}

// Only the hosting edge's client-IP header is trusted; forwarded headers can be forged.
export function visitorIp(headers: Headers): string | null {
  return normalizeIp(headers.get("cf-connecting-ip") ?? "");
}

const AI_CRAWLERS = ["GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "CCBot", "Bytespider", "Amazonbot", "Google-Extended", "Applebot-Extended", "cohere-ai", "Diffbot"];

export function detectAiCrawler(userAgent: string): string | null {
  return AI_CRAWLERS.find((name) => new RegExp(`(^|[^a-z0-9_-])${name}([^a-z0-9_-]|$)`, "i").test(userAgent)) ?? null;
}

export function canBlockIp(target: string, current: string | null): boolean {
  const normalized = normalizeIp(target);
  return normalized !== null && normalized !== current;
}