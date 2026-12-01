# d’Verô Studio

Site institucional da d’Verô Studio — identidade visual, branding, rótulos e embalagens para marcas com propósito. Inclui blog construído com **Astro**.

## Estrutura

```
dvero-studio/
├── index.html              # Site principal (estático, único arquivo HTML)
├── assets/
│   └── images/             # Todas as imagens do site
├── blog/                   # Projeto Astro (blog)
│   ├── src/
│   │   ├── content/
│   │   │   ├── config.ts   # Config das coleções de conteúdo
│   │   │   └── blog/       # Posts em Markdown
│   │   ├── layouts/        # Layouts Astro
│   │   └── pages/          # Páginas do blog
│   ├── dist/               # Build estático do blog (gerado por `npm run blog:build`)
│   ├── astro.config.mjs
│   ├── package.json
│   └── tsconfig.json
├── vercel.json             # Configuração de deploy no Vercel
├── package.json            # Scripts (inclui blog:dev, blog:build)
└── README.md
```

## Rodar localmente

### Site principal
```bash
npm install        # na primeira vez
npm run dev        # servidor na porta 3000
```
Acesse: http://localhost:3000

### Blog (Astro)
```bash
npm run blog:dev   # servidor do Astro na porta 4321
```
Acesse: http://localhost:4321/blog

## Deploy no Vercel

### Opção 1: Via CLI do Vercel

```bash
npm i -g vercel
vercel
# Siga as perguntas interativas e confirme o deploy
```

### Opção 2: Via GitHub

1. Faça push deste repositório para o GitHub
2. Acesse https://vercel.com e clique em "Add New Project"
3. Importe o repositório
4. O projeto configura o build para gerar o site e o blog em `dist/`
5. Clique em "Deploy"

O site ficará disponível em `https://dvero-studio.vercel.app` e o blog em `https://dvero-studio.vercel.app/blog`.

Para validar o build localmente, execute `npm run build`. O comando gera a pasta `dist/` com o site principal e o blog pronto para deploy.

## Adicionar um novo post ao blog

Crie um arquivo em `blog/src/content/blog/seu-post.md`:

```markdown
---
title: 'Título do Post'
description: 'Resumo curto do post.'
date: 2026-11-30
author: Verônica Liriel
tags: ['branding', 'design']
image: /assets/images/sua-imagem.jpg
---

Conteúdo do post em Markdown...
```

Depois gere o build:
```bash
npm run blog:build
```

O build gera arquivos estáticos em `blog/dist/`, prontos para servir.

## Notas importantes

- O site principal (`index.html`) é estático puro (HTML + CSS + JS em um único arquivo). Não há backend.
- O blog é um projeto Astro separado em `blog/`, com build estático em `blog/dist/`.
- O `vercel.json` roteia `/blog/*` para `blog/dist/*`.
- O formulário de briefing usa `mailto:` (abre o e-mail do visitante, nenhum dado enviado automaticamente).
- O calendário de agendamento é um iframe do Google Agenda.