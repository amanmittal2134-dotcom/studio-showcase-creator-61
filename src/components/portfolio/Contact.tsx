import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import cvAsset from "@/assets/Aman_Mittal_Resume.pdf.asset.json";
import { LaborIllusion, type LaborStep } from "./LaborIllusion";

const STEPS: LaborStep[] = [
  { label: "Validating your details", ms: 650 },
  { label: "Encrypting message", ms: 800 },
  { label: "Routing to inbox", ms: 700 },
  { label: "Confirming delivery", ms: 600 },
];

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [stepIndex, setStepIndex] = useState(-1);
  const [done, setDone] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => { timers.current.forEach(clearTimeout); }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    setSending(true);
    setDone(false);
    setStepIndex(0);

    let acc = 0;
    STEPS.forEach((s, i) => {
      acc += s.ms;
      timers.current.push(setTimeout(() => setStepIndex(i + 1), acc));
    });

    timers.current.push(setTimeout(() => {
      setDone(true);
      setSending(false);
      toast.success("Message ready — opening your mail app");
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      const subject = encodeURIComponent(`Project inquiry from ${name}`);
      window.location.href = `mailto:work@uxaman.space?subject=${subject}&body=${body}`;
    }, acc + 400));
  };

  return (
    <section id="contact" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-[2rem] bg-foreground text-background p-10 md:p-16 relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative grid lg:grid-cols-2 gap-14">
            <div>
              <div className="text-xs uppercase tracking-widest text-background/60">
                Let's build something
              </div>
              <h2 className="mt-6 text-5xl md:text-7xl font-medium tracking-tight text-balance">
                Have a product worth <span className="text-accent">designing?</span>
              </h2>
              <p className="mt-6 max-w-xl text-background/70 text-lg">
                Open for freelance and full-time UI/UX engagements. Quick replies, clear scope,
                design that ships.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href="mailto:work@uxaman.space"
                  className="group inline-flex h-14 items-center gap-3 rounded-full bg-accent pl-6 pr-3 text-sm font-medium text-accent-foreground"
                >
                  work@uxaman.space
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-foreground text-background transition-transform group-hover:translate-x-0.5">→</span>
                </a>
                <a
                  href={cvAsset.url}
                  download="Aman_Mittal_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-14 items-center rounded-full border border-background/20 px-6 text-sm font-medium hover:bg-background/10 transition-colors"
                >
                  Download CV
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-2xl bg-background/5 border border-background/10 p-6 md:p-8 backdrop-blur-sm">
              <div className="space-y-4">
                <div>
                  <label htmlFor="c-name" className="text-xs uppercase tracking-widest text-background/60">Name</label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={sending}
                    className="mt-2 w-full h-12 rounded-lg bg-background/10 border border-background/15 px-4 text-background placeholder:text-background/40 focus:outline-none focus:border-accent transition-colors disabled:opacity-60"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="text-xs uppercase tracking-widest text-background/60">Email</label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={sending}
                    className="mt-2 w-full h-12 rounded-lg bg-background/10 border border-background/15 px-4 text-background placeholder:text-background/40 focus:outline-none focus:border-accent transition-colors disabled:opacity-60"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label htmlFor="c-msg" className="text-xs uppercase tracking-widest text-background/60">Project brief</label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={sending}
                    className="mt-2 w-full rounded-lg bg-background/10 border border-background/15 px-4 py-3 text-background placeholder:text-background/40 focus:outline-none focus:border-accent transition-colors resize-none disabled:opacity-60"
                    placeholder="Tell me about your product, timeline, and goals."
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="group inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-accent px-6 text-sm font-medium text-accent-foreground transition-transform hover:scale-[1.01] disabled:opacity-90 disabled:hover:scale-100"
                >
                  {sending ? (
                    <>
                      <span className="h-4 w-4 rounded-full border-2 border-accent-foreground/30 border-t-accent-foreground animate-spin" aria-hidden />
                      Sending…
                    </>
                  ) : done ? (
                    <>Sent ✓ — send another</>
                  ) : (
                    <>Send message →</>
                  )}
                </button>

                <div
                  aria-live="polite"
                  className={`overflow-hidden transition-all duration-300 ${sending || done ? "max-h-60 mt-2 opacity-100" : "max-h-0 opacity-0"}`}
                >
                  <ul className="space-y-2 rounded-lg bg-background/5 border border-background/10 p-4">
                    {STEPS.map((s, i) => {
                      const state = done || i < stepIndex ? "done" : i === stepIndex ? "active" : "pending";
                      return (
                        <li key={s.label} className="flex items-center gap-3 text-sm">
                          <span
                            className={`grid h-5 w-5 place-items-center rounded-full text-[10px] transition-colors ${
                              state === "done"
                                ? "bg-accent text-accent-foreground"
                                : state === "active"
                                ? "bg-background/20 text-background"
                                : "bg-background/10 text-background/40"
                            }`}
                          >
                            {state === "done" ? "✓" : state === "active" ? (
                              <span className="h-2 w-2 rounded-full bg-background animate-pulse" />
                            ) : i + 1}
                          </span>
                          <span className={state === "pending" ? "text-background/40" : "text-background/85"}>
                            {s.label}
                            {state === "active" && <span className="ml-1 animate-pulse">…</span>}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </form>
          </div>

          <div className="relative mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-background/10">
            {[
              { l: "LinkedIn", v: "aman-mittal", h: "https://www.linkedin.com/in/aman-mittal-30867a360/" },
              { l: "Behance", v: "@amanmittal17", h: "https://www.behance.net/amanmittal17" },
              { l: "Instagram", v: "@amanuxui", h: "https://www.instagram.com/amanuxui" },
              { l: "Phone", v: "+91 70606 84462", h: "tel:+917060684462" },
            ].map((c) => (
              <a key={c.l} href={c.h} target="_blank" rel="noreferrer" className="group block">
                <div className="text-xs uppercase tracking-widest text-background/75 transition-colors group-hover:text-accent">{c.l}</div>
                <div className="mt-1 text-lg font-medium flex items-center gap-2 transition-colors group-hover:text-accent">
                  {c.v}
                  <span className="text-background/70 transition-all duration-200 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-0.5">↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
