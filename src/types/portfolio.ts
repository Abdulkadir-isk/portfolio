export interface PortfolioIdentity {
  name: string;
  initials: string;
  email?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  siteUrl?: string;
  allProjectsUrl?: string;
  technologies: string[];
  projects: ProjectItem[];
  experience: ExperienceGroup[];
  education: EducationItem;
}

export interface EducationItem {
  degree: string;
  university: string;
  startDate: string;
  endDate: string;
  location: string;
}

export interface ExperienceRole {
  id: string;
  role: string;
  startDate: string;
  endDate?: string;
  location: string;
  certificateUrl?: string;
  bullets: string[];
}

export interface ExperienceGroup {
  id: string;
  organization: string;
  roles: ExperienceRole[];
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
  repoUrl?: string;
  sourceUrl?: string;
  isSample: boolean;
}

export interface SkillGroup {
  title: string;
  items: string[];
}
