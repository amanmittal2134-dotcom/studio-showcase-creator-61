import { describe, expect, test } from "bun:test";
import { canBlockIp, detectAiCrawler, normalizeIp, visitorIp } from "../src/lib/ip-protection";

describe("IP protection rules", () => {
  test("recognizes declared AI crawlers", () => {
    expect(detectAiCrawler("Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)")).toBe("GPTBot");
    expect(detectAiCrawler("ClaudeBot/1.0")).toBe("ClaudeBot");
    expect(detectAiCrawler("PerplexityBot/1.0")).toBe("PerplexityBot");
  });
  test("does not label human browsers or ordinary search crawlers as AI users", () => {
    expect(detectAiCrawler("Mozilla/5.0 Chrome/130.0 Safari/537.36")).toBeNull();
    expect(detectAiCrawler("Googlebot/2.1")).toBeNull();
    expect(detectAiCrawler("NotGPTBot/1.0")).toBeNull();
  });
  test("canonicalizes IPv4 and IPv6 and rejects invalid addresses and ranges", () => {
    expect(normalizeIp("::ffff:192.0.2.10")).toBe("192.0.2.10");
    expect(normalizeIp("2001:0db8:0:0:0:0:0:1")).toBe("2001:db8::1");
    expect(normalizeIp("192.0.2.0/24")).toBeNull();
    expect(normalizeIp("999.1.1.1")).toBeNull();
  });
  test("uses only the trusted edge IP header", () => {
    expect(visitorIp(new Headers({ "x-forwarded-for": "192.0.2.10", "x-real-ip": "192.0.2.10" }))).toBeNull();
    expect(visitorIp(new Headers({ "cf-connecting-ip": "192.0.2.20", "x-forwarded-for": "192.0.2.10" }))).toBe("192.0.2.20");
  });
  test("prevents administrators blocking their own current IP", () => {
    expect(canBlockIp("::ffff:192.0.2.10", "192.0.2.10")).toBe(false);
    expect(canBlockIp("192.0.2.20", "192.0.2.10")).toBe(true);
    expect(canBlockIp("invalid", "192.0.2.10")).toBe(false);
  });
});