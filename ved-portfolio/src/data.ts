export const LINKS = {
  github: "https://github.com/vedkale98-bit",
  linkedin: "https://www.linkedin.com/in/ved-kale-",
};

export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export type SkillGroup = {
  title: string;
  icon: "code" | "cpu" | "bug" | "shield" | "palette";
  items: string[];
  span?: string;
};

export const SKILLS: SkillGroup[] = [
  {
    title: "Languages",
    icon: "code",
    items: ["C", "C++", "Python", "TypeScript", "JavaScript"],
    span: "md:col-span-2",
  },
  {
    title: "AI & Full-Stack",
    icon: "cpu",
    items: [
      "React",
      "Node.js",
      "Express",
      "Tailwind CSS",
      "MongoDB Atlas",
      "Neo4j",
      "Groq LLMs",
      "Hindsight Memory",
    ],
    span: "md:col-span-4",
  },
  {
    title: "Quality Assurance & Testing",
    icon: "bug",
    items: [
      "Automated Unit & Integration Testing",
      "Evaluation Matrices",
      "Bug Tracking",
      "Technical Documentation",
    ],
    span: "md:col-span-3",
  },
  {
    title: "Cybersecurity",
    icon: "shield",
    items: [
      "Ethical Hacking Fundamentals",
      "Network Security",
      "AI Cybersecurity & Governance",
    ],
    span: "md:col-span-3",
  },
  {
    title: "Design & Creative",
    icon: "palette",
    items: [
      "Brand Identity & Vector Logos",
      "Technical Poster Design",
      "Generative AI Visual Workflows",
    ],
    span: "md:col-span-6",
  },
];

export type Project = {
  name: string;
  tagline: string;
  description: string;
  stack?: string[];
  highlightLabel: string;
  highlight: string;
  badge?: string;
};

export const PROJECTS: Project[] = [
  {
    name: "OpsRecall",
    tagline: "AI Incident Response Assistant",
    description:
      "An AI-powered incident response assistant built for Site Reliability Engineers (SREs) to retrieve historical context and accelerate root-cause resolution.",
    stack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "Groq LLMs",
      "Hindsight Memory",
    ],
    highlightLabel: "Highlight",
    highlight:
      "Built with Team Tech Force featuring persistent memory recall and real-time incident querying.",
  },
  {
    name: "BrandGuard AI",
    tagline: "Automated Brand Governance Platform",
    description:
      "An AI-driven brand compliance and governance solution developed for the CodeStar 30 Hackathon.",
    stack: ["QA Lead", "Unit Testing", "Integration Testing", "Evaluation Matrices"],
    highlightLabel: "Role & Impact",
    highlight:
      "Served as QA Lead & Test Engineer: designed and executed an automated suite of 47 unit and integration tests, built evaluation matrices, and authored technical documentation.",
    badge: "Round 2 Finalist",
  },
  {
    name: "RelayMind AI",
    tagline: "Enterprise Offboarding Knowledge Handover",
    description:
      "A multi-source knowledge-handover platform integrating Slack, GitHub, Jira, and Notion to preserve institutional knowledge during employee offboarding.",
    stack: ["React", "TypeScript", "Node.js", "Python", "MongoDB", "Neo4j", "Groq"],
    highlightLabel: "Highlight",
    highlight:
      "Architected around temporal knowledge graphs, LLM conflict detection, and zero-trust role-based access control (RBAC).",
  },
];

export type Milestone = {
  title: string;
  org: string;
  detail: string;
  icon: "trophy" | "graduation" | "award" | "users" | "palette";
};

export const MILESTONES: Milestone[] = [
  {
    title: "CodeStar 30 Hackathon",
    org: "Team Tech Force",
    detail: "Round 2 Finalist with BrandGuard AI.",
    icon: "trophy",
  },
  {
    title: "Columbia+",
    org: "AI Cybersecurity & Governance",
    detail: "Currently enrolled.",
    icon: "graduation",
  },
  {
    title: "BITS School of Management (BITSoM)",
    org: "Product Management with Generative & Agentic AI",
    detail: "Qualifier.",
    icon: "award",
  },
  {
    title: "Hackathon Circuit",
    org: "Participant",
    detail: "HackWithBangalore 4.0, CodePuneThinkers, FutureStack, and Avishkaar Season 4.",
    icon: "users",
  },
  {
    title: "Campus & Creative Work",
    org: "Zeal Education Society",
    detail:
      "Student Council event organizer; freelance brand identity designer (ved sales) and academic technical poster creator.",
    icon: "palette",
  },
];
