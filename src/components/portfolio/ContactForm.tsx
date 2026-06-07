import { useState } from "react";

const projectTypes = ["Mobile App", "Web App", "Website", "Dashboard / SaaS", "Branding", "Other"];

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: projectTypes[0],
    description: "",
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `New project inquiry — ${form.name || "Anonymous"}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nProject Type: ${form.type}\n\nDescription:\n${form.description}`;
    window.location.href = `mailto:work@uxaman.space?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const label = "text-[11px] uppercase tracking-[0.18em] text-muted-foreground font-medium";
  const field =
    "mt-3 w-full rounded-2xl border border-border bg-background px-5 py-4 text-base text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground/30 transition";

  return (
    <section id="send-message" className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-10">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Send a message</div>
          <h2 className="mt-4 text-4xl md:text-5xl font-medium tracking-tight">
            Tell me about your <span className="italic font-serif">project</span>
          </h2>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-[2rem] border border-border bg-card p-6 md:p-10 shadow-sm"
        >
          <div className="space-y-7">
            <div>
              <label htmlFor="contact-name" className={label}>Name</label>
              <input
                id="contact-name"
                name="name"
                required
                maxLength={100}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className={field}
              />
            </div>

            <div>
              <label htmlFor="contact-email" className={label}>Email</label>
              <input
                id="contact-email"
                name="email"
                required
                type="email"
                maxLength={255}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className={field}
              />
            </div>

            <div>
              <label htmlFor="contact-type" className={label}>Project Type</label>
              <select
                id="contact-type"
                name="projectType"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className={`${field} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><polyline points=%226 9 12 15 18 9%22/></svg>')] bg-no-repeat bg-[right_1.25rem_center] pr-12`}
              >
                {projectTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-description" className={label}>Project Description</label>
              <textarea
                id="contact-description"
                name="description"
                required
                maxLength={1500}
                rows={5}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Tell me about your project, goals, and timeline…"
                className={`${field} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="group w-full inline-flex items-center justify-center gap-3 rounded-full bg-foreground text-background h-16 text-base font-medium hover:opacity-90 transition"
            >
              Send Message
              <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
