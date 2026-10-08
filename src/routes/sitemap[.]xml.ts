import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://uxaman.space";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

// Bump these when page content changes so Google knows to recrawl.
const WORK_LASTMOD = "2026-10-08";
const BLOG_LASTMOD = "2026-10-08";
const HOME_LASTMOD = "2026-10-08";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", lastmod: HOME_LASTMOD, changefreq: "weekly", priority: "1.0" },
          { path: "/work", lastmod: WORK_LASTMOD, changefreq: "weekly", priority: "0.9" },
          { path: "/work/advatek", lastmod: WORK_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/work/luxehaven", lastmod: WORK_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/work/snapbuzz", lastmod: WORK_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/work/visionhub", lastmod: WORK_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/work/airshipsend", lastmod: WORK_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/work/fastpay", lastmod: WORK_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/work/propease", lastmod: WORK_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/work/ecom", lastmod: WORK_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/work/healthcare", lastmod: WORK_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/work/flavorize", lastmod: WORK_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/work/realestate", lastmod: WORK_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/work/chaufer", lastmod: WORK_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/work/aurora", lastmod: WORK_LASTMOD, changefreq: "monthly", priority: "0.8" },
          { path: "/work/orderuk", lastmod: WORK_LASTMOD, changefreq: "monthly", priority: "0.7" },
          { path: "/blog", lastmod: BLOG_LASTMOD, changefreq: "weekly", priority: "0.8" },
          { path: "/blog/how-to-write-ui-ux-case-study", lastmod: "2026-06-09", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/ux-case-study-template", lastmod: "2026-06-09", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/ux-portfolio-mistakes", lastmod: "2026-06-10", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/figma-design-system-guide", lastmod: "2026-06-10", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/ux-research-on-a-budget", lastmod: "2026-06-10", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/designer-developer-handoff", lastmod: "2026-06-10", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/ux-case-study-examples", lastmod: "2026-06-11", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/ux-case-study-examples-guide", lastmod: "2026-06-11", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/ux-audit-checklist", lastmod: "2026-07-15", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/figma-to-react", lastmod: "2026-07-15", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/product-designer-vs-ux-designer", lastmod: "2026-07-15", changefreq: "monthly", priority: "0.7" },
          { path: "/design-system", lastmod: "2026-07-02", changefreq: "monthly", priority: "0.5" },
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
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
