---
name: plan-decomposer
description: Break a ready spec into tasks of four hours or less, each with files, tests, dependencies, rollback and a seed prompt. Use when asked to plan, decompose, or break down a spec.
---

# Plan decomposer

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-plan-decomposer
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. Confirm the spec exists and has acceptance criteria. If not, stop and suggest spec-author.
2. Read the relevant code so file paths are real.
3. Produce a table with one row per task: id, task, files, tests (which AC and which level: unit, integration, e2e), depends on, estimate (max 4h), rollback note.
4. Under the table, write a seed prompt per task: a short instruction an agent could execute.
5. Save to docs/plans/<spec-slug>.md.

## Rules
- Any task over four hours must be split.
- Every AC must be covered by at least one task's tests.
- Put shared contracts and types first so other tasks can run in parallel.
