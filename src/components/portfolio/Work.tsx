import { ArrowUpRight } from "lucide-react";

type Service = {
  title: string;
  description: string;
  services: string[];
  cta: string;
  accent: string;
  tiles: React.ReactNode[];
};

const Tile = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-2xl bg-white overflow-hidden ${className}`}>{children}</div>
);

/* ---------- BRANDING ---------- */
const brandingTiles = [
  <Tile key="logo" className="flex items-center justify-center aspect-square">
    <div className="w-16 h-24 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full border-[6px] border-[#FF5A1F]" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-10 bg-[#FF5A1F] rounded-full" />
    </div>
  </Tile>,
  <Tile key="palette" className="p-4 col-span-2">
    <div className="text-[10px] font-semibold text-neutral-700 mb-2">Orange</div>
    <div className="grid grid-cols-4 gap-2">
      {[
        ["#FDDCCC","200"],["#FABA9A","300"],["#F57535","400"],["#F35202","500"],
        ["#9F3D3E","700"],["#85323A","800"],["#5F1F0B","900"],["#321E07","1000"],
      ].map(([c,n])=>(
        <div key={n}>
          <div className="h-7 rounded-md" style={{background:c}} />
          <div className="text-[9px] font-semibold text-neutral-800 mt-1">{n}</div>
          <div className="text-[8px] text-neutral-500">{c}</div>
        </div>
      ))}
    </div>
  </Tile>,
  <Tile key="grid" className="p-4 aspect-square">
    <div className="text-[9px] font-semibold text-neutral-500 mb-2">ICON GRID</div>
    <div className="grid grid-cols-3 gap-2 items-center justify-items-center mt-3">
      {[0,1,2].map(i=>(
        <div key={i} className="w-10 h-10 rounded-full border-2 border-neutral-200 flex items-center justify-center">
          <div className="w-4 h-5 relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-neutral-300" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-2 bg-neutral-300 rounded-full" />
          </div>
        </div>
      ))}
    </div>
    <div className="text-[9px] font-semibold text-neutral-500 text-right mt-3">APP LOGO</div>
  </Tile>,
  <Tile key="phone" className="row-span-2 bg-gradient-to-br from-neutral-100 to-neutral-200 p-3 flex items-center justify-center">
    <div className="w-full max-w-[140px] aspect-[9/19] rounded-[1.5rem] border-[3px] border-black/80 bg-white overflow-hidden">
      <div className="h-2 mt-1.5 w-10 mx-auto rounded-full bg-black/40" />
      <div className="p-2 space-y-1.5 mt-2">
        <div className="h-2 w-1/2 bg-neutral-300 rounded" />
        <div className="grid grid-cols-5 gap-1">
          {[0,1,2,3,4].map(i=><div key={i} className="aspect-square rounded bg-orange-100"/>)}
        </div>
        <div className="h-10 rounded bg-gradient-to-br from-orange-100 to-orange-200" />
        <div className="h-5 rounded bg-[#FF5A1F]" />
        <div className="grid grid-cols-3 gap-1 mt-1">
          {[0,1,2].map(i=><div key={i} className="aspect-square rounded bg-neutral-100"/>)}
        </div>
      </div>
    </div>
  </Tile>,
  <Tile key="result" className="aspect-square p-3">
    <div className="text-[9px] font-semibold text-neutral-500 mb-2">RESULT</div>
    <div className="grid grid-cols-2 gap-1.5">
      {[
        {bg:"bg-black"},{bg:"bg-yellow-400"},
        {bg:"bg-[#3B3BFF]"},{bg:"bg-[#FF5A1F]"},
      ].map((b,i)=>(
        <div key={i} className={`aspect-square rounded-lg ${b.bg} flex items-center justify-center`}>
          <div className="w-3 h-4 relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full border-2 border-white" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-2 bg-white rounded-full" />
          </div>
        </div>
      ))}
    </div>
  </Tile>,
  <Tile key="wordmark" className="aspect-square flex items-center justify-center gap-2 p-4">
    <div className="w-6 h-9 relative shrink-0">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-[3px] border-[#FF5A1F]" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-4 bg-[#FF5A1F] rounded-full" />
    </div>
    <span className="font-semibold text-[#FF5A1F] text-base tracking-tight">brand</span>
  </Tile>,
];

/* ---------- MOBILE ---------- */
const mobileTiles = [
  <Tile key="m1" className="row-span-2 bg-gradient-to-br from-violet-100 to-violet-200 p-3 flex items-center justify-center">
    <div className="w-full max-w-[140px] aspect-[9/19] rounded-[1.5rem] border-[3px] border-black/80 bg-gradient-to-br from-[#6C2FD9] to-[#9D6EFF] p-2 space-y-1.5">
      <div className="h-2 w-10 mx-auto rounded-full bg-white/40" />
      <div className="h-2 w-3/4 bg-white/60 rounded mt-2" />
      <div className="h-2 w-1/2 bg-white/40 rounded" />
      <div className="h-16 rounded-lg bg-white/20" />
      <div className="h-10 rounded-lg bg-white/20" />
      <div className="h-6 rounded-full bg-white" />
    </div>
  </Tile>,
  <Tile key="m2" className="col-span-2 p-4">
    <div className="text-[9px] font-semibold text-neutral-500 mb-2">USER FLOW</div>
    <div className="flex items-center gap-2">
      {[0,1,2,3].map(i=>(
        <div key={i} className="flex items-center gap-2 flex-1">
          <div className="flex-1 h-12 rounded-lg border-2 border-dashed border-violet-300 bg-violet-50" />
          {i<3 && <div className="text-violet-400 text-xs">→</div>}
        </div>
      ))}
    </div>
  </Tile>,
  <Tile key="m3" className="aspect-square p-3">
    <div className="grid grid-cols-2 gap-1.5 h-full">
      {[0,1,2,3].map(i=>(
        <div key={i} className="rounded-lg bg-violet-100 flex items-center justify-center">
          <div className="w-4 h-4 rounded bg-violet-400" />
        </div>
      ))}
    </div>
  </Tile>,
  <Tile key="m4" className="aspect-square bg-[#6C2FD9] p-3 flex flex-col justify-between">
    <div className="text-white text-[10px] font-semibold uppercase tracking-wider">Prototype</div>
    <div className="space-y-1">
      <div className="h-1.5 w-1/2 bg-white/60 rounded" />
      <div className="h-1.5 w-3/4 bg-white/40 rounded" />
    </div>
  </Tile>,
  <Tile key="m5" className="aspect-square p-3 flex items-center justify-center">
    <div className="w-16 h-16 rounded-full border-[6px] border-violet-200 border-t-[#6C2FD9]" />
  </Tile>,
];

/* ---------- WEB ---------- */
const webTiles = [
  <Tile key="w1" className="col-span-2 p-3">
    <div className="rounded-lg border border-neutral-200 overflow-hidden">
      <div className="h-4 bg-neutral-50 border-b border-neutral-200 flex items-center px-2 gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-[#E84855]" />
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
      </div>
      <div className="p-3 space-y-1.5">
        <div className="h-2 w-2/3 bg-neutral-200 rounded" />
        <div className="h-2 w-1/2 bg-neutral-100 rounded" />
        <div className="grid grid-cols-3 gap-1 mt-1">
          <div className="h-10 rounded bg-gradient-to-br from-[#E84855]/40 to-[#E84855]/10" />
          <div className="h-10 rounded bg-neutral-100" />
          <div className="h-10 rounded bg-neutral-100" />
        </div>
      </div>
    </div>
  </Tile>,
  <Tile key="w2" className="aspect-square bg-[#E84855] p-3 flex flex-col justify-end">
    <div className="text-white text-[10px] font-semibold uppercase tracking-wider mb-1">Landing</div>
    <div className="h-1.5 w-3/4 bg-white/60 rounded" />
  </Tile>,
  <Tile key="w3" className="aspect-square p-3">
    <div className="text-[9px] font-semibold text-neutral-500 mb-2">COMPONENTS</div>
    <div className="space-y-1.5">
      <div className="h-4 rounded-full bg-[#E84855]" />
      <div className="h-4 rounded-full bg-neutral-900" />
      <div className="h-4 rounded-full border border-neutral-300" />
      <div className="grid grid-cols-3 gap-1">
        {[0,1,2].map(i=><div key={i} className="aspect-square rounded bg-rose-100"/>)}
      </div>
    </div>
  </Tile>,
  <Tile key="w4" className="col-span-2 bg-neutral-900 p-3">
    <div className="text-white/60 text-[9px] font-semibold uppercase tracking-wider">Dashboard</div>
    <div className="grid grid-cols-3 gap-1.5 mt-2">
      <div className="h-12 rounded bg-white/10" />
      <div className="h-12 rounded bg-[#E84855]/30" />
      <div className="h-12 rounded bg-white/10" />
    </div>
    <div className="h-2 w-3/4 bg-white/20 rounded mt-2" />
  </Tile>,
  <Tile key="w5" className="aspect-square p-3 flex flex-col justify-end">
    <div className="grid grid-cols-4 gap-1 mb-2">
      {["#E84855","#0A0A1A","#F5F3EE","#6C2FD9"].map(c=>(
        <div key={c} className="aspect-square rounded" style={{background:c}}/>
      ))}
    </div>
    <div className="text-[9px] text-neutral-500">PALETTE</div>
  </Tile>,
];

/* ---------- ON-DEMAND ---------- */
const onDemandTiles = [
  <Tile key="o1" className="row-span-2 bg-gradient-to-br from-amber-100 to-amber-200 p-3 flex items-center justify-center">
    <div className="w-full max-w-[140px] aspect-[9/19] rounded-[1.5rem] border-[3px] border-black/80 bg-white overflow-hidden">
      <div className="h-2 mt-1.5 w-10 mx-auto rounded-full bg-black/40" />
      <div className="p-2 space-y-1.5 mt-2">
        <div className="h-2 w-1/2 bg-neutral-300 rounded" />
        <div className="h-20 rounded bg-gradient-to-br from-[#F5A623] to-[#FF7A00]" />
        <div className="grid grid-cols-2 gap-1">
          {[0,1,2,3].map(i=><div key={i} className="aspect-square rounded bg-amber-100"/>)}
        </div>
        <div className="h-5 rounded-full bg-[#F5A623]" />
      </div>
    </div>
  </Tile>,
  <Tile key="o2" className="col-span-2 bg-neutral-900 p-4 flex items-center gap-3">
    <div className="w-10 h-10 rounded-full bg-[#F5A623] shrink-0" />
    <div className="flex-1 space-y-1.5">
      <div className="h-2 w-1/2 bg-neutral-700 rounded" />
      <div className="h-2 w-3/4 bg-neutral-800 rounded" />
    </div>
    <div className="px-3 py-1.5 rounded-full bg-[#F5A623] text-[10px] font-semibold text-black">Track</div>
  </Tile>,
  <Tile key="o3" className="aspect-square bg-[#F5A623] p-3 flex flex-col justify-end">
    <div className="text-white text-[10px] font-semibold uppercase tracking-wider mb-1">Delivery</div>
    <div className="h-1.5 w-3/4 bg-white/60 rounded" />
  </Tile>,
  <Tile key="o4" className="aspect-square p-3">
    <div className="text-[9px] font-semibold text-neutral-500 mb-2">CATEGORIES</div>
    <div className="grid grid-cols-2 gap-1.5">
      {[0,1,2,3].map(i=>(
        <div key={i} className="aspect-square rounded-lg bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
          <div className="w-4 h-4 rounded bg-[#F5A623]" />
        </div>
      ))}
    </div>
  </Tile>,
  <Tile key="o5" className="col-span-2 p-3">
    <div className="text-[9px] font-semibold text-neutral-500 mb-2">PICKUP MAP</div>
    <div className="h-20 rounded-lg bg-gradient-to-br from-amber-50 to-amber-100 relative">
      <div className="absolute top-1/3 left-1/4 w-2 h-2 rounded-full bg-[#F5A623] ring-4 ring-[#F5A623]/30" />
      <div className="absolute bottom-1/4 right-1/3 w-2 h-2 rounded-full bg-neutral-900" />
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 50" preserveAspectRatio="none">
        <path d="M25 17 Q 50 5, 67 38" stroke="#F5A623" strokeWidth="0.8" fill="none" strokeDasharray="2 2" />
      </svg>
    </div>
  </Tile>,
];

const services: Service[] = [
  {
    title: "Branding Identity",
    description: "Create a trusted, global brand with expert design and strategy. We help improve your brand's visibility, credibility, and connection with customers both online and offline.",
    services: ["Brand identity design","Corporate identity design","Brand strategy","Motion graphics design","Graphic design","Startup branding"],
    cta: "Build brand identity",
    accent: "#3B3BFF",
    tiles: brandingTiles,
  },
  {
    title: "Mobile UI/UX Design",
    description: "Craft intuitive, beautiful mobile experiences that users love. End-to-end product design from research through high-fidelity prototypes ready for development.",
    services: ["iOS & Android UI","User flows","Wireframing","Prototyping","Usability testing","Design handoff"],
    cta: "Design my app",
    accent: "#6C2FD9",
    tiles: mobileTiles,
  },
  {
    title: "Web Design",
    description: "Design conversion-focused, modern web interfaces. From marketing sites to complex dashboards, built on consistent design systems and responsive across devices.",
    services: ["Landing pages","Dashboard UI","Design systems","Responsive design","Webflow handoff","CMS templates"],
    cta: "Start a web project",
    accent: "#E84855",
    tiles: webTiles,
  },
  {
    title: "On-Demand App Design",
    description: "End-to-end UI/UX for multi-service delivery apps. Errands, food, transport, and pickup flows engineered for trust, speed, and clear real-time status.",
    services: ["Errand apps","Food delivery UI","Transport booking","Pickup & delivery flows","Driver dashboards","Live tracking"],
    cta: "Build a delivery app",
    accent: "#F5A623",
    tiles: onDemandTiles,
  },
];

export function Work() {
  return (
    <section id="work" className="px-6 py-28 bg-[#0A0A1A] text-white">
      <div className="mx-auto max-w-7xl">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white/50">
          <span className="h-px w-8 bg-white/30" />
          Selected Work
        </div>
        <div className="mt-6 grid md:grid-cols-12 gap-10 items-end">
          <h2 className="md:col-span-8 text-4xl md:text-6xl font-semibold tracking-tight text-balance">
            Services I deliver across brand, web, and product.
          </h2>
          <p className="md:col-span-4 text-white/60 text-lg">
            Case studies grouped by discipline — branding, mobile, web, and on-demand product design.
          </p>
        </div>

        <div className="mt-14 space-y-8">
          {services.map((s) => (
            <article
              key={s.title}
              className="group grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-white/10 transition-all duration-500 hover:-translate-y-1"
              style={{ boxShadow: `0 30px 80px -40px ${s.accent}` }}
            >
              <div
                className="lg:col-span-5 p-8 md:p-10 flex flex-col gap-6"
                style={{ background: s.accent }}
              >
                <h3 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.05] text-white">
                  {s.title}
                </h3>
                <p className="text-white/85 text-base leading-relaxed max-w-md">
                  {s.description}
                </p>
                <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-white/95 text-sm">
                  {s.services.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-white/80 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="https://www.behance.net/amanmittal17"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-center gap-3 self-start rounded-full bg-white pl-6 pr-2 py-2 text-sm font-medium text-neutral-900 transition-all hover:gap-4"
                >
                  {s.cta}
                  <span className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </div>

              <div className="lg:col-span-7 bg-neutral-100 p-4 md:p-5">
                <div className="grid grid-cols-3 auto-rows-min gap-3">
                  {s.tiles}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
