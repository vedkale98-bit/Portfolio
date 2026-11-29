import { motion } from "framer-motion";
import { Award, GraduationCap, Palette, Trophy, Users } from "lucide-react";
import Section from "./Section";
import { MILESTONES } from "../data";

const ICONS = {
  trophy: Trophy,
  graduation: GraduationCap,
  award: Award,
  users: Users,
  palette: Palette,
};

export default function Experience() {
  return (
    <Section id="experience" eyebrow="git log --achievements" title="Hackathons, Credentials & Leadership">
      <ol className="relative space-y-6 border-l border-line pl-8">
        {MILESTONES.map((m, i) => {
          const Icon = ICONS[m.icon];
          return (
            <motion.li
              key={m.title}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="relative"
            >
              <span className="absolute -left-[46px] top-4 flex h-8 w-8 items-center justify-center rounded-full border border-line bg-obsidian text-cyan">
                <Icon size={15} aria-hidden="true" />
              </span>
              <div className="rounded-xl border border-line bg-panel/60 p-5 transition-colors hover:border-emerald/40">
                <h3 className="font-semibold text-white">{m.title}</h3>
                <p className="mt-0.5 font-mono text-sm text-emerald">{m.org}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{m.detail}</p>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </Section>
  );
}
