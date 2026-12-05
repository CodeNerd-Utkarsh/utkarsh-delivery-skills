---
name: test-estimation
description: Estimate the testing effort for a set of stories from their acceptance criteria. Use when asked how much QA effort a sprint or release needs.
---

# Test estimation

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-test-estimation
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. For each story, read the spec and count acceptance criteria.
2. Classify each AC: new automated test, update existing test, manual exploratory, or none (covered).
3. Apply the team's hours per type (ask once if not in CLAUDE.md; default 1h, 0.5h, 1.5h, 0h).
4. Add regression time for touched areas.
5. Output a table per story and a total, with assumptions listed.

## Rules
Show assumptions. Never present an estimate as a commitment.
