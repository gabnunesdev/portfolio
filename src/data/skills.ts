import type { Skill, SkillCategory } from '../types';

export const skillCategoryOrder: SkillCategory[] = [
  'languages',
  'frontend',
  'backend',
  'database',
  'devops',
  'previous',
];

export const skills: Skill[] = [
  { name: 'TypeScript', category: 'languages' },
  { name: 'JavaScript (ES6+)', category: 'languages' },

  { name: 'React', category: 'frontend' },
  { name: 'Next.js', category: 'frontend' },
  { name: 'Tailwind CSS', category: 'frontend' },
  { name: 'shadcn/ui', category: 'frontend' },
  { name: 'TanStack Form', category: 'frontend' },
  { name: 'Zod', category: 'frontend' },
  { name: 'Vite', category: 'frontend' },

  { name: 'Node.js', category: 'backend' },
  { name: 'NestJS', category: 'backend' },
  { name: 'Express.js', category: 'backend' },
  { name: 'Prisma', category: 'backend' },
  { name: 'BullMQ', category: 'backend' },
  { name: 'Redis', category: 'backend' },
  { name: 'REST APIs', category: 'backend' },
  { name: 'JWT / NextAuth', category: 'backend' },

  { name: 'PostgreSQL', category: 'database' },

  { name: 'Git & GitHub', category: 'devops' },
  { name: 'Docker', category: 'devops' },
  { name: 'Turborepo / monorepo', category: 'devops' },
  { name: 'GitHub Actions', category: 'devops' },
  { name: 'Vercel', category: 'devops' },
  { name: 'Render', category: 'devops' },
  { name: 'Jest', category: 'devops' },

  { name: 'Python', category: 'previous' },
  { name: 'MongoDB', category: 'previous' },
  { name: 'Sequelize', category: 'previous' },
];
