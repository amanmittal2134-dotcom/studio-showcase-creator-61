/**
 * SEO helpers shared by every route's `head()` function.
 *
 * - `SITE_URL` — canonical origin used to absolutize relative paths.
 * - `absUrl()` — converts a path or absolute URL into an absolute https URL.
 * - `caseStudyHead()` — builds the standard head payload for a case study:
 *   `<title>`, description, Open Graph (title/description/image/url/type),
 *   Twitter card metadata, canonical link, plus JSON-LD `Article` and
 *   `BreadcrumbList` blocks.
 * - `blogArticleHead()` — same shape for `/blog/*` articles, with
 *   `article:published_time` / `article:modified_time` OG tags and a
 *   `BreadcrumbList` alongside the `Article` JSON-LD.
 */

export const SITE_URL = "https://uxaman.space";
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Turn a relative path into an absolute https URL. Absolute inputs pass through. */
export function absUrl(path: string): string {
  if (!path) return SITE_URL;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Build a schema.org ImageObject JSON-LD payload. Attach to case-study hero
 * routes to give Google Images a canonical description + author for the shot.
 */
export function imageObjectSchema(input: {
  url: string;
  caption: string;
  width?: number;
  height?: number;
}) {
  const url = absUrl(input.url);
  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl: url,
    url,
    caption: input.caption,
    creditText: "Aman Mittal",
    creator: { "@id": PERSON_ID, "@type": "Person", name: "Aman Mittal" },
    copyrightNotice: `© ${new Date().getFullYear()} Aman Mittal`,
    license: SITE_URL,
    acquireLicensePage: SITE_URL,
    ...(input.width ? { width: input.width } : {}),
    ...(input.height ? { height: input.height } : {}),
  };
}

type Crumb = { name: string; item: string };

function breadcrumbListLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.item,
    })),
  };
}

type CaseStudyHeadInput = {
  path: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription?: string;
  image: string;
  datePublished?: string;
  dateModified?: string;
  /** Breadcrumb label for the case study (defaults to `ogTitle`). */
  breadcrumbName?: string;
};

export function caseStudyHead(input: CaseStudyHeadInput) {
  const url = absUrl(input.path);
  const image = absUrl(input.image);
  // Case studies always need a datePublished so the Article JSON-LD is valid
  // for Google Rich Results. Fall back to a stable portfolio launch date
  // when a per-case-study date isn't supplied.
  const published = input.datePublished ?? "2026-06-30";
  const modified = input.dateModified ?? published;
  const crumbName = input.breadcrumbName ?? input.ogTitle;

  const meta: Array<Record<string, string>> = [
    { title: input.title },
    { name: "description", content: input.description },
    { property: "og:title", content: input.ogTitle },
    { property: "og:description", content: input.ogDescription ?? input.description },
    { property: "og:image", content: image },
    { property: "og:url", content: url },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: input.ogTitle },
    { name: "twitter:description", content: input.ogDescription ?? input.description },
    { name: "twitter:image", content: image },
  ];
  meta.push({ property: "article:published_time", content: published });
  meta.push({ property: "article:modified_time", content: modified });
  meta.push({ property: "article:author", content: "Aman Mittal" });
  meta.push({ property: "article:section", content: "Case Study" });

  return {
    meta,
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: input.ogTitle,
          name: input.ogTitle,
          description: input.description,
          image,
          url,
          mainEntityOfPage: url,
          isPartOf: { "@id": WEBSITE_ID },
          author: { "@id": PERSON_ID, "@type": "Person", name: "Aman Mittal", url: SITE_URL },
          creator: { "@id": PERSON_ID },
          publisher: { "@id": PERSON_ID, "@type": "Person", name: "Aman Mittal", url: SITE_URL },
          articleSection: "Case Study",
          datePublished: published,
          dateModified: modified,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbListLd([
            { name: "Home", item: SITE_URL },
            { name: "Work", item: `${SITE_URL}/work` },
            { name: crumbName, item: url },
          ]),
        ),
      },
    ],
  };
}

type BlogArticleHeadInput = {
  /** Route path, e.g. "/blog/ux-portfolio-mistakes". */
  path: string;
  title: string;
  description: string;
  /** ISO date, e.g. "2026-06-10". Used for datePublished + dateModified. */
  datePublished: string;
  /** Optional override for the modification date; defaults to `datePublished`. */
  dateModified?: string;
  /** Optional Open Graph image (absolute or site-relative). */
  image?: string;
  /** Optional article section (defaults to "Design"). */
  section?: string;
  /** Optional list of tag/keyword strings. */
  keywords?: string[];
};

/**
 * Standard head payload for blog articles under `/blog/*`.
 * Emits title/description, Open Graph, Twitter card, canonical link,
 * plus JSON-LD `Article` and `BreadcrumbList` blocks. Keeps every
 * article's SEO shape identical.
 */
export function blogArticleHead(input: BlogArticleHeadInput) {
  const url = absUrl(input.path);
  const image = input.image ? absUrl(input.image) : undefined;
  const modified = input.dateModified ?? input.datePublished;
  const section = input.section ?? "Design";

  const meta: Array<Record<string, string>> = [
    { title: input.title },
    { name: "description", content: input.description },
    { property: "og:title", content: input.title },
    { property: "og:description", content: input.description },
    { property: "og:url", content: url },
    { property: "og:type", content: "article" },
    { property: "article:published_time", content: input.datePublished },
    { property: "article:modified_time", content: modified },
    { property: "article:author", content: "Aman Mittal" },
    { property: "article:section", content: section },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: input.title },
    { name: "twitter:description", content: input.description },
  ];
  if (image) {
    meta.push(
      { property: "og:image", content: image },
      { name: "twitter:image", content: image },
    );
  }
  if (input.keywords?.length) {
    meta.push({ name: "keywords", content: input.keywords.join(", ") });
    for (const tag of input.keywords) {
      meta.push({ property: "article:tag", content: tag });
    }
  }

  return {
    meta,
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: input.title,
          description: input.description,
          datePublished: input.datePublished,
          dateModified: modified,
          articleSection: section,
          ...(input.keywords?.length ? { keywords: input.keywords.join(", ") } : {}),
          author: { "@id": PERSON_ID, "@type": "Person", name: "Aman Mittal", url: SITE_URL },
          creator: { "@id": PERSON_ID },
          publisher: { "@id": PERSON_ID, "@type": "Person", name: "Aman Mittal", url: SITE_URL },
          isPartOf: { "@id": WEBSITE_ID },
          mainEntityOfPage: url,
          url,
          inLanguage: "en",
          ...(image ? { image } : {}),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbListLd([
            { name: "Home", item: SITE_URL },
            { name: "Blog", item: `${SITE_URL}/blog` },
            { name: input.title, item: url },
          ]),
        ),
      },
    ],
  };
}
