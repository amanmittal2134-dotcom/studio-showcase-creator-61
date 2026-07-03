/**
 * Public contact form.
 *
 * Validates input client-side with Zod (name/email/description limits) and
 * inserts into the `contact_messages` table via the browser Supabase client.
 * RLS on that table restricts SELECT/UPDATE/DELETE to the admin; anon INSERT
 * is allowed so visitors can submit. Errors are mapped through
 * `describeError` so provider details never leak into toast copy.
 */
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { describeError, devLog } from "@/lib/error-messages";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Please enter your name." })
    .max(100, { message: "Name must be under 100 characters." }),
  email: z
    .string()
    .trim()
    .email({ message: "Please enter a valid email address." })
    .max(255, { message: "Email must be under 255 characters." }),
  description: z
    .string()
    .trim()
    .min(10, { message: "Please share a few details (at least 10 characters)." })
    .max(1500, { message: "Description must be under 1500 characters." }),
});

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    description: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const parsed = contactSchema.parse(form);
      const { error } = await supabase.from("contact_messages").insert(parsed);
      if (error) throw error;
      toast.success("Got it — message received", {
        description: "I'll get back to you within a day or two.",
      });
      setForm({ name: "", email: "", description: "" });
    } catch (err) {
      devLog("contact_messages submit failed", err);
      const { title, description } = describeError(err);
      toast.error(title, { description });
    } finally {
      setSubmitting(false);
    }
  };


  const label = "text-[11px] uppercase tracking-[0.18em] text-muted-foreground font-medium";
  const field =
    "mt-3 w-full rounded-2xl border border-border bg-background px-5 py-4 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground/30 transition";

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
              disabled={submitting}
              className="group w-full inline-flex items-center justify-center gap-3 rounded-full bg-foreground text-background h-16 text-base font-medium hover:opacity-90 transition disabled:opacity-60"
            >
              {submitting ? "Sending…" : "Send Message"}
              <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
