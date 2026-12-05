---
name: qa-capacity-planner
description: Compare estimated testing effort with the QA people actually available in a sprint. Use when asked whether QA has capacity for a sprint.
---

# QA capacity planner

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-qa-capacity-planner
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. Take the effort from test-estimation (or ask for it).
2. Ask for availability: people, days in sprint, leave, and focus factor (default 0.7).
3. Compute available hours and the gap.
4. If over capacity, suggest which stories to move, starting with the lowest priority, and what that frees up.

## Output
A short table: needed, available, gap, and the suggested cuts.
