// SPEC LINK: docs/specs/01-pipeline/131_lot_configuration_policy.md LC-65 ("houseplex_min_units = 2 is a pinned logic variable");
//            docs/specs/01-pipeline/78_optimal_lot_configuration.md P5.10 (the houseplex unit floor, 800.50(181)); docs/specs/00_engineering_standards.md (new migrations)
//
// MB-118 (task-508, RR-0758 A: a new stored setting under a non-retired key, with its migration, seed row and admin declaration; RR-0763) · reads
// migrations/339_layer3_houseplex_min_units.sql as text (no DB; the migration is written, not applied: the test-stack rehearsal and the operator's
// typed GO on dev belong to the database card task-143). Checks: exactly one INSERT with the four columns and the one key; the value is the seed
// default; the description is byte-identical to the seed; variable_value_json NULL; ON CONFLICT (variable_key) DO NOTHING; no UPDATE; one
// transaction; a comment-only DOWN; the retired key of migration 286 (deleted by migration 313) is never named. Each RED plant is an in-memory
// copy of the text, never a file edit.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MIGRATION = 'migrations/339_layer3_houseplex_min_units.sql';
const KEY = 'houseplex_min_units';
const read = (p: string): string => fs.readFileSync(path.join(ROOT, p), 'utf8');
const upOf = (s: string): string => (s.split(/^--\s*DOWN/m)[0] ?? '').split('\n').filter((l) => !/^\s*--/.test(l)).join('\n');
const SEED = JSON.parse(read('scripts/seeds/logic_variables.json')) as Record<string, { default: number; type: string; min: number; max: number; description: string; admin?: { hidden?: string } }>;
const sql = (t: string): string => t.replace(/'/g, "''");
// the retired key is the step slug, an underscore, then the key (migration 286; migration 313 deletes it); built here, never written whole
const RETIRED = ['compute', 'maxbld', 'scenarios', KEY].join('_');

export const migrationProblems = (s: string): string[] => {
  const up = upOf(s);
  const out: string[] = [];
  const inserts = up.match(/INSERT INTO/g) ?? [];
  if (inserts.length !== 1) out.push(`expected exactly one INSERT, found ${inserts.length}`);
  const m = /INSERT INTO logic_variables \(variable_key, variable_value, variable_value_json, description\) VALUES\s+([\s\S]*?)\s+ON CONFLICT \(variable_key\) DO NOTHING;/.exec(up);
  if (!m) { out.push('no INSERT ... ON CONFLICT (variable_key) DO NOTHING'); return out; }
  const rows = [...(m[1] ?? '').matchAll(/\('([a-z_]+)', (-?\d+(?:\.\d+)?), NULL, '((?:[^']|'')*)'\)/g)];
  const keys = rows.map((r) => r[1]);
  if (JSON.stringify(keys) !== JSON.stringify([KEY])) out.push(`keys ${keys.join(',')} are not the one key ${KEY}`);
  for (const r of rows) {
    const k = r[1] as string;
    const s0 = SEED[k];
    if (!s0) { out.push(`${k}: not in the seed`); continue; }
    if (Number(r[2]) !== s0.default) out.push(`${k}: the value is not the seed default`);
    if (r[3] !== sql(s0.description)) out.push(`${k}: the description is not byte-identical to the seed`);
  }
  if (/\bUPDATE\b/i.test(up)) out.push('an UPDATE');
  if (/ALTER TABLE|DROP |DELETE FROM/i.test(up)) out.push('a table altered or rows deleted');
  if (!up.trim().startsWith('BEGIN;') || !up.trim().endsWith('COMMIT;')) out.push('not one transaction');
  if (s.includes(RETIRED)) out.push('the retired key is named');
  const down = (s.split(/^--\s*DOWN/m)[1] ?? '').split('\n').slice(1);
  if (down.some((l) => l.trim() !== '' && !l.trim().startsWith('--'))) out.push('a DOWN line is not a comment');
  return out;
};

describe('migration 339: houseplex_min_units = 2, the stored houseplex minimum (data, not code)', () => {
  it('the seed holds the pinned row: default 2, min = max = 2, number, hidden internal (RR-0758 A; LC-65)', () => {
    expect(SEED[KEY]).toMatchObject({ default: 2, type: 'number', min: 2, max: 2, admin: { hidden: 'internal' } });
    expect(SEED[KEY]?.description).toContain('800.50(181)');
    expect(SEED[KEY]?.description).toContain('migration 339');
    expect(Object.keys(SEED)).not.toContain(RETIRED);
  });
  it('the committed migration is clean and written, not applied', () => {
    const text = read(MIGRATION);
    expect(migrationProblems(text)).toEqual([]);
    expect(text).toContain('WRITTEN, NOT APPLIED');
  });
  it('RED: a value that differs from the seed', () => {
    expect(migrationProblems(read(MIGRATION).replace(`('${KEY}', 2,`, `('${KEY}', 3,`))).toContain(`${KEY}: the value is not the seed default`);
  });
  it('RED: a description that drifts from the seed', () => {
    expect(migrationProblems(read(MIGRATION).replace(`('${KEY}', 2, NULL, '`, `('${KEY}', 2, NULL, 'x`))).toContain(`${KEY}: the description is not byte-identical to the seed`);
  });
  it('RED: the insert without ON CONFLICT DO NOTHING', () => {
    expect(migrationProblems(read(MIGRATION).replace(/\s+ON CONFLICT \(variable_key\) DO NOTHING;/, ';')).length).toBeGreaterThan(0);
  });
  it('RED: an UPDATE, a second INSERT, the retired key or a second key', () => {
    const t = read(MIGRATION);
    expect(migrationProblems(t.replace('COMMIT;', `UPDATE logic_variables SET variable_value = 1 WHERE variable_key = '${KEY}';\nCOMMIT;`))).toContain('an UPDATE');
    expect(migrationProblems(t.replace('COMMIT;', "INSERT INTO logic_variables (variable_key) VALUES ('x');\nCOMMIT;")).length).toBeGreaterThan(0);
    expect(migrationProblems(`${t}\n-- ${RETIRED}\n`)).toContain('the retired key is named');
    expect(migrationProblems(t.replace(`('${KEY}', 2,`, "('other_key', 2,")).length).toBeGreaterThan(0);
  });
  it('RED: an uncommented DOWN line', () => {
    expect(migrationProblems(`${read(MIGRATION)}\nDELETE FROM logic_variables WHERE variable_key = '${KEY}';\n`).length).toBeGreaterThan(0);
  });
});
