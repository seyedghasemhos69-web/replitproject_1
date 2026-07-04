# @workspace/atlas-web

Frontend web application for Project Atlas, built with React + Vite. See the
repository root [`README.md`](../../README.md) and [`replit.md`](../../replit.md)
for the full project overview.

## Structure

```text
src/
  app/          # Routing, providers, and app-shell composition (see app/README.md)
  pages/        # Route-level page components
  components/   # Shared, reusable UI components (components/ui = shadcn primitives)
  features/     # Vertical, self-contained feature modules (see features/README.md)
  services/     # Data-access layer — wraps API calls / generated hooks (see services/README.md)
  lib/          # Thin wrappers/configuration around third-party libraries
  hooks/        # Shared custom React hooks
  types/        # Shared, cross-cutting TypeScript types
  utils/        # Small, pure, dependency-free helper functions
  config/       # App configuration, including validated env var access (config/env.ts)
```

## Commands

```bash
pnpm --filter @workspace/atlas-web run dev        # start the dev server
pnpm --filter @workspace/atlas-web run typecheck  # typecheck this package
pnpm --filter @workspace/atlas-web run build      # production build
```

## Environment variables

Copy `.env.example` to `.env.local` for local overrides. Only variables
prefixed with `VITE_` are exposed to browser code. Variables are validated
centrally in `src/config/env.ts` — add new variables to both files together.

## Status

This package currently contains only the engineering scaffold — no product
pages, authentication, or business logic have been built yet. See the
`TODO(...)` comments throughout `src/` for the architecture decisions that
are intentionally deferred until product requirements are defined.
