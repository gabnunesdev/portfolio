import type { Project } from '../types';

interface ProjectsData {
  pt: Project[];
  en: Project[];
}

export const projectsData: ProjectsData = {
  pt: [
    {
      title: 'Interato',
      featured: true,
      confidential: true,
      badge: 'Produto em produção · código privado',
      problem:
        'Clínicas de terapia ocupacional gerenciam agenda, prontuário e comunicação com famílias em ferramentas dispersas.',
      description:
        'Atuo no produto de ponta a ponta num monorepo TypeScript: Next.js no front, NestJS no back, PostgreSQL e filas BullMQ/Redis. Três desafios técnicos do dia a dia estão abaixo.',
      demoUrl: 'https://interato.com.br',
      technologies: [
        'Next.js',
        'NestJS',
        'PostgreSQL',
        'Prisma',
        'Redis',
        'BullMQ',
        'WhatsApp',
        'Docker',
        'Turborepo',
        'GitHub Actions',
      ],
      architecture: [
        'Next.js',
        'NestJS',
        'PostgreSQL',
        'Redis / BullMQ',
        'WhatsApp',
      ],
      challenges: [
        {
          title: 'Filas e WhatsApp',
          text: 'Lembretes de sessão não podem travar a API. Jobs no BullMQ/Redis disparam a integração com WhatsApp e isolam falhas de provedor do request HTTP.',
        },
        {
          title: 'Form builder e BPA em PDF',
          text: 'Avaliações clínicas variam por protocolo. Um form builder persiste esquemas versionados; o BPA é gerado em PDF a partir desses dados, sem hardcode por clínica.',
        },
        {
          title: 'Testes no CI e IA com quality gates',
          text: 'Regras de negócio cobertas por testes de integração no GitHub Actions. Agentes de IA aceleram a implementação; lint, typecheck e testes bloqueiam o merge.',
        },
      ],
    },
    {
      title: 'Softpet',
      badge: 'Desafio técnico da Interato. Aprovado e contratado.',
      problem:
        'O processo seletivo pedia um dashboard de pets e tutores com auth, CRUD, busca e paginação — em prazo de desafio Jr.',
      description:
        'Entreguei um app Next.js 15 (App Router) com Server Actions, Prisma e PostgreSQL no Neon. Auth via JWT em cookie HTTP-only, busca na URL e paginação no servidor (16 itens). Foi o desafio que me levou à vaga.',
      repoUrl: 'https://github.com/gabnunesdev/desafio-jr',
      demoUrl: 'https://soft-pet.vercel.app/',
      technologies: [
        'Next.js',
        'TypeScript',
        'PostgreSQL',
        'Prisma',
        'Neon',
        'Zod',
        'Tailwind CSS',
        'shadcn/ui',
        'Vitest',
        'Vercel',
      ],
    },
    {
      title: 'ConectaFUT',
      problem:
        'Organizar racha é caótico: times desequilibrados, placar perdido e fila de quem joga em seguida.',
      description:
        'A versão web (antes FutmaisApp) é o Gerenciador de Racha em produção: sorteio por habilidade, cronômetro com crash recovery via timestamp no Supabase e ranking em SQL views. Em paralelo, API Node.js/Prisma (jogadores, organizadores e arenas) e app React Native.',
      repoUrl: 'https://github.com/gabnunesdev/futmais-app',
      demoUrl: 'https://futmais-app.vercel.app/login',
      technologies: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Supabase',
        'PostgreSQL',
        'Node.js',
        'Prisma',
        'React Native',
        'Vercel',
        'Render',
      ],
    },
    {
      title: 'API Restaurante',
      problem:
        'Um restaurante fictício precisa registrar mesas, produtos e pedidos com validação de entrada.',
      description:
        'API REST em TypeScript com Express, Knex e SQLite. Rotas e controllers separados, validação com Zod e collection no Insomnia. Projeto público de back-end — base para evoluir com NestJS, PostgreSQL, fila e testes.',
      repoUrl: 'https://github.com/gabnunesdev/api-restaurante',
      technologies: ['Node.js', 'TypeScript', 'Express', 'Knex', 'SQLite', 'Zod'],
    },
  ],
  en: [
    {
      title: 'Interato',
      featured: true,
      confidential: true,
      badge: 'Production product · private source',
      problem:
        'Occupational therapy clinics split scheduling, records, and family communication across disconnected tools.',
      description:
        'I work on the product end to end in a TypeScript monorepo: Next.js on the front, NestJS on the back, PostgreSQL, and BullMQ/Redis queues. Three day-to-day technical challenges are below.',
      demoUrl: 'https://interato.com.br',
      technologies: [
        'Next.js',
        'NestJS',
        'PostgreSQL',
        'Prisma',
        'Redis',
        'BullMQ',
        'WhatsApp',
        'Docker',
        'Turborepo',
        'GitHub Actions',
      ],
      architecture: [
        'Next.js',
        'NestJS',
        'PostgreSQL',
        'Redis / BullMQ',
        'WhatsApp',
      ],
      challenges: [
        {
          title: 'Queues and WhatsApp',
          text: 'Session reminders must not block the API. BullMQ/Redis jobs fire the WhatsApp integration and isolate provider failures from the HTTP request.',
        },
        {
          title: 'Form builder and BPA PDFs',
          text: 'Clinical assessments differ by protocol. A form builder stores versioned schemas; BPA reports are generated as PDFs from that data, without per-clinic hardcoding.',
        },
        {
          title: 'CI tests and AI with quality gates',
          text: 'Business rules are covered by integration tests on GitHub Actions. AI agents speed up implementation; lint, typecheck, and tests still block the merge.',
        },
      ],
    },
    {
      title: 'Softpet',
      badge: 'Interato hiring challenge. Offer received and accepted.',
      problem:
        'The hiring process asked for a pets-and-owners dashboard with auth, CRUD, search, and pagination — on a junior-challenge deadline.',
      description:
        'I shipped a Next.js 15 (App Router) app with Server Actions, Prisma, and PostgreSQL on Neon. JWT in an HTTP-only cookie, URL-based search, and server-side pagination (16 items). This is the challenge that got me hired.',
      repoUrl: 'https://github.com/gabnunesdev/desafio-jr',
      demoUrl: 'https://soft-pet.vercel.app/',
      technologies: [
        'Next.js',
        'TypeScript',
        'PostgreSQL',
        'Prisma',
        'Neon',
        'Zod',
        'Tailwind CSS',
        'shadcn/ui',
        'Vitest',
        'Vercel',
      ],
    },
    {
      title: 'ConectaFUT',
      problem:
        'Organizing amateur matches is chaotic: unbalanced teams, lost scores, and no clear queue for who plays next.',
      description:
        'The live web app (formerly FutmaisApp) is the match manager in production: skill-based draws, a crash-recovery timer via Supabase timestamps, and rankings on SQL views. In parallel, a Node.js/Prisma API (players, organizers, arenas) and a React Native app.',
      repoUrl: 'https://github.com/gabnunesdev/futmais-app',
      demoUrl: 'https://futmais-app.vercel.app/login',
      technologies: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Supabase',
        'PostgreSQL',
        'Node.js',
        'Prisma',
        'React Native',
        'Vercel',
        'Render',
      ],
    },
    {
      title: 'Restaurant API',
      problem:
        'A fictional restaurant needs to record tables, products, and orders with input validation.',
      description:
        'REST API in TypeScript with Express, Knex, and SQLite. Split routes and controllers, Zod validation, and an Insomnia collection. Public back-end sample — a base to evolve with NestJS, PostgreSQL, a queue, and tests.',
      repoUrl: 'https://github.com/gabnunesdev/api-restaurante',
      technologies: ['Node.js', 'TypeScript', 'Express', 'Knex', 'SQLite', 'Zod'],
    },
  ],
};
