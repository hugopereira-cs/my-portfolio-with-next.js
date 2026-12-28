# 💼 Portfólio de Hugo Pereira

Portfólio pessoal criado para apresentar meu perfil, conhecimentos e projetos em desenvolvimento web. O site é escrito em português, segue uma abordagem **mobile-first** com estética editorial técnica e utiliza arquivos JSON locais como fonte única de dados.

🔗 **Link do site:** [https://hugopereira.dev.br/](https://hugopereira.dev.br/)

## ✨ O que você encontra no site

- **Início (`/`):** banner ilustrado em destaque, hero com status de disponibilidade, localização e CTAs, 3 projetos selecionados em destaque, resumo da stack principal (controlado via `featured: true` em `technologies.json`) e convite direto para contato.
- **Projetos (`/projects`):** filtro imediato por chips clicáveis com contagem por tecnologia sincronizado na URL (ex.: `/projects?tech=typescript`), cards numerados com resumo, lista de funcionalidades, tags com ícones e links diretos para a aplicação e código-fonte.
- **Sobre (`/about`):** layout vertical editorial (sem abas) reunindo foto e apresentação pessoal, stack técnica completa agrupada por categoria com ícones oficiais (incluindo Antigravity em Ferramentas), graduação e cursos complementares com carga horária total calculada automaticamente, idiomas e próximo passo / experiência profissional.
- **Contato (`/contact`):** card em destaque de e-mail com botão de copiar para a área de transferência e atalho para abrir o cliente de e-mail, card de disponibilidade e localização com fuso horário e links diretos para LinkedIn e GitHub (sem formulário de envio).
- **Tema claro e escuro:** tema claro padrão com alternância manual persistida no navegador e suporte automático à preferência de tema do sistema.
- **SEO completo:** metadados por página, Open Graph, cartões do X/Twitter (`summary_large_image`), URLs canônicas, dados estruturados JSON-LD (`Person` + `WebSite`), `sitemap.xml` e `robots.txt`.

Todo o conteúdo vem de arquivos JSON do projeto e é lido no servidor por meio de uma camada de acesso tipada. Não há API externa ou banco de dados para carregar as informações do portfólio.

## 🧰 Tecnologias utilizadas

| Tecnologia                         | Uso neste projeto                                                                                                                                                                    |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Next.js 16 (App Router)**        | Framework da aplicação com `cacheComponents`, `partialPrefetching`, otimização de imagens com `next/image` (AVIF/WebP), `inlineCss` experimental, metadados, `sitemap.xml` e `robots.txt`. |
| **React 19**                       | Biblioteca usada para construir Server Components e os componentes interativos no cliente, como navegação móvel, alternância de tema, filtro por chips e botão de copiar e-mail.      |
| **TypeScript 5**                   | Tipagem estática em modo `strict` para perfil, projetos, tecnologias, idiomas, formação e helpers de SEO.                                                                            |
| **Tailwind CSS 4**                 | Estilização utilitária baseada em tokens semânticos de cor, superfície e tipografia definidos em `src/app/globals.css`.                                                              |
| **`@tailwindcss/turbopack`**       | Integra o processamento de CSS do Tailwind ao Turbopack configurado no Next.js.                                                                                                      |
| **`tailwind-merge`**               | Mescla classes Tailwind sem conflitos nos componentes reutilizáveis de interface.                                                                                                    |
| **Fontes locais (`next/font/local`)** | Carregamento local das fontes **Source Serif 4** (títulos editoriais), **Geist** (texto) e **Geist Mono** (metadados, tags e números tabulares) em `src/app/fonts/`.             |
| **`lucide-react` e `react-icons`** | Fornecem os ícones da interface e os logos oficiais das tecnologias exibidos na Home, em Projetos e na página Sobre.                                                                 |
| **`@vercel/analytics`**            | Coleta métricas de acesso em produção na Vercel (carregado apenas quando `VERCEL=1`).                                                                                                |
| **Biome 2**                        | Executa formatação, linter e organização automática de imports em `src/`.                                                                                                            |
| **Vitest 4**                       | Executa os testes unitários dos getters de dados, helpers de SEO e componentes React.                                                                                                |
| **Testing Library**                | Renderiza componentes para testes com `jsdom` e simula interações reais do usuário via `user-event`.                                                                                 |
| **Playwright**                     | Executa testes E2E no Chromium contra o build de produção da aplicação.                                                                                                              |
| **GitHub Actions**                 | Executa lint, typecheck, testes unitários e testes E2E em Node.js 24 a cada push ou pull request para `main`.                                                                        |

## 🚀 Executar localmente

O GitHub Actions usa **Node.js 24**; utilize essa versão para manter o ambiente local alinhado à CI e às dependências de teste.

1. Clone o repositório e entre na pasta do projeto:

   ```bash
   git clone https://github.com/hugopereira-cs/my-portfolio-with-next.js.git
   cd my-portfolio-with-next.js
   ```

2. Instale as dependências:

   ```bash
   npm ci
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Acesse [http://localhost:3000](http://localhost:3000).

## 🧪 Testes

### Testes unitários e de componentes — Vitest

Execute todos os testes uma vez:

```bash
npm test
```

Para executar em modo de observação durante o desenvolvimento:

```bash
npm run test:watch
```

Os testes Vitest cobrem:

- **Dados locais (`src/lib/data/index.test.ts`):** getters de perfil, tecnologias (`skills` e `featured`), agrupamento de competências por categoria, contagem de projetos por tecnologia, cálculo automático de carga horária de cursos, ordenação de projetos e composição completa do portfólio.
- **SEO (`src/lib/seo.test.ts`):** geração de metadados por página (título, descrição, canonical, Open Graph e Twitter Card), dados estruturados JSON-LD (`Person` + `WebSite`) e sanitização segura contra injeção de tags.
- **Cabeçalho e menu mobile (`src/components/layout/Header.test.tsx`):** assinatura editorial, links de navegação, indicação de rota ativa (`aria-current="page"`) e abertura/fechamento do menu móvel (botão, tecla `Escape` e clique em link).
- **Filtro de tecnologia por chips (`src/components/projects/TechnologyFilter.test.tsx`):** renderização dos chips com contagem e `aria-pressed`, navegação imediata com atualização de query string e limpeza de filtro.
- **Botão de copiar e-mail (`src/components/contact/CopyEmailButton.test.tsx`):** cópia via Clipboard API, feedback visual/acessível (`role="status"`) e retorno ao estado inicial.
- **Ícones e badges técnicos (`src/components/ui/TechIcon.test.tsx`):** cobertura de ícones dedicados para todas as tecnologias de `technologies.json` (incluindo Antigravity), fallback seguro, `SkillItem` e `TechTag`.

### Testes de ponta a ponta — Playwright

Instale o Chromium do Playwright uma vez:

```bash
npx playwright install chromium
```

Execute os testes E2E:

```bash
npm run test:e2e
```

O Playwright gera o build de produção, inicia a aplicação localmente na porta `3100` e valida no Chromium o fluxo real do filtro de projetos: filtragem por chip de tecnologia com atualização da URL, limpeza do filtro voltando para `/projects` e estado vazio com ação de recuperação para tecnologias sem projetos.

## ✅ Verificações e build

```bash
npm run check      # Verifica lint, formatação e organização de imports com Biome
npm run lint       # Lint com Biome
npm run typecheck  # Verificação de tipos com TypeScript
npm run test       # Testes unitários e de componentes com Vitest
npm run build      # Build de produção do Next.js
npm run test:e2e   # Testes E2E com Playwright
```

Outros comandos úteis:

```bash
npm run format     # Formata os arquivos em src/
npm run check:fix  # Corrige lint e formatação automaticamente com Biome
```

## 🗂️ Onde ficam os dados

Todo conteúdo editável do portfólio fica em `src/data/`:

- **`profile.json`:** nome, cargo, slogan, apresentação, localização, status de disponibilidade, `availabilityDetail` (`headline`, `workModesSummary`, `description`, `timezone`), `nextStep` (`title`, `description`), `photos` (`hero`, `about`, `banner`), idiomas, graduação, cursos complementares, experiência profissional e `contacts` (cada canal com `type`, `name`, `handle`, `url` e `description`).
- **`projects.json`:** projetos, imagens de capa, resumo, descrição, funcionalidades, links (`github` e `live`), destaque (`featured`), ordem (`order`) e slugs das tecnologias utilizadas.
- **`technologies.json`:** slug, nome, categoria (`language`, `frontend`, `backend`, `database`, `tools`), `showInSkills` (exibição na stack completa da página Sobre) e `featured` (controla quais tecnologias aparecem no resumo da stack principal na Home).

Os tipos ficam em `src/types/index.ts`, e a leitura/normalização dos JSONs é centralizada em `src/lib/data/index.ts` (que resolve slugs de tecnologia para objetos completos, agrupa competências por categoria, calcula contagens de projetos por tecnologia, soma a carga horária dos cursos e ordena os projetos).

As imagens estáticas ficam em `public/images/` (incluindo `/images/banner.png`, `/images/aboutSection.png` e as capas em `public/images/projects/`).

## ⚙️ Variável de ambiente

`NEXT_PUBLIC_SITE_URL` é opcional. Ela define a URL base usada nos metadados sociais (Open Graph, Twitter, canonicals), JSON-LD, `sitemap.xml` e `robots.txt`. Quando não definida, o projeto usa `VERCEL_PROJECT_PRODUCTION_URL` ou `VERCEL_URL` na Vercel; fora desse ambiente, usa `http://localhost:3000`.

## 📁 Organização principal

```text
src/
├── app/
│   ├── fonts/       # Fontes locais (Source Serif 4, Geist, Geist Mono)
│   ├── about/       # Página Sobre e estado de carregamento
│   ├── contact/     # Página Contato e estado de carregamento
│   ├── projects/    # Página Projetos e estado de carregamento
│   ├── layout.tsx   # Layout raiz, fontes, metadados globais e JSON-LD
│   ├── page.tsx     # Página inicial (Home)
│   ├── robots.ts    # Geração de robots.txt
│   └── sitemap.ts   # Geração de sitemap.xml
├── components/
│   ├── about/       # CourseRow e SkillItem
│   ├── contact/     # ContactCard e CopyEmailButton
│   ├── layout/      # Header, Footer e ThemeToggle
│   ├── projects/    # ProjectCard, TechnologyFilter e ProjectsSkeleton
│   └── ui/          # Button, HeroSection, PageContainer, SectionHeading, Skeleton, StatusBadge, TechIcon e TechTag
├── data/            # Dados locais em JSON (profile, projects, technologies)
├── lib/
│   ├── data/        # Camada de acesso tipada aos dados JSON e testes
│   ├── seo.ts       # Helper compartilhado de metadados por página e JSON-LD
│   └── site-url.ts  # Resolução da URL base do site
└── types/           # Tipos TypeScript centrais
e2e/                 # Testes de ponta a ponta com Playwright
GEMINI.md            # Diretrizes de arquitetura, estilo e guardrails do projeto
```
