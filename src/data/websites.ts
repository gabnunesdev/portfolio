import type { WebsiteCategory, WebsiteProject } from '../types';

interface WebsitesData {
  pt: WebsiteProject[];
  en: WebsiteProject[];
}

/**
 * Vitrine "Sites & Landing Pages".
 *
 * Para publicar um projeto novo:
 * 1. Salve um print do site em /public/websites (ex.: cliente-x.webp, 1600×1000, proporção 16:10).
 * 2. Adicione um objeto em `pt` e em `en`, seguindo o exemplo abaixo.
 *
 *   {
 *     title: 'Clínica Sorriso',
 *     client: 'Odontologia · Recife',
 *     category: 'institutional',
 *     description: 'Site institucional com agendamento por WhatsApp e blog.',
 *     image: 'websites/clinica-sorriso.webp',
 *     url: 'https://clinicasorriso.com.br',
 *     year: '2026',
 *     results: [
 *       { value: '0,9s', label: 'carregamento' },
 *       { value: '+42%', label: 'contatos/mês' },
 *     ],
 *     technologies: ['Next.js', 'Tailwind CSS', 'Sanity'],
 *   },
 *
 * Enquanto houver menos projetos que `websiteSlots`, a seção completa o grid
 * com cards de "vaga aberta" chamando para contato.
 */
export const websiteSlots = 3;

/** Categorias usadas pelos cards de vaga aberta, na ordem em que aparecem. */
export const websiteSlotCategories: WebsiteCategory[] = ['landing', 'institutional', 'ecommerce'];

export const websitesData: WebsitesData = {
  pt: [],
  en: [],
};
