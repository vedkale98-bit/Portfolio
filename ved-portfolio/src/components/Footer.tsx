import { Github, Linkedin } from "lucide-react";
import { LINKS } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:px-8">
        <p className="font-mono">
          © {new Date().getFullYear()} Ved Jitendra Kale <span className="text-emerald">/</span> built with React
        </p>
        <div className="flex gap-4">
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-cyan">
            <Github size={18} aria-hidden="true" />
          </a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-emerald">
            <Linkedin size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
