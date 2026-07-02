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
