// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.9 (user-input fields); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-73
//            (the house details input); docs/specs/02-web-admin/86_control_panel.md section 5.
//
// MF-144 (task-556, PLAN-556-v5 sections 3.4, 5 TC4 and 8; RR-1241, RR-1259 item 1) · reads migrations/348_house_details_lot_ratio.sql as text (no DB; the
// orchestrator's DB job MF144-348 rehearses it on the test stack, the operator's typed GO applies it on dev). The seed loader inserts only, so the new
// ratio setting and the two rewritten footprint descriptions reach a database through this migration. Checks: exactly one INSERT, of the ratio key, with
// the seed default and the seed description, ON CONFLICT (variable_key) DO NOTHING; exactly two UPDATEs, of the descriptions of the two footprint bounds,
// each equal to the seed text and guarded with IS DISTINCT FROM; no UPDATE of house_details_entry_enabled (the switch moves only at C3); one transaction;
// a comment-only DOWN; the WRITTEN, NOT APPLIED header; no table. Each RED plant is an in-memory copy of the text.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MIGRATION = 'migrations/348_house_details_lot_ratio.sql';
const read = (p: string): string => fs.readFileSync(path.join(ROOT, p), 'utf8');
const upOf = (s: string): string => (s.split(/^--\s*DOWN/m)[0] ?? '').split('\n').filter((l) => !/^\s*--/.test(l)).join('\n');
const SEED = JSON.parse(read('scripts/seeds/logic_variables.json')) as Record<string, { default: number; description: string }>;
const sql = (t: string): string => t.replace(/'/g, "''");
const RATIO = 'house_details_footprint_lot_ratio_max';
const DESCRIBED = ['house_details_footprint_min_sqft', 'house_details_footprint_max_sqft'];

export const migration348Problems = (s: string): string[] => {
  const up = upOf(s);
  const out: string[] = [];
  const inserts = up.match(/INSERT INTO/g) ?? [];
  if (inserts.length !== 1) out.push(`expected exactly one INSERT, found ${inserts.length}`);
  const m = /INSERT INTO logic_variables \(variable_key, variable_value, variable_value_json, description\) VALUES\s+\('([a-z_]+)', (-?\d+(?:\.\d+)?), NULL, '((?:[^']|'')*)'\)\s+ON CONFLICT \(variable_key\) DO NOTHING;/.exec(up);
  if (!m) out.push('no INSERT of one row ... ON CONFLICT (variable_key) DO NOTHING');
  else {
    if (m[1] !== RATIO) out.push(`the INSERT key ${m[1]} is not ${RATIO}`);
    if (Number(m[2]) !== SEED[RATIO]?.default) out.push('the ratio value is not the seed default');
    if (m[3] !== sql(SEED[RATIO]?.description ?? '')) out.push('the ratio description is not byte-identical to the seed');
  }
  const updates = [...up.matchAll(/UPDATE logic_variables SET description = '((?:[^']|'')*)' WHERE variable_key = '([a-z_]+)' AND description IS DISTINCT FROM '((?:[^']|'')*)';/g)];
  if ((up.match(/\bUPDATE\b/g) ?? []).length !== 2 || updates.length !== 2) out.push('expected exactly two guarded description UPDATEs');
  if (JSON.stringify(updates.map((u) => u[2])) !== JSON.stringify(DESCRIBED)) out.push(`the UPDATE keys are not ${DESCRIBED.join(', ')} in order`);
  for (const u of updates) {
    const want = sql(SEED[u[2] as string]?.description ?? '');
    if (u[1] !== want || u[3] !== want) out.push(`${u[2]}: the description is not byte-identical to the seed`);
  }
  if (/house_details_entry_enabled/.test(up)) out.push('the entry switch is touched');
  if (/variable_value\s*=/.test(up)) out.push('a value is set');
  if (/CREATE TABLE|ALTER TABLE|DROP |DELETE FROM/i.test(up)) out.push('a table created or altered, or rows deleted');
  if (!up.trim().startsWith('BEGIN;') || !up.trim().endsWith('COMMIT;')) out.push('not one transaction');
  const down = (s.split(/^--\s*DOWN/m)[1] ?? '').split('\n').slice(1);
  if (down.some((l) => l.trim() !== '' && !l.trim().startsWith('--'))) out.push('a DOWN line is not a comment');
  if (!/WRITTEN, NOT APPLIED/.test(s)) out.push('no WRITTEN, NOT APPLIED header');
  return out;
};

describe('migration 348: the lot ratio setting and the two footprint descriptions (data, not code; no table)', () => {
  it('the committed migration is clean', () => {
    expect(migration348Problems(read(MIGRATION))).toEqual([]);
  });
  it('the ratio description names its consumer and the two rewritten descriptions name the ratio check', () => {
    expect(SEED[RATIO]?.description).toContain('src/lib/parcels/house-details-entry.ts');
    expect(SEED.house_details_footprint_max_sqft?.description).toContain(RATIO);
    expect(SEED.house_details_footprint_max_sqft?.description).not.toContain('No check against the City lot area is made');
    expect(SEED.house_details_footprint_min_sqft?.description).toContain('Bounds 1 to 999');
  });
  it('RED: a ratio value that differs from the seed', () => {
    expect(migration348Problems(read(MIGRATION).replace(`('${RATIO}', 3,`, `('${RATIO}', 4,`))).toContain('the ratio value is not the seed default');
  });
  it('RED: a description that drifts from the seed', () => {
    expect(migration348Problems(read(MIGRATION).replace(`('${RATIO}', 3, NULL, '`, `('${RATIO}', 3, NULL, 'x`))).toContain('the ratio description is not byte-identical to the seed');
    expect(migration348Problems(read(MIGRATION).replace("SET description = '", "SET description = 'x")).length).toBeGreaterThan(0);
  });
  it('RED: an unguarded UPDATE, an UPDATE of the switch', () => {
    const t = read(MIGRATION);
    expect(migration348Problems(t.replace(/ AND description IS DISTINCT FROM '(?:[^']|'')*';/, ';')).length).toBeGreaterThan(0);
    expect(migration348Problems(t.replace('COMMIT;', "UPDATE logic_variables SET variable_value = 1 WHERE variable_key = 'house_details_entry_enabled';\nCOMMIT;"))).toContain('the entry switch is touched');
  });
  it('RED: the insert without ON CONFLICT DO NOTHING, a table, an uncommented DOWN line', () => {
    const t = read(MIGRATION);
    expect(migration348Problems(t.replace(/\s+ON CONFLICT \(variable_key\) DO NOTHING;/, ';')).length).toBeGreaterThan(0);
    expect(migration348Problems(t.replace('COMMIT;', 'CREATE TABLE x (id int);\nCOMMIT;'))).toContain('a table created or altered, or rows deleted');
    expect(migration348Problems(`${t}\nDELETE FROM logic_variables WHERE variable_key = '${RATIO}';\n`).length).toBeGreaterThan(0);
  });
});
