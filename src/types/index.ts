export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Experience {
  role: string;
  company?: string;
  type: string;
  duration: string;
  highlights: string[];
  tags: string[];
}

export interface OpenSourceContribution {
  project: string;
  organisation: string;
  title: string;
  description: string;
  url: string;
  status: "Merged" | "In review";
  date: string;
  tags: string[];
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  featured?: boolean;
  badge?: string;
  category: string[];
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  grade: string;
}
