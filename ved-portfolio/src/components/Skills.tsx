import { motion } from "framer-motion";
import { Bug, Code2, Cpu, Palette, ShieldCheck } from "lucide-react";
import Section from "./Section";
import { SKILLS } from "../data";

const ICONS = {
  code: Code2,
  cpu: Cpu,
  bug: Bug,
  shield: ShieldCheck,
  palette: Palette,
};

export default function Skills() {
  return (
    <Section id="skills" eyebrow="ls ./skills" title="Technical Skills">
      <ul className="grid gap-4 md:grid-cols-6">
        {SKILLS.map((group, i) => {
          const Icon = ICONS[group.icon];
          return (
            <motion.li
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              whileHover={{ y: -4 }}
              className={`group rounded-2xl border border-line bg-panel/60 p-6 transition-colors hover:border-cyan/40 ${
                group.span ?? "md:col-span-2"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-cyan/10 p-2 text-cyan transition group-hover:bg-emerald/10 group-hover:text-emerald">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3 className="font-semibold text-white">{group.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-obsidian/70 px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.li>
          );
        })}
      </ul>
    </Section>
  );
}
