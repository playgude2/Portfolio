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
    role: "Senior Software Developer",
    company: "Information Data Systems (IDS)",
    type: "Full-Time, Remote",
    duration: "May 2026 – Present",
    highlights: [
      "Leading development of scalable backend services and AI-powered features using NestJS, PostgreSQL, and LLM integrations",
      "Architecting and implementing cloud-native solutions on AWS with Docker containerisation and CI/CD pipelines",
      "Driving blockchain-based identity solutions using Self-Sovereign Identity (SSI) principles and W3C Verifiable Credentials",
      "Collaborating with cross-functional teams to define technical roadmaps and ensure high-quality, maintainable codebases",
    ],
    tags: ["NestJS", "PostgreSQL", "AWS", "Docker", "CI/CD", "LLMs", "SSI", "Blockchain"],
  },
  {
    role: "Senior Software Developer",
    company: "Information Data Systems (IDS)",
    type: "Contract, Remote",
    duration: "Feb 2026 – Apr 2026",
    highlights: [
      "Built a blockchain-based identity solution leveraging Self-Sovereign Identity (SSI) principles",
      "Designed and developed scalable backend services using NestJS and PostgreSQL",
      "Containerized services with Docker and deployed on AWS EC2 with S3 integration",
      "Implemented secure identity verification and credential management workflows",
    ],
    tags: ["NestJS", "PostgreSQL", "Docker", "AWS EC2", "S3", "Blockchain", "SSI"],
  },
  {
    role: "Full Stack Engineer",
    company: "DSystems",
    type: "Remote",
    duration: "Jan 2024 – Feb 2026",
    highlights: [
      "Built scalable and secure web applications using React.js, Node.js, and Nest.js with a focus on clean, efficient code",
      "Designed and optimized RESTful APIs to support platform functionality, reducing API response time by 25%",
      "Developed CI/CD pipelines with Docker and Jenkins to streamline deployment processes",
    ],
    tags: ["React.js", "Node.js", "NestJS", "Docker", "Jenkins", "CI/CD"],
  },
  {
    role: "Backend Developer",
    company: "Soulverse",
    type: "Remote",
    duration: "Jun 2025 – Aug 2025",
    highlights: [
      "Built REST APIs using NestJS, Express, and Python for core platform services",
      "Implemented Self-Sovereign Identity (SSI) with blockchain-based Verifiable Credentials",
      "Built AI image generation pipelines using Stable Diffusion via Hugging Face",
      "Deployed and managed microservices on AWS and GCP",
    ],
    tags: ["NestJS", "Python", "Stable Diffusion", "AWS", "GCP", "SSI", "Blockchain"],
  },
  {
    role: "Software Engineer",
    company: "AyanWorks Technology Solutions Pvt. Ltd",
    type: "Hybrid",
    duration: "Sept 2021 – Aug 2023",
    highlights: [
      "Developed and optimized RESTful APIs with Node.js and Nest.js",
      "Built scalable solutions with PostgreSQL and MongoDB for efficient data management",
      "Contributed to blockchain-based decentralized identity solutions leveraging Hyperledger Indy",
    ],
    tags: ["Node.js", "NestJS", "PostgreSQL", "MongoDB", "Hyperledger Indy", "Blockchain"],
  },
];

export const projects: Project[] = [
  {
    title: "CodeStack — Multi-Tenant Coding Education Platform",
    description:
      "LeetCode-style platform where universities run their own isolated tenant: professors author problems, students submit code, and staff grade the results. Submissions are judged asynchronously by BullMQ workers against a self-hosted Piston sandbox, with verdicts streamed live over Socket.IO and a REST polling fallback. Access is governed by an eight-layer permission model — role hierarchy, org grants, SuperAdmin overrides and feature flags — with per-org seat and classroom quotas enforced transactionally.",
    tech: [
      "NestJS",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "TypeORM",
      "BullMQ",
      "Redis",
      "Socket.IO",
      "Piston",
    ],
    github: "https://github.com/codestackrepo/Codestack",
    live: "https://codestackweb-production.up.railway.app/",
    featured: true,
    badge: "Featured | EdTech Platform",
    category: ["All", "Full-Stack", "Tools"],
  },
  {
    title: "Slate Studio — AI Whiteboard Explainer Videos",
    description:
      "Turns a single line of text into a narrated, hand-drawn whiteboard explainer video. Three coordinated Claude Opus 5 agents write the script, solve the diagram geometry and design every icon; ElevenLabs speech alignment drives word-level draw-on timing, and Remotion renders the same composition in the browser preview and the headless MP4 export. Layout is closed-form and deterministic — no diffusion models, no force simulation, no per-frame LLM calls.",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Claude Opus 5",
      "Remotion 4",
      "ElevenLabs",
      "Drizzle ORM",
      "Zod",
    ],
    github: "https://github.com/playgude2/slate-studio",
    featured: true,
    badge: "Featured | AI Video",
    category: ["All", "AI/LLM", "Full-Stack", "Tools"],
  },
  {
    title: "StegoIdentity — Steganographic Identity System",
    description:
      "Embeds W3C Verifiable Credentials invisibly inside images via LSB steganography. Supports selfie and avatar issuance with FaceNet biometric matching, Ed25519 signatures, AES-256-GCM encryption, and selective disclosure proof requests — fully stateless, no database.",
    tech: ["Python", "FastAPI", "Next.js", "FaceNet", "Ed25519", "AES-256-GCM"],
    github: "https://github.com/playgude2/stego-identity-system",
    featured: true,
    badge: "Featured | Blockchain",
    category: ["All", "Blockchain", "AI/LLM", "Full-Stack"],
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
    title: "VaultPass — Blockchain Certificate Platform",
    description:
      "Issues tamper-proof digital certificates for luxury items on Polygon mainnet. Built on the SSI Trust Triangle with per-issuer Ed25519 keys, did:key DIDs, W3C Verifiable Credentials, on-chain issuer registry, revocation, QR-based verification, and PDF certificate exports — no crypto wallet required.",
    tech: ["TypeScript", "Solidity", "Polygon", "Ed25519", "W3C VC", "did:key"],
    github: "https://github.com/playgude2/VaultPass",
    category: ["All", "Blockchain", "Full-Stack"],
  },
  {
    title: "MindMatch — AI Gaming Platform",
    description:
      "Web-based gaming platform where you play classic board and social games against an AI opponent built on Claude (Anthropic). The AI reacts, taunts, narrates, and adapts its difficulty in real time. Each AI has a distinct character (Aria, Rex, Myst, Jax, Sage) with its own voice and personality. Every session ends with honest coaching from Claude on how to improve.",
    tech: ["Claude API", "Next.js", "React", "TypeScript", "Anthropic"],
    github: "https://github.com/playgude2/MindMatch",
    category: ["All", "AI/LLM", "Full-Stack"],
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
