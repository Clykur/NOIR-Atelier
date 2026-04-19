# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

### NOIR Atelier (`artifacts/noir-atelier`)
- **Type:** React + Vite frontend-only web app
- **Preview path:** `/`
- **Description:** Luxury premium streetwear e-commerce site
- **Pages:** Home (landing), Shop (with filters), Product Detail, About, 404
- **Features:** Cart drawer with context, framer-motion animations, Space Grotesk font, muted gold accent system
- **Tech:** React, Vite, Tailwind CSS, Framer Motion, Wouter routing
- **Data:** Fully static — 8 hardcoded products

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
