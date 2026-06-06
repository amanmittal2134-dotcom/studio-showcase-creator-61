import { ArrowRight } from "lucide-react";

type Service = {
  title: string;
  description: string;
  services: string[];
  accent: string;
  accentSoft: string;
  mockup: React.ReactNode;
};

const BrandingMockup = () => (
  <div className="relative h-full w-full p-6 flex flex-col gap-4">
    <div className="flex gap-3">
      <div className="flex-1 aspect-square rounded-2xl bg-[#3B3BFF] flex items-center justify-center text-white font-bold text-2xl">A</div>
      <div className="flex-1 aspect-square rounded-2xl bg-black flex items-center justify-center text-white font-bold text-2xl">●</div>
      <div className="flex-1 aspect-square rounded-2xl border-2 border-black flex items-center justify-center font-bold text-2xl">/A</div>
    </div>
    <div className="flex gap-2">
      {["#3B3BFF", "#0A0A23", "#F5F3EE", "#E8E4DD", "#1A1A1A"].map((c) => (
        <div key={c} className="flex-1 h-10 rounded-lg" style={{ background: c }} />
      ))}
    </div>
    <div className="grid grid-cols-4 gap-2 mt-auto">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="aspect-square rounded-xl bg-gradient-to-br from-neutral-100 to-neutral-200 flex items-center justify-center text-xs font-medium text-neutral-500">
          LOGO
        </div>
      ))}
    </div>
  </div>
);

const MobileMockup = () => (
  <div className="relative h-full w-full p-6 flex items-end justify-center gap-3">
    {[
      { bg: "linear-gradient(160deg,#6C2FD9,#9D6EFF)", offset: "translate-y-4" },
      { bg: "linear-gradient(160deg,#1a1a2e,#16213e)", offset: "-translate-y-2" },
      { bg: "linear-gradient(160deg,#ffffff,#f1f1f8)", offset: "translate-y-6", dark: true },
    ].map((p, i) => (
      <div
        key={i}
        className={`w-[28%] aspect-[9/19] rounded-[1.4rem] border-4 border-black/80 shadow-xl ${p.offset} overflow-hidden`}
        style={{ background: p.bg }}
      >
        <div className="h-2 mx-auto mt-2 w-10 rounded-full bg-black/30" />
        <div className="p-2 mt-3 space-y-2">
          <div className={`h-2 rounded-full ${p.dark ? "bg-neutral-300" : "bg-white/40"} w-3/4`} />
          <div className={`h-2 rounded-full ${p.dark ? "bg-neutral-200" : "bg-white/20"} w-1/2`} />
          <div className={`h-14 rounded-lg mt-2 ${p.dark ? "bg-neutral-100" : "bg-white/20"}`} />
          <div className={`h-14 rounded-lg ${p.dark ? "bg-neutral-100" : "bg-white/15"}`} />
        </div>
      </div>
    ))}
  </div>
);

const WebMockup = () => (
  <div className="relative h-full w-full p-6 flex flex-col gap-3">
    <div className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
      <div className="flex items-center gap-1.5 px-3 py-2 bg-neutral-50 border-b border-neutral-200">
        <span className="w-2.5 h-2.5 rounded-full bg-[#E84855]" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
      </div>
      <div className="p-4 space-y-2">
        <div className="h-3 w-2/3 rounded bg-neutral-200" />
        <div className="h-3 w-1/2 rounded bg-neutral-100" />
        <div className="grid grid-cols-3 gap-2 mt-3">
          <div className="h-14 rounded-lg bg-gradient-to-br from-[#E84855]/20 to-[#E84855]/5" />
          <div className="h-14 rounded-lg bg-neutral-100" />
          <div className="h-14 rounded-lg bg-neutral-100" />
        </div>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-3 flex-1">
      <div className="rounded-xl bg-white border border-neutral-200 p-3 flex flex-col gap-2">
        <div className="h-2 w-1/2 rounded bg-neutral-200" />
        <div className="h-8 rounded-lg bg-[#E84855] mt-auto" />
      </div>
      <div className="rounded-xl bg-neutral-900 p-3 flex flex-col gap-2">
        <div className="h-2 w-1/2 rounded bg-neutral-700" />
        <div className="h-2 w-3/4 rounded bg-neutral-800" />
        <div className="h-8 rounded-lg bg-white/10 mt-auto" />
      </div>
    </div>
  </div>
);

const OnDemandMockup = () => (
  <div className="relative h-full w-full p-6 grid grid-cols-2 gap-3">
    <div className="rounded-2xl border-4 border-black/80 overflow-hidden bg-gradient-to-br from-[#F5A623] to-[#FF7A00] p-3">
      <div className="h-2 w-1/2 rounded-full bg-white/60" />
      <div className="mt-3 h-20 rounded-xl bg-white/20" />
      <div className="mt-3 space-y-1.5">
        <div className="h-2 w-3/4 rounded-full bg-white/40" />
        <div className="h-2 w-1/2 rounded-full bg-white/30" />
      </div>
    </div>
    <div className="rounded-2xl border-4 border-black/80 overflow-hidden bg-white p-3">
      <div className="h-2 w-1/2 rounded-full bg-neutral-200" />
      <div className="grid grid-cols-2 gap-1.5 mt-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="aspect-square rounded-lg bg-gradient-to-br from-amber-100 to-amber-200" />
        ))}
      </div>
      <div className="mt-3 h-6 rounded-full bg-[#F5A623]" />
    </div>
    <div className="col-span-2 rounded-2xl bg-neutral-900 p-3 flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-[#F5A623]" />
      <div className="flex-1 space-y-1.5">
        <div className="h-2 w-1/2 rounded-full bg-neutral-700" />
        <div className="h-2 w-3/4 rounded-full bg-neutral-800" />
      </div>
      <div className="px-3 py-1.5 rounded-full bg-[#F5A623] text-xs font-medium text-black">Track</div>
    </div>
  </div>
);

const services: Service[] = [
  {
    title: "Branding Identity",
    description: "Create a trusted, global brand with expert design and strategy.",
    services: ["Brand identity design", "Corporate identity design", "Brand strategy", "Motion graphics design", "Graphic design", "Startup branding"],
    accent: "#3B3BFF",
    accentSoft: "rgba(59,59,255,0.15)",
    mockup: <BrandingMockup />,
  },
  {
    title: "Mobile UI/UX Design",
    description: "Craft intuitive, beautiful mobile experiences that users love.",
    services: ["iOS & Android UI", "User flows", "Wireframing", "Prototyping", "Usability testing"],
    accent: "#6C2FD9",
    accentSoft: "rgba(108,47,217,0.15)",
    mockup: <MobileMockup />,
  },
  {
    title: "Web Design",
    description: "Design conversion-focused, modern web interfaces.",
    services: ["Landing pages", "Dashboard UI", "Design systems", "Responsive design"],
    accent: "#E84855",
    accentSoft: "rgba(232,72,85,0.15)",
    mockup: <WebMockup />,
  },
  {
    title: "On-Demand App Design",
    description: "End-to-end UI/UX for multi-service delivery apps.",
    services: ["Errand apps", "Food delivery UI", "Transport booking", "Pickup & delivery flows"],
    accent: "#F5A623",
    accentSoft: "rgba(245,166,35,0.15)",
    mockup: <OnDemandMockup />,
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

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {services.map((s) => (
            <article
              key={s.title}
              className="group relative grid grid-cols-1 sm:grid-cols-2 rounded-3xl overflow-hidden border border-white/10 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
              style={{ boxShadow: `0 20px 60px -30px ${s.accent}` }}
            >
              <div className="p-7 flex flex-col gap-5" style={{ background: s.accent }}>
                <h3 className="text-2xl md:text-[1.7rem] font-semibold tracking-tight leading-tight text-white">
                  {s.title}
                </h3>
                <p className="text-white/85 text-sm leading-relaxed">{s.description}</p>
                <ul className="space-y-1.5 text-sm text-white/90">
                  {s.services.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-white/70" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="https://www.behance.net/amanmittal17"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 transition-transform group-hover:translate-x-1"
                >
                  View Case Study
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div
                className="relative overflow-hidden bg-gradient-to-br from-neutral-50 to-neutral-100"
                style={{ minHeight: "320px" }}
              >
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                  {s.mockup}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
