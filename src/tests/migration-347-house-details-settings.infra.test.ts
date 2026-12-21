// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.9 (user-input fields); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-47
//            (tunables are data); docs/specs/02-web-admin/86_control_panel.md section 5.
//
// MF-143 (task-555, PLAN-555-v4 sections 3.5, 3.10 and 5) · reads migrations/347_house_details_entry_settings.sql as text (no DB; the orchestrator's DB job
// MF143-347 rehearses it on the test stack, the operator's typed GO applies it on dev). The five settings of the house-details entry: the switch (seeded
// 0, bounds 0 to 0, hidden), the two footprint bounds in square feet, the storeys maximum and the entries a day (the four in "MaxBLD Report"). Checks:
// exactly one INSERT of the five keys in order; each value the seed default; each description byte-identical to the seed; variable_value_json NULL;
// ON CONFLICT (variable_key) DO NOTHING; no UPDATE; one transaction; a comment-only DOWN; no table. Each RED plant is an in-memory copy of the text.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MIGRATION = 'migrations/347_house_details_entry_settings.sql';
const read = (p: string): string => fs.readFileSync(path.join(ROOT, p), 'utf8');
const upOf = (s: string): string => (s.split(/^--\s*DOWN/m)[0] ?? '').split('\n').filter((l) => !/^\s*--/.test(l)).join('\n');
const SEED = JSON.parse(read('scripts/seeds/logic_variables.json')) as Record<string, { default: number; type: string; min: number; max: number; description: string; admin?: { group?: string; hidden?: string } }>;
const sql = (t: string): string => t.replace(/'/g, "''");
// task-556 (MF-144, dated 2026-12-21; PLAN-556-v5 sections 3.4 and 5 TC4): migration 348 rewrites the seed descriptions of the two footprint bounds, and
// migration 347 is never edited, so for those two keys 347's text is pinned to these frozen literals of the seed text it was written from (the seed at
// 97694499c, the task-555 work commit), and each literal must differ from the seed text of today. Prior form: every description equal to the seed.
export const FROZEN_347: Record<string, string> = {
  house_details_footprint_min_sqft: 'MF-143 (task-555; Spec 126 section 11a.9; RR-1226, RR-1222 item 4; PLAN-555-v4 section 3.5): the smallest house footprint a user may enter, in square feet (the unit the user types; the mock\'s form: min 100). The typed value is checked against it before the server converts it to square metres for storage; below it the entry is refused with "Enter the footprint in square feet." Starting value 100. Bounds 1 to 1000; it must stay below house_details_footprint_max_sqft. Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 347. CONSUMED by the house-details entry library (src/lib/parcels/house-details-entry.ts: readHouseDetailsSettings).',
  house_details_footprint_max_sqft: 'MF-143 (task-555; Spec 126 section 11a.9; RR-1226, RR-1222 item 4; PLAN-555-v4 section 3.5): the largest house footprint a user may enter, in square feet (the mock\'s form: max 9999). Above it the entry is refused with "Enter the footprint in square feet." No check against the City lot area is made (the operator decides that limit before the switch is turned on). Starting value 9999. Bounds 1000 to 100000 (the input contract\'s outer maximum). Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 347. CONSUMED by the house-details entry library (src/lib/parcels/house-details-entry.ts: readHouseDetailsSettings).',
};
const textOf = (k: string, seedText: string): string => FROZEN_347[k] ?? seedText;
const KEYS = ['house_details_entry_enabled', 'house_details_footprint_min_sqft', 'house_details_footprint_max_sqft', 'house_details_storeys_max', 'house_details_entries_per_day'];

export const migrationProblems = (s: string): string[] => {
  const up = upOf(s);
  const out: string[] = [];
  const inserts = up.match(/INSERT INTO/g) ?? [];
  if (inserts.length !== 1) out.push(`expected exactly one INSERT, found ${inserts.length}`);
  const m = /INSERT INTO logic_variables \(variable_key, variable_value, variable_value_json, description\) VALUES\s+([\s\S]*?)\s+ON CONFLICT \(variable_key\) DO NOTHING;/.exec(up);
  if (!m) { out.push('no INSERT ... ON CONFLICT (variable_key) DO NOTHING'); return out; }
  const rows = [...(m[1] ?? '').matchAll(/\('([a-z_]+)', (-?\d+(?:\.\d+)?), NULL, '((?:[^']|'')*)'\)/g)];
  const keys = rows.map((r) => r[1]);
  if (JSON.stringify(keys) !== JSON.stringify(KEYS)) out.push(`keys ${keys.join(',')} are not the five in order`);
  for (const r of rows) {
    const k = r[1] as string;
    const s0 = SEED[k];
    if (!s0) { out.push(`${k}: not in the seed`); continue; }
    if (Number(r[2]) !== s0.default) out.push(`${k}: the value is not the seed default`);
    if (r[3] !== sql(textOf(k, s0.description))) out.push(`${k}: the description is not byte-identical to the seed`);
  }
  if (/\bUPDATE\b/i.test(up)) out.push('an UPDATE');
  if (/CREATE TABLE|ALTER TABLE|DROP |DELETE FROM/i.test(up)) out.push('a table created or altered, or rows deleted');
  if (!up.trim().startsWith('BEGIN;') || !up.trim().endsWith('COMMIT;')) out.push('not one transaction');
  const down = (s.split(/^--\s*DOWN/m)[1] ?? '').split('\n').slice(1);
  if (down.some((l) => l.trim() !== '' && !l.trim().startsWith('--'))) out.push('a DOWN line is not a comment');
  if (!/WRITTEN, NOT APPLIED/.test(s)) out.push('no WRITTEN, NOT APPLIED header');
  return out;
};

describe('migration 347: the five house-details settings (data, not code; no table)', () => {
  it('the seed holds the five rows with the plan values and bounds; the switch hidden, the four in "MaxBLD Report"', () => {
    const want: Record<string, [number, number, number]> = {
      // task-556 (dated 2026-12-21): the footprint minimum's max bound narrows 1000 -> 999 (the bounds no longer meet); prior [100, 1, 1000].
      house_details_entry_enabled: [0, 0, 0], house_details_footprint_min_sqft: [100, 1, 999], house_details_footprint_max_sqft: [9999, 1000, 100000],
      house_details_storeys_max: [4, 1, 10], house_details_entries_per_day: [5, 1, 100],
    };
    for (const k of KEYS) {
      const [d, mn, mx] = want[k] as [number, number, number];
      expect(SEED[k], k).toMatchObject({ default: d, type: 'number', min: mn, max: mx });
      expect(SEED[k]?.admin, k).toEqual(k === 'house_details_entry_enabled' ? { hidden: 'internal' } : { group: 'MaxBLD Report' });
    }
  });
  it('each description names its consumer (the library, or the route for the entries a day)', () => {
    for (const k of KEYS) {
      const want = k === 'house_details_entries_per_day'
        ? 'CONSUMED by the house-details entry route (src/app/api/parcels/house-details/route.ts).'
        : 'CONSUMED by the house-details entry library (src/lib/parcels/house-details-entry.ts: readHouseDetailsSettings).';
      expect(SEED[k]?.description.endsWith(want), k).toBe(true);
    }
  });
  it('task-556: the two frozen literals differ from the seed text of today (migration 348 carries the new text)', () => {
    for (const [k, v] of Object.entries(FROZEN_347)) expect(SEED[k]?.description, k).not.toBe(v);
  });
  it('the committed migration is clean', () => {
    expect(migrationProblems(read(MIGRATION))).toEqual([]);
  });
  it('RED: a value that differs from the seed', () => {
    expect(migrationProblems(read(MIGRATION).replace("('house_details_storeys_max', 4,", "('house_details_storeys_max', 3,"))).toContain('house_details_storeys_max: the value is not the seed default');
  });
  it('RED: a description that drifts from the seed', () => {
    expect(migrationProblems(read(MIGRATION).replace("('house_details_entries_per_day', 5, NULL, '", "('house_details_entries_per_day', 5, NULL, 'x")).length).toBeGreaterThan(0);
  });
  it('RED: the switch seeded on', () => {
    expect(migrationProblems(read(MIGRATION).replace("('house_details_entry_enabled', 0,", "('house_details_entry_enabled', 1,"))).toContain('house_details_entry_enabled: the value is not the seed default');
  });
  it('RED: the insert without ON CONFLICT DO NOTHING', () => {
    expect(migrationProblems(read(MIGRATION).replace(/\s+ON CONFLICT \(variable_key\) DO NOTHING;/, ';')).length).toBeGreaterThan(0);
  });
  it('RED: an UPDATE, a second INSERT, a table or a missing key', () => {
    const t = read(MIGRATION);
    expect(migrationProblems(t.replace('COMMIT;', "UPDATE logic_variables SET variable_value = 1 WHERE variable_key = 'house_details_entry_enabled';\nCOMMIT;"))).toContain('an UPDATE');
    expect(migrationProblems(t.replace('COMMIT;', "INSERT INTO logic_variables (variable_key) VALUES ('x');\nCOMMIT;")).length).toBeGreaterThan(0);
    expect(migrationProblems(t.replace('COMMIT;', 'CREATE TABLE house_details (id int);\nCOMMIT;'))).toContain('a table created or altered, or rows deleted');
    expect(migrationProblems(t.replace(/,\n\s+\('house_details_entries_per_day'[^\n]*/, '')).length).toBeGreaterThan(0);
  });
  it('RED: an uncommented DOWN line', () => {
    expect(migrationProblems(`${read(MIGRATION)}\nDELETE FROM logic_variables WHERE variable_key = 'house_details_entry_enabled';\n`).length).toBeGreaterThan(0);
  });
});
