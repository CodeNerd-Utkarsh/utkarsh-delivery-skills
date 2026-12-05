---
name: figma-context
description: Fetch design facts from a Figma link for other skills: frames, tokens, components and states. Read-only. Use when a spec, plan, test or review needs design input from Figma.
---

# Figma context

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-figma-context
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. Parse the Figma URL into a file key and node id.
2. If the Figma MCP is connected, fetch only what the caller needs: metadata and a screenshot for specs, variables and Code Connect mappings for implementation, states for tests.
3. Emit a block titled "Figma context" with: frame name, design tokens used (name = value), components and their code paths if mapped, and every state shown (default, loading, error, empty).

## Rules
- Never write to Figma.
- If the MCP is not available, return the link and a note saying design facts were not fetched. Do not fail the calling task.
