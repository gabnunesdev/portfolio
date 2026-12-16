export interface ProjectChallenge {
  title: string;
  text: string;
}

export interface Project {
  title: string;
  problem: string;
  description: string;
  repoUrl?: string;
  demoUrl?: string;
  technologies: string[];
  featured?: boolean;
  confidential?: boolean;
  badge?: string;
  challenges?: ProjectChallenge[];
  architecture?: string[];
}

export interface Skill {
  name: string;
  category: SkillCategory;
}

export type SkillCategory =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'database'
  | 'devops'
  | 'previous';

export interface Education {
  institution: string;
  degree: string;
  period: string;
  status: 'Concluído' | 'Cursando' | 'Em andamento' | 'Completed' | 'In Progress';
}

export interface Certification {
  title: string;
  institution: string;
  date: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  highlights?: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon?: string;
}

export interface ProfileFact {
  value: string;
  label: string;
}

export interface CurrentRole {
  heading: string;
  role: string;
  company: string;
  period: string;
  items: string[];
}

export interface Profile {
  name: string;
  role: string;
  summary: string;
  about: string[];
  facts: ProfileFact[];
  current: CurrentRole;
  stack: string[];
  resumeUrl: string;
  location?: string;
  email: string;
  socials: SocialLink[];
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface StackFace {
  title: string;
  text: string;
  tags: string[];
}
