---
name: delivery-init
description: Bootstrap a repository for AI-assisted delivery. Asks for the user's role and the project shape, then scaffolds only what that role needs. Use when asked to set up a repo, bootstrap the delivery process, or add CLAUDE.md and a docs tree.
---

# Delivery init

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-delivery-init
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Ask first
1. The user's role: tech lead, developer, QA, product, or release manager.
2. The project shape: UI-only, UI plus backend, full-stack with a data platform, or backend-only.

## Then scaffold, per role
- Tech lead: CLAUDE.md (stack, commands, conventions, definition of done), CODEOWNERS, a pull request template, docs/specs, docs/plans, docs/releases, docs/traceability, and docs/branch-protection.md describing the recommended rules.
- Developer: .mcp.json with GitHub, plus Figma for UI shapes and Jira if the team uses it.
- QA: a Playwright scaffold with axe accessibility checks, a mock-API scenario folder, a coverage gate in CI, and a short flaky-test quarantine policy.
- Product: spec and plan templates under docs/.

## Rules
- Never overwrite an existing file. If one exists, show a diff of what you would add and ask.
- Read package.json, the lockfile and CI config before writing CLAUDE.md, so commands are real, not guessed.
- Finish with a list of files created and the next skill to run (usually spec-author).
