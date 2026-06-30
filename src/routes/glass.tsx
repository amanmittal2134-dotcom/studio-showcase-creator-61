import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Download, Heart, Play, Plus, Sparkles } from "lucide-react";

export const Route = createFileRoute("/glass")({
  head: () => ({
    meta: [
      { title: "Glassmorphism Buttons — Liquid Glass UI" },
      { name: "description", content: "A showcase of liquid glassmorphism buttons with backdrop blur, soft highlights and depth." },
    ],
  }),
  component: GlassShowcase,
});

function GlassShowcase() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* Background image */}
      <img
        src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2400&q=80"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
        data-no-hover
      />
      {/* Color blobs for glass refraction */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-fuchsia-500/40 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-cyan-400/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-amber-400/30 blur-3xl" />
      </div>
      <div className="absolute inset-0 bg-black/20" />

      <section className="relative z-10 mx-auto flex max-w-6xl flex-col gap-16 px-6 py-24">
        <header className="max-w-2xl">
          <span className="glass-pill inline-flex items-center gap-2 px-4 py-1.5 text-xs uppercase tracking-[0.2em]">
            <Sparkles className="h-3.5 w-3.5" /> Liquid Glass
          </span>
          <h1 className="mt-6 text-5xl font-medium tracking-tight md:text-6xl">
            Glassmorphism buttons.
          </h1>
          <p className="mt-4 max-w-xl text-white/70">
            Frosted surfaces with refraction, inner light and soft depth — drop them over any
            vivid background.
          </p>
        </header>

        {/* Primary CTAs */}
        <div className="flex flex-wrap items-center gap-4">
          <button className="glass-btn glass-btn--primary">
            Get started <ArrowRight className="h-4 w-4" />
          </button>
          <button className="glass-btn">
            <Play className="h-4 w-4" /> Watch demo
          </button>
          <button className="glass-btn glass-btn--ghost">
            <Download className="h-4 w-4" /> Download
          </button>
        </div>

        {/* Pills */}
        <div className="flex flex-wrap gap-3">
          {["All", "Design", "Motion", "3D", "Type", "Code"].map((t, i) => (
            <button
              key={t}
              className={`glass-pill px-5 py-2 text-sm ${i === 0 ? "glass-pill--active" : ""}`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Icon + segmented + FAB */}
        <div className="flex flex-wrap items-center gap-6">
          <div className="glass-segmented inline-flex p-1">
            {["Day", "Week", "Month"].map((s, i) => (
              <button
                key={s}
                className={`rounded-full px-5 py-2 text-sm transition ${i === 1 ? "bg-white/25 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]" : "text-white/70 hover:text-white"}`}
              >
                {s}
              </button>
            ))}
          </div>

          <button className="glass-icon" aria-label="Like">
            <Heart className="h-5 w-5" />
          </button>
          <button className="glass-icon" aria-label="Add">
            <Plus className="h-5 w-5" />
          </button>

          <button className="glass-fab" aria-label="Compose">
            <Plus className="h-6 w-6" />
          </button>
        </div>

        {/* Card */}
        <div className="glass-card max-w-md p-6">
          <h3 className="text-xl font-medium">Plan your trip</h3>
          <p className="mt-2 text-sm text-white/70">
            Curated routes, hidden stays, and quiet corners — all in one place.
          </p>
          <div className="mt-5 flex gap-3">
            <button className="glass-btn glass-btn--primary">Explore</button>
            <button className="glass-btn">See all</button>
          </div>
        </div>
      </section>

      <style>{`
        .glass-btn {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.75rem 1.5rem; border-radius: 9999px;
          font-size: 0.95rem; font-weight: 500; color: white;
          background: linear-gradient(135deg, rgba(255,255,255,0.22), rgba(255,255,255,0.08));
          backdrop-filter: blur(20px) saturate(160%);
          border: 1px solid rgba(255,255,255,0.35);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.55),
            inset 0 -1px 0 rgba(255,255,255,0.08),
            0 10px 30px -10px rgba(0,0,0,0.45);
          transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s, background .35s;
        }
        .glass-btn:hover {
          transform: translateY(-2px);
          background: linear-gradient(135deg, rgba(255,255,255,0.32), rgba(255,255,255,0.12));
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.7),
            0 18px 40px -12px rgba(0,0,0,0.55);
        }
        .glass-btn:active { transform: translateY(0) scale(.98); }

        .glass-btn--primary {
          background: linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.15));
          color: #0b0b0f;
          border-color: rgba(255,255,255,0.6);
        }
        .glass-btn--ghost {
          background: rgba(255,255,255,0.06);
          border-color: rgba(255,255,255,0.18);
        }

        .glass-pill {
          border-radius: 9999px;
          color: white;
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(16px) saturate(160%);
          border: 1px solid rgba(255,255,255,0.25);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.4);
          transition: background .3s, transform .3s;
        }
        .glass-pill:hover { background: rgba(255,255,255,0.2); transform: translateY(-1px); }
        .glass-pill--active {
          background: rgba(255,255,255,0.85);
          color: #0b0b0f;
          border-color: rgba(255,255,255,0.9);
        }

        .glass-segmented {
          border-radius: 9999px;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(20px) saturate(160%);
          border: 1px solid rgba(255,255,255,0.25);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.35);
        }

        .glass-icon {
          display: inline-flex; align-items: center; justify-content: center;
          width: 48px; height: 48px; border-radius: 9999px; color: white;
          background: rgba(255,255,255,0.14);
          backdrop-filter: blur(18px) saturate(160%);
          border: 1px solid rgba(255,255,255,0.3);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.5), 0 10px 24px -10px rgba(0,0,0,0.5);
          transition: transform .3s, background .3s;
        }
        .glass-icon:hover { transform: translateY(-2px); background: rgba(255,255,255,0.22); }

        .glass-fab {
          display: inline-flex; align-items: center; justify-content: center;
          width: 64px; height: 64px; border-radius: 9999px; color: #0b0b0f;
          background: linear-gradient(135deg, rgba(255,255,255,0.55), rgba(255,255,255,0.2));
          backdrop-filter: blur(24px) saturate(180%);
          border: 1px solid rgba(255,255,255,0.6);
          box-shadow:
            inset 0 2px 0 rgba(255,255,255,0.7),
            inset 0 -2px 0 rgba(255,255,255,0.1),
            0 20px 40px -12px rgba(0,0,0,0.55);
          transition: transform .35s cubic-bezier(.22,1,.36,1);
        }
        .glass-fab:hover { transform: translateY(-3px) scale(1.04) rotate(90deg); }

        .glass-card {
          border-radius: 1.5rem;
          background: linear-gradient(135deg, rgba(255,255,255,0.18), rgba(255,255,255,0.06));
          backdrop-filter: blur(24px) saturate(160%);
          border: 1px solid rgba(255,255,255,0.3);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.5),
            0 30px 60px -20px rgba(0,0,0,0.6);
        }
      `}</style>
    </main>
  );
}
