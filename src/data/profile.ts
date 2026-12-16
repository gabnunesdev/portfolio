import type { Profile } from '../types';
import { publicUrl } from '../lib/publicUrl';

interface ProfileData {
  pt: Profile;
  en: Profile;
}

const resumeUrl = publicUrl('curriculo-gabriel-nunes.pdf');
const email = 'gabrielnunesdev@outlook.com';
// Preencha com DDI + DDD + número (só dígitos) para ativar o botão de WhatsApp.
const whatsapp = '';

const commonSocials = [
  {
    platform: 'LinkedIn',
    url: 'https://www.linkedin.com/in/gabrielnunes-dev/',
    icon: 'Linkedin',
  },
  {
    platform: 'GitHub',
    url: 'https://github.com/gabnunesdev',
    icon: 'Github',
  },
  {
    platform: 'Email',
    url: `mailto:${email}`,
    icon: 'Mail',
  },
];

export const profileData: ProfileData = {
  pt: {
    name: 'Gabriel Nunes Silva',
    role: 'Desenvolvedor Full Stack',
    summary:
      'Construo produtos SaaS de ponta a ponta. Hoje, uma plataforma multi-tenant para clínicas de terapia: agenda, prontuário eletrônico, lembretes por WhatsApp e relatórios.',
    about: [
      'Sou desenvolvedor Full Stack com background de 4+ anos em design gráfico. Trabalho com TypeScript de ponta a ponta: Next.js e React no front, NestJS e Node.js no back, PostgreSQL com Prisma, filas com BullMQ/Redis e deploy com Docker e CI.',
      'No dia a dia, escrevo specs antes de implementar, cubro regras de negócio com testes de integração e uso agentes de IA com quality gates para entregar rápido sem perder qualidade. O olhar de designer me ajuda a construir interfaces que as pessoas realmente conseguem usar.',
    ],
    facts: [
      { value: '4+ anos', label: 'em design gráfico antes do código' },
      { value: 'Interato', label: 'Software Engineer em SaaS multi-tenant' },
      { value: 'TypeScript', label: 'do front ao back, com testes no CI' },
      { value: 'Softpet', label: 'desafio técnico que virou contratação' },
    ],
    current: {
      heading: 'Atualmente',
      role: 'Software Engineer',
      company: 'Interato',
      period: 'Mai. 2026 – hoje',
      items: [
        'Filas com BullMQ e Redis',
        'Lembretes por WhatsApp',
        'Form builder e BPA em PDF',
        'Testes de integração no CI',
      ],
    },
    stack: ['TypeScript', 'Next.js', 'NestJS', 'PostgreSQL'],
    resumeUrl,
    location: 'Caruaru, PE',
    email,
    whatsapp,
    socials: commonSocials,
  },
  en: {
    name: 'Gabriel Nunes Silva',
    role: 'Full Stack Developer',
    summary:
      'I build SaaS products end to end. Today, a multi-tenant platform for therapy clinics: scheduling, electronic health records, WhatsApp reminders, and reports.',
    about: [
      'I am a Full Stack developer with 4+ years of graphic design background. I work with TypeScript end to end: Next.js and React on the front, NestJS and Node.js on the back, PostgreSQL with Prisma, queues with BullMQ/Redis, and Docker plus CI for deploy.',
      'Day to day I write specs before implementing, cover business rules with integration tests, and use AI agents with quality gates to ship fast without dropping quality. A designer’s eye helps me build interfaces people can actually use.',
    ],
    facts: [
      { value: '4+ years', label: 'in graphic design before code' },
      { value: 'Interato', label: 'Software Engineer on a multi-tenant SaaS' },
      { value: 'TypeScript', label: 'front to back, with CI tests' },
      { value: 'Softpet', label: 'hiring challenge that became the job' },
    ],
    current: {
      heading: 'Currently',
      role: 'Software Engineer',
      company: 'Interato',
      period: 'May 2026 – present',
      items: [
        'BullMQ and Redis queues',
        'WhatsApp reminders',
        'Form builder and BPA PDFs',
        'Integration tests in CI',
      ],
    },
    stack: ['TypeScript', 'Next.js', 'NestJS', 'PostgreSQL'],
    resumeUrl,
    location: 'Caruaru, PE, Brazil',
    email,
    whatsapp,
    socials: commonSocials,
  },
};
