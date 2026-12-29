# Changelog

All notable changes to this project are documented in this file.

## Unreleased

### Added

- Project bootstrap: React 19 and Vite 8 with TypeScript (strict), React Router, TanStack Query, Tailwind CSS with shadcn/ui.
- App shell with header, sidebar navigation and light, dark and system theme switching.
- Home page showing the API health status, with loading, error and retry states.
- Generated API types from the OpenAPI contract (`npm run gen:api`).
- Vitest with Testing Library and MSW, and Playwright smoke tests.
- ESLint, Prettier, and the GitHub Actions CI workflow (quality, e2e, docker, optional api-types).
- Multi-stage Dockerfile serving the bundle with unprivileged nginx on port 8080.
