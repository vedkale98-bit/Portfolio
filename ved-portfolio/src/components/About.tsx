import { GraduationCap, Code2, ShieldCheck, Users } from "lucide-react";
import Section from "./Section";

const POINTS = [
  {
    icon: GraduationCap,
    text: "Pursuing a Bachelor's degree in Computer Engineering at Zeal Education Society, Narhe, Pune.",
  },
  {
    icon: Code2,
    text: "A strong foundation in core programming (C, C++, Python), alongside full-stack AI application development and Quality Assurance engineering.",
  },
  {
    icon: ShieldCheck,
    text: "A dedicated self-learner in cybersecurity and ethical hacking, currently expanding into AI Cybersecurity & Governance.",
  },
  {
    icon: Users,
    text: "An active hackathon builder with Team Tech Force, turning complex ideas into working prototypes under tight deadlines.",
  },
];

export default function About() {
  return (
    <Section id="about" eyebrow="whoami" title="About Me">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <p className="text-lg leading-relaxed text-slate-400">
          I'm a Computer Engineering student who likes building things that work under pressure. Whether it's an
          AI assistant that helps engineers resolve incidents faster or a test suite that keeps a product honest, I
          care about reliable systems, clear documentation, and learning by shipping.
        </p>
        <ul className="space-y-4">
          {POINTS.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex gap-4 rounded-xl border border-line bg-panel/50 p-4 transition hover:border-cyan/40"
            >
              <Icon className="mt-0.5 shrink-0 text-cyan" size={20} aria-hidden="true" />
              <span className="text-sm leading-relaxed text-slate-300 sm:text-base">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
