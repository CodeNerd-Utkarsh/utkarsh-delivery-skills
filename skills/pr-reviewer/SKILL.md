---
name: pr-reviewer
description: First-pass review of a pull request against its spec: acceptance criteria, security, assumptions, tests, observability, accessibility and performance. Issues only, no rewrites. Use after a PR is opened and before human review.
---

# PR reviewer

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-pr-reviewer
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. Read the diff and the linked spec.
2. Check, in order: each AC is implemented; inputs validated and authorisation enforced; hidden assumptions (time zones, nulls, ordering); tests for new branches; logging on failure paths; accessible names and keyboard support for UI; obvious performance problems (N+1 queries, unbounded lists).
3. Output a list, each item tagged (AC, SEC, ASSUME, TEST, OBS, A11Y, PERF) with file and line.

## Rules
Do not change code. Do not approve. End with a one-line verdict: ready for human review, or not yet.
