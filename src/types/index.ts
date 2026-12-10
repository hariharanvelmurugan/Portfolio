export type ProjectCategory =
  | 'Enterprise Applications'
  | 'Artificial Intelligence'
  | 'Cybersecurity'
  | 'Project Management'
  | 'Booking Platforms';

export type PreviewKind = 'securepulse' | 'budgie' | 'convex' | 'tixie' | 'pondicherry';

export interface TechGroup {
  label: string;
  items: string[];
}

export interface ProjectMeta {
  label: string;
  value: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  slug: string;
  number: string;
  name: string;
  fullTitle: string;
  tagline: string;
  categoryLabel: string;
  categories: ProjectCategory[];
  overview: string;
  problem?: string;
  solution?: string;
  features: string[];
  techStack: TechGroup[];
  badges: string[];
  featured: boolean;
  preview: PreviewKind;
  /** Real product screenshot used instead of the illustrative preview when supplied. */
  previewImage?: ProjectImage;
  /** Additional product screenshots shown on the case study page. */
  gallery?: ProjectImage[];
  meta: ProjectMeta[];
  contributions: string[];
  engineering: string[];
  visitUrl?: string;
  visitNote?: string;
  hasArchitecture?: boolean;
  disclaimer?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  kind?: 'role' | 'milestone';
}

export interface SkillItem {
  name: string;
}

export type SkillGroupId =
  | 'frontend'
  | 'state'
  | 'api'
  | 'forms'
  | 'tools'
  | 'ai'
  | 'professional';

export interface SkillGroup {
  id: SkillGroupId;
  title: string;
  filterLabel: string;
  description: string;
  items: string[];
  note?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: 'understand' | 'design' | 'develop' | 'integrate' | 'optimize' | 'deliver';
}

export interface Expertise {
  title: string;
  description: string;
  icon: 'architecture' | 'responsive' | 'api' | 'performance' | 'state' | 'rbac';
}

export interface Highlight {
  id: string;
  value?: number;
  suffix?: string;
  label: string;
  description: string;
  icon: 'experience' | 'projects' | 'enterprise' | 'ai';
  span?: string;
}

export interface EducationInfo {
  degree: string;
  institution: string;
  graduationYear: string;
  gpa: string;
  location: string;
}
