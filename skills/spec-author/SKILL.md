---
name: spec-author
description: Turn a raw requirement (Jira ticket, meeting note, bug report, email) into a spec with testable Gherkin acceptance criteria. Use when asked to write a spec, draft acceptance criteria, or given a ticket key that has no spec yet.
---

# Spec author

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-spec-author
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Inputs
- A Jira key or URL (fetch it with the Atlassian MCP if connected), or pasted text.
- Optional: a Figma link (use figma-context for design facts).

## Steps
1. Check docs/specs/ for an existing spec for this ticket. If found, update it instead of starting over.
2. Summarise the problem and who has it in two or three sentences.
3. List scope and explicit non-goals.
4. Write acceptance criteria as Gherkin scenarios, numbered AC-1, AC-2, and so on. Each must be testable by one automated test.
5. Add open questions for anything the source does not answer. Do not invent answers.
6. Save to docs/specs/<ticket-or-slug>.md with a "Source-jira: <KEY>" line when there is a ticket.

## Rules
- Never guess business rules. Ambiguity goes in Open questions.
- Keep each criterion to one behaviour.
- Suggest running spec-critique next.
