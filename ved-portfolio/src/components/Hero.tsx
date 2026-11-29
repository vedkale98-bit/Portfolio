import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin } from "lucide-react";
import { LINKS } from "../data";

export default function Hero() {
  const [imgOk, setImgOk] = useState(true);

  return (
    <section id="home" aria-label="Introduction" className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-3 py-1 font-mono text-xs text-emerald">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald" aria-hidden="true" />
            open to hackathons &amp; collaborations
          </p>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Ved Jitendra <span className="text-gradient">Kale</span>
          </h1>
          <p className="mt-4 font-mono text-base text-cyan sm:text-lg">
            Computer Engineering Undergraduate | AI Systems, Cybersecurity &amp; QA Builder
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Second-year B.E. Computer Engineering student at Zeal Education Society, Pune. I build AI-powered
            developer tools, engineer automated test suites, and explore cybersecurity and visual design.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan to-emerald px-5 py-3 text-sm font-semibold text-obsidian transition hover:brightness-110"
            >
              View Projects
              <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ved Kale on GitHub (opens in a new tab)"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-panel/60 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan/50 hover:text-white"
            >
              <Github size={16} aria-hidden="true" /> GitHub
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ved Kale on LinkedIn (opens in a new tab)"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-panel/60 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-emerald/50 hover:text-white"
            >
              <Linkedin size={16} aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto w-full max-w-xs"
        >
          <div className="rounded-2xl bg-gradient-to-br from-cyan/60 via-line to-emerald/60 p-[1.5px]">
            <div className="overflow-hidden rounded-2xl bg-panel">
              {imgOk ? (
                <img
                  src="/ved.jpg"
                  alt="Portrait of Ved Jitendra Kale in a black suit"
                  onError={() => setImgOk(false)}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              ) : (
                <div className="flex aspect-[4/5] items-center justify-center font-mono text-6xl font-bold text-gradient">
                  VK
                </div>
              )}
              <div className="flex items-center gap-2 border-t border-line px-4 py-3 font-mono text-xs text-slate-400">
                <span className="text-emerald">~/ved</span>
                <span>Pune, India</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
