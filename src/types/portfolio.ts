export interface PortfolioIdentity {
  name: string;
  initials: string;
  email?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  siteUrl?: string;
  technologies: string[];
  experience: ExperienceItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  startDate: string;
  endDate?: string;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  imageAlt?: string;
  demoUrl?: string;
  sourceUrl?: string;
  isSample: boolean;
}

export interface SkillGroup {
  title: string;
  items: string[];
}
