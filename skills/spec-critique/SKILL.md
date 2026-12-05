---
name: spec-critique
description: Review a spec before it goes to spec review and return a ranked list of gaps, not a rewrite. Use when asked to critique or review a spec, or to check whether it is ready.
---

# Spec critique

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-spec-critique
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. Read the spec. If it names a source ticket and the Atlassian MCP is connected, fetch the ticket and compare: list any requirement in the ticket that the spec dropped.
2. Check every acceptance criterion: testable, single behaviour, no vague words (fast, easy, intuitive), error and empty states covered.
3. Check for missing non-goals, unowned open questions, and dependencies on other teams.
4. Output a ranked list: Blocker, Major, Minor. Each item cites the section and says why it matters.

## Rules
- Do not edit the spec. The author decides.
- If there are no blockers, say so plainly and recommend proceeding.
