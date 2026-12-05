---
name: ac-traceability-check
description: Verify that every acceptance criterion in a spec has a test case and at least one committed test assertion referencing it. Use before plan review or release sign-off, or when asked about AC coverage.
---

# AC traceability check

Part of Utkarsh Delivery Skills by Utkarsh Singh.
Guide: https://utkarsh-dev-one.vercel.app/blogs/skill-ac-traceability-check
Getting started: https://utkarsh-dev-one.vercel.app/blogs/claude-code-delivery-skills-manual
Repository: https://github.com/CodeNerd-Utkarsh/utkarsh-delivery-skills

## Steps
1. List every AC id in the spec.
2. Search the test files for each id (in test names or comments).
3. For each hit, check there is a real assertion, not a skipped or empty test.
4. Output a table: AC, test file, status (covered, skipped, missing).

## Rules
This is test coverage, not build coverage. Report gaps; do not write tests (suggest test-from-ac).
