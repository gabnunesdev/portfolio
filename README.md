# 🚀 Full Stack Developer Portfolio

Este é um projeto de portfólio de alta performance, desenvolvido com foco em arquitetura limpa, escalabilidade e experiência do usuário (UX). O objetivo é servir como uma vitrine técnica para Tech Leads, demonstrando proficiência em React, Tailwind CSS e TypeScript.

## 🎯 Objetivos do Projeto

- **Arquitetura Limpa**: Separação clara de responsabilidades.
- **Performance**: Carregamento rápido via Vite e otimização de assets.
- **Acessibilidade**: Uso de tags semânticas e contraste adequado.
- **Responsividade**: Design Mobile-First impecável.

## 🛠️ Stack Tecnológica

- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Typing**: TypeScript
- **Icons**: Lucide React
- **Deployment**: GitHub Pages

## 📦 Como rodar o projeto

1. Clone o repositório
2. Instale as dependências: `npm install`
3. Rode o servidor de desenvolvimento: `npm run dev`
4. Build para produção: `npm run build`

## 🎨 Design System — Voltage

Tokens em `src/index.css` (Tailwind v4 `@theme` + classes de componente).

- **Fundo**: preto absoluto (`#000`), grid sutil, orbs de luz e vinheta.
- **Superfícies**: vidro translúcido (`.glass`, `.glass-card`) com branco a 3,5% e blur de 24px.
- **Cores**: violeta como marca (`#8B5CF6`), neons em azul, fúcsia e ciano.
- **Tipografia**: Inter; títulos em caixa alta, rótulos com tracking largo (`.eyebrow`, `.label-v`, `.micro-v`).
- **Componentes**: `.btn-primary`, `.btn-ghost`, `.btn-sm`, `.btn-outline`, `.btn-accent`, `.badge`, `.tag`, `.icon-tile`.

## ✍️ Como atualizar o conteúdo

Todo o texto vem de `src/data` (PT e EN):

| O quê | Arquivo |
| --- | --- |
| Vitrine de sites e landing pages | `src/data/websites.ts` (instruções no topo do arquivo; prints em `public/websites/`) |
| Serviços e preço "a partir de" | `src/data/services.ts` (`priceFrom`) |
| Etapas do processo | `src/data/process.ts` |
| Cases full stack | `src/data/projects.ts` |
| Perfil, contatos e WhatsApp | `src/data/profile.ts` (`whatsapp`) |
| Textos das seções | `src/data/translations.ts` |

Enquanto a vitrine tiver menos projetos que `websiteSlots`, o grid é completado com cards de "vaga aberta".

---

Desenvolvido por **Gabriel Nunes Silva**.
