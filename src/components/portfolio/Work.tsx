const work = [
  { year: "2025", tags: "Web · SaaS", title: "Vision Hub HR Dashboard", views: "3.3k", span: 7, ratio: "aspect-[16/10]", img: "https://mir-s3-cdn-cf.behance.net/projects/404/5d07bb223522821.Y3JvcCw4MDksNjMyLDAsMA.png" },
  { year: "2025", tags: "Mobile · Case Study", title: "Airship Send — Multi-Service App", views: "2.2k", span: 5, ratio: "aspect-square", offset: true, img: "https://mir-s3-cdn-cf.behance.net/projects/404/59d78c243376681.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: "Web · Healthcare", title: "Healthcare Website Design", views: "3.3k", span: 5, ratio: "aspect-[4/5]", img: "https://mir-s3-cdn-cf.behance.net/projects/404/abd84a223363889.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: "Web · Education", title: "FLAVORIZ Culinary Education", views: "1.1k", span: 7, ratio: "aspect-[16/9]", pullUp: true, img: "https://mir-s3-cdn-cf.behance.net/projects/404/dba4d5223280429.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: "Web · Real Estate", title: "Real Estate Landing Page", views: "2.2k", span: 7, ratio: "aspect-[16/10]", img: "https://mir-s3-cdn-cf.behance.net/projects/404/bc7c93222394753.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: "Web · Service", title: "Chauffer Service Riyadh", views: "3.3k", span: 5, ratio: "aspect-[4/5]", offset: true, img: "https://mir-s3-cdn-cf.behance.net/projects/404/6cdca0222389049.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: "Web · F&B", title: "YUM Catering Landing Page", views: "2.2k", span: 5, ratio: "aspect-square", img: "https://mir-s3-cdn-cf.behance.net/projects/404/b81432221716423.Y3JvcCw4MDgsNjMyLDQ2LDA.png" },
  { year: "2024", tags: "Mobile · Fintech", title: "FastPay Finance App", views: "2.2k", span: 7, ratio: "aspect-[16/10]", pullUp: true, img: "https://mir-s3-cdn-cf.behance.net/projects/404/6c29cb223363383.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: "Mobile · E-commerce", title: "CEMA Furniture Shopping App", views: "1.1k", span: 7, ratio: "aspect-[16/9]", img: "https://mir-s3-cdn-cf.behance.net/projects/404/546c80221340847.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2025", tags: "Web · Mobile", title: "Pet Website and App Design", views: "44k", span: 5, ratio: "aspect-[4/5]", offset: true, img: "https://mir-s3-cdn-cf.behance.net/projects/404/eeead2228062127.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: "Mobile · Social", title: "Social Media App", views: "2.2k", span: 12, ratio: "aspect-[21/9]", img: "https://mir-s3-cdn-cf.behance.net/projects/404/32ccb4223580527.Y3JvcCw4MDgsNjMyLDAsMA.png" },
];

export function Work() {
  return (
    <section id="work" className="px-6 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-3 mb-10">
            <span className="h-px w-12 bg-foreground/20" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">Selected Work</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h2 className="lg:col-span-7 text-5xl md:text-7xl font-medium tracking-tight text-balance leading-[0.9]">
              Recent case studies <br className="hidden md:block" />& shipped products.
            </h2>
            <p className="lg:col-span-5 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-md lg:pb-2 lg:ml-auto">
              A curated selection of product, web, and mobile design projects spanning fintech, real estate, healthcare and more.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-16 lg:gap-y-20 gap-x-8 lg:gap-x-12">
          {work.map((p, i) => (
            <a
              key={p.title}
              href="https://www.behance.net/amanmittal17"
              target="_blank"
              rel="noreferrer"
              className={[
                "group cursor-pointer",
                p.span === 12 ? "lg:col-span-12" : p.span === 7 ? "lg:col-span-7" : "lg:col-span-5",
                p.offset ? "lg:mt-20" : "",
                p.pullUp ? "lg:-mt-24" : "",
              ].join(" ")}
            >
              <div className={`relative overflow-hidden rounded-[2rem] bg-secondary mb-6 transition-all duration-500 ease-out group-hover:rounded-2xl ${p.ratio}`}>
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-5 left-5">
                  <span className="px-3 py-1 bg-background/90 backdrop-blur rounded-full text-[10px] font-bold tracking-widest uppercase">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  <div className="flex items-center gap-3">
                    <span>{p.year}</span>
                    <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
                    <span>{p.tags}</span>
                  </div>
                  <span className="font-mono normal-case tracking-normal">{p.views} views</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-2xl md:text-3xl font-medium tracking-tight group-hover:text-accent transition-colors duration-300">
                    {p.title}
                  </h3>
                  <svg className="shrink-0 w-6 h-6 text-accent transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M17 7H8M17 7V16" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-28 flex justify-center">
          <a
            href="https://www.behance.net/amanmittal17"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-6 group"
          >
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground group-hover:text-foreground transition-colors duration-300">
              See all case studies on Behance
            </span>
            <div className="w-14 h-14 rounded-full border border-border flex items-center justify-center transition-all duration-300 group-hover:bg-accent group-hover:border-transparent group-hover:text-accent-foreground">
              <svg className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
