import { profileData } from './profile';
import { projectsData } from './projects';
import { experienceData } from './experience';
import { educationData, certificationsData } from './education';
import type { SkillCategory } from '../types';

export const translations = {
  pt: {
    nav: {
      home: 'Início',
      about: 'Sobre',
      skills: 'Tecnologias',
      projects: 'Projetos',
      experience: 'Experiência',
      education: 'Formação',
      contact: 'Contato',
    },
    hero: {
      available: 'Disponível para novos projetos',
      roleSubtitle: 'Desenvolvedor Full Stack',
      buttons: {
        projects: 'Ver projetos',
        resume: 'Baixar currículo',
        contact: 'Contato',
      },
    },
    about: {
      title: 'Sobre',
    },
    skills: {
      title: 'Tecnologias',
      categories: {
        languages: 'Linguagens',
        frontend: 'Frontend',
        backend: 'Backend',
        database: 'Banco de dados',
        devops: 'DevOps e ferramentas',
        previous: 'Já trabalhei com',
      } satisfies Record<SkillCategory, string>,
    },
    projects: {
      title: 'Projetos em destaque',
      problem: 'Problema',
      architecture: 'Arquitetura',
      challenges: 'Desafios técnicos',
      demo: 'Demo',
      code: 'Código',
      product: 'Produto',
      privateCode: 'Código privado. Sem screenshots do produto em produção.',
    },
    experience: {
      title: 'Experiência profissional',
    },
    education: {
      sectionTitle: 'Formação',
      title: 'Certificações & Educação',
      educationTitle: 'Educação',
      certificationsTitle: 'Certificações',
    },
    footer: {
      description:
        'Full Stack em TypeScript: Next.js, NestJS, PostgreSQL e filas. Currículo, GitHub e LinkedIn abaixo.',
      resume: 'Baixar currículo',
      rights: 'Todos os direitos reservados.',
    },
    data: {
      profile: profileData.pt,
      projects: projectsData.pt,
      experience: experienceData.pt,
      education: educationData.pt,
      certifications: certificationsData.pt,
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      experience: 'Experience',
      education: 'Education',
      contact: 'Contact',
    },
    hero: {
      available: 'Open to new projects',
      roleSubtitle: 'Full Stack Developer',
      buttons: {
        projects: 'View projects',
        resume: 'Download resume',
        contact: 'Contact',
      },
    },
    about: {
      title: 'About',
    },
    skills: {
      title: 'Technologies',
      categories: {
        languages: 'Languages',
        frontend: 'Frontend',
        backend: 'Backend',
        database: 'Databases',
        devops: 'DevOps and tools',
        previous: 'Also used',
      } satisfies Record<SkillCategory, string>,
    },
    projects: {
      title: 'Featured projects',
      problem: 'Problem',
      architecture: 'Architecture',
      challenges: 'Technical challenges',
      demo: 'Demo',
      code: 'Code',
      product: 'Product',
      privateCode: 'Private source. No production screenshots.',
    },
    experience: {
      title: 'Professional experience',
    },
    education: {
      sectionTitle: 'Education',
      title: 'Certifications & Education',
      educationTitle: 'Education',
      certificationsTitle: 'Certifications',
    },
    footer: {
      description:
        'TypeScript full stack: Next.js, NestJS, PostgreSQL, and queues. Resume, GitHub, and LinkedIn below.',
      resume: 'Download resume',
      rights: 'All rights reserved.',
    },
    data: {
      profile: profileData.en,
      projects: projectsData.en,
      experience: experienceData.en,
      education: educationData.en,
      certifications: certificationsData.en,
    },
  },
};

export type Language = 'pt' | 'en';
export type TranslationState = typeof translations.pt;
