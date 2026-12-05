# Contributing

Thanks for helping improve Utkarsh Delivery Skills. Contributions of every size are welcome: a typo, a sharper step, or a whole new skill.

## Ground rules

Every skill must follow the [principles](README.md#principles):

1. Preview and confirm before any write outside the repo (Jira, GitHub, Figma, chat).
2. Idempotent: running twice must not duplicate anything.
3. Never merge, delete or skip tests, or disable checks.
4. Critique skills report ranked issues; they do not rewrite the author's work.
5. Missing tools degrade to a note, not a failure.
6. No invented facts: unknowns become open questions.

## Adding a skill

1. Create `skills/<kebab-case-name>/SKILL.md`. Copy an existing skill as a template.
2. Frontmatter:
   - `name` equals the folder name.
   - `description` says what the skill does **and when to use it** ("Use when ..."). Claude matches requests against this, so be specific.
3. Body: a `# Title`, then `## Steps` (numbered), `## Rules`, and `## Output` where useful. Plain language, no vendor secrets, no company-specific names.
4. Add a row to the right table in `README.md`.
5. Run `node scripts/validate.mjs`.

## Changing a skill

Explain the problem the change solves in the pull request. If it changes behaviour (what the skill writes, asks or refuses), call that out explicitly and add a line to `CHANGELOG.md`.

## Pull requests

- One skill or one concern per pull request.
- Fill in the pull request template.
- CI must be green.

## Reporting issues

Use the issue templates. For anything security-related, see [SECURITY.md](SECURITY.md) instead of opening a public issue.
