import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { LazyMotion, domAnimation } from "@/lib/motion";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";



function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
          404 · Page not found
        </p>
        <h1 className="mt-4 text-5xl md:text-6xl font-medium tracking-tight text-foreground">
          This page doesn't exist.
        </h1>
        <p className="mt-4 text-base text-muted-foreground">
          It may have been moved, renamed, or never existed. Try one of these instead:
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
          <Link
            to="/work"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Selected work
          </Link>
          <Link
            to="/blog"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Read the blog
          </Link>
          <Link
            to="/"
            hash="contact"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Aman Mittal" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Aman Mittal — UI/UX Designer" },
      { property: "og:locale", content: "en_US" },
      { name: "google-site-verification", content: "A4iiRlB8Ka2CgKpDgbGih_3nPR5KuGyiOAuSYUngeec" },
      { title: "Aman Mittal — UI/UX & Product Designer Portfolio" },
      { property: "og:title", content: "Aman Mittal — UI/UX & Product Designer Portfolio" },
      { name: "twitter:title", content: "Aman Mittal — UI/UX & Product Designer Portfolio" },
      { name: "description", content: "UI/UX & Product Designer from Meerut, India. Research-driven product design across real estate, logistics, fintech, SaaS and hospitality." },
      { property: "og:description", content: "UI/UX & Product Designer from Meerut, India. Research-driven product design across real estate, logistics, fintech, SaaS and hospitality." },
      { name: "twitter:description", content: "UI/UX & Product Designer from Meerut, India. Research-driven product design across real estate, logistics, fintech, SaaS and hospitality." },
      { name: "twitter:creator", content: "@amanuxui" },
      { name: "twitter:site", content: "@amanuxui" },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/lEjISHa8Mpbeij8dX9uOpXfwOt82/social-images/social-1780989932113-amanuxui-social.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/lEjISHa8Mpbeij8dX9uOpXfwOt82/social-images/social-1780989932113-amanuxui-social.webp" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "alternate", hrefLang: "en", href: "https://uxaman.space/" },
      { rel: "alternate", hrefLang: "x-default", href: "https://uxaman.space/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },

      // Preload the two woff2 files we actually use above the fold so
      // they arrive in parallel with the fonts CSS, cutting FCP/LCP.
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: "https://fonts.gstatic.com/s/inter/v20/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7W0Q5nw.woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: "https://fonts.gstatic.com/s/spacegrotesk/v22/V8mDoQDjQSkFtoMM3T6r8E7mPbF4C_k3HqU.woff2",
        crossOrigin: "anonymous",
      },
      // Non-blocking font stylesheet: preload as style so the browser fetches
      // it with high priority but does NOT block first paint on the CSS
      // response. A tiny inline script (below) flips it to a real stylesheet
      // after load, and a <noscript> mirror keeps it working without JS.
      {
        rel: "preload",
        as: "style",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap",
        media: "print",
        "data-async-fonts": "true",
      } as import("react").LinkHTMLAttributes<HTMLLinkElement>,
    ],
    scripts: [
      {
        // Blocking pre-hydration theme script — prevents a flash of the wrong
        // theme when the user's saved or system preference is dark. Runs
        // before React hydrates and sets .dark on <html>.
        children:
          "(function(){try{var s=localStorage.getItem('theme');var m=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;var t=s==='dark'||s==='light'?s:(m?'dark':'light');if(t==='dark')document.documentElement.classList.add('dark');document.documentElement.style.colorScheme=t;}catch(e){}})();",
      },
      {
        // Flip the async-loaded fonts stylesheet from media=print to media=all
        // once it has downloaded. Keeps the initial HTML render non-blocking
        // while still applying webfonts as soon as they arrive.
        children:
          "(function(){var l=document.querySelector('link[data-async-fonts]');if(!l)return;function s(){l.media='all'}if(l.sheet){s()}else{l.addEventListener('load',s,{once:true})}})();",
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "@id": "https://uxaman.space/#person",
          name: "Aman Mittal",
          alternateName: ["Aman", "amanuxui", "Aman Mittal UX"],
          givenName: "Aman",
          familyName: "Mittal",
          jobTitle: "UI/UX & Product Designer",
          url: "https://uxaman.space",
          image: "https://storage.googleapis.com/gpt-engineer-file-uploads/lEjISHa8Mpbeij8dX9uOpXfwOt82/social-images/social-1780989932113-amanuxui-social.webp",
          email: "mailto:work@uxaman.space",
          telephone: "+91-70606-84462",
          description:
            "Aman Mittal is a research-driven UI/UX & Product Designer crafting intuitive digital experiences across real estate, logistics, fintech, SaaS and hospitality.",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Meerut",
            addressRegion: "Uttar Pradesh",
            addressCountry: "IN",
          },
          worksFor: {
            "@type": "Organization",
            name: "Certigo India",
            url: "https://certigo.in/",
          },
          hasOccupation: [
            {
              "@type": "Occupation",
              name: "UI/UX Designer (Freelance) — Certigo India",
              occupationLocation: {
                "@type": "City",
                name: "Meerut, Uttar Pradesh, India",
              },
              estimatedSalary: undefined,
              skills: [
                "UI Design",
                "UX Design",
                "Product Design",
                "Figma",
                "Design Systems",
                "Prototyping",
                "Developer Handoff",
              ],
              responsibilities:
                "Leading freelance design engagements across web and brand surfaces; translating product requirements into clean, accessible UI flows.",
            },
            {
              "@type": "Occupation",
              name: "UI/UX Designer — UpGlocal",
              occupationLocation: {
                "@type": "City",
                name: "Meerut, Uttar Pradesh, India",
              },
              skills: [
                "UI Design",
                "UX Design",
                "Product Design",
                "Design Systems",
                "Figma",
                "User Research",
                "Usability Testing",
                "Prototyping",
                "Wireframing",
                "Journey Mapping",
                "Mobile-First Design",
                "Accessibility (WCAG 2.1)",
                "Component Libraries",
                "Design Tokens",
                "Auto Layout",
                "Developer Handoff",
                "Agile/Scrum",
                "Real Estate SaaS",
                "Last-Mile Delivery",
              ],
              responsibilities:
                "Owned end-to-end UX for Propease (real estate SaaS) and Airship Send (last-mile delivery). Designed 40+ responsive screens, built a reusable Figma component library that cut developer handoff time by 25%, redesigned core flows to reduce task steps by 30%, ran WCAG 2.1 accessibility audits, and shipped six rework-free sprints on a unified design system.",
            },
          ],
          hasCredential: [
            {
              "@type": "EducationalOccupationalCredential",
              name: "Google UX Design Specialization",
              credentialCategory: "certification",
              recognizedBy: { "@type": "Organization", name: "Google" },
              dateCreated: "2026-01-01",
              url: "https://coursera.org/share/0ba6f557a0efbd9ef170480e99c16f4f",
            },
            {
              "@type": "EducationalOccupationalCredential",
              name: "Figma UI UX Design Advanced",
              credentialCategory: "certification",
              recognizedBy: { "@type": "Organization", name: "Skillshare" },
              dateCreated: "2025-01-01",
              url: "https://skillshare.com/en/certificates/359cf4dd-a069-41b0-9261-2b747688ec34",
            },
            {
              "@type": "EducationalOccupationalCredential",
              name: "Graphic Design Foundations",
              credentialCategory: "certification",
              recognizedBy: { "@type": "Organization", name: "LinkedIn Learning" },
              dateCreated: "2026-01-01",
            },
            {
              "@type": "EducationalOccupationalCredential",
              name: "Bachelor of Technology (B.Tech)",
              credentialCategory: "degree",
              educationalLevel: "Bachelor",
              recognizedBy: {
                "@type": "CollegeOrUniversity",
                name: "Bharat Institute of Technology",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Meerut",
                  addressRegion: "Uttar Pradesh",
                  addressCountry: "IN",
                },
              },
              dateCreated: "2025-06-01",
            },
          ],
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "Bharat Institute of Technology, Meerut",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Meerut",
              addressRegion: "Uttar Pradesh",
              addressCountry: "IN",
            },
          },
          knowsAbout: [
            "UI Design",
            "UX Design",
            "Product Design",
            "Design Systems",
            "Figma",
            "User Research",
            "Usability Testing",
            "Prototyping",
            "Wireframing",
            "Journey Mapping",
            "Mobile-First Design",
            "Accessibility (WCAG 2.1)",
            "Component Libraries",
            "Design Tokens",
            "Developer Handoff",
            "Agile/Scrum",
            "Real Estate SaaS",
            "Last-Mile Delivery",
          ],
          knowsLanguage: ["English", "Hindi"],
          sameAs: [
            "https://www.linkedin.com/in/aman-mittal-30867a360/",
            "https://www.behance.net/amanmittal17",
            "https://www.instagram.com/amanuxui",
          ],
          subjectOf: {
            "@id": "https://uxaman.space/#resume",
          },
        }),
      },


      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "DigitalDocument",
          "@id": "https://uxaman.space/#resume",
          name: "Aman Mittal — Resume / CV",
          alternateName: ["Aman Mittal CV", "Aman Mittal Resume"],
          description:
            "Downloadable resume of Aman Mittal — UI/UX & Product Designer based in Meerut, India.",
          url: "https://uxaman.space/#contact",
          encodingFormat: "application/pdf",
          inLanguage: "en",
          author: { "@id": "https://uxaman.space/#person" },
          about: { "@id": "https://uxaman.space/#person" },
          mainEntity: { "@id": "https://uxaman.space/#person" },
        }),
      },
    ],

  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <LazyMotion features={domAnimation} strict>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
        <Toaster />
      </LazyMotion>
    </QueryClientProvider>
  );
}

