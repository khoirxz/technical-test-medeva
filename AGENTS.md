# AGENTS.md

## Monorepo structure

npm workspaces monorepo. Always run `npm install` from **root** — never from subdirectories.

```
shared/    → @medeva/shared  (types/interfaces, consumed by both backend & frontend)
backend/   → @medeva/backend (Express API, NodeNext modules)
frontend/  → @medeva/frontend (React + Vite, ESM bundler mode)
```

**Build order matters:** `shared` must be built before `backend` or `frontend` can type-check against it. Workspace ordering in root `package.json` reflects this (`shared` listed first).

## Commands

| What | Command | From |
|------|---------|------|
| Install all | `npm install` | root |
| Dev everything | `npm run dev` | root |
| Dev backend only | `npm run dev:backend` | root |
| Dev frontend only | `npm run dev:frontend` | root |
| Build all | `npm run build` | root |
| Build shared (required first) | `npm run build -w @medeva/shared` | root |
| Type-check backend | `npx tsc --noEmit` | backend/ |
| Type-check frontend | `npx tsc -b` | frontend/ |
| Lint frontend | `npm run lint` | frontend/ |
| Build frontend | `npx vite build` | frontend/ |

## TypeScript gotchas

- **Backend** uses `NodeNext` module resolution (from `tsconfig.base.json`). Use `import`/`export` syntax — no `require()`. File extensions in imports are not needed with NodeNext.
- **Frontend** uses `bundler` module resolution with `verbatimModuleSyntax: true`. Use `import type` for type-only imports or the build will fail.
- **shared** extends `tsconfig.base.json` (NodeNext). Backend also extends `tsconfig.base.json`. Frontend has its own tsconfig chain (app + node project references) and does **not** extend the base — don't try to unify them.
- shared must be `npm run build`'d before backend/frontend can resolve `@medeva/shared` types. If you see "Cannot find module @medeva/shared", build shared first.

## API proxy

Frontend dev server proxies `/api/*` to `http://localhost:3000`, stripping the `/api` prefix. Frontend should call `/api/health` which becomes backend `GET /health`. Both dev servers must be running for full-stack development.

## Environment

Backend requires `.env` (gitignored) with:
- `PORT` — default 3000
- `JWT_SECRET` — required for auth endpoints

Copy `backend/.env.example` to `backend/.env` and fill in `JWT_SECRET`.

## Project conventions

- Backend folder structure: `src/routes/`, `src/controllers/`, `src/services/`, `src/middlewares/` — follow this layering.
- Frontend folder structure: `src/components/`, `src/hooks/`, `src/services/`, `src/utils/`, `src/pages/` — place files accordingly.
- Shared types go in `shared/src/types.ts` and are re-exported from `shared/src/index.ts`. Add new interfaces there, not in backend/frontend locally.
- Tailwind CSS v4 — configured via `@tailwindcss/vite` plugin, no `tailwind.config.js`. CSS entry is `@import "tailwindcss"` in `src/index.css`.
- Express 5 is used — be aware of async middleware and router differences from Express 4.
- Database: better-sqlite3 (synchronous SQLite). DB files (`*.db`, `*.sqlite`) are gitignored.

## Remaining work

See `technical_test_todo.md` for the full checklist. Key incomplete items:
- Database schema, seeders, and fixtures (section 2)
- Auth & RBAC endpoints + middleware (section 3)
- Frontend pages, components, and routing (section 4)
- Yup validation schemas (section 5)
- Responsive layout (section 6)
