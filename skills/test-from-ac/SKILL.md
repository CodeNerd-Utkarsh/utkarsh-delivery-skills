---
name: test-from-ac
description: Generate failing tests directly from Gherkin acceptance criteria, at unit, component and end-to-end level. Use when adding tests for a feature or working test-first.
---

# Test from AC

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-test-from-ac
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. Read the acceptance criteria and the plan's test mapping.
2. Detect the test stack from the repo (Vitest or Jest, React Testing Library, Playwright or Cypress).
3. Write one test per AC at the level the plan says. Name it with the AC id, for example "AC-3: exports only rows inside the selected range".
4. Run the new tests and confirm they fail for the right reason.

## Rules
- Follow existing test conventions and helpers.
- Never weaken an assertion to make a test pass.
