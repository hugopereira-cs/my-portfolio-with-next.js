# Portfolio - Hugo Pereira

## Context
Portfólio pessoal de Hugo Pereira (Desenvolvedor Full Stack), construído com Next.js (App Router) com abordagem **mobile-first** e estruturado em 4 páginas principais: **Home** (`/`), **Projetos** (`/projects`), **Sobre** (`/about`) e **Contato** (`/contact`).

Todo o conteúdo editável do portfólio (perfil, disponibilidade, modalidades de trabalho, localização, projetos, tecnologias, formação, cursos, idiomas e canais de contato) é armazenado localmente em arquivos JSON (`src/data/`) e consumido por meio de uma camada de acesso tipada (`src/lib/data/index.ts`), facilitando atualizações sem necessidade de alterar componentes.

O design system de referência está documentado no canvas do Doop (`-gRy7Y3RTJ`), seguindo direção editorial técnica e humana, tema claro padrão com modo escuro alternável, tipografia com `Source Serif 4`, `Geist` e `Geist Mono`, e paleta mineral/grafite com acento azul cobalto.

## Technologies
- Next.js 16 (App Router, `cacheComponents`, `partialPrefetching`)
- React 19
- TypeScript (strict mode)
- Tailwind CSS v4 (`@tailwindcss/turbopack` e `tailwind-merge`)
- Lucide React e React Icons (Ícones)
- Vercel Analytics (`@vercel/analytics`)
- Biome (Formatação, Linter e organização de imports)
- npm (Gerenciador de pacotes — Node.js 24 no CI)
- Vitest + Testing Library + jsdom (Testes Unitários e de Componentes)
- Playwright (Testes E2E)

## Code Guideline

- Constantes sempre em caixa alta, no padrão `SCREAMING_SNAKE_CASE`
- Componentes React utilizam `PascalCase` no nome do componente e no arquivo `.tsx` (ex.: `ProjectCard.tsx`, `TechnologyFilter.tsx`, `ThemeToggle.tsx`)
- Arquivos utilitários, módulos de dados e arquivos de configuração utilizam `kebab-case` (ex.: `site-url.ts`, `profile.json`, `projects.json`, `technologies.json`); rotas do App Router seguem as convenções oficiais do Next.js (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`)
- Utilizar extensão `.tsx` para arquivos que contenham JSX e `.ts` para os demais arquivos TypeScript (`.test.ts` / `.test.tsx` para testes unitários e `.spec.ts` para testes E2E em `e2e/`)
- Estrutura simples, organizada e baseada em componentes reutilizáveis, separando rotas (`src/app`), componentes por responsabilidade (`src/components/layout`, `src/components/ui`, `src/components/projects`, `src/components/about`, `src/components/contact`), dados (`src/data`), camada de acesso (`src/lib/data`), utilitários (`src/lib`) e tipagens (`src/types`)
- Preferir **Server Components** por padrão no App Router e usar `"use client"` apenas quando houver interatividade de navegador (estado, eventos, navegação client-side, clipboard ou manipulação de tema)
- Evitar complexidade desnecessária e dependências que não sejam essenciais
- Preferir props tipadas e componentes funcionais
- Manter a interface **mobile-first**, acessível (HTML semântico, atributos `aria-*`, foco visível, contraste adequado) e responsiva, com suporte consistente aos temas claro e escuro via tokens CSS em `src/app/globals.css`
- Manter todo conteúdo textual editável do portfólio nos arquivos JSON em `src/data/` — evitar hardcode de informações pessoais, projetos, formação ou contatos dentro de componentes JSX

## Guardrails

- Sempre use **npm** como gerenciador de pacotes
- Sempre utilize **TypeScript** no código da aplicação (sem erros em `npm run typecheck`)
- Sempre utilize **Next.js** para executar e gerar o build da aplicação, respeitando as APIs e convenções do Next.js 16 (consultar `node_modules/next/dist/docs/` quando necessário, especialmente para `cacheComponents: true` e `searchParams` assíncronos)
- Sempre utilize **Tailwind CSS v4** e os tokens semânticos definidos em `src/app/globals.css` para a estilização dos componentes
- Sempre valide formatação e lint com **Biome** (`npm run check` / `npm run lint`)
- Sempre preserve a arquitetura orientada a dados em `src/data/*.json` + `src/lib/data/index.ts` + `src/types/index.ts`
- Manter a estrutura atual de 4 páginas (`/`, `/projects`, `/about`, `/contact`) e o banner ilustrado (`/images/banner.png`) na Home
- Não deixar chaves, senhas, tokens ou configurações sensíveis hardcoded; utilizar `.env.local` quando necessário (`.env*` já está no `.gitignore`)
- Variáveis de ambiente expostas ao navegador no Next.js devem utilizar o prefixo `NEXT_PUBLIC_` (ex.: `NEXT_PUBLIC_SITE_URL`)
- Não utilizar valores sensíveis em variáveis `NEXT_PUBLIC_`, pois elas ficam disponíveis no navegador
- O projeto deve iniciar localmente com os scripts definidos no `package.json` (`dev`, `build`, `start`, `lint`, `check`, `typecheck`, `test`, `test:e2e`)
- Antes de finalizar qualquer alteração ou abrir PR, garantir que todos os checks de qualidade passem: `npm run lint`, `npm run typecheck`, `npm run test` e `npm run test:e2e`
- **Fluxo Git**: nunca fazer commits ou `git push` diretamente em `main`; sempre trabalhar em uma branch descritiva (`feat/...`, `fix/...`, `chore/...`) e abrir um Pull Request no GitHub para revisão
