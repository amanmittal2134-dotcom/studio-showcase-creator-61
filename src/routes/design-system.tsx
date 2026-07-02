import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Copy, Moon, Sun } from "lucide-react";

export const Route = createFileRoute("/design-system")({
  head: () => ({
    meta: [
      { title: "Design System — Midnight Indigo" },
      {
        name: "description",
        content:
          "A complete color token & theme design system built on the Midnight Indigo palette with Space Grotesk & DM Sans.",
      },
      { property: "og:title", content: "Design System — Midnight Indigo" },
      {
        property: "og:description",
        content:
          "Semantic color tokens, dual themes, gradients and elevation — engineered around a deep-space indigo palette.",
      },
      { property: "og:url", content: "https://uxaman.space/design-system" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Design System — Midnight Indigo" },
      {
        name: "twitter:description",
        content:
          "Semantic color tokens, dual themes, gradients and elevation — engineered around a deep-space indigo palette.",
      },
    ],
    links: [
      { rel: "canonical", href: "https://uxaman.space/design-system" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: DesignSystemPage,
});

/* ---------- Token data ---------- */

type Token = {
  name: string;
  var: string;
  value: string;
  role: string;
};

const CORE: Token[] = [
  { name: "Obsidian", var: "--ds-obsidian", value: "#0a0a1a", role: "Deepest background · scrims" },
  { name: "Midnight", var: "--ds-midnight", value: "#141432", role: "Primary background" },
  { name: "Indigo", var: "--ds-indigo", value: "#1e1e5a", role: "Elevated surfaces · borders" },
  { name: "Electric", var: "--ds-electric", value: "#4f46e5", role: "Primary action · accents" },
];

const NEUTRALS: Token[] = [
  { name: "Ink 50", var: "--ds-ink-50", value: "#f5f6ff", role: "Page text on dark" },
  { name: "Ink 200", var: "--ds-ink-200", value: "#c9caea", role: "Secondary text" },
  { name: "Ink 400", var: "--ds-ink-400", value: "#7a7ba8", role: "Muted · captions" },
  { name: "Ink 600", var: "--ds-ink-600", value: "#3a3a72", role: "Dividers · rules" },
];

const SEMANTIC: Token[] = [
  { name: "Success", var: "--ds-success", value: "#34d399", role: "Positive states" },
  { name: "Warning", var: "--ds-warning", value: "#fbbf24", role: "Cautionary states" },
  { name: "Danger", var: "--ds-danger", value: "#f87171", role: "Errors · destructive" },
  { name: "Info", var: "--ds-info", value: "#60a5fa", role: "Informational" },
];

const GRADIENTS = [
  {
    name: "Aurora",
    css: "linear-gradient(135deg, #0a0a1a 0%, #1e1e5a 50%, #4f46e5 100%)",
    usage: "Hero surfaces",
  },
  {
    name: "Voltage",
    css: "linear-gradient(120deg, #4f46e5 0%, #8b5cf6 50%, #22d3ee 100%)",
    usage: "CTAs · highlights",
  },
  {
    name: "Depth",
    css: "linear-gradient(180deg, #141432 0%, #0a0a1a 100%)",
    usage: "Cards · sections",
  },
];

const SHADOWS = [
  { name: "sm", value: "0 1px 2px 0 rgba(10, 10, 26, 0.6)" },
  { name: "md", value: "0 6px 16px -4px rgba(10, 10, 26, 0.55)" },
  { name: "lg", value: "0 16px 40px -12px rgba(30, 30, 90, 0.6)" },
  { name: "glow", value: "0 0 0 1px rgba(79,70,229,0.4), 0 20px 60px -10px rgba(79,70,229,0.55)" },
];

/* ---------- Component ---------- */

function DesignSystemPage() {
  const [dark, setDark] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (v: string) => {
    navigator.clipboard.writeText(v);
    setCopied(v);
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <div className={`ds-scope ${dark ? "ds-dark" : "ds-light"}`}>
      <style>{DS_CSS}</style>

      <main className="ds-page">
        {/* Header */}
        <header className="ds-header">
          <div>
            <p className="ds-eyebrow">v1.0 · Midnight Indigo</p>
            <h1 className="ds-h1">
              A design system built on <span className="ds-h1-accent">electric depth</span>.
            </h1>
            <p className="ds-lede">
              Semantic color tokens, dual themes, gradients, and elevation — engineered around a
              deep-space indigo palette with Space&nbsp;Grotesk display and DM&nbsp;Sans body.
            </p>
          </div>
          <button
            onClick={() => setDark(!dark)}
            className="ds-theme-toggle"
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
            <span>{dark ? "Light" : "Dark"} mode</span>
          </button>
        </header>

        {/* Core palette */}
        <Section title="Core Palette" number="01" caption="Four anchors define the system.">
          <div className="ds-core-grid">
            {CORE.map((t) => (
              <button
                key={t.name}
                onClick={() => copy(t.value)}
                className="ds-core-card"
                style={{ background: t.value }}
              >
                <span className="ds-core-name">{t.name}</span>
                <span className="ds-core-meta">
                  <span>{t.value}</span>
                  {copied === t.value ? <Check size={14} /> : <Copy size={14} />}
                </span>
                <span className="ds-core-role">{t.role}</span>
              </button>
            ))}
          </div>
        </Section>

        {/* Neutrals */}
        <Section title="Neutrals & Ink" number="02" caption="Text, dividers, and muted surfaces.">
          <TokenRow tokens={NEUTRALS} copy={copy} copied={copied} />
        </Section>

        {/* Semantic */}
        <Section title="Semantic" number="03" caption="Feedback and status colors.">
          <TokenRow tokens={SEMANTIC} copy={copy} copied={copied} />
        </Section>

        {/* Themes */}
        <Section title="Themes" number="04" caption="Same tokens · two surfaces.">
          <div className="ds-themes">
            <ThemePreview mode="dark" />
            <ThemePreview mode="light" />
          </div>
        </Section>

        {/* Gradients */}
        <Section title="Gradients" number="05" caption="Depth without noise.">
          <div className="ds-gradient-grid">
            {GRADIENTS.map((g) => (
              <div key={g.name} className="ds-gradient-card" style={{ background: g.css }}>
                <div className="ds-gradient-meta">
                  <span className="ds-gradient-name">{g.name}</span>
                  <span className="ds-gradient-usage">{g.usage}</span>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Shadows */}
        <Section title="Elevation" number="06" caption="Shadow tokens tuned for dark surfaces.">
          <div className="ds-shadow-grid">
            {SHADOWS.map((s) => (
              <div key={s.name} className="ds-shadow-card" style={{ boxShadow: s.value }}>
                <span className="ds-shadow-name">shadow-{s.name}</span>
                <code className="ds-shadow-code">{s.value}</code>
              </div>
            ))}
          </div>
        </Section>

        {/* Typography */}
        <Section title="Typography" number="07" caption="Space Grotesk · DM Sans.">
          <div className="ds-type">
            <div className="ds-type-row">
              <span className="ds-type-label">Display / 72</span>
              <p className="ds-type-display">Depth compounds.</p>
            </div>
            <div className="ds-type-row">
              <span className="ds-type-label">H2 / 40</span>
              <p className="ds-type-h2">Systems, not screens.</p>
            </div>
            <div className="ds-type-row">
              <span className="ds-type-label">Body / 16</span>
              <p className="ds-type-body">
                DM Sans keeps long-form reading calm; Space Grotesk carries the voltage in
                headlines. The pair holds up from marketing pages to dense product surfaces.
              </p>
            </div>
            <div className="ds-type-row">
              <span className="ds-type-label">Mono / 14</span>
              <code className="ds-type-mono">--ds-electric: #4f46e5;</code>
            </div>
          </div>
        </Section>

        <footer className="ds-footer">
          <span>Midnight Indigo · Design tokens v1.0</span>
          <span>Click any swatch to copy</span>
        </footer>
      </main>
    </div>
  );
}

/* ---------- Sub-components ---------- */

function Section({
  title,
  number,
  caption,
  children,
}: {
  title: string;
  number: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <section className="ds-section">
      <div className="ds-section-head">
        <span className="ds-section-num">{number}</span>
        <div>
          <h2 className="ds-section-title">{title}</h2>
          <p className="ds-section-caption">{caption}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

function TokenRow({
  tokens,
  copy,
  copied,
}: {
  tokens: Token[];
  copy: (v: string) => void;
  copied: string | null;
}) {
  return (
    <div className="ds-token-row">
      {tokens.map((t) => (
        <button key={t.name} onClick={() => copy(t.value)} className="ds-token">
          <span className="ds-token-swatch" style={{ background: t.value }} />
          <span className="ds-token-body">
            <span className="ds-token-name">{t.name}</span>
            <span className="ds-token-role">{t.role}</span>
          </span>
          <span className="ds-token-value">
            {copied === t.value ? <Check size={12} /> : <Copy size={12} />}
            {t.value}
          </span>
        </button>
      ))}
    </div>
  );
}

function ThemePreview({ mode }: { mode: "dark" | "light" }) {
  return (
    <div className={`ds-theme ds-theme--${mode}`}>
      <div className="ds-theme-bar">
        <span className="ds-theme-dot" />
        <span className="ds-theme-dot" />
        <span className="ds-theme-dot" />
        <span className="ds-theme-label">{mode === "dark" ? "Dark surface" : "Light surface"}</span>
      </div>
      <div className="ds-theme-body">
        <p className="ds-theme-eyebrow">Onboarding</p>
        <h3 className="ds-theme-title">Welcome back, Aman</h3>
        <p className="ds-theme-text">
          Pick up where you left off — three drafts are ready for review.
        </p>
        <div className="ds-theme-actions">
          <button className="ds-btn ds-btn--primary">Continue</button>
          <button className="ds-btn ds-btn--ghost">Later</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Scoped CSS (isolated from site theme) ---------- */

const DS_CSS = `
.ds-scope {
  --ds-obsidian: #0a0a1a;
  --ds-midnight: #141432;
  --ds-indigo: #1e1e5a;
  --ds-electric: #4f46e5;

  --ds-ink-50: #f5f6ff;
  --ds-ink-200: #c9caea;
  --ds-ink-400: #7a7ba8;
  --ds-ink-600: #3a3a72;

  --ds-success: #34d399;
  --ds-warning: #fbbf24;
  --ds-danger: #f87171;
  --ds-info: #60a5fa;

  --ds-display: "Space Grotesk", ui-sans-serif, system-ui, sans-serif;
  --ds-body: "DM Sans", ui-sans-serif, system-ui, sans-serif;
  --ds-mono: "JetBrains Mono", ui-monospace, monospace;

  font-family: var(--ds-body);
  min-height: 100vh;
}
.ds-dark {
  --ds-bg: var(--ds-obsidian);
  --ds-surface: var(--ds-midnight);
  --ds-surface-2: #1a1a3d;
  --ds-border: rgba(255,255,255,0.08);
  --ds-text: var(--ds-ink-50);
  --ds-text-muted: var(--ds-ink-400);
  background: var(--ds-bg);
  color: var(--ds-text);
}
.ds-light {
  --ds-bg: #f5f6ff;
  --ds-surface: #ffffff;
  --ds-surface-2: #edeeff;
  --ds-border: rgba(20,20,50,0.08);
  --ds-text: #0a0a1a;
  --ds-text-muted: #5a5a8a;
  background: var(--ds-bg);
  color: var(--ds-text);
}

.ds-page {
  max-width: 1180px;
  margin: 0 auto;
  padding: 5rem 1.5rem 4rem;
  display: flex;
  flex-direction: column;
  gap: 5rem;
}

/* Header */
.ds-header {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2rem;
  align-items: end;
  padding-bottom: 3rem;
  border-bottom: 1px solid var(--ds-border);
}
@media (max-width: 720px) {
  .ds-header { grid-template-columns: 1fr; }
}
.ds-eyebrow {
  font-family: var(--ds-mono);
  font-size: 0.72rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--ds-electric);
  margin: 0 0 1rem;
}
.ds-h1 {
  font-family: var(--ds-display);
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1.02;
  margin: 0;
  max-width: 18ch;
}
.ds-h1-accent {
  background: linear-gradient(120deg, #4f46e5, #22d3ee);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.ds-lede {
  margin: 1.5rem 0 0;
  max-width: 52ch;
  color: var(--ds-text-muted);
  font-size: 1.02rem;
  line-height: 1.6;
}
.ds-theme-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1rem;
  border-radius: 999px;
  background: var(--ds-surface);
  border: 1px solid var(--ds-border);
  color: var(--ds-text);
  font-size: 0.85rem;
  font-family: var(--ds-body);
  cursor: pointer;
  transition: transform .25s, background .25s;
}
.ds-theme-toggle:hover { transform: translateY(-1px); background: var(--ds-surface-2); }

/* Section */
.ds-section { display: flex; flex-direction: column; gap: 1.75rem; }
.ds-section-head { display: flex; gap: 1.25rem; align-items: flex-start; }
.ds-section-num {
  font-family: var(--ds-mono);
  font-size: 0.72rem;
  color: var(--ds-electric);
  padding-top: 0.35rem;
  letter-spacing: 0.1em;
}
.ds-section-title {
  font-family: var(--ds-display);
  font-size: 1.75rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  margin: 0;
}
.ds-section-caption {
  margin: 0.25rem 0 0;
  color: var(--ds-text-muted);
  font-size: 0.95rem;
}

/* Core palette */
.ds-core-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}
.ds-core-card {
  aspect-ratio: 4 / 5;
  border-radius: 20px;
  border: 1px solid var(--ds-border);
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #f5f6ff;
  text-align: left;
  cursor: pointer;
  font-family: var(--ds-body);
  transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s;
  box-shadow: 0 10px 30px -12px rgba(10,10,26,0.5);
}
.ds-core-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px -12px rgba(79,70,229,0.4); }
.ds-core-name {
  font-family: var(--ds-display);
  font-size: 1.4rem;
  font-weight: 500;
  letter-spacing: -0.02em;
}
.ds-core-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--ds-mono);
  font-size: 0.78rem;
  opacity: 0.9;
}
.ds-core-role {
  font-size: 0.8rem;
  opacity: 0.75;
  line-height: 1.4;
}

/* Token row */
.ds-token-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 0.75rem;
}
.ds-token {
  display: grid;
  grid-template-columns: 44px 1fr auto;
  align-items: center;
  gap: 0.9rem;
  padding: 0.85rem 1rem;
  background: var(--ds-surface);
  border: 1px solid var(--ds-border);
  border-radius: 14px;
  text-align: left;
  cursor: pointer;
  font-family: var(--ds-body);
  color: var(--ds-text);
  transition: background .25s, transform .25s;
}
.ds-token:hover { background: var(--ds-surface-2); transform: translateY(-1px); }
.ds-token-swatch {
  width: 44px; height: 44px; border-radius: 10px;
  border: 1px solid var(--ds-border);
}
.ds-token-body { display: flex; flex-direction: column; min-width: 0; }
.ds-token-name { font-weight: 600; font-size: 0.92rem; }
.ds-token-role { color: var(--ds-text-muted); font-size: 0.78rem; }
.ds-token-value {
  display: inline-flex; align-items: center; gap: 0.35rem;
  font-family: var(--ds-mono); font-size: 0.72rem;
  color: var(--ds-text-muted);
}

/* Themes */
.ds-themes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}
.ds-theme {
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--ds-border);
}
.ds-theme--dark { background: var(--ds-obsidian); color: var(--ds-ink-50); }
.ds-theme--light { background: #ffffff; color: var(--ds-obsidian); }
.ds-theme-bar {
  display: flex; align-items: center; gap: 0.5rem;
  padding: 0.9rem 1.1rem;
  border-bottom: 1px solid rgba(127,127,180,0.15);
}
.ds-theme-dot {
  width: 10px; height: 10px; border-radius: 50%;
  background: rgba(127,127,180,0.35);
}
.ds-theme-label {
  margin-left: auto;
  font-family: var(--ds-mono);
  font-size: 0.7rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  opacity: 0.6;
}
.ds-theme-body { padding: 1.75rem; }
.ds-theme-eyebrow {
  font-family: var(--ds-mono);
  font-size: 0.7rem; letter-spacing: 0.18em;
  text-transform: uppercase; color: #4f46e5;
  margin: 0 0 0.75rem;
}
.ds-theme-title {
  font-family: var(--ds-display);
  font-size: 1.6rem; font-weight: 500;
  letter-spacing: -0.02em; margin: 0;
}
.ds-theme-text {
  margin: 0.6rem 0 1.5rem;
  opacity: 0.7;
  font-size: 0.95rem;
  line-height: 1.55;
}
.ds-theme-actions { display: flex; gap: 0.6rem; }
.ds-btn {
  padding: 0.6rem 1.1rem;
  border-radius: 10px;
  font-family: var(--ds-body);
  font-size: 0.88rem;
  font-weight: 500;
  border: 1px solid transparent;
  cursor: pointer;
  transition: transform .2s, background .2s;
}
.ds-btn--primary {
  background: linear-gradient(135deg, #4f46e5, #6366f1);
  color: #ffffff;
  box-shadow: 0 8px 20px -8px rgba(79,70,229,0.6);
}
.ds-btn--primary:hover { transform: translateY(-1px); }
.ds-btn--ghost {
  background: transparent;
  border-color: currentColor;
  opacity: 0.7;
}
.ds-btn--ghost:hover { opacity: 1; }

/* Gradients */
.ds-gradient-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1rem;
}
.ds-gradient-card {
  aspect-ratio: 5 / 3;
  border-radius: 20px;
  padding: 1.25rem;
  display: flex;
  align-items: flex-end;
  color: #f5f6ff;
  border: 1px solid var(--ds-border);
}
.ds-gradient-meta {
  display: flex; flex-direction: column; gap: 0.15rem;
  text-shadow: 0 1px 3px rgba(0,0,0,0.4);
}
.ds-gradient-name {
  font-family: var(--ds-display);
  font-size: 1.2rem;
  font-weight: 500;
}
.ds-gradient-usage {
  font-family: var(--ds-mono);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.85;
}

/* Shadows */
.ds-shadow-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
  padding: 1.5rem;
  border-radius: 20px;
  background: var(--ds-surface-2);
}
.ds-shadow-card {
  aspect-ratio: 5 / 3;
  border-radius: 16px;
  background: var(--ds-surface);
  border: 1px solid var(--ds-border);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.ds-shadow-name {
  font-family: var(--ds-display);
  font-weight: 500;
  font-size: 1rem;
}
.ds-shadow-code {
  font-family: var(--ds-mono);
  font-size: 0.66rem;
  color: var(--ds-text-muted);
  line-height: 1.4;
  word-break: break-all;
}

/* Typography */
.ds-type {
  display: flex;
  flex-direction: column;
  gap: 0;
  border: 1px solid var(--ds-border);
  border-radius: 20px;
  overflow: hidden;
}
.ds-type-row {
  display: grid;
  grid-template-columns: 130px 1fr;
  gap: 1.5rem;
  padding: 1.75rem 1.5rem;
  border-bottom: 1px solid var(--ds-border);
  align-items: baseline;
}
.ds-type-row:last-child { border-bottom: none; }
@media (max-width: 640px) {
  .ds-type-row { grid-template-columns: 1fr; gap: 0.5rem; }
}
.ds-type-label {
  font-family: var(--ds-mono);
  font-size: 0.7rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--ds-text-muted);
  padding-top: 0.5rem;
}
.ds-type-display {
  font-family: var(--ds-display);
  font-size: clamp(2.5rem, 5.5vw, 4.5rem);
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1;
  margin: 0;
}
.ds-type-h2 {
  font-family: var(--ds-display);
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 500;
  letter-spacing: -0.025em;
  margin: 0;
}
.ds-type-body {
  font-family: var(--ds-body);
  font-size: 1rem;
  line-height: 1.65;
  margin: 0;
  max-width: 60ch;
  color: var(--ds-text-muted);
}
.ds-type-mono {
  font-family: var(--ds-mono);
  font-size: 0.9rem;
  color: var(--ds-electric);
}

/* Footer */
.ds-footer {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 2.5rem;
  border-top: 1px solid var(--ds-border);
  color: var(--ds-text-muted);
  font-family: var(--ds-mono);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
`;
