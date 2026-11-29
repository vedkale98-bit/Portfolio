import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Trophy } from "lucide-react";
import Section from "./Section";
import { LINKS, PROJECTS } from "../data";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="cat projects.md" title="Featured Projects">
      <div className="grid gap-6 lg:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <motion.article
            key={p.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.45 }}
            whileHover={{ y: -6 }}
            className="group relative flex flex-col rounded-2xl border border-line bg-panel/60 p-6 transition-colors hover:border-cyan/50"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent opacity-0 transition-opacity group-hover:opacity-100"
              aria-hidden="true"
            />
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-white">{p.name}</h3>
                <p className="mt-1 text-sm text-cyan">{p.tagline}</p>
              </div>
              {p.badge && (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald/40 bg-emerald/10 px-2.5 py-1 font-mono text-[11px] text-emerald">
                  <Trophy size={12} aria-hidden="true" /> {p.badge}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">{p.description}</p>

            <div className="mt-5 rounded-lg border border-line bg-obsidian/60 p-4">
              <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-emerald">
                <Sparkles size={12} aria-hidden="true" /> {p.highlightLabel}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{p.highlight}</p>
            </div>

            {p.stack && (
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${p.name} tech tags`}>
                {p.stack.map((t) => (
                  <li key={t} className="rounded-md bg-cyan/10 px-2 py-1 font-mono text-[11px] text-cyan">
                    {t}
                  </li>
                ))}
              </ul>
            )}

            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`See ${p.name} and more on GitHub (opens in a new tab)`}
              className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-slate-300 transition hover:text-cyan"
            >
              View on GitHub
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
