---
name: plan-executor
description: Implement a signed-off plan row by row on one task branch, with confirmation before each row and quality gates at the end. Use when asked to execute or implement a plan.
---

# Plan executor

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-plan-executor
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. Create or switch to a branch named after the task key.
2. Read the plan and the parent spec. Look at related plans for code to reuse.
3. Run ac-traceability-check. If ACs lack tests, run test-from-ac first.
4. For each row: show the row and its seed prompt, ask to proceed, implement, run its tests.
5. Run the quality gates: tests, lint, type-check, formatting, build, and Lighthouse for UI work.
6. Mark each completed row in the plan with AC coverage and the date. Write a short test plan for the task.

## Rules
- One row at a time, with confirmation.
- Stop and report if a gate fails. Never skip or disable a check.
- Never push or open a pull request unless asked.
