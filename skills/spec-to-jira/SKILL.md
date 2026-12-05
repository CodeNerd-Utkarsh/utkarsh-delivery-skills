---
name: spec-to-jira
description: Create or update the Jira story for a spec: description, labels, acceptance-criteria summary and links. Read-only until the user confirms. Use when asked to sync or push a spec to Jira.
---

# Spec to Jira

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-spec-to-jira
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. Read the spec. If it has a "Source-jira: <KEY>" line, plan an update to that issue. Otherwise plan a new story.
2. Show the user exactly what will be written: project, issue type, summary, description, labels, linked Figma and API references.
3. Wait for an explicit yes.
4. Write it with the Atlassian MCP. For a new issue, add the "Source-jira" line to the spec.

## Rules
- Never write without confirmation.
- Idempotent: running twice must not create a second issue.
