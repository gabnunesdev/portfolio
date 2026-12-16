import type { ProcessStep } from '../types';

interface ProcessData {
  pt: ProcessStep[];
  en: ProcessStep[];
}

export const processData: ProcessData = {
  pt: [
    {
      title: 'Diagnóstico',
      description:
        'Uma conversa para entender o negócio, o público e a meta da página. Saio dela com escopo, prazo e proposta fechados.',
      duration: '1–2 dias',
    },
    {
      title: 'Design',
      description:
        'Estrutura, copy e layout no Figma. Você aprova cada tela antes de qualquer linha de código.',
      duration: '3–7 dias',
    },
    {
      title: 'Desenvolvimento',
      description:
        'Código limpo, responsivo e rápido, com SEO técnico, analytics e integrações. Você acompanha num link de prévia.',
      duration: '5–15 dias',
    },
    {
      title: 'Lançamento e suporte',
      description:
        'Publicação no seu domínio, testes finais e 30 dias de suporte para ajustes. Depois, manutenção mensal opcional.',
      duration: '30 dias de suporte',
    },
  ],
  en: [
    {
      title: 'Discovery',
      description:
        'A call to understand the business, the audience, and the page goal. It ends with a closed scope, timeline, and proposal.',
      duration: '1–2 days',
    },
    {
      title: 'Design',
      description:
        'Structure, copy, and layout in Figma. You approve every screen before a single line of code.',
      duration: '3–7 days',
    },
    {
      title: 'Development',
      description:
        'Clean, responsive, fast code with technical SEO, analytics, and integrations. You follow along on a preview link.',
      duration: '5–15 days',
    },
    {
      title: 'Launch and support',
      description:
        'Go-live on your domain, final checks, and 30 days of support for tweaks. Optional monthly maintenance after that.',
      duration: '30 days of support',
    },
  ],
};
