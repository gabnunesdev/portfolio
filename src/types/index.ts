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
  /** Número no formato internacional, só dígitos (ex.: '5581999999999'). Vazio esconde o botão. */
  whatsapp?: string;
  socials: SocialLink[];
}

export type WebsiteCategory = 'landing' | 'institutional' | 'ecommerce' | 'webapp';

export interface WebsiteResult {
  value: string;
  label: string;
}

/**
 * Projeto da vitrine "Sites & Landing Pages".
 * `image` é um caminho dentro de /public (ex.: 'websites/cliente-x.webp').
 */
export interface WebsiteProject {
  title: string;
  client: string;
  category: WebsiteCategory;
  description: string;
  image?: string;
  url?: string;
  year?: string;
  results?: WebsiteResult[];
  technologies: string[];
}

export interface Service {
  id: string;
  icon: 'landing' | 'institutional' | 'system';
  title: string;
  description: string;
  idealFor: string;
  deliverables: string[];
  /** Opcional. Ex.: 'R$ 3.000'. Quando vazio, o card mostra "sob consulta". */
  priceFrom?: string;
  highlight?: boolean;
}

export interface ProcessStep {
  title: string;
  description: string;
  duration: string;
}

export interface HeroStat {
  value: string;
  label: string;
}
