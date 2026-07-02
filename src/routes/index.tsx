/**
 * Home route (`/`).
 *
 * Composes every home-page section in vertical order. The `head()` block
 * defines the page metadata (title, description, Open Graph, Twitter card,
 * canonical link) plus two JSON-LD blocks (`WebSite` + `ProfilePage`) that
 * help search engines understand the site's structure and author.
 */
import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Marquee } from "@/components/portfolio/Marquee";
import { SeoIntro } from "@/components/portfolio/SeoIntro";
import { About } from "@/components/portfolio/About";
import { Process } from "@/components/portfolio/Process";
import { Experience } from "@/components/portfolio/Experience";
import { Work } from "@/components/portfolio/Work";
import { Industries } from "@/components/portfolio/Industries";
import { Testimonials } from "@/components/portfolio/Testimonials";
import { Contact } from "@/components/portfolio/Contact";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { SiteFooter } from "@/components/portfolio/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aman Mittal — UI/UX & Product Designer Portfolio" },
      { name: "description", content: "Aman Mittal — UI/UX & Product Designer. Case studies across real estate, last-mile delivery, fintech, SaaS, hospitality and lighting hardware." },
      { property: "og:title", content: "Aman Mittal — UI/UX & Product Designer Portfolio" },
      { property: "og:description", content: "Aman Mittal — research-driven Product Designer. End-to-end product design across web and mobile." },
      { property: "og:url", content: "https://uxaman.space/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Aman Mittal — UI/UX & Product Designer Portfolio" },
      { name: "twitter:description", content: "Aman Mittal — research-driven Product Designer. End-to-end product design across web and mobile." },
    ],
    links: [{ rel: "canonical", href: "https://uxaman.space/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": "https://uxaman.space/#website",
          name: "Aman Mittal — UI/UX Designer",
          alternateName: "Aman Mittal Portfolio",
          url: "https://uxaman.space",
          inLanguage: "en",
          author: { "@id": "https://uxaman.space/#person" },
          publisher: { "@id": "https://uxaman.space/#person" },
          about: { "@id": "https://uxaman.space/#person" },
          potentialAction: {
            "@type": "SearchAction",
            target: "https://uxaman.space/?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          mainEntity: { "@id": "https://uxaman.space/#person" },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <SeoIntro />
      <About />
      <Process />
      <Experience />
      <Work />
      <Industries />
      <Testimonials />
      <Contact />
      <ContactForm />
      <SiteFooter />
    </main>
  );
}
