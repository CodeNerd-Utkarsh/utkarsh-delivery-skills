---
name: regression-suite-curator
description: Keep the regression suite focused: pick tests for what changed, and flag slow, flaky or duplicate tests. Use when asked what to run for a release, or to clean up the regression suite.
---

# Regression suite curator

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-regression-suite-curator
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. Read the changes since the last release (git log and diff).
2. Map changed files to the tests that cover them. Output the focused set to run.
3. From recent CI history, flag tests that are flaky (pass and fail on the same commit), slow (top 5 percent), or duplicate in what they assert.
4. Suggest quarantine for flaky tests, following the repo's quarantine policy.

## Rules
Never delete tests. Suggest; the team decides.
