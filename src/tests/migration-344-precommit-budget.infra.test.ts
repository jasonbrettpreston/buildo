// SPEC LINK: docs/specs/01-pipeline/124_step_standard_policy.md (R-EB, R-CV);
//            docs/specs/01-pipeline/124a_step_standard_policy_appendix.md (R-EC, R-DJ (2); the dated note of 2026-12-10 on the registry-input budget).
//
// task-539 (TOOLS.BUDGET, lane mctools539) · reads migrations/344_precommit_budget_registry_remeasured.sql and the seed as text (no DB; DB job
// TOOLS539-344 applies 334 and then 344 on dev on the operator's typed GO, RR-1074 item 2). The registry-input budget is re-pinned from 33.2 s to
// 37.5 s (RR-1073 "1 yes", RR-1074 "1 yes 2 yes"); the docs-only budget stays 25.3 s. Checks: the seed key is default = min = max = 37.5; the
// docs-only key is unchanged; the UP is exactly one UPDATE of that one key, its value the seed default and its description byte-identical to the
// seed; no INSERT, ALTER, DELETE or DROP; a comment-only DOWN. Each RED plant is an in-memory copy of the text, never a file edit.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MIGRATION = 'migrations/344_precommit_budget_registry_remeasured.sql';
const KEY = 'tooling_precommit_budget_registry_s';
const DOCS_ONLY = 'tooling_precommit_budget_docs_only_s';
const read = (p: string): string => fs.readFileSync(path.join(ROOT, p), 'utf8');
const upOf = (s: string): string => (s.split(/^--\s*DOWN/m)[0] ?? '').split('\n').filter((l) => !/^\s*--/.test(l)).join('\n');
type SeedRow = { default: number; type: string; min: number; max: number; description: string; admin?: { hidden?: string } };
const SEED = JSON.parse(read('scripts/seeds/logic_variables.json')) as Record<string, SeedRow>;
const sql = (t: string): string => t.replace(/'/g, "''");

export const migrationProblems = (s: string): string[] => {
  const up = upOf(s);
  const out: string[] = [];
  const updates = up.match(/\bUPDATE\b/gi) ?? [];
  if (updates.length !== 1) out.push(`expected exactly one UPDATE, found ${updates.length}`);
  if (/\bINSERT\b|ALTER TABLE|\bDROP\b|DELETE FROM/i.test(up)) out.push('an INSERT, ALTER, DROP or DELETE');
  const keys = [...up.matchAll(/variable_key\s*=\s*'([a-z_0-9]+)'/g)].map((r) => r[1]);
  if (JSON.stringify(keys) !== JSON.stringify([KEY])) out.push(`keys ${keys.join(',')} are not the one registry key`);
  const m = /UPDATE logic_variables\s+SET variable_value = (-?\d+(?:\.\d+)?),\s+description = '((?:[^']|'')*)'\s+WHERE variable_key = '([a-z_0-9]+)';/.exec(up);
  if (!m) { out.push('no UPDATE logic_variables SET variable_value, description WHERE variable_key'); return out; }
  const s0 = SEED[KEY];
  if (!s0) { out.push(`${KEY}: not in the seed`); return out; }
  if (Number(m[1]) !== s0.default || Number(m[1]) !== 37.5) out.push(`${KEY}: the value is not the seed default 37.5`);
  if (m[2] !== sql(s0.description)) out.push(`${KEY}: the description is not byte-identical to the seed`);
  const down = (s.split(/^--\s*DOWN/m)[1] ?? '').split('\n').slice(1);
  if (down.some((l) => l.trim() !== '' && !l.trim().startsWith('--'))) out.push('a DOWN line is not a comment');
  if (!/^--\s*DOWN/m.test(s)) out.push('no -- DOWN section'); if (!/variable_value = 33\.2\b/.test(down.join('\n'))) out.push('the DOWN does not restore 33.2'); // review round 1 out-code-review-p2#1, p2#2 (one line and no blank line before describe, so no line the grounder cites moves)
  return out;
};
describe('migration 344: the registry-input pre-commit budget re-pinned to 37.5 s (RR-1073, RR-1074)', () => {
  it('the seed registry key is default = min = max = 37.5, a number, admin-hidden internal', () => {
    expect(SEED[KEY]).toMatchObject({ default: 37.5, type: 'number', min: 37.5, max: 37.5, admin: { hidden: 'internal' } });
  });
  it('the docs-only key stays 25.3 (RR-1074 item 1)', () => {
    expect(SEED[DOCS_ONLY]).toMatchObject({ default: 25.3, type: 'number', min: 25.3, max: 25.3, admin: { hidden: 'internal' } });
  });
  it('the committed migration is clean', () => {
    expect(migrationProblems(read(MIGRATION))).toEqual([]);
  });
  it('RED: a value that differs from the seed', () => {
    expect(migrationProblems(read(MIGRATION).replace('SET variable_value = 37.5,', 'SET variable_value = 33.2,'))).toContain(`${KEY}: the value is not the seed default 37.5`);
  });
  it('RED: a description that drifts from the seed', () => {
    expect(migrationProblems(read(MIGRATION).replace("description = 'McDonald", "description = 'xMcDonald"))).toContain(`${KEY}: the description is not byte-identical to the seed`);
  });
  it('RED: a second key', () => {
    const t = read(MIGRATION).replace(/^-- DOWN/m, `UPDATE logic_variables SET variable_value = 30 WHERE variable_key = '${DOCS_ONLY}';\n\n-- DOWN`);
    const p = migrationProblems(t);
    expect(p).toContain('expected exactly one UPDATE, found 2');
    expect(p.some((x) => x.startsWith('keys '))).toBe(true);
  });
  it('RED: an INSERT in the UP', () => {
    const t = read(MIGRATION).replace(/^-- DOWN/m, "INSERT INTO logic_variables (variable_key) VALUES ('x');\n\n-- DOWN");
    expect(migrationProblems(t)).toContain('an INSERT, ALTER, DROP or DELETE');
  });
  it('RED: an uncommented DOWN line', () => {
    expect(migrationProblems(`${read(MIGRATION)}\nUPDATE logic_variables SET variable_value = 33.2 WHERE variable_key = '${KEY}';\n`)).toContain('a DOWN line is not a comment');
  });
  // review round 1 (task-539, grounder Sonnet-Out-G539): out-code-review-p2#1, the DOWN marker must exist; out-code-review-p2#2, the DOWN must restore 33.2
  it('RED: no DOWN marker line', () => {
    expect(migrationProblems(read(MIGRATION).replace(/^-- DOWN.*$/m, ''))).toContain('no -- DOWN section');
  });
  it('RED: a DOWN that does not restore 33.2', () => {
    expect(migrationProblems(read(MIGRATION).replace('SET variable_value = 33.2,', 'SET variable_value = 99,'))).toContain('the DOWN does not restore 33.2');
  });
});
