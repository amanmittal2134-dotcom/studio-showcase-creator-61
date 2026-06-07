import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Marquee } from "@/components/portfolio/Marquee";
import { About } from "@/components/portfolio/About";
import { Process } from "@/components/portfolio/Process";
import { Experience } from "@/components/portfolio/Experience";
import { Work } from "@/components/portfolio/Work";
import { Testimonials } from "@/components/portfolio/Testimonials";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aman Mittal — UI/UX Designer crafting intuitive digital experiences" },
      { name: "description", content: "Portfolio of Aman Mittal, a research-driven UI/UX designer working across real estate, logistics, fintech and SaaS." },
      { property: "og:title", content: "Aman Mittal — UI/UX Designer" },
      { property: "og:description", content: "Research-driven. Design-focused. End-to-end product design across web and mobile." },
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
      <About />
      <Process />
      <Experience />
      <Work />
      <Testimonials />
      <ContactForm />
      <Contact />
    </main>
  );
}
