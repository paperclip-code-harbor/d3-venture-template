# Venture Template

## Stack
Next.js 15 (App Router) + TypeScript + Drizzle ORM + Neon PostgreSQL + Tailwind CSS 4 + Pino logging

## Commands
- `pnpm dev` — start dev server
- `pnpm build` — production build
- `pnpm test` — run unit tests (vitest)
- `pnpm lint` — lint (eslint)
- `pnpm typecheck` — type-check (tsc --noEmit)
- `pnpm db:generate` — generate migration from schema changes
- `pnpm db:migrate` — apply migrations
- `pnpm db:studio` — open Drizzle Studio

## Architecture
- `src/app/` — Next.js App Router pages and API routes
- `src/server/db/` — database client and Drizzle schema
- `src/components/` — React components
- `src/lib/` — shared utilities (logger, etc.)
- `src/types/` — shared TypeScript types
- `drizzle/` — SQL migration files
- `tests/` — unit and e2e tests

## Conventions
- Server components by default; `'use client'` only when needed
- Validate inputs with Zod at API boundaries
- Structured JSON logging via Pino — never log PII
- All secrets via environment variables (see .env.example)
- Database: Neon PostgreSQL (EU region, `eu-central-1`)
- Hosting: Vercel
- Commit messages: imperative mood, under 72 chars
