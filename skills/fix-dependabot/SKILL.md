---
name: fix-dependabot
description: Triage Dependabot alerts: group them by root package, propose the smallest safe upgrade, apply it, run tests and open one PR per group. At most three groups per run; never auto-merges. Use when asked to fix Dependabot or security alerts.
---

# Fix Dependabot

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-fix-dependabot
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. Fetch open alerts with the GitHub MCP or gh.
2. Group alerts by the top-level package that brings in the vulnerable dependency.
3. For each group, find the smallest version that resolves all its alerts. Skip major-version upgrades and list them for a human.
4. For up to three groups: branch, upgrade, install, run tests, open a PR describing the alerts fixed.

## Rules
Never merge. Never use overrides or resolutions to hide an alert without saying so.
