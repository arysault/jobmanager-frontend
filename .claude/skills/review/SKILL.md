---
name: review
description: Independent read only review of the current uncommitted frontend changes.
context: fork
agent: code-reviewer
---

Review the current uncommitted changes (`git status`, `git diff`, `git diff --staged`).
Run the quality gates and follow your review process, including the security checks.
Return one report: Verdict, Blocking, Should fix, Nits, Good, each finding with file:line and a fix.
