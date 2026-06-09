import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Marquee } from "@/components/portfolio/Marquee";
import { About } from "@/components/portfolio/About";
import { Process } from "@/components/portfolio/Process";
import { Experience } from "@/components/portfolio/Experience";
import { Work } from "@/components/portfolio/Work";
import { Industries } from "@/components/portfolio/Industries";
import { Testimonials } from "@/components/portfolio/Testimonials";
import { Contact } from "@/components/portfolio/Contact";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { PageSkeleton } from "@/components/portfolio/PageSkeleton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aman Mittal — UI/UX Product Designer Portfolio" },
      { name: "description", content: "Portfolio of Aman Mittal, a research-driven UI/UX designer working across real estate, logistics, fintech, SaaS, hospitality and lighting hardware." },
      { property: "og:title", content: "Aman Mittal — UI/UX Designer Portfolio" },
      { property: "og:description", content: "Research-driven. Design-focused. End-to-end product design across web and mobile." },
      { property: "og:url", content: "https://studio-showcase-creator-61.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Aman Mittal — UI/UX Designer Portfolio" },
      { name: "twitter:description", content: "Research-driven. Design-focused. End-to-end product design across web and mobile." },
    ],
    links: [{ rel: "canonical", href: "https://studio-showcase-creator-61.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Aman Mittal — UI/UX Designer",
          url: "https://studio-showcase-creator-61.lovable.app",
          author: { "@type": "Person", name: "Aman Mittal" },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (document.readyState === "complete") {
      setReady(true);
      return;
    }
    const onLoad = () => setReady(true);
    window.addEventListener("load", onLoad);
    const t = window.setTimeout(() => setReady(true), 2500);
    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(t);
    };
  }, []);

  if (!ready) return <PageSkeleton />;

  return (
    <main className="bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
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
