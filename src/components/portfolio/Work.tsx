const work = [
  { year: "2025", tags: "Web · SaaS", title: "Vision Hub HR Dashboard", views: "3.3k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/5d07bb223522821.Y3JvcCw4MDksNjMyLDAsMA.png" },
  { year: "2025", tags: "Mobile · Case Study", title: "Airship Send — Multi-Service App", views: "2.2k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/59d78c243376681.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: "Web · Healthcare", title: "Healthcare Website Design", views: "3.3k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/abd84a223363889.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: "Web · Education", title: "FLAVORIZ Culinary Education", views: "1.1k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/dba4d5223280429.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: "Web · Real Estate", title: "Real Estate Landing Page", views: "2.2k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/bc7c93222394753.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: "Web · Service", title: "Chauffer Service Riyadh", views: "3.3k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/6cdca0222389049.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: "Web · F&B", title: "YUM Catering Landing Page", views: "2.2k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/b81432221716423.Y3JvcCw4MDgsNjMyLDQ2LDA.png" },
  { year: "2024", tags: "Mobile · Fintech", title: "FastPay Finance App", views: "2.2k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/6c29cb223363383.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: "Mobile · E-commerce", title: "CEMA Furniture Shopping App", views: "1.1k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/546c80221340847.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2025", tags: "Web · Mobile", title: "Pet Website and App Design", views: "44k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/eeead2228062127.Y3JvcCw4MDgsNjMyLDAsMA.png" },
  { year: "2024", tags: "Mobile · Social", title: "Social Media App", views: "2.2k", img: "https://mir-s3-cdn-cf.behance.net/projects/404/32ccb4223580527.Y3JvcCw4MDgsNjMyLDAsMA.png" },
];

export function Work() {
  return (
    <section id="work" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
          <span className="h-px w-8 bg-foreground/30" />
          Selected Work
        </div>
        <div className="mt-6 grid md:grid-cols-12 gap-10 items-end">
          <h2 className="md:col-span-7 text-4xl md:text-6xl font-medium tracking-tight text-balance">
            Recent case studies & shipped products.
          </h2>
          <p className="md:col-span-5 text-muted-foreground text-lg">
            A curated selection of product, web, and mobile design projects spanning fintech,
            real estate, healthcare and more.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {work.map((p) => (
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
      </div>
    </section>
  );
}
