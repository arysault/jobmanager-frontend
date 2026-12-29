# Jobs Manager (web)

[![CI](https://github.com/arysault/jobmanager-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/arysault/jobmanager-frontend/actions/workflows/ci.yml)

React client of Jobs Manager, a job application tracker with AI-assisted resume x job matching.

The API lives in a separate repository, [`jobmanager-backend`](https://github.com/arysault/jobmanager-backend) (see the note in [Getting started](#getting-started)). This frontend only talks to it through its OpenAPI contract.

<!-- Screenshots and a demo GIF will go in docs/assets/ (directory not created yet). -->

## Status

The bootstrap is done. The app shell (header, sidebar navigation, and light, dark and system theme switching) is in place, and the current screen is a home page that shows the API health status. The Applications, Board and Matching sections are not routed yet.

## Roadmap

1. **MVP (next)**: applications list, create and edit form, detail page, Kanban board with drag and drop, and a status history timeline.
2. **AI matching**: paste a job description, score ring, matched and missing skills, summary and suggestions, loading and error states for slow LLM calls.
3. **Recommendations**: ranked list of saved applications by fit, with the reason for each.
4. **Job discovery**: daily shortlist page, "open posting" and "add to board" actions, followed companies settings. The user always applies manually; there is no auto apply.
5. **Observability**: web vitals and frontend errors sent to the backend telemetry.
6. **Kubernetes (local, for study)**: Helm chart for the nginx image.

Work proceeds one phase at a time.

## Stack

- React 19 with TypeScript 5.9 (strict mode) on Vite 8
- React Router 7 and TanStack Query 5 for routing and server state
- Tailwind CSS 4 with shadcn/ui components
- React Hook Form with Zod for forms
- dnd-kit for the Kanban board (planned)
- openapi-typescript and openapi-fetch for API types and the client
- Vitest, Testing Library and MSW for unit and component tests
- Playwright for end-to-end smoke tests
- ESLint 9 and Prettier
- Docker (unprivileged nginx) and GitHub Actions

## Getting started

Requirements: Node.js 24 (the version used in CI and the Dockerfile).

1. **Start the API first.** In the `jobmanager-backend` repository, run `docker compose up`. The API listens on `http://localhost:8000` by default.
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure the environment:** copy `.env.example` to `.env`. It sets `VITE_API_URL=http://localhost:8000`, the API that the Vite dev server proxies `/api` requests to.
4. **Start the dev server:**
   ```bash
   npm run dev
   ```
   The app is served at `http://localhost:5173`.

Only `VITE_*` variables are read by the client. Never put secrets in `.env` for this project, because everything in the bundle is public.

### API types

`src/types/api.d.ts` is generated from the API's OpenAPI document by `npm run gen:api`. Do not edit it by hand. The script picks its source in this order:

1. `API_OPENAPI_URL`, if set.
2. `../jobmanager-backend/openapi.json`, if the API repository is checked out next to this one.
3. `http://localhost:8000/openapi.json`, the default when the API is running locally.

## Scripts

| Command                | Description                                                           |
| ---------------------- | --------------------------------------------------------------------- |
| `npm run dev`          | Vite dev server on port 5173, with `/api` proxied to `VITE_API_URL`   |
| `npm run build`        | Type-check with `tsc -b`, then build the static bundle to `dist/`     |
| `npm run preview`      | Serve the built bundle locally                                        |
| `npm run lint`         | ESLint                                                                |
| `npm run format`       | Prettier, write mode                                                  |
| `npm run format:check` | Prettier, check mode                                                  |
| `npm run typecheck`    | `tsc -b --noEmit`                                                     |
| `npm test`             | Vitest (watch mode locally; use `npm test -- --run` for a single run) |
| `npm run e2e`          | Playwright end-to-end tests                                           |
| `npm run gen:api`      | Regenerate `src/types/api.d.ts` from the API OpenAPI document         |

## Testing

- **Unit and component tests** use Vitest with Testing Library, run in jsdom. Tests sit next to the code they cover (for example `src/features/health/pages/HomePage.test.tsx`). API calls are mocked with MSW; the shared handlers live in `src/test/handlers.ts`.
- **End-to-end smoke tests** use Playwright in `e2e/`, on Chromium only. The API is mocked with `page.route`, so the tests do not need a running backend. Playwright starts the dev server itself.

Install the browser once before the first run:

```bash
npx playwright install chromium
npm run e2e
```

## Project structure

```
.
├── src/
│   ├── app/                # providers, routes, layout, theme (light, dark, system)
│   ├── components/ui/      # shadcn/ui primitives
│   ├── features/
│   │   └── health/         # API status home page (api/, components/, hooks/, pages/)
│   ├── lib/                # API client, query keys, utilities
│   ├── test/               # test setup, MSW handlers
│   ├── types/api.d.ts      # generated from the API OpenAPI document
│   └── main.tsx
├── e2e/                    # Playwright smoke tests
├── docker/                 # nginx template and security headers
├── scripts/gen-api.mjs     # API types generator
├── public/                 # static assets
├── .github/workflows/      # CI
├── Dockerfile
└── package.json
```

## Docker and deployment

The Dockerfile builds the static bundle in a Node 24 stage, then serves it from `nginx-unprivileged` (non-root) on port 8080. nginx also proxies `/api/` to the API and exposes a `/healthz` endpoint.

```bash
docker build -t jobmanager-frontend .
docker run --rm -p 8080:8080 -e API_UPSTREAM=http://host.docker.internal:8000 jobmanager-frontend
```

Runtime variables:

- `API_UPSTREAM` (default `http://api:8000`): the API that `/api/` is proxied to. The default assumes the API container is reachable as `api` on the same Docker network.
- `NGINX_RESOLVER` (default `127.0.0.11`): the DNS resolver. `127.0.0.11` is Docker's embedded DNS. Override it on other platforms.

`VITE_API_URL` is only used by the Vite dev proxy. The container does not use it, and the browser calls the API through the relative `/api` path. Because everything in the bundle is public, never pass secrets as build arguments or `VITE_*` variables.

The repository does not define a hosting target. The CI Docker job builds the image but does not push it.

## CI

GitHub Actions runs `.github/workflows/ci.yml` on pushes and pull requests to `master`:

- **quality**: lint, format check, `npm audit` (production dependencies, high severity and above), typecheck, unit tests, build.
- **e2e**: Playwright smoke tests on Chromium. The report is uploaded as an artifact on failure.
- **docker**: builds the image (no push).
- **api-types** (optional): runs only when the repository variable `API_OPENAPI_URL` is set. It regenerates the API types and fails if `src/types/api.d.ts` is out of date.

## License

MIT. See [LICENSE](LICENSE).
