/**
 * SEO helpers shared by every route's `head()` function.
 *
 * - `SITE_URL` — canonical origin used to absolutize relative paths.
 * - `absUrl()` — converts a path or absolute URL into an absolute https URL.
 * - `caseStudyHead()` — builds the standard head payload for a case study:
 *   `<title>`, description, Open Graph (title/description/image/url/type),
 *   Twitter card metadata, a canonical link, and a JSON-LD `Article` block.
 */

export const SITE_URL = "https://uxaman.space";

/** Turn a relative path into an absolute https URL. Absolute inputs pass through. */
export function absUrl(path: string): string {
  if (!path) return SITE_URL;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

type CaseStudyHeadInput = {
  path: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription?: string;
  image: string;
  datePublished?: string;
};

export function caseStudyHead(input: CaseStudyHeadInput) {
  const url = absUrl(input.path);
  const image = absUrl(input.image);
  return {
    meta: [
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
    ],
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
          author: {
            "@type": "Person",
            name: "Aman Mittal",
            url: SITE_URL,
          },
          ...(input.datePublished ? { datePublished: input.datePublished } : {}),
        }),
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
};

/**
 * Standard head payload for blog articles under `/blog/*`.
 * Emits title/description, Open Graph, Twitter card, canonical link,
 * and a JSON-LD `Article` block. Keeps every article's SEO shape identical.
 */
export function blogArticleHead(input: BlogArticleHeadInput) {
  const url = absUrl(input.path);
  const image = input.image ? absUrl(input.image) : undefined;
  const modified = input.dateModified ?? input.datePublished;

  const meta: Array<Record<string, string>> = [
    { title: input.title },
    { name: "description", content: input.description },
    { property: "og:title", content: input.title },
    { property: "og:description", content: input.description },
    { property: "og:url", content: url },
    { property: "og:type", content: "article" },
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

  return {
    meta,
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: input.title,
          description: input.description,
          datePublished: input.datePublished,
          dateModified: modified,
          author: { "@type": "Person", name: "Aman Mittal", url: SITE_URL },
          mainEntityOfPage: url,
          ...(image ? { image } : {}),
        }),
      },
    ],
  };
}
