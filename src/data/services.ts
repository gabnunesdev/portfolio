import type { Service } from '../types';

interface ServicesData {
  pt: Service[];
  en: Service[];
}

/**
 * `priceFrom` é opcional: preencha (ex.: 'R$ 3.000') para mostrar "a partir de" no card.
 * Deixe vazio para exibir "sob consulta".
 */
export const servicesData: ServicesData = {
  pt: [
    {
      id: 'landing',
      icon: 'landing',
      title: 'Landing pages de alta conversão',
      description:
        'Páginas para lançamentos, campanhas e captação de leads. Design sob medida, copy orientada a conversão e carregamento abaixo de 2 segundos.',
      idealFor: 'Lançamentos, infoprodutos, campanhas de tráfego pago',
      deliverables: [
        'Design exclusivo (nada de template)',
        'Copy e estrutura pensadas para conversão',
        'Pixel, Analytics e eventos configurados',
        'Integração com WhatsApp, CRM ou e-mail',
      ],
      priceFrom: '',
    },
    {
      id: 'institutional',
      icon: 'institutional',
      title: 'Sites institucionais premium',
      description:
        'Presença digital à altura da sua marca: site multipáginas, rápido, bem posicionado no Google e fácil de atualizar sem depender de dev.',
      idealFor: 'Empresas, clínicas, escritórios, estúdios e marcas pessoais',
      deliverables: [
        'Até 6 páginas com design sob medida',
        'SEO técnico e performance (Core Web Vitals)',
        'Painel para editar textos, fotos e posts',
        'Domínio, hospedagem e e-mail configurados',
      ],
      priceFrom: '',
      highlight: true,
    },
    {
      id: 'system',
      icon: 'system',
      title: 'Sistemas web e SaaS sob medida',
      description:
        'Quando o site precisa virar produto: área logada, painel administrativo, agendamentos, pagamentos e integrações — com a mesma engenharia que uso em SaaS em produção.',
      idealFor: 'Negócios que precisam automatizar processos ou lançar um produto digital',
      deliverables: [
        'Front-end e back-end em TypeScript',
        'Autenticação, permissões e banco de dados',
        'Integrações (WhatsApp, pagamentos, APIs)',
        'Testes automatizados e deploy contínuo',
      ],
      priceFrom: '',
    },
  ],
  en: [
    {
      id: 'landing',
      icon: 'landing',
      title: 'High-converting landing pages',
      description:
        'Pages for launches, campaigns, and lead capture. Custom design, conversion-focused copy, and load times under 2 seconds.',
      idealFor: 'Launches, digital products, paid-traffic campaigns',
      deliverables: [
        'Custom design (no templates)',
        'Copy and structure built for conversion',
        'Pixel, Analytics, and events set up',
        'WhatsApp, CRM, or email integration',
      ],
      priceFrom: '',
    },
    {
      id: 'institutional',
      icon: 'institutional',
      title: 'Premium business websites',
      description:
        'A web presence that matches your brand: a fast, multi-page site that ranks on Google and that you can update without a developer.',
      idealFor: 'Companies, clinics, firms, studios, and personal brands',
      deliverables: [
        'Up to 6 custom-designed pages',
        'Technical SEO and performance (Core Web Vitals)',
        'CMS to edit copy, photos, and posts',
        'Domain, hosting, and email set up',
      ],
      priceFrom: '',
      highlight: true,
    },
    {
      id: 'system',
      icon: 'system',
      title: 'Custom web apps and SaaS',
      description:
        'When the site needs to become a product: logged-in areas, admin dashboards, scheduling, payments, and integrations — built with the same engineering I use on a SaaS in production.',
      idealFor: 'Businesses that need to automate processes or launch a digital product',
      deliverables: [
        'TypeScript front end and back end',
        'Auth, permissions, and database',
        'Integrations (WhatsApp, payments, APIs)',
        'Automated tests and continuous deploy',
      ],
      priceFrom: '',
    },
  ],
};
