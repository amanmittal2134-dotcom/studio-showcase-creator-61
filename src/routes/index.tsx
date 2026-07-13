/**
 * Home route (`/`).
 *
 * Composes every home-page section in vertical order. The `head()` block
 * defines the page metadata (title, description, Open Graph, Twitter card,
 * canonical link) plus two JSON-LD blocks (`WebSite` + `ProfilePage`) that
 * help search engines understand the site's structure and author.
 */
import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Marquee } from "@/components/portfolio/Marquee";
import { SeoIntro } from "@/components/portfolio/SeoIntro";
import { FAQ_ITEMS } from "@/components/portfolio/Faq";
import {
  PORTRAIT_AVIF,
  PORTRAIT_AVIF_SRCSET,
  PORTRAIT_SIZES,
} from "@/assets/hero/portrait";


// Hero LCP image is a static WebP/AVIF pair in /public/images (see HeroPortrait).

// Below-the-fold sections are code-split so the mobile initial bundle only
// pays for Nav + Hero + Marquee + SeoIntro. Each chunk hydrates as the user
// scrolls, drastically cutting mobile TBT / LCP on slow networks.
const About = lazy(() => import("@/components/portfolio/About").then(m => ({ default: m.About })));
const Process = lazy(() => import("@/components/portfolio/Process").then(m => ({ default: m.Process })));
const Experience = lazy(() => import("@/components/portfolio/Experience").then(m => ({ default: m.Experience })));
const Work = lazy(() => import("@/components/portfolio/Work").then(m => ({ default: m.Work })));
const Industries = lazy(() => import("@/components/portfolio/Industries").then(m => ({ default: m.Industries })));
const Testimonials = lazy(() => import("@/components/portfolio/Testimonials").then(m => ({ default: m.Testimonials })));
const Contact = lazy(() => import("@/components/portfolio/Contact").then(m => ({ default: m.Contact })));
const ContactForm = lazy(() => import("@/components/portfolio/ContactForm").then(m => ({ default: m.ContactForm })));
const Faq = lazy(() => import("@/components/portfolio/Faq").then(m => ({ default: m.Faq })));
const SiteFooter = lazy(() => import("@/components/portfolio/SiteFooter").then(m => ({ default: m.SiteFooter })));


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UI/UX Portfolio · Aman Mittal, Product Designer" },
      { name: "description", content: "Product designer in Meerut, India — 15 UI/UX case studies across SaaS, fintech, real estate, delivery and healthcare. Remote work worldwide." },
      { property: "og:title", content: "UI/UX Portfolio · Aman Mittal, Product Designer" },
      { property: "og:description", content: "15 product design case studies across SaaS, fintech, real estate, delivery and healthcare. Based in India, working remotely." },
      { property: "og:url", content: "https://uxaman.space/" },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/lEjISHa8Mpbeij8dX9uOpXfwOt82/social-images/social-1780989932113-amanuxui-social.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/lEjISHa8Mpbeij8dX9uOpXfwOt82/social-images/social-1780989932113-amanuxui-social.webp" },
      { name: "twitter:title", content: "UI/UX Portfolio · Aman Mittal, Product Designer" },
      { name: "twitter:description", content: "15 case studies + a design blog from Aman Mittal, product designer in Meerut, India." },
    ],
    links: [
      { rel: "canonical", href: "https://uxaman.space/" },
      // Preload the hero LCP image so it starts downloading in parallel
      // with the JS bundle, cutting LCP element render delay. AVIF is
      // ~17 KB vs 200 KB PNG; browsers that lack AVIF fall back via the
      // <picture> element in HeroPortrait to the sibling WebP.
      {
        rel: "preload",
        as: "image",
        href: "/images/aman-portrait-cutout-480.avif",
        imagesrcset:
          "/images/aman-portrait-cutout-400.avif 400w, /images/aman-portrait-cutout-480.avif 480w, /images/aman-portrait-cutout-640.avif 640w, /images/aman-portrait-cutout.avif 800w",
        imagesizes: "(min-width: 1024px) 460px, (min-width: 640px) 360px, 240px",
        type: "image/avif",
        fetchpriority: "high",
      },
    ],

    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": "https://uxaman.space/#website",
          name: "Aman Mittal, UI/UX Designer",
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
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_ITEMS.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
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
      <Suspense fallback={<div className="min-h-[40vh]" />}>
        {/* Sections are lazy-loaded via Suspense (code-split) but rendered
            eagerly so their real heights are known immediately. Wrapping
            them in <InView> caused scroll jumps: reserved 40vh vs the true
            (much taller) mounted height shifted content upward as the user
            scrolled toward the footer. */}
        <About />
        <Process />
        <Experience />
        <Work />
        <Industries />
        <Testimonials />
        <Contact />
        <ContactForm />
        <Faq />
        <SiteFooter />
      </Suspense>
    </main>
  );
}

