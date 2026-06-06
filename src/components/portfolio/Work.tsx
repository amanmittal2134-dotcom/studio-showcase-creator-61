import { useMemo, useState } from "react";

type Project = {
  year: string;
  tags: string;
  title: string;
  views: string;
  img: string;
  category: string;
  description: string;
};

const work: Project[] = [
  { year: "2025", tags: "Web · SaaS", title: "Vision Hub HR Dashboard", views: "3.3k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/5d07bb223522821.Y3JvcCw4MDksNjMyLDAsMA.png", category: "Dashboard Design", description: "A modern HR dashboard built to centralize employee data, performance tracking and payroll into one intuitive workspace for fast decision making." },
  { year: "2025", tags: "Mobile · Case Study", title: "Airship Send — Multi-Service App", views: "2.2k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/59d78c243376681.Y3JvcCw4MDgsNjMyLDAsMA.png", category: "Mobile App", description: "An end-to-end multi-service mobile experience designed to unify booking, tracking and payment flows for everyday on-demand needs." },
  { year: "2024", tags: "Web · Healthcare", title: "Healthcare Website Design", views: "3.3k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/abd84a223363889.Y3JvcCw4MDgsNjMyLDAsMA.png", category: "Interface Design & UX", description: "A calm, trust-first healthcare website that simplifies appointment booking and surfaces critical patient information without friction." },
  { year: "2024", tags: "Web · Education", title: "FLAVORIZ Culinary Education", views: "1.1k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/dba4d5223280429.Y3JvcCw4MDgsNjMyLDAsMA.png", category: "Product Design", description: "A culinary education platform with a warm editorial tone, designed to make learning new cuisines feel immersive and approachable." },
  { year: "2024", tags: "Web · Real Estate", title: "Real Estate Landing Page", views: "2.2k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/bc7c93222394753.Y3JvcCw4MDgsNjMyLDAsMA.png", category: "Product Design", description: "A high-converting real estate landing experience that pairs strong visual hierarchy with frictionless property discovery." },
  { year: "2024", tags: "Web · Service", title: "Chauffer Service Riyadh", views: "3.3k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/6cdca0222389049.Y3JvcCw4MDgsNjMyLDAsMA.png", category: "Interface Design & UX", description: "A premium chauffeur booking experience tailored for the Riyadh market with bilingual support and a refined luxury aesthetic." },
  { year: "2024", tags: "Web · F&B", title: "YUM Catering Landing Page", views: "2.2k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/b81432221716423.Y3JvcCw4MDgsNjMyLDQ2LDA.png", category: "Product Design", description: "A catering landing page designed to showcase menus, drive enquiries and convert visitors into recurring corporate clients." },
  { year: "2024", tags: "Mobile · Fintech", title: "FastPay Finance App", views: "2.2k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/6c29cb223363383.Y3JvcCw4MDgsNjMyLDAsMA.png", category: "Fintech App", description: "A fintech app that turns complex financial actions into a calm, glanceable experience with strong data clarity and trust signals." },
  { year: "2024", tags: "Mobile · E-commerce", title: "CEMA Furniture Shopping App", views: "1.1k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/546c80221340847.Y3JvcCw4MDgsNjMyLDAsMA.png", category: "Mobile App", description: "A furniture shopping app focused on tactile product browsing, AR previews and a checkout flow optimized for high-ticket purchases." },
  { year: "2025", tags: "Web · Mobile", title: "Pet Website and App Design", views: "44k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/eeead2228062127.Y3JvcCw4MDgsNjMyLDAsMA.png", category: "Product Design", description: "A playful pet care ecosystem spanning web and mobile, designed to delight owners while making vet care and supplies effortless." },
  { year: "2024", tags: "Mobile · Social", title: "Social Media App", views: "2.2k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/32ccb4223580527.Y3JvcCw4MDgsNjMyLDAsMA.png", category: "Mobile App", description: "A social media app concept built around lightweight sharing, expressive profiles and a discovery feed that feels personally curated." },
];

const categories = ["All", "Product Design", "Dashboard Design", "Mobile App", "Interface Design & UX", "Fintech App"];

export function Work() {
  const [active, setActive] = useState<string>("All");

  const filtered = useMemo(
    () => (active === "All" ? work : work.filter((w) => w.category === active)),
    [active]
  );

  const featured = filtered[0];
  const side = filtered[1] ?? filtered[0];

  return (
    <section id="work" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
          <span className="h-px w-8 bg-foreground/30" />
          Selected Work
        </div>

        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-balance max-w-3xl">
            {featured?.title ?? "Recent case studies & shipped products."}
          </h2>
          <a
            href="https://www.behance.net/amanmittal17"
            target="_blank"
            rel="noreferrer"
            aria-label="View all work"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-foreground/20 text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            ↗
          </a>
        </div>

        {/* Category pills */}
        <div className="mt-8 flex flex-wrap gap-3">
          {categories.map((c) => {
            const isActive = c === active;
            return (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-full border px-5 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-foreground text-background border-foreground"
                    : "bg-background text-foreground border-foreground/20 hover:border-foreground/50"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>

        {/* Featured layout: large left, stacked right */}
        {featured && (
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <a
              href="https://www.behance.net/amanmittal17"
              target="_blank"
              rel="noreferrer"
              className="group lg:col-span-2 overflow-hidden rounded-3xl bg-secondary border border-border"
            >
              <div className="aspect-[16/11] overflow-hidden">
                <img
                  src={featured.img}
                  alt={featured.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </a>

            <div className="flex flex-col gap-6">
              {side && (
                <a
                  href="https://www.behance.net/amanmittal17"
                  target="_blank"
                  rel="noreferrer"
                  className="group overflow-hidden rounded-3xl border border-border"
                  style={{ background: "color-mix(in oklab, var(--accent) 12%, transparent)" }}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={side.img}
                      alt={side.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </a>
              )}
              <div
                className="rounded-3xl p-6 border border-border"
                style={{ background: "color-mix(in oklab, var(--accent) 6%, transparent)" }}
              >
                <p className="text-base md:text-lg text-foreground/80 leading-relaxed">
                  {featured.description}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Remaining projects grid */}
        {filtered.length > 2 && (
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.slice(2).map((p) => (
              <a
                key={p.title}
                href="https://www.behance.net/amanmittal17"
                target="_blank"
                rel="noreferrer"
                className="group block rounded-2xl overflow-hidden bg-secondary border border-border hover:border-foreground/40 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
                    <span>{p.year} · {p.tags}</span>
                    <span>{p.views}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-medium tracking-tight flex items-center justify-between gap-3">
                    {p.title}
                    <span className="text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground">↗</span>
                  </h3>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
