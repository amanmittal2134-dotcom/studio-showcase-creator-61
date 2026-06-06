const work = [
  { year: "2025", tags: ["Web", "SaaS"], title: "Vision Hub HR Dashboard", likes: 33, views: 80, img: "https://mir-s3-cdn-cf.behance.net/projects/404/5d07bb223522821.Y3JvcCw4MDksNjMyLDAsMA.png" },
  { year: "2025", tags: ["Mobile", "Case Study"], title: "Airship Send — Multi-Service App", likes: 22, views: 25, img: "https://mir-s3-cdn-cf.behance.net/projects/404/59d78c243376681.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: ["Web", "Healthcare"], title: "Healthcare Website Design", likes: 33, views: 54, img: "https://mir-s3-cdn-cf.behance.net/projects/404/abd84a223363889.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: ["Web", "Education"], title: "FLAVORIZ Culinary Education", likes: 18, views: 41, img: "https://mir-s3-cdn-cf.behance.net/projects/404/dba4d5223280429.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: ["Web", "Real Estate"], title: "Real Estate Landing Page", likes: 27, views: 62, img: "https://mir-s3-cdn-cf.behance.net/projects/404/bc7c93222394753.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: ["Web", "Service"], title: "Chauffer Service Riyadh", likes: 31, views: 58, img: "https://mir-s3-cdn-cf.behance.net/projects/404/6cdca0222389049.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: ["Web", "F&B"], title: "YUM Catering Landing Page", likes: 24, views: 49, img: "https://mir-s3-cdn-cf.behance.net/projects/404/b81432221716423.Y3JvcCw4MDgsNjMyLDQ2LDA.png" },
  { year: "2024", tags: ["Mobile", "Fintech"], title: "FastPay Finance App", likes: 29, views: 71, img: "https://mir-s3-cdn-cf.behance.net/projects/404/6c29cb223363383.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: ["Mobile", "E-commerce"], title: "CEMA Furniture Shopping App", likes: 19, views: 38, img: "https://mir-s3-cdn-cf.behance.net/projects/404/546c80221340847.Y3JvcCw4MDgsNjMyLDAsMA.png" },
];

export function Work() {
  return (
    <section id="work" className="px-6 py-28 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14">
          <div className="inline-flex items-center gap-3 mb-8">
            <span className="h-px w-12 bg-foreground/20" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">Selected Work</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h2 className="lg:col-span-7 text-5xl md:text-6xl font-medium tracking-tight text-balance leading-[0.95]">
              Recent case studies <br className="hidden md:block" />& shipped products.
            </h2>
            <p className="lg:col-span-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-md lg:pb-2 lg:ml-auto">
              A curated selection of product, web, and mobile design projects spanning fintech, real estate, healthcare and more.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {work.map((p) => (
            <a
              key={p.title}
              href="https://www.behance.net/amanmittal17"
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-secondary">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-4 left-4 px-2.5 py-1 rounded-md bg-background/90 backdrop-blur text-[11px] font-mono font-semibold">
                  {p.year}
                </span>
              </div>
              <div className="pt-5">
                <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] uppercase text-accent mb-3">
                  {p.tags.map((t, i) => (
                    <span key={t} className="flex items-center gap-2">
                      {t}
                      {i < p.tags.length - 1 && <span className="w-1 h-1 rounded-full bg-accent/60" />}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl md:text-2xl font-medium tracking-tight group-hover:text-accent transition-colors duration-300">
                  {p.title}
                </h3>
                <div className="mt-4 pt-4 border-t border-border flex items-center gap-5 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
                    </svg>
                    {p.likes}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.036 12.322a1.012 1.012 0 010-.644C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .644C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {p.views}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <a
            href="https://www.behance.net/amanmittal17"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-7 py-3 rounded-full border border-border text-sm font-medium hover:bg-foreground hover:text-background transition-colors duration-300"
          >
            See all on Behance
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
