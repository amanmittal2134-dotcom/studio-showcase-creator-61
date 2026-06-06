import { useState } from "react";

type Project = {
  name: string;
  title: string;
  description: string;
  tags: string;
  year: string;
  metrics: { value: string; label: string }[];
  img: string;
};

const projects: Project[] = [
  {
    name: "Vision Hub",
    title: "Vision Hub HR Dashboard",
    description:
      "Designed an end-to-end HR operations dashboard that streamlines hiring, performance, and payroll workflows for distributed teams.",
    tags: "Web · SaaS",
    year: "2025",
    metrics: [
      { value: "62%", label: "Faster Hiring\nCycle Time" },
      { value: "3.3k", label: "Project\nViews on Behance" },
      { value: "4.8/5", label: "Stakeholder\nUsability Score" },
      { value: "12", label: "Modules\nShipped" },
    ],
    img: "https://mir-s3-cdn-cf.behance.net/projects/404/5d07bb223522821.Y3JvcCw4MDksNjMyLDAsMA.png",
  },
  {
    name: "Airship Send",
    title: "Airship Send — Multi-Service App",
    description:
      "A unified mobile experience that bundles courier, parcel, and grocery delivery into a single, friction-free booking flow.",
    tags: "Mobile · Case Study",
    year: "2025",
    metrics: [
      { value: "3x", label: "Faster\nCheckout" },
      { value: "2.2k", label: "Project\nViews" },
      { value: "98%", label: "Task\nSuccess Rate" },
      { value: "5", label: "Services\nUnified" },
    ],
    img: "https://mir-s3-cdn-cf.behance.net/projects/404/59d78c243376681.Y3JvcCw4MDgsNjMyLDAsMA.png",
  },
  {
    name: "FLAVORIZ",
    title: "FLAVORIZ Culinary Education",
    description:
      "Crafted a warm, content-rich learning platform that helps aspiring chefs explore curated culinary courses and mentors.",
    tags: "Web · Education",
    year: "2024",
    metrics: [
      { value: "1.1k", label: "Project\nViews" },
      { value: "40+", label: "Courses\nArchitected" },
      { value: "2.4x", label: "Lift in\nEnrollments" },
      { value: "9s", label: "Avg. Time\nto Browse" },
    ],
    img: "https://mir-s3-cdn-cf.behance.net/projects/404/dba4d5223280429.Y3JvcCw4MDgsNjMyLDAsMA.png",
  },
  {
    name: "FastPay",
    title: "FastPay Finance App",
    description:
      "A bold mobile banking experience focused on instant transfers, smart budgeting, and an empowering money-management feel.",
    tags: "Mobile · Fintech",
    year: "2024",
    metrics: [
      { value: "2.2k", label: "Project\nViews" },
      { value: "47%", label: "Increase in\nDaily Actives" },
      { value: "<3s", label: "Transfer\nCompletion" },
      { value: "4.7", label: "App Store\nRating Target" },
    ],
    img: "https://mir-s3-cdn-cf.behance.net/projects/404/6c29cb223363383.Y3JvcCw4MDgsNjMyLDAsMA.png",
  },
  {
    name: "Pet Co.",
    title: "Pet Website and App Design",
    description:
      "An end-to-end brand and product system for a modern pet care service, spanning marketing site and companion app.",
    tags: "Web · Mobile",
    year: "2025",
    metrics: [
      { value: "44k", label: "Project\nViews" },
      { value: "2", label: "Platforms\nDesigned" },
      { value: "32", label: "Screens\nShipped" },
      { value: "1st", label: "Place in\nCategory" },
    ],
    img: "https://mir-s3-cdn-cf.behance.net/projects/404/eeead2228062127.Y3JvcCw4MDgsNjMyLDAsMA.png",
  },
];

export function Work() {
  const [index, setIndex] = useState(0);
  const total = projects.length;
  const active = projects[index];
  const next = projects[(index + 1) % total];
  const after = projects[(index + 2) % total];

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + total) % total);

  return (
    <section id="work" className="px-6 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 lg:mb-20 text-center">
          <div className="inline-flex items-center gap-3 mb-8">
            <span className="h-px w-12 bg-foreground/20" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">
              Selected Work
            </span>
            <span className="h-px w-12 bg-foreground/20" />
          </div>
          <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-balance leading-[0.95]">
            Helping brands{" "}
            <em className="font-serif italic font-normal">grow</em>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
            A collection of projects we helped accelerate{" "}
            <em className="italic">years ahead.</em>
          </p>
          <a
            href="https://www.behance.net/amanmittal17"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center px-7 py-3 rounded-full border border-foreground/30 text-sm font-medium hover:bg-foreground hover:text-background transition-colors duration-300"
          >
            Case Studies
          </a>
        </div>

        <div className="relative">
          {/* arrows */}
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous case study"
            className="absolute left-0 lg:-left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center hover:scale-105 transition-transform shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next case study"
            className="absolute right-0 lg:-right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center hover:scale-105 transition-transform shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 px-12 lg:px-16">
            {/* Info card */}
            <article className="rounded-3xl border border-border bg-card p-7 lg:p-8 flex flex-col aspect-[3/4] md:aspect-auto md:min-h-[440px]">
              <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-6 text-[10px] font-bold tracking-widest uppercase text-muted-foreground">
                {active.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
              </div>
              <h3 className="text-2xl font-semibold tracking-tight mb-3">{active.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-7">
                {active.description}
              </p>
              <div className="grid grid-cols-2 gap-y-5 gap-x-4 mb-auto">
                {active.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-2xl font-semibold tracking-tight mb-1">{m.value}</div>
                    <div className="text-[11px] text-muted-foreground leading-snug whitespace-pre-line">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
              <a
                href="https://www.behance.net/amanmittal17"
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium group/link w-fit"
              >
                Learn more
                <span className="transition-transform group-hover/link:translate-x-1">→</span>
              </a>
            </article>

            {/* Image cards */}
            {[next, after].map((p, i) => (
              <button
                key={`${p.title}-${i}`}
                type="button"
                onClick={() => setIndex((index + 1 + i) % total)}
                className="relative overflow-hidden rounded-3xl aspect-[3/4] md:aspect-auto md:min-h-[440px] group/card text-left"
              >
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
                <div className="absolute bottom-5 left-5 flex items-center gap-2 text-white">
                  <span className="w-7 h-7 rounded-full border border-white/70 flex items-center justify-center text-base leading-none">
                    +
                  </span>
                  <span className="text-sm font-medium">{p.name}</span>
                </div>
              </button>
            ))}
          </div>

          {/* dots */}
          <div className="mt-10 flex justify-center gap-2">
            {projects.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to case study ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-8 bg-foreground" : "w-1.5 bg-foreground/25 hover:bg-foreground/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
