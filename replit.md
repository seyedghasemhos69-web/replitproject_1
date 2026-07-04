# Project Atlas

Engineering foundation for a long-term, production-grade AI-powered
healthcare platform. Product requirements, healthcare workflows, database
entities, and UI pages are not yet designed — this repo currently contains
only the engineering scaffold future modules will build on top of.

## Run & Operate

- `pnpm --filter @workspace/atlas-web run dev` — run the frontend web app
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm run lint` / `pnpm run lint:fix` — lint the whole workspace
- `pnpm run format` / `pnpm run format:check` — format the whole workspace with Prettier
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string (only once a database is actually provisioned; none exists yet)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite (`artifacts/atlas-web`)
- API: Express 5 (`artifacts/api-server`)
- DB: PostgreSQL + Drizzle ORM (schema not yet defined)
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle) for the API server; Vite static build for the frontend
- Code quality: ESLint (flat config) + Prettier + EditorConfig, shared across the whole workspace

## Where things live

- `artifacts/atlas-web/src/` — frontend app, organized by responsibility:
  `app/` (routing & providers), `pages/` (route components), `components/`
  (shared UI, including the `components/ui` shadcn primitives), `features/`
  (vertical feature modules — empty until real features exist), `services/`
  (data-access layer), `lib/` (thin third-party wrappers), `hooks/` (shared
  hooks), `types/` (shared types), `utils/` (pure helpers), `config/` (app
  config, incl. validated env access in `config/env.ts`).
- `artifacts/api-server/src/` — Express app, routes in `src/routes/`.
- `lib/api-spec/openapi.yaml` — source of truth for all API contracts.
- `lib/db/src/schema/` — Drizzle schema definitions (currently empty).
- See the root `README.md` for the full repository layout diagram.

## Architecture decisions

- Folder structure is intentionally over-scaffolded relative to current
  code: `features/`, `services/`, `types/`, `config/` exist as empty/stub
  directories with `README.md`/TODO markers so future feature work has an
  obvious home without needing a restructuring pass.
- No authentication, database schema, business logic, or AI/chatbot
  functionality has been implemented yet — these are explicitly deferred
  until product requirements exist. Do not assume or scaffold them ahead of
  design decisions; see the TODO comments in `src/config`, `src/features`,
  `src/services`, `src/types`, and `lib/db/src/schema` for the exact
  decision points left open.
- Code quality tooling (ESLint flat config, Prettier, EditorConfig) is
  configured once at the workspace root and applies to every artifact/lib,
  rather than duplicated per package.

## Product

Not yet defined. No hospital pages, patient/provider workflows, or
healthcare-specific business logic exist in this codebase — they will be
added once product requirements are designed.

## User preferences

- This is a foundation-only phase: do not add features, healthcare
  workflows, database entities, auth, AI/chatbot functionality, or business
  logic until explicitly requested. Leave TODO comments at real architecture
  decision points instead of guessing.

## Gotchas

- `artifacts/atlas-web/.env.example` documents client env vars; only
  `VITE_`-prefixed variables are exposed to browser code by Vite. Add new
  vars to both `.env.example` and `src/config/env.ts`'s schema together.
- No database is provisioned yet — `lib/db/src/schema/index.ts` is
  intentionally empty. Do not add tables speculatively.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- See the root `README.md` for the full repository layout and folder-by-folder purpose
