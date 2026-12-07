// SPEC LINK: docs/specs/01-pipeline/124a_step_standard_policy_appendix.md R-EP (dynamic-keyed telemetry rides a check row's detail, "capped by a step-owned
//            `<slug>_max_detail_keys` logic variable"); docs/specs/01-pipeline/78_optimal_lot_configuration.md P5.11; docs/specs/00_engineering_standards.md (new migrations)
//
// MB-119 (task-507; RR-0844 a: the full design with the setting and migration 340; RR-0845: GO-2 applies 340 first, then the recompute, both rehearsed on
// the test stack) · reads migrations/340_compute_maxbld_scenarios_max_detail_keys.sql as text (no DB; the migration is written, not applied). The
// migration-339 test form: exactly one INSERT with the four columns and the one key; the value is the seed default; the description is byte-identical to
// the seed; variable_value_json NULL; ON CONFLICT (variable_key) DO NOTHING; no UPDATE, ALTER, DROP, DELETE or TRUNCATE; one transaction; a comment-only
// DOWN; the WRITTEN, NOT APPLIED marker; the seed pin. Each RED plant is an in-memory copy of the text, never a file edit.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MIGRATION = 'migrations/340_compute_maxbld_scenarios_max_detail_keys.sql';
const KEY = 'compute_maxbld_scenarios_max_detail_keys';
const read = (p: string): string => fs.readFileSync(path.join(ROOT, p), 'utf8');
const readMigration = (): string => (fs.existsSync(path.join(ROOT, MIGRATION)) ? read(MIGRATION) : '');
const upOf = (s: string): string => (s.split(/^--\s*DOWN/m)[0] ?? '').split('\n').filter((l) => !/^\s*--/.test(l)).join('\n');
const SEED = JSON.parse(read('scripts/seeds/logic_variables.json')) as Record<string, { default: number; type: string; min: number; max: number; description: string; admin?: { group?: string; hidden?: string } }>;
const sql = (t: string): string => t.replace(/'/g, "''");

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
  if (/ALTER TABLE|DROP |DELETE FROM|\bTRUNCATE\b/i.test(up)) out.push('a table altered or rows deleted');
  if (!up.trim().startsWith('BEGIN;') || !up.trim().endsWith('COMMIT;')) out.push('not one transaction');
  const down = (s.split(/^--\s*DOWN/m)[1] ?? '').split('\n').slice(1);
  if (s.split(/^--\s*DOWN/m).length !== 2) out.push('no DOWN block');
  if (down.some((l) => l.trim() !== '' && !l.trim().startsWith('--'))) out.push('a DOWN line is not a comment');
  return out;
};

describe('migration 340: compute_maxbld_scenarios_max_detail_keys = 50, the cap of the scenario_census detail (R-EP)', () => {
  it('the seed holds the row: default 50, min 1, max 200, number, admin group Source Ingestion, a description naming migration 340', () => {
    expect(SEED[KEY]).toMatchObject({ default: 50, type: 'number', min: 1, max: 200, admin: { group: 'Source Ingestion' } });
    expect(SEED[KEY]?.admin?.hidden).toBeUndefined();
    expect(SEED[KEY]?.description).toContain('migration 340');
    expect(SEED[KEY]?.description).toContain('scenario_census');
  });
  it('the committed migration is clean and written, not applied', () => {
    const text = readMigration();
    expect(migrationProblems(text)).toEqual([]);
    expect(text).toContain('WRITTEN, NOT APPLIED');
  });
  it('RED: a value that differs from the seed', () => {
    expect(migrationProblems(readMigration().replace(`('${KEY}', 50,`, `('${KEY}', 51,`))).toContain(`${KEY}: the value is not the seed default`);
  });
  it('RED: a description that drifts from the seed', () => {
    expect(migrationProblems(readMigration().replace(`('${KEY}', 50, NULL, '`, `('${KEY}', 50, NULL, 'x`))).toContain(`${KEY}: the description is not byte-identical to the seed`);
  });
  it('RED: the insert without ON CONFLICT DO NOTHING', () => {
    const t = readMigration();
    expect(t).toContain('ON CONFLICT (variable_key) DO NOTHING;'); // the plant starts from the committed text
    expect(migrationProblems(t.replace(/\s+ON CONFLICT \(variable_key\) DO NOTHING;/, ';'))).toContain('no INSERT ... ON CONFLICT (variable_key) DO NOTHING');
  });
  it('RED: an UPDATE, a TRUNCATE, a second INSERT or a second key', () => {
    const t = readMigration();
    expect(migrationProblems(t.replace('COMMIT;', `UPDATE logic_variables SET variable_value = 1 WHERE variable_key = '${KEY}';\nCOMMIT;`))).toContain('an UPDATE');
    expect(migrationProblems(t.replace('COMMIT;', 'TRUNCATE logic_variables;\nCOMMIT;'))).toContain('a table altered or rows deleted');
    expect(migrationProblems(t.replace('COMMIT;', "INSERT INTO logic_variables (variable_key) VALUES ('x');\nCOMMIT;"))).toContain('expected exactly one INSERT, found 2');
    expect(migrationProblems(t.replace(`('${KEY}', 50,`, "('other_key', 50,"))).toContain(`keys other_key are not the one key ${KEY}`);
  });
  it('RED: an uncommented DOWN line, and not one transaction', () => {
    expect(migrationProblems(`${readMigration()}\nDELETE FROM logic_variables WHERE variable_key = '${KEY}';\n`)).toContain('a DOWN line is not a comment');
    expect(migrationProblems(readMigration().replace('BEGIN;', ''))).toContain('not one transaction');
  });
});
