---
name: plan-to-jira
description: Create one Jira sub-task per plan row under the parent story. Read-only until the user confirms which rows and which parent. Use when asked to sync plan tasks to Jira.
---

# Plan to Jira

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-plan-to-jira
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. Read the plan and find the parent story key (from the spec's Source-jira line, or ask).
2. Fetch existing sub-tasks. Mark plan rows already synced and skip them.
3. Show the user the rows to create, with summary, estimate and description.
4. Wait for an explicit yes, then create them and write each new key back into the plan table.

## Rules
- Never write without confirmation.
- Skip already-synced rows unless the user explicitly asks to recreate them.
