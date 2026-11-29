import { FormEvent, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Send } from "lucide-react";
import Section from "./Section";
import { LINKS } from "../data";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: { name: string; email: string; message: string }): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
}

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [toast, setToast] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    // Front-end only: wire this to Formspree, EmailJS or your own API to actually deliver messages.
    setValues({ name: "", email: "", message: "" });
    setToast(true);
  };

  const field =
    "mt-1.5 w-full rounded-lg border border-line bg-obsidian/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan focus:outline-none focus:ring-1 focus:ring-cyan";

  return (
    <Section id="contact" eyebrow="ping ved" title="Get in Touch">
      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <form onSubmit={onSubmit} noValidate aria-label="Contact form" className="rounded-2xl border border-line bg-panel/60 p-6 sm:p-8">
          {(
            [
              { id: "name", label: "Name", type: "text", autoComplete: "name" },
              { id: "email", label: "Email", type: "email", autoComplete: "email" },
            ] as const
          ).map((f) => (
            <div key={f.id} className="mb-5">
              <label htmlFor={f.id} className="text-sm font-medium text-slate-300">
                {f.label}
              </label>
              <input
                id={f.id}
                type={f.type}
                autoComplete={f.autoComplete}
                value={values[f.id]}
                onChange={(e) => setValues({ ...values, [f.id]: e.target.value })}
                aria-invalid={!!errors[f.id]}
                aria-describedby={errors[f.id] ? `${f.id}-err` : undefined}
                className={field}
              />
              {errors[f.id] && (
                <p id={`${f.id}-err`} role="alert" className="mt-1.5 text-xs text-red-400">
                  {errors[f.id]}
                </p>
              )}
            </div>
          ))}

          <div className="mb-6">
            <label htmlFor="message" className="text-sm font-medium text-slate-300">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              value={values.message}
              onChange={(e) => setValues({ ...values, message: e.target.value })}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-err" : undefined}
              className={field}
            />
            {errors.message && (
              <p id="message-err" role="alert" className="mt-1.5 text-xs text-red-400">
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan to-emerald px-5 py-3 text-sm font-semibold text-obsidian transition hover:brightness-110"
          >
            <Send size={16} aria-hidden="true" /> Send Message
          </button>
        </form>

        <div className="flex flex-col gap-4">
          {[
            { href: LINKS.github, label: "GitHub", sub: "github.com/vedkale98-bit", Icon: Github, hover: "hover:border-cyan/50" },
            { href: LINKS.linkedin, label: "LinkedIn", sub: "linkedin.com/in/ved-kale-", Icon: Linkedin, hover: "hover:border-emerald/50" },
          ].map(({ href, label, sub, Icon, hover }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} profile (opens in a new tab)`}
              className={`group flex items-center justify-between rounded-2xl border border-line bg-panel/60 p-6 transition-colors ${hover}`}
            >
              <span className="flex items-center gap-4">
                <span className="rounded-lg bg-cyan/10 p-3 text-cyan">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold text-white">{label}</span>
                  <span className="block font-mono text-xs text-slate-400">{sub}</span>
                </span>
              </span>
              <ArrowUpRight className="text-slate-500 transition group-hover:text-cyan" size={20} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-emerald/40 bg-panel px-4 py-3 text-sm text-white shadow-xl"
          >
            <CheckCircle2 className="text-emerald" size={18} aria-hidden="true" />
            Message sent. Thanks for reaching out!
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
