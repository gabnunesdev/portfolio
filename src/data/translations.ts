import { profileData } from './profile';
import { projectsData } from './projects';
import { experienceData } from './experience';
import { educationData, certificationsData } from './education';
import { servicesData } from './services';
import { websitesData } from './websites';
import { processData } from './process';
import type { HeroStat, SkillCategory, WebsiteCategory } from '../types';

export const translations = {
  pt: {
    nav: {
      services: 'Serviços',
      websites: 'Sites',
      projects: 'Projetos',
      about: 'Sobre',
      experience: 'Trajetória',
      cta: 'Começar projeto',
      menu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      language: 'Mudar idioma',
    },
    hero: {
      available: 'Agenda aberta para novos projetos',
      eyebrow: 'Full stack developer · Web design',
      titleLines: ['Sites que vendem.', 'Sistemas que'],
      titleHighlight: 'escalam.',
      lead: 'Sou Gabriel Nunes, desenvolvedor full stack com 4+ anos de design gráfico. Crio landing pages e sites sob medida para negócios que querem vender mais — e construo produtos SaaS de ponta a ponta com TypeScript.',
      primary: 'Começar um projeto',
      secondary: 'Ver trabalhos',
      recruiterPrompt: 'Recrutando?',
      recruiterLink: 'Veja os cases full stack',
      resume: 'Baixar currículo',
      stats: [
        { value: '4+ anos', label: 'em design gráfico' },
        { value: 'Full stack', label: 'front, back e deploy' },
        { value: 'SaaS', label: 'em produção hoje' },
        { value: '< 2s', label: 'meta de carregamento' },
      ] satisfies HeroStat[],
    },
    services: {
      number: '01 — Serviços',
      title: 'Do clique à conversão.',
      description:
        'Três formas de trabalharmos juntos. Todas com design sob medida, código próprio e foco em resultado — nada de template genérico.',
      idealFor: 'Ideal para',
      priceFrom: 'A partir de',
      priceOnRequest: 'Orçamento sob consulta',
      popular: 'Mais procurado',
      cta: 'Quero este',
    },
    websites: {
      number: '02 — Sites & Landing Pages',
      title: 'Vitrine de sites.',
      description:
        'Landing pages, sites institucionais e lojas virtuais. Cada projeto nasce com uma meta de negócio e sai com resultado medido — e o próximo case desta vitrine pode ser o seu.',
      visit: 'Ver site ao vivo',
      slotStatus: 'Vaga aberta',
      slotTitle: 'Seu projeto pode estar aqui.',
      slotText: 'Estou selecionando os próximos negócios para esta vitrine. Condições especiais para os primeiros projetos.',
      slotCta: 'Garantir vaga',
      slotAddress: 'seu-negocio.com.br',
      categories: {
        landing: 'Landing page',
        institutional: 'Site institucional',
        ecommerce: 'E-commerce',
        webapp: 'Web app',
      } satisfies Record<WebsiteCategory, string>,
    },
    process: {
      number: '03 — Processo',
      title: 'Como um projeto acontece.',
      description:
        'Etapas claras, prazos definidos e você aprovando tudo antes de ir ao ar. Sem sumiço, sem surpresa na fatura.',
    },
    projects: {
      number: '04 — Engenharia',
      title: 'Cases full stack.',
      description:
        'Além de sites, construo produtos: APIs, filas, integrações e testes. Estes são os projetos que mostram como penso engenharia.',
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
      number: '05 — Stack',
      title: 'Ferramentas do dia a dia.',
      description: 'TypeScript de ponta a ponta, com o que há de mais estável no ecossistema.',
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
      number: '06 — Sobre',
      title: 'Olhar de designer, cabeça de engenheiro.',
    },
    experience: {
      number: '07 — Trajetória',
      title: 'Experiência profissional.',
    },
    education: {
      number: '08 — Formação',
      title: 'Estudo contínuo.',
      educationTitle: 'Educação',
      certificationsTitle: 'Certificações',
    },
    contact: {
      eyebrow: 'Vamos conversar',
      titleLines: ['Tem um projeto', 'em mente?'],
      text: 'Conte o que você precisa — um site, uma landing page ou um sistema. Respondo em até 24 horas úteis com os próximos passos.',
      email: 'Enviar e-mail',
      whatsapp: 'Chamar no WhatsApp',
      whatsappMessage: 'Olá, Gabriel! Vi seu portfólio e quero conversar sobre um projeto.',
      emailSubject: 'Novo projeto pelo portfólio',
      resume: 'Baixar currículo',
    },
    footer: {
      tagline: 'Sites, landing pages e sistemas web sob medida.',
      rights: 'Todos os direitos reservados.',
      backToTop: 'Voltar ao topo',
    },
    data: {
      profile: profileData.pt,
      projects: projectsData.pt,
      experience: experienceData.pt,
      education: educationData.pt,
      certifications: certificationsData.pt,
      services: servicesData.pt,
      websites: websitesData.pt,
      process: processData.pt,
    },
  },
  en: {
    nav: {
      services: 'Services',
      websites: 'Websites',
      projects: 'Projects',
      about: 'About',
      experience: 'Experience',
      cta: 'Start a project',
      menu: 'Open menu',
      closeMenu: 'Close menu',
      language: 'Change language',
    },
    hero: {
      available: 'Booking new projects',
      eyebrow: 'Full stack developer · Web design',
      titleLines: ['Websites that sell.', 'Software that'],
      titleHighlight: 'scales.',
      lead: 'I’m Gabriel Nunes, a full stack developer with 4+ years of graphic design behind me. I build custom landing pages and websites for businesses that want to sell more — and I ship SaaS products end to end with TypeScript.',
      primary: 'Start a project',
      secondary: 'See the work',
      recruiterPrompt: 'Hiring?',
      recruiterLink: 'See the full stack cases',
      resume: 'Download resume',
      stats: [
        { value: '4+ years', label: 'in graphic design' },
        { value: 'Full stack', label: 'front, back, and deploy' },
        { value: 'SaaS', label: 'in production today' },
        { value: '< 2s', label: 'load-time target' },
      ] satisfies HeroStat[],
    },
    services: {
      number: '01 — Services',
      title: 'From click to conversion.',
      description:
        'Three ways to work together. All with custom design, hand-written code, and a focus on results — no generic templates.',
      idealFor: 'Best for',
      priceFrom: 'Starting at',
      priceOnRequest: 'Quote on request',
      popular: 'Most requested',
      cta: 'I want this',
    },
    websites: {
      number: '02 — Websites & Landing Pages',
      title: 'Website showcase.',
      description:
        'Landing pages, business websites, and online stores. Every project starts with a business goal and ships with a measured result — and the next case in this showcase could be yours.',
      visit: 'Visit live site',
      slotStatus: 'Open slot',
      slotTitle: 'Your project could be here.',
      slotText: 'I am picking the next businesses for this showcase. Special terms for the first projects.',
      slotCta: 'Claim a slot',
      slotAddress: 'your-business.com',
      categories: {
        landing: 'Landing page',
        institutional: 'Business website',
        ecommerce: 'E-commerce',
        webapp: 'Web app',
      } satisfies Record<WebsiteCategory, string>,
    },
    process: {
      number: '03 — Process',
      title: 'How a project runs.',
      description:
        'Clear steps, fixed timelines, and you approve everything before it goes live. No ghosting, no surprise invoices.',
    },
    projects: {
      number: '04 — Engineering',
      title: 'Full stack cases.',
      description:
        'Beyond websites, I build products: APIs, queues, integrations, and tests. These projects show how I approach engineering.',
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
      number: '05 — Stack',
      title: 'Everyday tools.',
      description: 'TypeScript end to end, with the most stable tools in the ecosystem.',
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
      number: '06 — About',
      title: 'A designer’s eye, an engineer’s mind.',
    },
    experience: {
      number: '07 — Experience',
      title: 'Professional experience.',
    },
    education: {
      number: '08 — Education',
      title: 'Always learning.',
      educationTitle: 'Education',
      certificationsTitle: 'Certifications',
    },
    contact: {
      eyebrow: 'Let’s talk',
      titleLines: ['Got a project', 'in mind?'],
      text: 'Tell me what you need — a website, a landing page, or a web app. I reply within one business day with next steps.',
      email: 'Send an email',
      whatsapp: 'Message on WhatsApp',
      whatsappMessage: 'Hi Gabriel! I saw your portfolio and would like to talk about a project.',
      emailSubject: 'New project from your portfolio',
      resume: 'Download resume',
    },
    footer: {
      tagline: 'Custom websites, landing pages, and web apps.',
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
    },
    data: {
      profile: profileData.en,
      projects: projectsData.en,
      experience: experienceData.en,
      education: educationData.en,
      certifications: certificationsData.en,
      services: servicesData.en,
      websites: websitesData.en,
      process: processData.en,
    },
  },
};

export type Language = 'pt' | 'en';
export type TranslationState = typeof translations.pt;
