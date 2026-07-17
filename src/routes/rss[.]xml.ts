import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const SITE_URL = "https://uxaman.space";
const FEED_URL = `${SITE_URL}/rss.xml`;
const FEED_TITLE = "Aman Mittal — Blog";
const FEED_DESC =
  "Practical guides, free Figma templates, and writing frameworks for UI/UX designers building portfolio-ready case studies.";

type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
};

// Keep in sync with src/routes/blog.index.tsx
const POSTS: Post[] = [
  {
    slug: "ux-audit-checklist",
    title: "UX Audit Checklist: 12 Things to Review Before You Redesign",
    description:
      "A pragmatic UX audit checklist covering IA, flows, accessibility, content and metrics, so your redesign fixes the right problems, not the loudest ones.",
    date: "2026-07-15",
  },
  {
    slug: "figma-to-react",
    title: "Figma to React: A Handoff Workflow That Actually Ships",
    description:
      "How to turn Figma files into production React components without the copy-paste pixel drift — tokens, variants, Storybook, and the review loop that keeps design and code in sync.",
    date: "2026-07-15",
  },
  {
    slug: "product-designer-vs-ux-designer",
    title: "Product Designer vs UX Designer: What's Actually Different in 2026",
    description:
      "The real differences between product designer and UX designer roles in 2026 — scope, ownership, metrics, portfolio expectations, and which title to apply for.",
    date: "2026-07-15",
  },
  {
    slug: "how-to-write-ui-ux-case-study",
    title: "How to Write a UI/UX Case Study (2026 Guide)",
    description:
      "Step-by-step guide to writing UI/UX case studies hiring managers actually read — structure, storytelling, visuals, and examples.",
    date: "2026-06-09",
  },
  {
    slug: "ux-case-study-template",
    title: "UX Case Study Template — Free Figma File (7-Part Framework)",
    description:
      "A free Figma UX case study template built around a 7-part framework. Includes layouts, sample sections, and a structured Figma UX design sample for portfolios.",
    date: "2026-06-09",
  },
  {
    slug: "ux-portfolio-mistakes",
    title: "10 UX Portfolio Mistakes That Cost You Interviews (2026)",
    description:
      "The most common UX portfolio mistakes hiring managers reject in under a minute — and how to fix them with stronger framing, visuals, and outcomes.",
    date: "2026-06-10",
  },
  {
    slug: "figma-design-system-guide",
    title: "Build a Figma Design System from Scratch (2026 Guide)",
    description:
      "A pragmatic guide to building a Figma design system: tokens, variables, components, and the handoff workflow that survives real product teams.",
    date: "2026-06-10",
  },
  {
    slug: "ux-research-on-a-budget",
    title: "UX Research on a Budget: 7 Methods That Actually Work",
    description:
      "Lean UX research methods for startups and solo designers — practical techniques that produce real insight without a research team or six-figure budget.",
    date: "2026-06-10",
  },
  {
    slug: "designer-developer-handoff",
    title: "Designer–Developer Handoff: A Checklist That Prevents Rework",
    description:
      "A field-tested designer to developer handoff checklist that reduces rework, ships pixel-accurate UI, and keeps engineering trust intact.",
    date: "2026-06-10",
  },
];

function xmlEscape(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822(date: string): string {
  return new Date(`${date}T00:00:00Z`).toUTCString();
}

export const Route = createFileRoute("/rss.xml")({
  server: {
    handlers: {
      GET: async () => {
        const sorted = [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
        const lastBuild = toRfc822(sorted[0]?.date ?? "2026-06-10");

        const items = sorted
          .map((p) => {
            const url = `${SITE_URL}/blog/${p.slug}`;
            return [
              `    <item>`,
              `      <title>${xmlEscape(p.title)}</title>`,
              `      <link>${url}</link>`,
              `      <guid isPermaLink="true">${url}</guid>`,
              `      <pubDate>${toRfc822(p.date)}</pubDate>`,
              `      <description>${xmlEscape(p.description)}</description>`,
              `    </item>`,
            ].join("\n");
          })
          .join("\n");

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">`,
          `  <channel>`,
          `    <title>${xmlEscape(FEED_TITLE)}</title>`,
          `    <link>${SITE_URL}/blog</link>`,
          `    <atom:link href="${FEED_URL}" rel="self" type="application/rss+xml" />`,
          `    <description>${xmlEscape(FEED_DESC)}</description>`,
          `    <language>en-us</language>`,
          `    <lastBuildDate>${lastBuild}</lastBuildDate>`,
          items,
          `  </channel>`,
          `</rss>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
