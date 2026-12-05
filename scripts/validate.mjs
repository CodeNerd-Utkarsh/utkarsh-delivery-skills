#!/usr/bin/env node
// Checks every skills/<name>/SKILL.md: frontmatter present, name matches the
// folder, a specific description, a title, and at least one Steps or Check section.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../skills/', import.meta.url).pathname;
const errors = [];
const names = readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);

for (const name of names) {
  const file = join(root, name, 'SKILL.md');
  if (!existsSync(file)) { errors.push(`${name}: missing SKILL.md`); continue; }
  const text = readFileSync(file, 'utf8');
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) { errors.push(`${name}: missing frontmatter`); continue; }
  const field = (k) => fm[1].match(new RegExp(`^${k}:\\s*(.+)$`, 'm'))?.[1].trim();
  const fmName = field('name');
  const description = field('description');
  if (fmName !== name) errors.push(`${name}: frontmatter name "${fmName}" must equal folder name`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) errors.push(`${name}: folder name must be kebab-case`);
  if (!description || description.length < 60) errors.push(`${name}: description should say what it does and when to use it (60+ chars)`);
  if (description && !/use (when|before|after)/i.test(description)) errors.push(`${name}: description should include "Use when/before/after ..."`);
  if (!/^# .+/m.test(text)) errors.push(`${name}: missing "# Title"`);
  if (!/^## (Steps|Check|Ask first)/m.test(text)) errors.push(`${name}: needs a "## Steps" (or "## Check") section`);
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${names.length} skills valid`);
