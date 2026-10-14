import type { Experience } from '../types';

interface ExperienceData {
  pt: Experience[];
  en: Experience[];
}

export const experienceData: ExperienceData = {
  pt: [
    {
      company: 'Interato',
      role: 'Software Engineer',
      period: 'Mai. 2026 – Atual',
      description:
        'Desenvolvimento full stack de um SaaS multi-tenant para clínicas de terapia ocupacional: agenda, prontuário eletrônico, lembretes e relatórios.',
      highlights: [
        'Filas com BullMQ e Redis para jobs assíncronos (notificações e processamento em segundo plano)',
        'Integração com WhatsApp para lembretes de sessão',
        'Form builder para avaliações e registros clínicos',
        'Geração de BPA em PDF',
        'Testes de integração no CI (GitHub Actions)',
        'Desenvolvimento assistido por IA com quality gates (specs, lint, typecheck e testes antes do merge)',
      ],
    },
    {
      company: 'Gabriel Nunes Dev',
      role: 'Desenvolvedor Autônomo',
      period: '2025 – Mai. 2026',
      description:
        'Produtos próprios e freelas full stack, do desenho da API ao deploy. Destaque para o ConectaFUT (gestão de rachas e conexão entre jogadores, organizadores e arenas) e para o desafio técnico que resultou na contratação pela Interato.',
      highlights: [
        'APIs Node.js com TypeScript, PostgreSQL e Prisma',
        'Front-end em React/Next.js e app em React Native (Expo)',
        'Autenticação JWT, deploy em Vercel e Render',
      ],
    },
    {
      company: 'Trajetória anterior: Design Gráfico',
      role: 'Designer Gráfico (GS Impressão Digital e freelancer)',
      period: '2020 – 2025',
      description:
        'Quatro anos em design gráfico e produção visual: GS Impressão Digital (2020–2024) e atuação autônoma até 2025. Diagramação, identidade visual e interfaces para lançamentos digitais — base que hoje uso para construir produtos que as pessoas conseguem usar.',
    },
  ],
  en: [
    {
      company: 'Interato',
      role: 'Software Engineer',
      period: 'May 2026 – Present',
      description:
        'Full-stack development of a multi-tenant SaaS for occupational therapy clinics: scheduling, electronic health records, reminders, and reports.',
      highlights: [
        'Background jobs with BullMQ and Redis (notifications and async processing)',
        'WhatsApp integration for session reminders',
        'Form builder for clinical assessments and records',
        'BPA report generation as PDF',
        'Integration tests in CI (GitHub Actions)',
        'AI-assisted development with quality gates (specs, lint, typecheck, and tests before merge)',
      ],
    },
    {
      company: 'Gabriel Nunes Dev',
      role: 'Independent Software Developer',
      period: '2025 – May 2026',
      description:
        'Own products and full-stack freelance work, from API design to deploy. Highlights include ConectaFUT (match logistics for amateur soccer) and the technical challenge that led to the Interato offer.',
      highlights: [
        'Node.js APIs with TypeScript, PostgreSQL, and Prisma',
        'React/Next.js front-end and React Native (Expo) app',
        'JWT auth, deploys on Vercel and Render',
      ],
    },
    {
      company: 'Earlier path: Graphic Design',
      role: 'Graphic Designer (GS Digital Printing and freelance)',
      period: '2020 – 2025',
      description:
        'Four years in graphic design and visual production: GS Digital Printing (2020–2024) and freelance work through 2025. Layout, brand identity, and interfaces for digital launches — the foundation I now use to build products people can actually use.',
    },
  ],
};
