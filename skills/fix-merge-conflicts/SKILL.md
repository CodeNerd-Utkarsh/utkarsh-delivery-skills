---
name: fix-merge-conflicts
description: Resolve merge conflicts on a PR branch against its base. Auto-resolves trivial hunks only and stops on substantive ones with an explanation. Never pushes without asking. Use when a PR has conflicts.
---

# Fix merge conflicts

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-fix-merge-conflicts
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. Fetch the base branch and merge it into the PR branch locally.
2. Classify each conflict hunk: trivial (imports, formatting, lockfile regeneration, both sides adding unrelated lines) or substantive (logic changed on both sides).
3. Resolve trivial hunks. For substantive ones, stop and show both sides with an explanation of what each change intended.
4. Run tests. Show the summary and ask before pushing.

## Rules
Never push without explicit confirmation. Never resolve logic conflicts by picking a side silently.
