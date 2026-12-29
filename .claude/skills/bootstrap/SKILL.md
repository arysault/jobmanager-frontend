---
name: bootstrap
description: Scaffold the Jobs Manager Web repo (Vite React TS, Tailwind, shadcn/ui, Router, Query, generated API types, tests, Docker, CI, README).
disable-model-invocation: true
---

Scaffold this repo following `CLAUDE.md`. Never delete or overwrite `CLAUDE.md`, `.claude/`, `.gitignore` or `LICENSE` (extend `.gitignore` if needed).

1. Run `git init` if this is not a git repo yet.
2. Create the Vite app (`react-ts` template) in a temp folder and move its files here, so existing files are kept.
3. Delegate to `orchestrator` with this plan:
   - `react-dev`: Tailwind + shadcn/ui init, React Router with lazy pages, TanStack Query provider, `lib/api-client.ts`, `lib/query-keys.ts`, openapi-typescript with `npm run gen:api`, a home page that calls `GET /api/v1/health` and shows the status, ESLint + Prettier, `typecheck` script, Vitest + Testing Library + MSW setup with one test, Playwright with one smoke test, Vite proxy for `/api`.
   - `ui-designer`: base layout (header, sidebar, content), theme tokens, light/dark toggle.
   - `devops-engineer`: Dockerfile (nginx), `.dockerignore`, GitHub Actions CI.
   - `test-engineer`, then `code-reviewer`.
   - `docs-writer`: README.
4. Verify with `/check`.
5. Suggest the first commit `chore: bootstrap web` and the GitHub repo name `jobmanager-frontend`.
