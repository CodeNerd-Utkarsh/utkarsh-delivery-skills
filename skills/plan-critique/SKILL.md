---
name: plan-critique
description: Review a plan before sign-off and return a ranked list of issues. Use when asked to critique or review a plan, or whether it is executable.
---

# Plan critique

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-plan-critique
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Check
- Tasks over four hours, or vague ones ("handle edge cases").
- Missing or circular dependencies.
- Acceptance criteria with no covering test.
- File paths that do not exist and are not marked as new.
- Missing rollback for risky changes (migrations, config, auth).

## Output
A ranked list (Blocker, Major, Minor), each citing the task id. If the plan is fine, say so.

## Rules
Do not rewrite the plan.
