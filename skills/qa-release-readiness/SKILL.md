---
name: qa-release-readiness
description: Combine AC traceability, open defects and regression results into a go or no-go recommendation for a release. Use before a release gate or go/no-go meeting.
---

# QA release readiness

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-qa-release-readiness
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. Run ac-traceability-check for every story in the release.
2. Fetch open defects for the release, by severity.
3. Read the latest regression run: passed, failed, quarantined.
4. Output a short report and a recommendation: GO, or NO-GO with the specific items that must change.

## Rules
The recommendation is advice. The team makes the call. Show the evidence behind every line.
