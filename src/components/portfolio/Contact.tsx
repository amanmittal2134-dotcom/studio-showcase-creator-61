/**
 * Contact "call to action" panel — mailto CTA, resume download, and quick
 * links to LinkedIn / Behance / Instagram / phone. The visual companion to
 * the inline `<ContactForm/>`.
 */
import { trackResumeDownload } from "@/lib/track-resume";
import { useResumeUrl } from "@/lib/use-resume-url";


export function Contact() {
  const { url: resumeUrl, filename: resumeFilename } = useResumeUrl();
  return (
    <section id="contact" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-[2rem] bg-foreground text-background p-10 md:p-16 relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative">
            <div className="max-w-2xl">
              <div className="text-xs uppercase tracking-widest text-background/60">
                Let's build something
              </div>
              <h2 className="mt-6 text-5xl md:text-7xl font-medium tracking-tight text-balance">
                Got something worth <span className="text-accent">designing?</span>
              </h2>
              <p className="mt-6 max-w-xl text-background/70 text-lg">
                I take on a small number of freelance and full-time projects at a time.
                Quick to reply, honest about scope, and I stay in the room until it ships.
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
                  href={resumeUrl}
                  download={resumeFilename}
                  onClick={() => trackResumeDownload("contact")}
                  data-analytics="resume-download"
                  data-analytics-location="contact"

                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-14 items-center rounded-full border border-background/20 px-6 text-sm font-medium hover:bg-background/10 transition-colors"
                >
                  Download CV
                </a>
              </div>
            </div>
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
