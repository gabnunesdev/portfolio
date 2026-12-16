import { profileData } from './profile';
import { projectsData } from './projects';
import { experienceData } from './experience';
import { educationData, certificationsData } from './education';
import type { HeroStat, SkillCategory, StackFace } from '../types';

export const translations = {
  pt: {
    nav: {
      projects: 'Projetos',
      skills: 'Stack',
      about: 'Sobre',
      experience: 'Trajetória',
      education: 'Formação',
      cta: 'Contato',
      menu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      language: 'Mudar idioma',
    },
    hero: {
      badge: 'Software Engineer na Interato',
      eyebrow: 'Full stack developer · TypeScript',
      titleLines: ['Software que', 'chega à'],
      titleHighlight: 'produção.',
      lead: 'Sou Gabriel Nunes, desenvolvedor full stack com 4+ anos de design gráfico antes do código. Hoje construo um SaaS multi-tenant para clínicas de terapia: agenda, prontuário eletrônico, lembretes por WhatsApp e relatórios — com TypeScript de ponta a ponta.',
      primary: 'Ver projetos',
      resume: 'Baixar currículo',
      stats: [
        { value: 'TypeScript', label: 'do front ao back' },
        { value: 'Next.js', label: 'front-end' },
        { value: 'NestJS', label: 'back-end' },
        { value: 'PostgreSQL', label: 'banco de dados' },
      ] satisfies HeroStat[],
    },
    projects: {
      number: '01 — Projetos',
      title: 'Cases full stack.',
      description:
        'APIs, filas, integrações e testes. Estes são os projetos que mostram como penso engenharia de produto.',
      featured: 'Case principal',
      problem: 'Problema',
      architecture: 'Arquitetura',
      challenges: 'Desafios técnicos',
      demo: 'Demo',
      code: 'Código',
      product: 'Produto',
      privateCode: 'Código privado. Sem screenshots do produto em produção.',
    },
    skills: {
      number: '02 — Stack',
      title: 'Ferramentas do dia a dia.',
      description: 'TypeScript de ponta a ponta, com o que há de mais estável no ecossistema.',
      cube: [
        { title: 'Frontend', text: 'Interfaces rápidas, acessíveis e componentizadas.', tags: ['Next.js', 'React'] },
        { title: 'Backend', text: 'APIs, filas e integrações que não travam o request.', tags: ['NestJS', 'BullMQ'] },
        { title: 'Dados', text: 'Modelagem relacional e consultas eficientes.', tags: ['PostgreSQL', 'Prisma'] },
        { title: 'Qualidade', text: 'Testes de integração e deploy contínuo.', tags: ['Testes', 'CI'] },
      ] satisfies StackFace[],
      categories: {
        languages: 'Linguagens',
        frontend: 'Frontend',
        backend: 'Backend',
        database: 'Banco de dados',
        devops: 'DevOps e ferramentas',
        previous: 'Já trabalhei com',
      } satisfies Record<SkillCategory, string>,
    },
    about: {
      number: '03 — Sobre',
      title: 'Olhar de designer, cabeça de engenheiro.',
    },
    experience: {
      number: '04 — Trajetória',
      title: 'Experiência profissional.',
    },
    education: {
      number: '05 — Formação',
      title: 'Estudo contínuo.',
      educationTitle: 'Educação',
      certificationsTitle: 'Certificações',
    },
    contact: {
      eyebrow: 'Contato',
      titleLines: ['Vamos', 'conversar?'],
      text: 'Quer falar sobre uma vaga, um produto ou engenharia de software? Me chame por e-mail ou LinkedIn. Currículo e GitHub também estão aqui.',
      email: 'Enviar e-mail',
      emailSubject: 'Contato pelo portfólio',
      resume: 'Baixar currículo',
    },
    footer: {
      tagline: 'Full stack em TypeScript: Next.js, NestJS, PostgreSQL e filas.',
      rights: 'Todos os direitos reservados.',
      backToTop: 'Voltar ao topo',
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
      projects: 'Projects',
      skills: 'Stack',
      about: 'About',
      experience: 'Experience',
      education: 'Education',
      cta: 'Contact',
      menu: 'Open menu',
      closeMenu: 'Close menu',
      language: 'Change language',
    },
    hero: {
      badge: 'Software Engineer at Interato',
      eyebrow: 'Full stack developer · TypeScript',
      titleLines: ['Software that', 'ships to'],
      titleHighlight: 'production.',
      lead: 'I’m Gabriel Nunes, a full stack developer with 4+ years of graphic design before code. Today I build a multi-tenant SaaS for therapy clinics: scheduling, electronic health records, WhatsApp reminders, and reports — with TypeScript end to end.',
      primary: 'View projects',
      resume: 'Download resume',
      stats: [
        { value: 'TypeScript', label: 'front to back' },
        { value: 'Next.js', label: 'front end' },
        { value: 'NestJS', label: 'back end' },
        { value: 'PostgreSQL', label: 'database' },
      ] satisfies HeroStat[],
    },
    projects: {
      number: '01 — Projects',
      title: 'Full stack cases.',
      description:
        'APIs, queues, integrations, and tests. These projects show how I approach product engineering.',
      featured: 'Main case',
      problem: 'Problem',
      architecture: 'Architecture',
      challenges: 'Technical challenges',
      demo: 'Demo',
      code: 'Code',
      product: 'Product',
      privateCode: 'Private source. No production screenshots.',
    },
    skills: {
      number: '02 — Stack',
      title: 'Everyday tools.',
      description: 'TypeScript end to end, with the most stable tools in the ecosystem.',
      cube: [
        { title: 'Frontend', text: 'Fast, accessible, component-driven interfaces.', tags: ['Next.js', 'React'] },
        { title: 'Backend', text: 'APIs, queues, and integrations that never block a request.', tags: ['NestJS', 'BullMQ'] },
        { title: 'Data', text: 'Relational modeling and efficient queries.', tags: ['PostgreSQL', 'Prisma'] },
        { title: 'Quality', text: 'Integration tests and continuous deploy.', tags: ['Tests', 'CI'] },
      ] satisfies StackFace[],
      categories: {
        languages: 'Languages',
        frontend: 'Frontend',
        backend: 'Backend',
        database: 'Databases',
        devops: 'DevOps and tools',
        previous: 'Also used',
      } satisfies Record<SkillCategory, string>,
    },
    about: {
      number: '03 — About',
      title: 'A designer’s eye, an engineer’s mind.',
    },
    experience: {
      number: '04 — Experience',
      title: 'Professional experience.',
    },
    education: {
      number: '05 — Education',
      title: 'Always learning.',
      educationTitle: 'Education',
      certificationsTitle: 'Certifications',
    },
    contact: {
      eyebrow: 'Contact',
      titleLines: ['Let’s', 'talk?'],
      text: 'Want to talk about a role, a product, or software engineering? Reach me by email or LinkedIn. My resume and GitHub are here too.',
      email: 'Send an email',
      emailSubject: 'Contact from your portfolio',
      resume: 'Download resume',
    },
    footer: {
      tagline: 'TypeScript full stack: Next.js, NestJS, PostgreSQL, and queues.',
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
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
