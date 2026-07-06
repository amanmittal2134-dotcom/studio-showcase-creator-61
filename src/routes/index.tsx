/**
 * Home route (`/`) — "Matter in Motion" exhibition landing.
 *
 * Pixel-close reinterpretation of https://matter-in-motion.aura.build
 * built as a single self-contained page: sticky top nav, hero with
 * gradient italic display type over a starfield, a curatorial
 * statement, six rooms of "living light", a featured installation,
 * a plan-your-visit reservation card, a public program list, and a
 * large brand footer.
 */
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Matter in Motion — Opening Exhibition · Immersive Wing" },
      {
        name: "description",
        content:
          "Matter in Motion — an exhibition of living surfaces, shifting light, and digital matter in quiet motion. Gallery 03, Montréal Contemporary Arts Center. May 18 — September 14.",
      },
      { property: "og:title", content: "Matter in Motion — Opening Exhibition" },
      {
        property: "og:description",
        content:
          "Six rooms of living light. An exhibition of shifting surfaces and digital matter in quiet motion.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: MatterInMotion,
});

/* ------------------------------------------------------------------ */
/* Design tokens (scoped locally so the rest of the site is untouched) */
/* ------------------------------------------------------------------ */

const bg = "#0a0b0f";
const bgSoft = "#111218";
const ink = "#efeae0";
const inkDim = "rgba(239, 234, 224, 0.62)";
const inkFaint = "rgba(239, 234, 224, 0.35)";
const gold = "#d4b775";
const line = "rgba(239, 234, 224, 0.12)";
const cream = "#efe6d3";

const serif =
  '"Instrument Serif", "Times New Roman", ui-serif, Georgia, serif';
const mono =
  '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
const sans =
  'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function MatterInMotion() {
  return (
    <main
      style={{
        background: bg,
        color: ink,
        fontFamily: sans,
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      <Starfield />
      <Nav />
      <Hero />
      <Curatorial />
      <Rooms />
      <Featured />
      <Plan />
      <Program />
      <Footer />
    </main>
  );
}

/* ------------------------------------------------------------------ */
/* Starfield background                                                */
/* ------------------------------------------------------------------ */

function Starfield() {
  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        background:
          `radial-gradient(1200px 800px at 50% 30%, rgba(120,110,160,0.10), transparent 60%),` +
          `radial-gradient(1000px 700px at 80% 80%, rgba(212,183,117,0.05), transparent 60%),` +
          bg,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(1px 1px at 20% 30%, rgba(255,255,255,0.6) 50%, transparent 51%)," +
            "radial-gradient(1px 1px at 65% 15%, rgba(255,255,255,0.5) 50%, transparent 51%)," +
            "radial-gradient(1px 1px at 82% 55%, rgba(255,255,255,0.55) 50%, transparent 51%)," +
            "radial-gradient(1px 1px at 12% 78%, rgba(255,255,255,0.45) 50%, transparent 51%)," +
            "radial-gradient(1px 1px at 44% 88%, rgba(255,255,255,0.5) 50%, transparent 51%)," +
            "radial-gradient(1px 1px at 92% 88%, rgba(255,255,255,0.4) 50%, transparent 51%)," +
            "radial-gradient(1px 1px at 35% 45%, rgba(255,255,255,0.4) 50%, transparent 51%)," +
            "radial-gradient(1px 1px at 72% 72%, rgba(255,255,255,0.5) 50%, transparent 51%)," +
            "radial-gradient(1px 1px at 8% 20%, rgba(212,183,117,0.5) 50%, transparent 51%)," +
            "radial-gradient(1px 1px at 55% 62%, rgba(180,160,220,0.45) 50%, transparent 51%)",
          backgroundSize: "700px 700px",
          opacity: 0.9,
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Nav                                                                 */
/* ------------------------------------------------------------------ */

function Nav() {
  return (
    <header
      style={{
        position: "relative",
        zIndex: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "22px 40px",
      }}
    >
      <div
        style={{
          fontFamily: mono,
          fontSize: 13,
          letterSpacing: "0.08em",
        }}
      >
        <span style={{ color: ink }}>MATTER </span>
        <span style={{ color: gold }}>IN MOTION</span>
      </div>

      <nav
        style={{
          display: "flex",
          gap: 40,
          fontSize: 14,
          color: inkDim,
        }}
      >
        {["Exhibition", "Rooms", "Program"].map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            style={{ color: inkDim, textDecoration: "none" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = ink)}
            onMouseLeave={(e) => (e.currentTarget.style.color = inkDim)}
          >
            {l}
          </a>
        ))}
      </nav>

      <a
        href="#reserve"
        style={{
          fontSize: 13,
          padding: "10px 22px",
          borderRadius: 999,
          border: `1px solid ${line}`,
          color: ink,
          textDecoration: "none",
          background: "rgba(255,255,255,0.02)",
        }}
      >
        Reserve Tickets
      </a>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Side rail — arrival tick indicator                                  */
/* ------------------------------------------------------------------ */

function ArrivalRail({ active = 0 }: { active?: number }) {
  return (
    <div
      style={{
        position: "absolute",
        right: 40,
        top: "50%",
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 14,
        fontFamily: mono,
        fontSize: 11,
        color: inkFaint,
        letterSpacing: "0.15em",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span>ARRIVAL</span>
        <span style={{ width: 42, height: 1, background: cream }} />
      </div>
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          style={{
            width: i === active ? 42 : 26,
            height: 1,
            background: i === active ? cream : line,
          }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section
      style={{
        position: "relative",
        zIndex: 10,
        minHeight: "calc(100vh - 84px)",
        padding: "40px 40px 80px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <CornerBrackets />
      <ArrivalRail active={0} />

      <div
        style={{
          fontFamily: mono,
          fontSize: 12,
          letterSpacing: "0.2em",
          color: inkDim,
          marginBottom: 34,
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <span style={{ width: 6, height: 6, background: gold, borderRadius: 999 }} />
        OPENING EXHIBITION &nbsp;·&nbsp; IMMERSIVE WING
      </div>

      <h1
        style={{
          fontFamily: serif,
          fontWeight: 400,
          fontSize: "clamp(72px, 14vw, 200px)",
          lineHeight: 0.92,
          margin: 0,
          color: cream,
          letterSpacing: "-0.01em",
        }}
      >
        Matter
        <br />
        <span
          style={{
            fontStyle: "italic",
            backgroundImage:
              "linear-gradient(90deg, #6ea6ff 0%, #a58cff 30%, #e58fd0 60%, #f5b06a 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          in Motion
        </span>
      </h1>

      <p
        style={{
          maxWidth: 560,
          margin: "42px auto 0",
          fontSize: 17,
          lineHeight: 1.55,
          color: inkDim,
        }}
      >
        An exhibition of <span style={{ color: cream }}>living surfaces</span>,
        shifting light, and digital matter in quiet motion.
      </p>

      <div
        style={{
          marginTop: 48,
          display: "flex",
          gap: 14,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <a
          href="#reserve"
          style={{
            fontSize: 14,
            padding: "14px 28px",
            borderRadius: 999,
            background: cream,
            color: "#111",
            textDecoration: "none",
            fontWeight: 500,
          }}
        >
          Reserve Tickets
        </a>
        <a
          href="#rooms"
          style={{
            fontSize: 14,
            padding: "14px 28px",
            borderRadius: 999,
            border: `1px solid ${line}`,
            color: ink,
            textDecoration: "none",
          }}
        >
          Explore the Rooms
        </a>
      </div>

      <div
        style={{
          marginTop: 22,
          fontFamily: mono,
          fontSize: 11,
          letterSpacing: "0.2em",
          color: inkFaint,
        }}
      >
        BEGIN THE WALK
      </div>

      {/* bottom corner meta */}
      <div
        style={{
          position: "absolute",
          left: 40,
          bottom: 40,
          fontFamily: mono,
          fontSize: 11,
          letterSpacing: "0.12em",
          color: inkDim,
          lineHeight: 1.7,
        }}
      >
        <div style={{ color: inkFaint }}>DATES</div>
        <div>May 18 — September 14</div>
        <div style={{ color: inkFaint, marginTop: 4 }}>Evening entries available</div>
      </div>
      <div
        style={{
          position: "absolute",
          right: 40,
          bottom: 40,
          fontFamily: mono,
          fontSize: 11,
          letterSpacing: "0.12em",
          color: inkDim,
          lineHeight: 1.7,
          textAlign: "right",
        }}
      >
        <div style={{ color: inkFaint }}>LOCATION</div>
        <div>Gallery 03 · Immersive Wing</div>
        <div>Montréal Contemporary Arts Center</div>
      </div>
    </section>
  );
}

function CornerBrackets() {
  const c: CSSProperties = {
    position: "absolute",
    width: 60,
    height: 60,
    borderColor: line,
    pointerEvents: "none",
  };
  return (
    <>
      <span style={{ ...c, top: 20, left: 20, borderTop: "1px solid", borderLeft: "1px solid" }} />
      <span style={{ ...c, top: 20, right: 20, borderTop: "1px solid", borderRight: "1px solid" }} />
      <span style={{ ...c, bottom: 20, left: 20, borderBottom: "1px solid", borderLeft: "1px solid" }} />
      <span style={{ ...c, bottom: 20, right: 20, borderBottom: "1px solid", borderRight: "1px solid" }} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Curatorial statement                                                */
/* ------------------------------------------------------------------ */

function Curatorial() {
  return (
    <section
      id="exhibition"
      style={{
        position: "relative",
        zIndex: 10,
        padding: "160px 40px",
        maxWidth: 1400,
        margin: "0 auto",
      }}
    >
      <Eyebrow>CURATORIAL STATEMENT</Eyebrow>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 0.9fr", gap: 60, marginTop: 40, alignItems: "end" }}>
        <h2
          style={{
            fontFamily: serif,
            fontWeight: 400,
            fontSize: "clamp(40px, 6vw, 92px)",
            lineHeight: 1.02,
            margin: 0,
            color: "rgba(239,234,224,0.35)",
          }}
        >
          What if an image
          <br />
          was never still?
          <br />
          What if light could
          <br />
          <span style={{ fontStyle: "italic", color: "rgba(239,234,224,0.22)" }}>
            remember movement?
          </span>
        </h2>

        <p
          style={{
            fontSize: 17,
            lineHeight: 1.6,
            color: inkDim,
            borderLeft: `1px solid ${line}`,
            paddingLeft: 24,
          }}
        >
          Matter in Motion studies the space between image and presence — where
          light becomes physical, memory becomes visible, and the viewer becomes
          part of the work.
        </p>
      </div>
    </section>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontFamily: mono,
        fontSize: 12,
        letterSpacing: "0.2em",
        color: inkDim,
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
      }}
    >
      <span style={{ width: 6, height: 6, background: gold, borderRadius: 999 }} />
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Rooms                                                               */
/* ------------------------------------------------------------------ */

type Room = {
  n: string;
  category: string;
  title: string;
  body: string;
  tags: string[];
  img: string;
};

const ROOMS: Room[] = [
  {
    n: "01",
    category: "THE BODY",
    title: "Your shadow becomes an instrument.",
    body: "Motion-tracked silhouettes stretch, dissolve, and return as delayed traces of movement.",
    tags: ["BODY TRACKING", "LIVE RESPONSE"],
    img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=60",
  },
  {
    n: "02",
    category: "THE FIELD",
    title: "Light drifts across the floor.",
    body: "A slow gradient of projected haze moves through the room, mapping quiet weather onto the visitor's path.",
    tags: ["PROJECTION", "SLOW MOTION"],
    img: "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?auto=format&fit=crop&w=1200&q=60",
  },
  {
    n: "03",
    category: "THE SIGNAL",
    title: "Invisible inputs become visible.",
    body: "Environmental data is translated into subtle pulses of light, rhythm, and spatial distortion.",
    tags: ["DATA SCULPTURE", "GENERATIVE SYSTEM"],
    img: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?auto=format&fit=crop&w=1200&q=60",
  },
  {
    n: "04",
    category: "THE ARCHIVE",
    title: "The room remembers previous visitors.",
    body: "Accumulated gestures are stored as faint luminous residue, slowly rewriting the atmosphere throughout the day.",
    tags: ["MEMORY LAYER", "EVOLVING ARCHIVE"],
    img: "https://images.unsplash.com/photo-1465101178521-c1a9136a3b41?auto=format&fit=crop&w=1200&q=60",
  },
  {
    n: "05",
    category: "THE CHAMBER",
    title: "Sound presses against the walls.",
    body: "Low frequencies move through haze and projection, creating a slow atmospheric composition.",
    tags: ["SOUND REACTIVE", "SPATIAL AUDIO"],
    img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=60",
  },
  {
    n: "06",
    category: "THE EXIT",
    title: "A final image follows you out.",
    body: "The visitor leaves with a unique generated still, composed from the movement patterns gathered during the exhibition.",
    tags: ["GENERATED KEEPSAKE", "PERSONAL OUTPUT"],
    img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=60",
  },
];

function Rooms() {
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
    };
    el.addEventListener("scroll", onScroll);
    onScroll();
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="rooms"
      style={{
        position: "relative",
        zIndex: 10,
        padding: "120px 0 140px",
      }}
    >
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 40px" }}>
        <Eyebrow>EXHIBITION ROOMS</Eyebrow>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 60, alignItems: "end", marginTop: 24 }}>
          <h2
            style={{
              fontFamily: serif,
              fontWeight: 400,
              fontSize: "clamp(48px, 7vw, 112px)",
              lineHeight: 1,
              margin: 0,
              color: cream,
            }}
          >
            Six rooms of
            <br />
            <span style={{ fontStyle: "italic", color: "rgba(239,234,224,0.55)" }}>
              living light.
            </span>
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.55, color: inkDim, maxWidth: 460, marginLeft: "auto" }}>
            Move through a sequence of installations where projection, sensor
            input, sound, and memory systems turn the visitor into part of the
            work.
          </p>
        </div>
      </div>

      <div
        ref={railRef}
        style={{
          marginTop: 60,
          display: "flex",
          gap: 24,
          overflowX: "auto",
          padding: "0 40px 20px",
          scrollSnapType: "x mandatory",
          scrollbarWidth: "none",
        }}
      >
        {ROOMS.map((r) => (
          <RoomCard key={r.n} room={r} />
        ))}
      </div>

      {/* progress bar */}
      <div style={{ maxWidth: 1400, margin: "40px auto 0", padding: "0 40px" }}>
        <div style={{ height: 1, background: line, position: "relative" }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: -0.5,
              height: 2,
              width: `${20 + progress * 80}%`,
              background: gold,
              transition: "width 0.15s",
            }}
          />
        </div>
      </div>
    </section>
  );
}

function RoomCard({ room }: { room: Room }) {
  return (
    <article
      style={{
        flex: "0 0 460px",
        scrollSnapAlign: "start",
        aspectRatio: "3 / 4",
        borderRadius: 22,
        overflow: "hidden",
        position: "relative",
        backgroundImage: `linear-gradient(180deg, rgba(10,11,15,0.2) 0%, rgba(10,11,15,0.85) 60%, rgba(10,11,15,0.95) 100%), url(${room.img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        border: `1px solid ${line}`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 28,
      }}
    >
      <div style={{ fontFamily: mono, fontSize: 11, color: inkFaint, letterSpacing: "0.15em" }}>
        {room.n}
      </div>
      <div>
        <div style={{ fontFamily: mono, fontSize: 11, color: gold, letterSpacing: "0.2em", marginBottom: 16 }}>
          {room.category}
        </div>
        <h3
          style={{
            fontFamily: serif,
            fontWeight: 400,
            fontSize: 38,
            lineHeight: 1.05,
            margin: 0,
            color: cream,
          }}
        >
          {room.title}
        </h3>
        <p style={{ fontSize: 14, lineHeight: 1.55, color: inkDim, marginTop: 18, marginBottom: 22 }}>
          {room.body}
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {room.tags.map((t) => (
            <span
              key={t}
              style={{
                fontFamily: mono,
                fontSize: 10,
                letterSpacing: "0.15em",
                color: inkDim,
                border: `1px solid ${line}`,
                padding: "6px 12px",
                borderRadius: 999,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Featured Installation                                               */
/* ------------------------------------------------------------------ */

function Featured() {
  return (
    <section
      style={{
        position: "relative",
        zIndex: 10,
        padding: "140px 40px",
        maxWidth: 1400,
        margin: "0 auto",
      }}
    >
      <Eyebrow>FEATURED INSTALLATION</Eyebrow>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 60, marginTop: 30, alignItems: "start" }}>
        <h2
          style={{
            fontFamily: serif,
            fontWeight: 400,
            fontSize: "clamp(44px, 6.4vw, 100px)",
            lineHeight: 1.02,
            margin: 0,
            color: cream,
          }}
        >
          A room that keeps
          <br />
          <span style={{ fontStyle: "italic", color: "rgba(239,234,224,0.55)" }}>
            its own memory.
          </span>
        </h2>
        <p style={{ fontSize: 17, lineHeight: 1.6, color: inkDim, marginTop: 30 }}>
          The central installation records the movement of visitors as faint
          traces of light, layering each gesture into a slowly evolving field.
        </p>
      </div>

      <div style={{ position: "relative", marginTop: 70, borderRadius: 24, overflow: "hidden", border: `1px solid ${line}` }}>
        {/* browser bar */}
        <div style={{ display: "flex", alignItems: "center", padding: "14px 20px", background: bgSoft, borderBottom: `1px solid ${line}` }}>
          <span style={{ width: 8, height: 8, borderRadius: 999, background: "#3a3a3a", marginRight: 6 }} />
          <span style={{ width: 8, height: 8, borderRadius: 999, background: "#3a3a3a", marginRight: 6 }} />
          <span style={{ width: 8, height: 8, borderRadius: 999, background: "#3a3a3a" }} />
          <span style={{ margin: "0 auto", fontFamily: mono, fontSize: 11, color: inkDim, letterSpacing: "0.15em" }}>
            GALLERY 03 · MEMORY FIELD
          </span>
        </div>
        <div
          style={{
            position: "relative",
            aspectRatio: "16 / 9",
            backgroundImage:
              "linear-gradient(180deg, rgba(10,11,15,0.55), rgba(10,11,15,0.75)), url(https://images.unsplash.com/photo-1509909756405-be0199881695?auto=format&fit=crop&w=1600&q=70)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* floating cards */}
          <FloatingCard
            style={{ top: 40, left: 40 }}
            eyebrow="ARTIST"
            title="Lena Moreau"
            subtitle="Generative systems, projection, spatial memory"
          />
          <FloatingCard
            style={{ bottom: 40, right: 40 }}
            eyebrow="MEDIUM"
            title="Real-time projection"
            subtitle="Depth sensors, soft haze, spatial audio"
            compact
          />
          {/* ghost serif overlay */}
          <div
            style={{
              position: "absolute",
              left: 40,
              bottom: 20,
              fontFamily: serif,
              fontSize: 120,
              lineHeight: 0.95,
              color: "rgba(239,234,224,0.06)",
              fontStyle: "italic",
              pointerEvents: "none",
            }}
          >
            Memory
            <br />
            Field
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingCard({
  eyebrow,
  title,
  subtitle,
  style,
  compact,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  style?: CSSProperties;
  compact?: boolean;
}) {
  return (
    <div
      style={{
        position: "absolute",
        background: "rgba(20,22,30,0.72)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        border: `1px solid ${line}`,
        borderRadius: 16,
        padding: compact ? "14px 18px" : "18px 22px",
        maxWidth: 280,
        ...style,
      }}
    >
      <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: "0.2em", color: gold, marginBottom: 6 }}>
        {eyebrow}
      </div>
      <div style={{ fontSize: 16, color: cream, marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 12, color: inkDim, lineHeight: 1.45 }}>{subtitle}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Plan your visit                                                     */
/* ------------------------------------------------------------------ */

function Plan() {
  const [slot, setSlot] = useState<"MORNING" | "AFTERNOON" | "EVENING">("MORNING");
  return (
    <section
      id="reserve"
      style={{
        position: "relative",
        zIndex: 10,
        padding: "120px 40px",
        maxWidth: 1400,
        margin: "0 auto",
      }}
    >
      <Eyebrow>PLAN YOUR VISIT</Eyebrow>
      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 60, alignItems: "start", marginTop: 30 }}>
        <div>
          <h2
            style={{
              fontFamily: serif,
              fontWeight: 400,
              fontSize: "clamp(48px, 7vw, 108px)",
              lineHeight: 1,
              margin: 0,
              color: cream,
            }}
          >
            Enter slowly.
            <br />
            Stay with the{" "}
            <span style={{ fontStyle: "italic", color: "rgba(239,234,224,0.55)" }}>light.</span>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: inkDim, marginTop: 40, maxWidth: 480 }}>
            Matter in Motion is designed as a timed-entry exhibition. Each visit
            begins in small groups, allowing the rooms to respond quietly to
            movement, sound, and presence.
          </p>
          <div style={{ display: "flex", gap: 14, marginTop: 40 }}>
            <a
              href="#reserve"
              style={{
                fontSize: 14,
                padding: "14px 28px",
                borderRadius: 999,
                background: cream,
                color: "#111",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              Reserve Tickets
            </a>
            <a
              href="#program"
              style={{
                fontSize: 14,
                padding: "14px 28px",
                borderRadius: 999,
                border: `1px solid ${line}`,
                color: ink,
                textDecoration: "none",
              }}
            >
              View Program
            </a>
          </div>
        </div>

        {/* Reservation card */}
        <div
          style={{
            border: `1px solid ${line}`,
            borderRadius: 26,
            padding: 32,
            background:
              "radial-gradient(600px 400px at 100% 0%, rgba(212,183,117,0.10), transparent 60%), rgba(15,16,22,0.7)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div style={{ display: "flex", alignItems: "start", justifyContent: "space-between" }}>
            <h3
              style={{
                fontFamily: serif,
                fontWeight: 400,
                fontSize: 36,
                lineHeight: 1.05,
                margin: 0,
                color: cream,
              }}
            >
              Matter in Motion
            </h3>
            <div style={{ fontFamily: serif, fontSize: 32, color: gold }}>$24</div>
          </div>

          <div style={{ marginTop: 26, borderTop: `1px solid ${line}` }}>
            {[
              ["DATES", "May 18 — September 14"],
              ["HOURS", "Wed — Sun · 11:00 — 21:00"],
              ["LOCATION", "Gallery 03 · Immersive Wing"],
              ["ENTRY", "Timed groups · 30 visitors"],
            ].map(([k, v]) => (
              <div
                key={k}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "14px 0",
                  borderBottom: `1px solid ${line}`,
                  fontSize: 14,
                }}
              >
                <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: "0.15em", color: inkFaint }}>
                  {k}
                </span>
                <span style={{ color: ink }}>{v}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 26 }}>
            {(
              [
                ["MORNING", "11:00"],
                ["AFTERNOON", "14:30"],
                ["EVENING", "19:00"],
              ] as const
            ).map(([label, time]) => {
              const active = slot === label;
              return (
                <button
                  key={label}
                  onClick={() => setSlot(label)}
                  style={{
                    padding: "16px 12px",
                    borderRadius: 14,
                    border: `1px solid ${active ? gold : line}`,
                    background: active ? "rgba(212,183,117,0.12)" : "transparent",
                    color: ink,
                    cursor: "pointer",
                    textAlign: "center",
                    fontFamily: sans,
                  }}
                >
                  <div
                    style={{
                      fontFamily: mono,
                      fontSize: 10,
                      letterSpacing: "0.18em",
                      color: active ? gold : inkFaint,
                      marginBottom: 6,
                    }}
                  >
                    {label}
                  </div>
                  <div style={{ fontSize: 18, color: cream }}>{time}</div>
                </button>
              );
            })}
          </div>

          <button
            style={{
              marginTop: 22,
              width: "100%",
              padding: "18px 22px",
              borderRadius: 14,
              border: `1px solid ${line}`,
              background: "rgba(255,255,255,0.02)",
              color: ink,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              cursor: "pointer",
              fontSize: 15,
              fontFamily: sans,
            }}
          >
            Continue to reservation <span>→</span>
          </button>

          <p style={{ marginTop: 16, fontSize: 12, color: inkFaint, lineHeight: 1.5 }}>
            Evening entries include extended access to the sound chamber and
            artist notes.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Public Program                                                      */
/* ------------------------------------------------------------------ */

const PROGRAM = [
  {
    when: "EVERY FRIDAY",
    time: "20:00",
    title: "Night Session",
    body: "Extended access to Gallery 03, including the sound chamber at full scale.",
  },
  {
    when: "SAT + SUN",
    time: "12:30",
    title: "Guided Walk",
    body: "A small-group route through the six rooms with notes from the curatorial team.",
  },
  {
    when: "WEDNESDAY",
    time: "17:00",
    title: "Student Evening",
    body: "Reduced entry for students and emerging artists during late gallery hours.",
  },
  {
    when: "JULY 14",
    time: "19:30",
    title: "Sound Chamber Performance",
    body: "A one-night live composition inside the low-frequency room by Elin Sato.",
  },
];

function Program() {
  return (
    <section
      id="program"
      style={{
        position: "relative",
        zIndex: 10,
        background: cream,
        color: "#0f0f10",
        padding: "140px 40px",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: "0.2em", color: "rgba(0,0,0,0.6)", display: "inline-flex", alignItems: "center", gap: 12 }}>
          <span style={{ width: 6, height: 6, background: "#8a6a1c", borderRadius: 999 }} />
          PUBLIC PROGRAM
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 60, alignItems: "end", marginTop: 24 }}>
          <h2
            style={{
              fontFamily: serif,
              fontWeight: 400,
              fontSize: "clamp(44px, 6.4vw, 100px)",
              lineHeight: 1,
              margin: 0,
              color: "#0f0f10",
            }}
          >
            Talks, night sessions,
            <br />
            and guided{" "}
            <span style={{ fontStyle: "italic" }}>walks.</span>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: "rgba(0,0,0,0.7)" }}>
            A series of artist conversations, extended evening visits, and
            small-group tours designed to deepen the experience beyond the
            exhibition rooms.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.4fr", gap: 60, marginTop: 80 }}>
          {/* Left: featured talk card */}
          <div
            style={{
              border: "1px solid rgba(0,0,0,0.15)",
              borderRadius: 24,
              padding: 30,
              background: "rgba(255,255,255,0.5)",
              minHeight: 520,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: "20% 15% 15% 15%",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 40% 40%, rgba(200,180,140,0.55), rgba(160,140,100,0.15) 60%, transparent 70%)",
                filter: "blur(2px)",
              }}
            />
            <div style={{ position: "relative", fontFamily: mono, fontSize: 11, letterSpacing: "0.15em", color: "rgba(0,0,0,0.55)" }}>
              JUNE 02 · 18:30
            </div>
            <div style={{ position: "relative" }}>
              <h3
                style={{
                  fontFamily: serif,
                  fontWeight: 400,
                  fontSize: 44,
                  lineHeight: 1.05,
                  margin: 0,
                  color: "#0f0f10",
                }}
              >
                Artist Talk:
                <br />
                Memory as
                <br />
                Material
              </h3>
              <p style={{ marginTop: 20, fontSize: 14, lineHeight: 1.55, color: "rgba(0,0,0,0.7)", maxWidth: 320 }}>
                Lena Moreau discusses how generative systems can transform
                visitor movement into evolving visual memory.
              </p>
            </div>
          </div>

          {/* Right: list */}
          <div>
            {PROGRAM.map((p, i) => (
              <div
                key={p.title}
                style={{
                  display: "grid",
                  gridTemplateColumns: "160px 1fr auto",
                  gap: 30,
                  alignItems: "center",
                  padding: "28px 0",
                  borderTop: i === 0 ? "1px solid rgba(0,0,0,0.15)" : undefined,
                  borderBottom: "1px solid rgba(0,0,0,0.15)",
                }}
              >
                <div>
                  <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: "0.15em", color: "rgba(0,0,0,0.55)" }}>
                    {p.when}
                  </div>
                  <div style={{ fontFamily: serif, fontSize: 42, color: "#0f0f10", lineHeight: 1 }}>
                    {p.time}
                  </div>
                </div>
                <div>
                  <h4 style={{ margin: 0, fontFamily: serif, fontWeight: 400, fontSize: 26, color: "#0f0f10" }}>
                    {p.title}
                  </h4>
                  <p style={{ marginTop: 8, fontSize: 14, color: "rgba(0,0,0,0.65)", lineHeight: 1.55, maxWidth: 460 }}>
                    {p.body}
                  </p>
                </div>
                <a
                  href="#reserve"
                  style={{
                    fontSize: 13,
                    padding: "10px 22px",
                    borderRadius: 999,
                    border: "1px solid rgba(0,0,0,0.25)",
                    color: "#0f0f10",
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                  }}
                >
                  Details
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer
      style={{
        position: "relative",
        zIndex: 10,
        padding: "120px 40px 50px",
        maxWidth: 1400,
        margin: "0 auto",
      }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 60, alignItems: "start" }}>
        <h2
          style={{
            fontFamily: serif,
            fontWeight: 400,
            fontSize: "clamp(72px, 11vw, 180px)",
            lineHeight: 0.92,
            margin: 0,
            color: cream,
          }}
        >
          Matter
          <br />
          <span style={{ fontStyle: "italic", color: "rgba(239,234,224,0.55)" }}>in Motion</span>
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 30, marginTop: 30 }}>
          {[
            { h: "EXHIBITION", items: ["Statement", "Rooms", "Installation", "Curatorial Note"] },
            { h: "VISIT", items: ["Tickets", "Program", "Accessibility", "Directions"] },
            { h: "MUSEUM", items: ["Membership", "Press", "Education", "Contact"] },
          ].map((col) => (
            <div key={col.h}>
              <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: "0.2em", color: gold, marginBottom: 18 }}>
                {col.h}
              </div>
              {col.items.map((it) => (
                <a
                  key={it}
                  href="#"
                  style={{
                    display: "block",
                    padding: "6px 0",
                    fontSize: 15,
                    color: inkDim,
                    textDecoration: "none",
                  }}
                >
                  {it}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          marginTop: 80,
          paddingTop: 24,
          borderTop: `1px solid ${line}`,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: mono,
          fontSize: 11,
          letterSpacing: "0.15em",
          color: inkFaint,
        }}
      >
        <span>© 2026 MONTRÉAL CONTEMPORARY ARTS CENTER</span>
        <span>GALLERY 03 · IMMERSIVE WING</span>
      </div>
    </footer>
  );
}
