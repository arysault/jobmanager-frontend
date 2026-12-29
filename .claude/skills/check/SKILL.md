---
name: check
description: Run all frontend quality gates (lint, typecheck, tests, build) and report pass/fail.
allowed-tools: Bash(npm run *), Bash(npm test *)
---

Run `npm run lint`, `npm run typecheck`, `npm test -- --run` and `npm run build`.
Report a compact pass/fail table. For failures show the relevant lines and propose fixes without applying them.
