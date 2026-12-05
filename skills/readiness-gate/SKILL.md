---
name: readiness-gate
description: Before breaking a story into tasks, check whether each acceptance criterion is already built in the codebase and whether the story is blocked by other work. Use when asked if a story is ready, already built, or blocked.
---

# Readiness gate

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-readiness-gate
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. Read the spec and its acceptance criteria.
2. For each AC, search the codebase for an existing implementation. Label it COVERED (fully built), PARTIAL (some of it exists, say what), or BUILD (nothing found). Cite files.
3. If the Atlassian MCP is connected, read the story's issue links. List anything it is blocked by, with status and sprint.
4. Write a short story analysis: the AC table, blockers, and a suggested starting point.

## Rules
- This is build coverage (is it implemented), not test coverage. Do not report on tests here.
- Advisory only. Never descope, close, or split tickets yourself.
