"""Gera public/curriculo-gabriel-nunes.pdf (uma página A4, texto selecionável, ATS-friendly).

Uso:
    python3 -m venv .venv-resume && .venv-resume/bin/pip install fpdf2
    .venv-resume/bin/python scripts/generate-resume.py

Mantenha o conteúdo alinhado com src/data/*.ts.
"""
from pathlib import Path

from fpdf import FPDF

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "curriculo-gabriel-nunes.pdf"

FONT = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"
FONT_BOLD = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"

BLUE = (37, 99, 235)
DARK = (17, 24, 39)
GRAY = (55, 65, 81)
LIGHT = (107, 114, 128)

PORTFOLIO = "https://gabnunesdev.github.io/portfolio/"
LINKEDIN = "https://www.linkedin.com/in/gabrielnunes-dev/"
GITHUB = "https://github.com/gabnunesdev"
EMAIL = "mailto:gabrielnunesdev@outlook.com"


class Resume(FPDF):
    @property
    def content_width(self):
        return self.w - self.l_margin - self.r_margin

    def contact_line(self, items):
        self.set_font("Sans", size=9)
        for index, (text, url) in enumerate(items):
            if index:
                self.set_text_color(*LIGHT)
                sep = "  |  "
                self.cell(self.get_string_width(sep), 5, sep)
            self.set_text_color(*BLUE if url else GRAY)
            self.cell(self.get_string_width(text) + 0.5, 5, text, link=url or "")
        self.ln(6)

    def section(self, title):
        self.ln(2.8)
        self.set_font("Sans", "B", 10.5)
        self.set_text_color(*BLUE)
        self.cell(0, 5.5, title.upper(), new_x="LMARGIN", new_y="NEXT")
        self.set_draw_color(*BLUE)
        self.set_line_width(0.3)
        y = self.get_y() + 0.4
        self.line(self.l_margin, y, self.w - self.r_margin, y)
        self.ln(2.2)

    def entry(self, title, right="", subtitle=""):
        self.set_font("Sans", "B", 10.5)
        self.set_text_color(*DARK)
        self.cell(self.content_width * 0.68, 5.2, title)
        self.set_font("Sans", size=9)
        self.set_text_color(*LIGHT)
        self.cell(0, 5.2, right, align="R", new_x="LMARGIN", new_y="NEXT")
        if subtitle:
            self.set_font("Sans", size=9.5)
            self.set_text_color(*BLUE)
            self.cell(0, 4.8, subtitle, new_x="LMARGIN", new_y="NEXT")

    def para(self, text, gap=1.2):
        self.set_font("Sans", size=9.5)
        self.set_text_color(*GRAY)
        self.multi_cell(0, 4.3, text, align="L", new_x="LMARGIN", new_y="NEXT")
        self.ln(gap)

    def bullets(self, items, gap=1.5):
        self.set_font("Sans", size=9.5)
        self.set_text_color(*GRAY)
        for item in items:
            self.set_x(self.l_margin + 1)
            self.cell(4, 4.3, "•")
            self.multi_cell(
                self.content_width - 5, 4.3, item, align="L", new_x="LMARGIN", new_y="NEXT"
            )
        self.ln(gap)

    def labeled(self, label, text):
        self.set_font("Sans", "B", 9.5)
        self.set_text_color(*DARK)
        label_w = 34
        self.cell(label_w, 4.3, label)
        self.set_font("Sans", size=9.5)
        self.set_text_color(*GRAY)
        self.multi_cell(
            self.content_width - label_w, 4.3, text, align="L", new_x="LMARGIN", new_y="NEXT"
        )
        self.ln(0.6)

    def link_line(self, text, url):
        self.set_font("Sans", size=9)
        self.set_text_color(*BLUE)
        self.cell(self.get_string_width(text) + 0.5, 4.5, text, link=url, new_x="LMARGIN", new_y="NEXT")


pdf = Resume(format="A4")
pdf.set_title("Gabriel Nunes Silva - Desenvolvedor Full Stack")
pdf.set_author("Gabriel Nunes Silva")
pdf.set_auto_page_break(auto=False)
pdf.add_font("Sans", "", FONT)
pdf.add_font("Sans", "B", FONT_BOLD)
pdf.set_margins(17, 12, 17)
pdf.add_page()

# Cabeçalho
pdf.set_font("Sans", "B", 23)
pdf.set_text_color(*DARK)
pdf.cell(0, 10, "Gabriel Nunes Silva", new_x="LMARGIN", new_y="NEXT")
pdf.set_font("Sans", "B", 12)
pdf.set_text_color(*BLUE)
pdf.cell(0, 6.5, "Desenvolvedor Full Stack", new_x="LMARGIN", new_y="NEXT")
pdf.ln(0.5)
pdf.contact_line(
    [
        ("Caruaru, PE", None),
        ("gabrielnunesdev@outlook.com", EMAIL),
        ("linkedin.com/in/gabrielnunes-dev", LINKEDIN),
        ("github.com/gabnunesdev", GITHUB),
    ]
)
pdf.link_line("Portfólio: gabnunesdev.github.io/portfolio", PORTFOLIO)

# Resumo
pdf.section("Resumo")
pdf.para(
    "Desenvolvedor Full Stack com 4+ anos de background em design gráfico. Construo produtos SaaS de ponta a ponta em "
    "TypeScript: Next.js e React, NestJS e Node.js, PostgreSQL com Prisma, filas com BullMQ/Redis e deploy com Docker e CI. "
    "Escrevo specs antes de implementar e cubro regras de negócio com testes de integração; uso agentes de IA com quality "
    "gates para entregar rápido sem perder qualidade."
)

# Tecnologias
pdf.section("Tecnologias")
pdf.labeled("Linguagens", "TypeScript, JavaScript (ES6+)")
pdf.labeled("Frontend", "React, Next.js, Tailwind CSS, shadcn/ui, TanStack Form, Zod, Vite")
pdf.labeled("Backend e dados", "Node.js, NestJS, Express, Prisma, PostgreSQL, BullMQ, Redis, REST APIs, JWT / NextAuth")
pdf.labeled("DevOps", "Docker, Turborepo (monorepo), GitHub Actions, Jest, Vercel, Render")
pdf.labeled("Já trabalhei com", "Python, MongoDB, Sequelize")

# Experiência
pdf.section("Experiência")
pdf.entry("Interato", "Mai. 2026 – Atual", "Software Engineer")
pdf.para(
    "SaaS multi-tenant para clínicas de terapia ocupacional: agenda, prontuário eletrônico, lembretes e relatórios.",
    gap=0.8,
)
pdf.bullets(
    [
        "Filas com BullMQ e Redis para jobs assíncronos (notificações e processamento em segundo plano).",
        "Integração com WhatsApp para lembretes de sessão.",
        "Form builder para avaliações e registros clínicos; geração de BPA em PDF.",
        "Testes de integração no CI (GitHub Actions) e desenvolvimento assistido por IA com quality gates.",
    ]
)

pdf.entry("Gabriel Nunes Dev", "2025 – Mai. 2026", "Desenvolvedor Autônomo")
pdf.para(
    "Produtos próprios e freelas full stack, da API ao deploy. Inclui o desafio técnico que resultou na contratação pela Interato.",
    gap=0.8,
)
pdf.bullets(
    [
        "APIs Node.js com TypeScript, PostgreSQL e Prisma; front-end em React/Next.js e app em React Native.",
        "Autenticação JWT e deploy em Vercel e Render.",
    ]
)

pdf.entry("Trajetória anterior: Design Gráfico", "2020 – 2025", "Designer gráfico (GS Impressão Digital e freelancer)")
pdf.para(
    "Diagramação, identidade visual e interfaces para lançamentos digitais. Base que hoje uso para construir interfaces que as pessoas conseguem usar."
)

# Projetos
pdf.section("Projetos")
pdf.entry("Softpet", "Desafio técnico da Interato: aprovado e contratado")
pdf.para(
    "Dashboard de pets com Next.js 15 (App Router), Server Actions, Prisma e PostgreSQL (Neon). JWT em cookie HTTP-only, "
    "busca na URL e paginação no servidor. Demo: soft-pet.vercel.app",
    gap=1.8,
)
pdf.entry("ConectaFUT", "")
pdf.para(
    "Gerenciador de racha em React, TypeScript e Supabase: sorteio por habilidade, cronômetro com crash recovery "
    "e ranking em SQL views. Demo: futmais-app.vercel.app",
    gap=1.2,
)

# Formação
pdf.section("Formação e certificações")
pdf.entry("UniFatecie: Análise e Desenvolvimento de Sistemas", "Mar. 2025 – Atual")
pdf.entry("Rocketseat: Formação Full Stack", "Out. 2024 – Out. 2025")
pdf.entry("Origamid: UX/UI Design", "2025 – Atual")
pdf.ln(1)
pdf.para(
    "Certificações: Formação Full Stack (Rocketseat, Out/2025); Introdução ao Node.js (Rocketseat, Out/2025); "
    "AWS Cloud Quest: Cloud Practitioner (AWS, Fev/2026).",
    gap=0,
)

if pdf.page_no() != 1 or pdf.get_y() > pdf.h - 10:
    raise SystemExit(f"Conteúdo não cabe em uma página (y={pdf.get_y():.1f}, páginas={pdf.page_no()})")

pdf.output(str(OUT))
print(f"wrote {OUT} (final y={pdf.get_y():.1f} / {pdf.h:.1f})")
