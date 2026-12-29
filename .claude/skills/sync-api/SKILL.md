---
name: sync-api
description: Regenerate the API types from the backend OpenAPI contract and report what changed and what breaks.
allowed-tools: Bash(npm run *)
---

1. Run `npm run gen:api` (uses `API_OPENAPI_URL`, default `http://localhost:8000/openapi.json`, or `../jobmanager-backend/openapi.json`). If neither is reachable, tell me to start the API repo with `docker compose up`.
2. Show `git diff --stat src/types/api.d.ts` and summarize added, changed and removed endpoints/fields.
3. Run `npm run typecheck` and list every file broken by the change, with a proposed fix. Do not apply fixes unless I ask.
