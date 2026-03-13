import {
  NavLink,
  Stat,
  SkillGroup,
  Experience,
  Project,
  Education,
} from "@/types";

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Open Source", href: "#opensource" },
  { label: "Contact", href: "#contact" },
];

export const stats: Stat[] = [
  { label: "Years Experience", value: "4", suffix: "+" },
  { label: "Projects Shipped", value: "10", suffix: "+" },
  { label: "Countries Worked", value: "3" },
  { label: "Open Source Contributor", value: "OS" },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["TypeScript", "JavaScript", "Python"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "NestJS", "Express.js", "FastAPI"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "Next.js", "HTML5", "CSS3"],
  },
  {
    category: "AI / LLM",
    skills: [
      "Claude Code",
      "ChatGPT",
      "Gemini",
      "Cursor",
      "RAG Pipelines",
      "Stable Diffusion",
    ],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Prisma ORM", "TypeORM"],
  },
  {
    category: "DevOps & Cloud",
    skills: ["Docker", "AWS (EC2, S3)", "GCP", "GitHub Actions", "CI/CD"],
  },
  {
    category: "Blockchain / SSI",
    skills: [
      "Hyperledger Indy",
      "Ethereum",
      "IPFS",
      "Verifiable Credentials",
    ],
  },
  {
    category: "Testing",
    skills: ["Playwright", "Jest", "Automated UI Pipelines"],
  },
];

export const experiences: Experience[] = [
  {
    role: "Senior Backend Developer",
    company: "Information Data Systems (IDS)",
    type: "Remote",
    duration: "Present",
    highlights: [
      "Built a blockchain-based identity solution leveraging Self-Sovereign Identity (SSI) principles",
      "Designed and developed scalable backend services using NestJS and PostgreSQL",
      "Containerized services with Docker and deployed on AWS EC2 with S3 integration",
      "Implemented secure identity verification and credential management workflows",
    ],
    tags: ["NestJS", "PostgreSQL", "Docker", "AWS EC2", "S3", "Blockchain", "SSI"],
  },
  {
    role: "Full-Stack Developer",
    company: "Freelance",
    type: "Remote",
    duration: "Sept 2025 – Present",
    highlights: [
      "Scalable backend services with NestJS, JWT auth, RBAC",
      "React.js frontends with reusable components",
      "Docker containerization, GitHub Actions CI/CD",
    ],
    tags: ["NestJS", "React.js", "Docker", "GitHub Actions"],
  },
  {
    role: "Backend Developer",
    company: "Soulverse",
    type: "Remote",
    duration: "Jun 2025 – Aug 2025",
    highlights: [
      "Built REST APIs with NestJS/Express and Python",
      "Self-Sovereign Identity (SSI) with blockchain Verifiable Credentials",
      "AI image generation pipelines with Stable Diffusion (Hugging Face)",
      "Deployed microservices on AWS and GCP",
    ],
    tags: ["NestJS", "Python", "Stable Diffusion", "AWS", "GCP", "SSI", "Blockchain"],
  },
  {
    role: "Full-Stack Developer",
    company: "Freelance",
    type: "Remote",
    duration: "Jan 2024 – May 2025",
    highlights: [
      "Refactored NestJS backend services for performance",
      "SQL query optimization (indexing, ORM tuning)",
      "Google Cloud Scheduler for background jobs",
    ],
    tags: ["NestJS", "SQL", "GCP", "Performance"],
  },
  {
    role: "Software Engineer",
    company: "AyanWorks Technology Solutions Pvt. Ltd",
    type: "Hybrid",
    duration: "Sept 2021 – Aug 2023",
    highlights: [
      "Hyperledger Indy SSI: credential issuance, schema creation, wallet management",
      "Improved SQL performance by 40% via indexing and ORM tuning",
      "Event-driven microservices with NATS",
      "Keycloak, OAuth2, JWT auth integration",
    ],
    tags: ["NestJS", "PostgreSQL", "Hyperledger Indy", "NATS", "Keycloak"],
  },
];

export const projects: Project[] = [
  {
    title: "MindMatch — AI Gaming Platform",
    description:
      "Web-based gaming platform where you play classic board and social games against an AI opponent built on Claude (Anthropic). The AI reacts, taunts, narrates, and adapts its difficulty in real time. Each AI has a distinct character (Aria, Rex, Myst, Jax, Sage) with its own voice and personality. Every session ends with honest coaching from Claude on how to improve.",
    tech: ["Claude API", "Next.js", "React", "TypeScript", "Anthropic"],
    github: "https://github.com/playgude2/MindMatch",
    featured: true,
    badge: "Featured | AI",
    category: ["All", "AI/LLM", "Full-Stack"],
  },
  {
    title: "WiseInterview — AI Interview Platform",
    description:
      "Open-source AI-powered hiring platform for companies to conduct automated voice-based interviews. Generates interviews from job descriptions using Google Gemini Flash 2.5 and runs conversational voice interviews via Retell AI.",
    tech: ["Next.js", "Retell AI", "Google Gemini Flash 2.5", "Supabase", "Clerk"],
    github: "https://github.com/playgude2/WiseInterview",
    featured: true,
    badge: "Featured | Open Source",
    category: ["All", "AI/LLM", "Full-Stack"],
  },
  {
    title: "AI Stock — AI-Powered Stock Intelligence",
    description:
      "AI-driven stock analysis and intelligence platform for smarter trading decisions.",
    tech: ["AI/LLM", "Python", "Stock APIs"],
    github: "https://github.com/playgude2/ai-stock",
    featured: true,
    badge: "Featured",
    category: ["All", "AI/LLM", "Tools"],
  },
  {
    title: "Stock Sentinel — Intraday Stock Alert System",
    description:
      "Real-time intraday stock alert system for Indian markets. Detects gap ups/downs, price spikes via rolling windows and sends instant WhatsApp alerts via Twilio.",
    tech: ["FastAPI", "Celery", "Redis", "PostgreSQL", "Docker", "Twilio"],
    github: "https://github.com/playgude2/stock-sentinel",
    category: ["All", "Full-Stack", "Tools"],
  },
  {
    title: "KidsConnect — Legal Data Management Desktop App",
    description:
      "Secure Electron.js desktop app for legal data management with PDF generation, offline support, built with React + TypeScript + Vite.",
    tech: ["Electron.js", "React", "TypeScript", "Vite"],
    github: "https://github.com/playgude2/KidsConnect",
    category: ["All", "Full-Stack"],
  },
  {
    title: "SwapIt — Smart Matching Platform",
    description:
      "Tinder-style matching platform for swaps, using intelligent matching algorithms.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/playgude2/SwapIt",
    category: ["All", "Full-Stack"],
  },
  {
    title: "SME Finance Copilot — AI Finance Intelligence",
    description:
      "End-to-end AI-powered financial automation platform with invoice OCR, RAG + embeddings, pgvector hybrid search, and Metabase dashboards for cashflow analytics.",
    tech: ["FastAPI", "NestJS", "pgvector", "RAG", "PostgreSQL", "Metabase"],
    category: ["All", "AI/LLM", "Full-Stack"],
  },
];

export const education: Education[] = [
  {
    degree: "MSc Software Engineering",
    institution: "Cardiff University, UK",
    duration: "Sept 2023 – Sept 2024",
    grade: "Merit",
  },
  {
    degree: "BE Computer Engineering",
    institution: "Pune University, India",
    duration: "Aug 2018 – May 2021",
    grade: "Distinction",
  },
];

export const socialLinks = {
  github: "https://github.com/playgude2",
  linkedin: "https://www.linkedin.com/in/pranav-laygude-99bb24291/",
  email: "123pranavlaygude@gmail.com",
  phone: "+91 9730526660",
  location: "Pune, India",
};
