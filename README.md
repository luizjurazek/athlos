# Athlos

App pessoal de hábitos e metas: objetivos diários com check, metas de prazo maior alimentadas por eles e um
módulo de academia (fichas, treinos e evolução de carga). Interface em pt-BR, desenhada primeiro para o celular.

## Stack

Next.js 16 (App Router, Cache Components), React 19, TypeScript, Supabase (auth e Postgres com RLS) e CSS Modules.

## Rodando localmente

Precisa de Node 20+ e Docker (para o Supabase local).

```bash
npm install
npx supabase start
npm run dev
```

O app abre em http://localhost:3000. O `.env.development.local` precisa de `NEXT_PUBLIC_SUPABASE_URL` e
`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` do Supabase local.

## Validação

```bash
npm test          # regras de negócio (node:test)
npx tsc --noEmit
npm run lint
npm run build
```

## Banco e deploy

As migrations ficam em `supabase/migrations/` e são aplicadas à mão, antes de publicar o código que depende delas:

```bash
npx supabase db push --remote
```

## Convenções

As instruções do projeto estão em [`AGENTS.md`](AGENTS.md) e em `.claude/rules/`.
