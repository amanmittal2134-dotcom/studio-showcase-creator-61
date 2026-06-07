export const SITE_URL = "https://studio-showcase-creator-61.lovable.app";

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
          "@type": "CreativeWork",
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
