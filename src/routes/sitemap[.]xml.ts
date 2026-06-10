import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://uxaman.space";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/work", changefreq: "weekly", priority: "0.9" },
          { path: "/work/advatek", changefreq: "monthly", priority: "0.8" },
          { path: "/work/luxehaven", changefreq: "monthly", priority: "0.8" },
          { path: "/work/snapbuzz", changefreq: "monthly", priority: "0.8" },
          { path: "/work/visionhub", changefreq: "monthly", priority: "0.8" },
          { path: "/work/airshipsend", changefreq: "monthly", priority: "0.8" },
          { path: "/work/fastpay", changefreq: "monthly", priority: "0.8" },
          { path: "/work/propease", changefreq: "monthly", priority: "0.8" },
          { path: "/work/ecom", changefreq: "monthly", priority: "0.8" },
          { path: "/work/healthcare", changefreq: "monthly", priority: "0.7" },
          { path: "/work/flavorize", changefreq: "monthly", priority: "0.7" },
          { path: "/work/realestate", changefreq: "monthly", priority: "0.7" },
          { path: "/work/chaufer", changefreq: "monthly", priority: "0.7" },
          { path: "/work/aurora", changefreq: "monthly", priority: "0.8" },
          { path: "/work/orderuk", changefreq: "monthly", priority: "0.7" },
          { path: "/blog", changefreq: "weekly", priority: "0.8" },
          { path: "/blog/how-to-write-ui-ux-case-study", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/ux-case-study-template", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/ux-portfolio-mistakes", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/figma-design-system-guide", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/ux-research-on-a-budget", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/designer-developer-handoff", changefreq: "monthly", priority: "0.7" },
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
