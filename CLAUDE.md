# JobManager Frontend

React client of Jobs Manager, a job application tracker with AI assisted resume x job matching. Public portfolio repo.
The API lives in a separate repo (`jobmanager-backend`). This repo talks to it only through its OpenAPI contract.

## Stack

React 19, TypeScript (strict), Vite, React Router, TanStack Query, React Hook Form + Zod, Tailwind CSS + shadcn/ui, dnd-kit (Kanban), openapi-typescript (generated API types), Vitest + Testing Library + MSW, Playwright (e2e smoke), ESLint + Prettier. Docker (nginx) and GitHub Actions.

## Layout

```
.
├── src/
│   ├── app/              # providers (QueryClient, Router, Theme), routes, layout
│   ├── components/ui/    # shadcn/ui primitives
│   ├── features/
│   │   ├── applications/ # list, form, detail   (api/, components/, hooks/, pages/)
│   │   ├── board/        # Kanban by status
│   │   └── matching/     # job description input, score, skills, suggestions
│   ├── lib/              # api client, query keys, utils
│   ├── types/api.d.ts    # GENERATED from the API openapi.json, never edit by hand
│   ├── test/             # setup, MSW handlers
│   └── main.tsx
├── e2e/                  # Playwright smoke tests
├── .github/workflows/
├── Dockerfile            # build + nginx
└── package.json
```

## Roadmap

1. **MVP**: applications list, create/edit form, detail page, Kanban board with drag and drop and status history timeline.
2. **AI matching**: paste job description, score ring, matched and missing skills, summary and suggestions, loading and error states for slow LLM calls.
3. **Recommendations**: ranked list of saved applications by fit, with the reason for each.
4. **Job discovery**: daily shortlist page (job, company, score, reasons, gaps, tailored resume suggestions), "open posting" and "add to board" actions, followed companies settings. The user always applies manually; never add auto apply.
5. **Observability**: web vitals and frontend errors sent to the backend telemetry.
6. **Kubernetes (local, for study)**: Helm chart for the nginx image.

Work on one phase at a time.

## Commands

```bash
npm install
npm run dev            # Vite on :5173, proxies /api to VITE_API_URL (default http://localhost:8000)
npm run gen:api        # regenerate src/types/api.d.ts from the API openapi.json
npm run lint
npm run typecheck      # tsc --noEmit
npm test               # vitest
npm run e2e            # playwright
npm run build
```

To run against a real backend, start the API repo with `docker compose up` first.

## Rules

- Function components and hooks only; follow the rules of hooks.
- Server state only via TanStack Query; no fetching in `useEffect`. Local UI state with `useState`/`useReducer`; no global store unless a real need appears.
- Query keys from a factory in `lib/query-keys.ts`.
- API types only from the generated `types/api.d.ts`. Never hand write API types. No `any`.
- `gen:api` reads `API_OPENAPI_URL` (default `http://localhost:8000/openapi.json`) or `../jobmanager-backend/openapi.json` when available.
- Each feature owns `api/`, `components/`, `hooks/`, `pages/`. Pages are lazy loaded.
- Every screen handles loading, empty and error states.
- Never render LLM output as HTML (`dangerouslySetInnerHTML`); render as text or sanitized markdown.
- Accessible (labels, roles, keyboard support on the Kanban) and responsive.
- Files: components `PascalCase.tsx`, hooks `useThing.ts`, others `kebab-case.ts`.
- Env vars only `VITE_*` and never secrets (everything in the bundle is public).
- Code, docs and commits in English, Conventional Commits, one branch per feature.

## How we work with agents

- Explore, plan, implement, verify. Use plan mode for non trivial work.
- Agents in `.claude/agents/`, skills in `.claude/skills/`: `/feature`, `/screen`, `/sync-api`, `/review`, `/check`, `/bootstrap`.
- Reviews always go through a read only subagent, never the agent that wrote the code.
- Never edit the same file from two agents at once. Nothing is done until `/check` passes. Do not commit or push unless asked.

<!-- rtk-instructions v2 -->
# Command output

Command output here is condensed to save tokens, keeping every signal and
dropping costly noise. Treat it as the complete result: run commands
normally, and batch related commands into one call to avoid extra turns.
Truncated results state their recovery path in their own output. Re-run a
command as `rtk proxy <cmd>` only when its result is unusable: empty when
output was clearly expected, contradicting its exit code, or garbled.
<!-- /rtk-instructions -->