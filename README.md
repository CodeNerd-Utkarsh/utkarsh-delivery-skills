<div align="center">

# Utkarsh Delivery Skills

**21 focused [Claude Code](https://docs.claude.com/en/docs/claude-code/overview) skills that take a story from a raw ticket to a reviewed, release-ready pull request, working with Jira, GitHub and Figma.**

[![Validate skills](https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills/actions/workflows/validate.yml/badge.svg)](https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-6D5BD0.svg)](LICENSE)
![Skills](https://img.shields.io/badge/skills-21-2B2D42)
![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-D97757)

[Getting started guide](https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual) · [Skills](#the-skills) · [Install](#install) · [Principles](#principles) · [Contributing](CONTRIBUTING.md)

</div>

---

## Why

AI coding agents are good at writing code. Delivery is everything around the code: knowing what to build, whether it is already built, how to split it, how to prove it works, and when it is safe to ship. Those steps are where teams lose the most time, and where an agent with no structure does the most damage.

These skills give Claude Code that structure. Each one does a single step well, hands off to the next, and keeps you in charge of every decision that matters.

- **Small and composable.** One skill, one job. Use the whole flow or just the three steps your team struggles with.
- **Safe by default.** Anything that writes to Jira or GitHub shows you what it will do and waits for a yes. Nothing merges, deletes tests or skips checks.
- **Plain Markdown.** Every skill is a readable `SKILL.md`. Fork it, edit it, make it yours.

## Install

### Option 1: as a Claude Code plugin (all skills)

```text
/plugin marketplace add CodeNerd-Utkarsh/utkarsh-delivery-skills
/plugin install utkarsh-delivery@utkarsh-delivery-skills
```

Skills are then available as `/utkarsh-delivery:<skill>`, or simply by describing the task ("write a spec for PROJ-142").

### Option 2: pick individual skills

Each skill is a single file. Save it to `.claude/skills/<name>/SKILL.md` in a repo (shared with your team) or `~/.claude/skills/<name>/SKILL.md` (every project on your machine):

```bash
mkdir -p .claude/skills/spec-author
curl -fsSL -o .claude/skills/spec-author/SKILL.md \
  https://raw.githubusercontent.com/CodeNerd-Utkarsh/utkarsh-delivery-skills/main/skills/spec-author/SKILL.md
```

Every skill also has its own guide with a copy and download button on the [blog](https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual).

### Option 3: clone and copy

```bash
git clone https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills.git
cp -r utkarsh-delivery-skills/skills/* ~/.claude/skills/
```

> Read a skill before installing it, as you would any script you run with your credentials.

## Connect your tools

Skills reach Jira, GitHub and Figma through MCP servers. Add the ones you use; each signs you in through the browser on first use, so no tokens land in your shell history. (These are the vendors' hosted endpoints at the time of writing; check their docs if one has moved.)

```bash
claude mcp add --transport http github    https://api.githubcopilot.com/mcp/
claude mcp add --transport http atlassian https://mcp.atlassian.com/v1/mcp
claude mcp add --transport http figma     https://mcp.figma.com/mcp
```

Then run `/mcp` inside Claude Code to authenticate. Skills that cannot reach a tool say so and continue with what they have.

## The flow

```mermaid
flowchart LR
    subgraph Define
        A[delivery-init] --> B[spec-author] --> C[spec-critique] --> D[readiness-gate]
        F[figma-context] -.-> B
    end
    subgraph Plan
        E[plan-decomposer] --> G[plan-critique] --> H[spec-to-jira / plan-to-jira]
        I[test-estimation] --> J[qa-capacity-planner]
    end
    subgraph Build
        K[test-from-ac] --> L[plan-executor] --> M[ac-traceability-check]
    end
    subgraph Review
        N[pr-reviewer] --> O[fix-copilot]
        P[fix-merge-conflicts]
        Q[fix-dependabot]
    end
    subgraph Release
        R[regression-suite-curator] --> S[qa-standup-digest] --> T[qa-release-readiness]
    end
    D --> E
    H --> K
    M --> N
    O --> R
```

## The skills

Each skill links to its file and to a guide explaining when and why to use it.

### Define the work

| Skill | What it does | Tools |
| --- | --- | --- |
| [delivery-init](skills/delivery-init/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-delivery-init) | Bootstraps a repo by role and project shape: CLAUDE.md, docs tree, PR template, MCP config | Repo |
| [spec-author](skills/spec-author/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-spec-author) | Turns a ticket, note or bug into a spec with numbered Gherkin acceptance criteria | Jira, Figma |
| [spec-critique](skills/spec-critique/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-spec-critique) | Ranks gaps in a spec and catches requirements dropped from the source ticket | Jira |
| [readiness-gate](skills/readiness-gate/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-readiness-gate) | Checks which criteria are already built and what blocks the story | Repo, Jira |
| [figma-context](skills/figma-context/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-figma-context) | Read-only design facts (tokens, components, states) for other skills | Figma |

### Plan it

| Skill | What it does | Tools |
| --- | --- | --- |
| [plan-decomposer](skills/plan-decomposer/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-plan-decomposer) | Splits a spec into tasks of four hours or less with files, tests, dependencies and rollback | Repo |
| [plan-critique](skills/plan-critique/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-plan-critique) | Finds oversized tasks, broken dependencies and untested criteria before sign-off | Repo |
| [spec-to-jira](skills/spec-to-jira/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-spec-to-jira) | Creates or updates the Jira story from a spec, idempotently, after confirmation | Jira |
| [plan-to-jira](skills/plan-to-jira/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-plan-to-jira) | One Jira sub-task per plan row, skipping rows already synced | Jira |
| [test-estimation](skills/test-estimation/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-test-estimation) | Sizes testing effort from acceptance criteria, with assumptions shown | Repo |
| [qa-capacity-planner](skills/qa-capacity-planner/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-qa-capacity-planner) | Compares testing effort with real QA availability and suggests cuts | None |

### Build it

| Skill | What it does | Tools |
| --- | --- | --- |
| [test-from-ac](skills/test-from-ac/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-test-from-ac) | Generates failing unit, component and e2e tests straight from Gherkin criteria | Repo |
| [plan-executor](skills/plan-executor/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-plan-executor) | Implements a plan row by row with confirmation and full quality gates | Repo, GitHub |
| [ac-traceability-check](skills/ac-traceability-check/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-ac-traceability-check) | Proves every acceptance criterion has a real test assertion | Repo |

### Review and maintain

| Skill | What it does | Tools |
| --- | --- | --- |
| [pr-reviewer](skills/pr-reviewer/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-pr-reviewer) | First-pass review against the spec: AC, security, tests, a11y, performance. Issues only | GitHub |
| [fix-copilot](skills/fix-copilot/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-fix-copilot) | Fixes valid bot review comments, replies to every thread, max two rounds, never merges | GitHub |
| [fix-merge-conflicts](skills/fix-merge-conflicts/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-fix-merge-conflicts) | Resolves trivial conflict hunks, explains substantive ones, asks before pushing | GitHub |
| [fix-dependabot](skills/fix-dependabot/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-fix-dependabot) | Groups alerts by root package, smallest safe upgrade, one PR per group | GitHub |

### Release it

| Skill | What it does | Tools |
| --- | --- | --- |
| [regression-suite-curator](skills/regression-suite-curator/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-regression-suite-curator) | Picks the tests that matter for a change; flags flaky, slow and duplicate tests | Repo, CI |
| [qa-standup-digest](skills/qa-standup-digest/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-qa-standup-digest) | The QA standup update in eight lines, with links | CI, Jira |
| [qa-release-readiness](skills/qa-release-readiness/SKILL.md) · [guide](https://utkarsh-dev-one.vercel.app/blogs/skill-qa-release-readiness) | Go or no-go from traceability, open defects and regression results | Repo, Jira, CI |

## Principles

Every skill in this repository follows the same rules. Contributions are expected to as well.

1. **Ask before writing outside the repo.** Jira, GitHub and other external writes are previewed and need an explicit yes.
2. **Idempotent.** Running a skill twice must not duplicate tickets, sub-tasks or pull requests.
3. **Never merge, never weaken.** No skill merges a pull request, deletes or skips tests, or disables a check to get to green.
4. **Critique, don't rewrite.** Review skills return ranked issues. The author stays the author.
5. **Degrade gracefully.** Missing a tool connection is a note in the output, not a failure.
6. **No invented facts.** Unknown business rules go into open questions, not into code.

## Customise

Skills are meant to be edited. Common changes:

- Add your Jira project key, branch naming or definition of done to the steps.
- Change estimate defaults in `test-estimation` to your team's numbers.
- Tighten `pr-reviewer` with your own checklist (logging conventions, feature flags, migrations).

Keep the frontmatter `name` equal to the folder name and the `description` specific about *when* to use the skill; that is what Claude matches your request against.

## Repository layout

```text
.claude-plugin/
  plugin.json          plugin manifest (name: utkarsh-delivery)
  marketplace.json     lets /plugin marketplace add install it
skills/<name>/SKILL.md one folder per skill
scripts/validate.mjs   checks every skill's frontmatter and structure
.github/workflows/     runs the validator on every push and pull request
```

Run the validator locally with `node scripts/validate.mjs`.

## Contributing

Ideas, fixes and new skills are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first; it is short.

## License

[MIT](LICENSE) © 2026 Utkarsh Singh

Built by [Utkarsh Singh](https://utkarsh-dev-one.vercel.app), Full-Stack Software Engineer · [LinkedIn](https://www.linkedin.com/in/utkarsh-dot-dev/)
