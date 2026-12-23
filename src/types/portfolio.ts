export type NavSectionId =
  | 'hero'
  | 'about'
  | 'skills'
  | 'projects'
  | 'education'
  | 'interests'
  | 'contact';

export type AppView = 'portfolio' | 'resume';

export interface NavItem {
  id: NavSectionId | 'resume';
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'mail' | 'globe';
  handle: string;
}

export interface HighlightPillar {
  title: string;
  description: string;
  icon: 'layers' | 'zap' | 'shield' | 'sparkles';
}

export interface SkillItem {
  name: string;
  tagline: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: 'code' | 'server' | 'database' | 'wrench';
  skills: SkillItem[];
}

export type ProjectCategory =
  | 'All'
  | 'Full-Stack'
  | 'Frontend'
  | 'Mobile'
  | 'In Progress';

export type ProjectStatus = 'Completed' | 'Group Project' | 'In Progress';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  status: ProjectStatus;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  longDescription: string;
  highlights: string[];
  techStack: string[];
  year: string;
  featured?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  accentGradient: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  gpaOrGrade?: string;
  description: string;
  coursework: string[];
  achievements: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  credentialId?: string;
}

export interface CareerInterestItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  focusAreas: string[];
  icon: 'code' | 'shield' | 'globe' | 'cpu';
}

export interface ResumeSkillGroup {
  label: string;
  items: string[];
}

export interface LanguageItem {
  language: string;
  proficiency: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    fullName: string;
    firstName: string;
    role: string;
    availability: string;
    location: string;
    phone: string;
    timezone: string;
    email: string;
    headline: string;
    subheadline: string;
    socials: SocialLink[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    pillars: HighlightPillar[];
    quickFacts: { label: string; value: string }[];
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: SkillCategory[];
    toolsStrip: string[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ProjectItem[];
  };
  education: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: EducationItem[];
    certifications: CertificationItem[];
  };
  interests: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: CareerInterestItem[];
  };
  resume: {
    summary: string[];
    skillGroups: ResumeSkillGroup[];
    softSkills: string[];
    languages: LanguageItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    responseTime: string;
  };
}
