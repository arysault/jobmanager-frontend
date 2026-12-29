---
name: feature
description: Build a frontend feature end to end with planning, implementation, styling, tests and independent review.
argument-hint: "<feature description>"
---

Build this frontend feature: $ARGUMENTS

1. Run the `sync-api` steps first if the feature depends on new API endpoints.
2. Delegate to `orchestrator` and ask for the plan first. Show it to me; if it has more than 3 tasks, wait for my OK.
3. Ask `orchestrator` to execute it (`react-dev`, `ui-designer`, `devops-engineer`, then `test-engineer`, `code-reviewer`).
4. If behavior or setup changed, delegate to `docs-writer`.
5. Final summary and suggested Conventional Commit message. Do not commit.
