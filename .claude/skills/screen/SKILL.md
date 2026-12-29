---
name: screen
description: Build one frontend screen end to end (API hooks, components, route, styling, tests, review).
argument-hint: "<screen description>"
---

Build this screen: $ARGUMENTS

1. Confirm the needed endpoints exist in `src/types/api.d.ts`. If not, stop and list the API changes required.
2. Delegate to `react-dev` for query hooks, components, route and tests.
3. Then delegate to `ui-designer` for layout, styling and accessibility (sequential, same files).
4. Delegate to `test-engineer`, then `code-reviewer`. Blocking findings back to `react-dev` (max 2 loops).
5. Summarize and suggest a Conventional Commit message. Do not commit.
