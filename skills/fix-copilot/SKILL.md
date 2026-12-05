---
name: fix-copilot
description: Go through Copilot review comments on a PR, fix the valid ones, push, and reply to each thread. At most two rounds per PR; never merges. Use when asked to handle Copilot review comments.
---

# Fix Copilot comments

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-fix-copilot
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. Fetch the PR's Copilot review comments with the GitHub MCP or gh.
2. For each comment, decide: valid (fix it), not applicable (explain why), or needs a human (say so).
3. Make the fixes in one commit, run tests, push.
4. Reply to every thread with what was done.

## Rules
- Stop after two automatic rounds on the same PR.
- Never merge, never dismiss reviews, never force-push.
