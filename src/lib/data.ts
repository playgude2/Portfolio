import {
  NavLink,
  Stat,
  SkillGroup,
  Experience,
  OpenSourceContribution,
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
  { label: "Merged Open Source PRs", value: "10" },
  { label: "Open Source Contributor", value: "OS" },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Digital Identity",
    skills: [
      "W3C Verifiable Credentials",
      "DIDs",
      "mdoc (ISO 18013-5)",
      "SD-JWT VC",
      "OpenID4VC",
      "DIDComm",
      "AnonCreds",
      "X.509",
      "Hyperledger Indy",
      "Credo",
    ],
  },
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
    category: "Blockchain",
    skills: ["Ethereum", "Solidity", "Polygon", "IPFS"],
  },
  {
    category: "Testing",
    skills: ["Playwright", "Jest", "Automated UI Pipelines"],
  },
];

export const experiences: Experience[] = [
  {
    role: "Software Developer",
    company: "Information Data Systems (IDS)",
    type: "Remote",
    duration: "Feb 2026 – Present",
    highlights: [
      "Built the backend for a blockchain-based Self-Sovereign Identity (SSI) platform in NestJS, TypeScript and PostgreSQL",
      "Built REST APIs for issuing, verifying and revoking W3C Verifiable Credentials",
      "Owned features from data modelling and API design to code review and deployment with Docker on AWS (EC2, S3)",
      "Delivered features 40% faster with AI-assisted development",
    ],
    tags: ["NestJS", "TypeScript", "PostgreSQL", "Verifiable Credentials", "SSI", "Docker", "AWS"],
  },
  {
    role: "Full Stack Engineer",
    company: "DSystems",
    type: "Remote, client: SynZeal Research Pvt Ltd",
    duration: "Jan 2024 – Feb 2026",
    highlights: [
      "Made API responses 25% faster with caching, PostgreSQL indexing and asynchronous processing",
      "Developed Anviksha, an AI agent that recommends experimental procedures using RAG on AWS Bedrock and pgvector, cutting planning time by 40%",
      "Built natural-language analytics over PostgreSQL for team leads, cutting manual reporting effort by 50%",
    ],
    tags: ["NestJS", "Node.js", "PostgreSQL", "AWS Bedrock", "pgvector", "RAG", "Docker", "Jenkins"],
  },
  {
    role: "Backend Developer",
    company: "Soulverse",
    type: "Remote",
    duration: "Jun 2025 – Aug 2025",
    highlights: [
      "Developed REST APIs in NestJS, Express and Python, deployed as event-driven microservices on GCP and AWS",
      "Integrated blockchain-based Verifiable Credentials",
      "Built Stable Diffusion image pipelines, cutting manual asset creation by 60%",
    ],
    tags: ["NestJS", "Python", "GCP", "AWS", "Verifiable Credentials", "Stable Diffusion"],
  },
  {
    role: "Software Engineer",
    company: "AyanWorks Technology Solutions Pvt. Ltd",
    type: "Hybrid",
    duration: "Sept 2021 – Aug 2023",
    highlights: [
      "Contributed credential issuance, connection invitation and schema API work to CREDEBL, an open-source identity platform now under LF Decentralized Trust",
      "Built modules for secure credential exchange on Hyperledger Indy",
      "Improved query performance by 35% through PostgreSQL indexing and query optimisation",
    ],
    tags: ["NestJS", "Node.js", "PostgreSQL", "MongoDB", "Hyperledger Indy", "CREDEBL"],
  },
];

export const openSource: OpenSourceContribution[] = [
  {
    project: "identity-common-ts",
    organisation: "OpenWallet Foundation Labs",
    title: "New package: @owf/bitstring-status-list",
    description:
      "Created a package for W3C Bitstring Status List v1.0. It creates and reads status lists and checks whether a credential is revoked, with limits against oversized lists, plus unit and fuzz tests.",
    url: "https://github.com/openwallet-foundation-labs/identity-common-ts/pull/537",
    status: "Merged",
    date: "Dec 2026",
    tags: ["W3C VC", "Status Lists", "TypeScript"],
  },
  {
    project: "identity-common-ts",
    organisation: "OpenWallet Foundation Labs",
    title: "Trusted reader certificates per document request",
    description:
      "Lets an mdoc wallet choose which reader certificates to trust for each requested document, instead of one list for the whole request.",
    url: "https://github.com/openwallet-foundation-labs/identity-common-ts/pull/539",
    status: "Merged",
    date: "Dec 2026",
    tags: ["mdoc", "ISO 18013-5", "X.509"],
  },
  {
    project: "credo-ts",
    organisation: "Credo",
    title: "ecdsa-jcs-2019 Data Integrity cryptosuite",
    description:
      "Implemented the cryptosuite and shared its proof processing with the existing eddsa-jcs-2022 suite.",
    url: "https://github.com/digital-credential-frameworks/credo-ts/pull/3284",
    status: "Merged",
    date: "Nov 2026",
    tags: ["W3C VC", "Data Integrity", "Cryptography"],
  },
  {
    project: "credo-ts",
    organisation: "Credo",
    title: "Certificate key-purpose verification",
    description:
      "Added opt-in checks that a certificate is allowed to sign SD-JWT VC and mdoc status lists.",
    url: "https://github.com/digital-credential-frameworks/credo-ts/pull/3206",
    status: "Merged",
    date: "Nov 2026",
    tags: ["X.509", "SD-JWT VC", "mdoc"],
  },
  {
    project: "credo-ts",
    organisation: "Credo",
    title: "Correct OpenID4VC error when a response cannot be encrypted",
    description:
      "The holder now returns invalid_request when it cannot encrypt its response.",
    url: "https://github.com/digital-credential-frameworks/credo-ts/pull/3482",
    status: "Merged",
    date: "Dec 2026",
    tags: ["OpenID4VC"],
  },
  {
    project: "credo-ts",
    organisation: "Credo",
    title: "P-384 and P-521 certificates",
    description:
      "Fixed creating X.509 certificates with P-384 and P-521 keys.",
    url: "https://github.com/digital-credential-frameworks/credo-ts/pull/3474",
    status: "Merged",
    date: "Dec 2026",
    tags: ["X.509"],
  },
  {
    project: "credo-ts",
    organisation: "Credo",
    title: "Duplicate AnonCreds schema records",
    description:
      "Stopped storing a second record when the same schema is registered again.",
    url: "https://github.com/digital-credential-frameworks/credo-ts/pull/3450",
    status: "Merged",
    date: "Dec 2026",
    tags: ["AnonCreds"],
  },
  {
    project: "credo-ts",
    organisation: "Credo",
    title: "Connection reuse checks every invitation DID",
    description:
      "Reusing a DIDComm connection previously looked up only the first DID in an invitation.",
    url: "https://github.com/digital-credential-frameworks/credo-ts/pull/3211",
    status: "Merged",
    date: "Nov 2026",
    tags: ["DIDComm"],
  },
  {
    project: "credo-ts",
    organisation: "Credo",
    title: "mdoc proximity requests",
    description:
      "Resolves and answers raw device requests received over channels such as BLE or NFC.",
    url: "https://github.com/digital-credential-frameworks/credo-ts/pull/3320",
    status: "In review",
    date: "Nov 2026",
    tags: ["mdoc", "ISO 18013-5"],
  },
  {
    project: "credo-ts",
    organisation: "Credo",
    title: "HPKE support in JweService",
    description:
      "Encrypts and decrypts JWEs with HPKE integrated encryption.",
    url: "https://github.com/digital-credential-frameworks/credo-ts/pull/3481",
    status: "In review",
    date: "Dec 2026",
    tags: ["HPKE", "JOSE"],
  },
];

export const projects: Project[] = [
  {
    title: "VaultPass — Blockchain Certificate Platform",
    description:
      "Issues tamper-proof digital certificates for luxury items on Polygon mainnet. Built on the SSI Trust Triangle with per-issuer Ed25519 keys, did:key DIDs, W3C Verifiable Credentials, on-chain issuer registry, revocation, QR-based verification, and PDF certificate exports — no crypto wallet required.",
    tech: ["TypeScript", "Solidity", "Polygon", "Ed25519", "W3C VC", "did:key"],
    github: "https://github.com/playgude2/VaultPass",
    featured: true,
    badge: "Featured | Digital Identity",
    category: ["All", "Blockchain", "Full-Stack"],
  },
  {
    title: "StegoIdentity — Steganographic Identity System",
    description:
      "Embeds W3C Verifiable Credentials invisibly inside images via LSB steganography. Supports selfie and avatar issuance with FaceNet biometric matching, Ed25519 signatures, AES-256-GCM encryption, and selective disclosure proof requests — fully stateless, no database.",
    tech: ["Python", "FastAPI", "Next.js", "FaceNet", "Ed25519", "AES-256-GCM"],
    github: "https://github.com/playgude2/stego-identity-system",
    featured: true,
    badge: "Featured | Digital Identity",
    category: ["All", "Blockchain", "AI/LLM", "Full-Stack"],
  },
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
