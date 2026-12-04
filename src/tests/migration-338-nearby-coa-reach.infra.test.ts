// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md item 12 (the reach settings "seeded by one settings migration (an operator DB job)");
//            docs/specs/02-web-admin/86_control_panel.md section 5; docs/specs/02-web-admin/128_surface_standard_policy.md Rule 3 (values as data).
//
// MF-110 (task-487, Phase A part A3) · reads migrations/338_nearby_coa_reach_settings.sql as text (no DB; the orchestrator's DB job MF110-338 applies it).
// The seven settings approved by RR-0667 ASK 3, with the operator's answers of 2026-12-02: the since date a number written YYYYMMDD, 0 = all years
// (RR-0686 Q2); up to 10 cards (RR-0685 and RR-0686 Q5). Checks: exactly one INSERT of the seven keys; each value the seed default; each description
// byte-identical to the seed; number rows with variable_value_json NULL; ON CONFLICT (variable_key) DO NOTHING; no UPDATE; one transaction; a
// comment-only DOWN. Each RED plant is an in-memory copy of the text, never a file edit.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MIGRATION = 'migrations/338_nearby_coa_reach_settings.sql';
const read = (p: string): string => fs.readFileSync(path.join(ROOT, p), 'utf8');
const upOf = (s: string): string => (s.split(/^--\s*DOWN/m)[0] ?? '').split('\n').filter((l) => !/^\s*--/.test(l)).join('\n');
const SEED = JSON.parse(read('scripts/seeds/logic_variables.json')) as Record<string, { default: number; type: string; min: number; max: number; description: string; admin?: { group?: string } }>;
const sql = (t: string): string => t.replace(/'/g, "''");
const KEYS = [
  'nearby_coa_reach_m_detached', 'nearby_coa_reach_m_secondary_suite', 'nearby_coa_reach_m_rear_suite', 'nearby_coa_reach_m_houseplex',
  'nearby_coa_reach_m_renovation_expand', 'nearby_coa_since_date', 'nearby_coa_cards_max',
];

export const migrationProblems = (s: string): string[] => {
  const up = upOf(s);
  const out: string[] = [];
  const inserts = up.match(/INSERT INTO/g) ?? [];
  if (inserts.length !== 1) out.push(`expected exactly one INSERT, found ${inserts.length}`);
  const m = /INSERT INTO logic_variables \(variable_key, variable_value, variable_value_json, description\) VALUES\s+([\s\S]*?)\s+ON CONFLICT \(variable_key\) DO NOTHING;/.exec(up);
  if (!m) { out.push('no INSERT ... ON CONFLICT (variable_key) DO NOTHING'); return out; }
  const rows = [...(m[1] ?? '').matchAll(/\('([a-z_]+)', (-?\d+(?:\.\d+)?), NULL, '((?:[^']|'')*)'\)/g)];
  const keys = rows.map((r) => r[1]);
  if (JSON.stringify(keys) !== JSON.stringify(KEYS)) out.push(`keys ${keys.join(',')} are not the seven in order`);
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
  const down = (s.split(/^--\s*DOWN/m)[1] ?? '').split('\n').slice(1);
  if (down.some((l) => l.trim() !== '' && !l.trim().startsWith('--'))) out.push('a DOWN line is not a comment');
  return out;
};

describe('migration 338: the seven neighbours settings (data, not code)', () => {
  it('the seed holds the seven rows in "MaxBLD Report" with the ruled values and bounds (RR-0667 ASK 3; RR-0686 Q2 and Q5)', () => {
    const want: Record<string, [number, number, number]> = {
      nearby_coa_reach_m_detached: [400, 50, 3000], nearby_coa_reach_m_secondary_suite: [400, 50, 3000], nearby_coa_reach_m_rear_suite: [750, 50, 3000],
      nearby_coa_reach_m_houseplex: [1000, 50, 3000], nearby_coa_reach_m_renovation_expand: [400, 50, 3000], nearby_coa_since_date: [0, 0, 99991231],
      nearby_coa_cards_max: [10, 1, 10],
    };
    for (const k of KEYS) {
      const [d, mn, mx] = want[k] as [number, number, number];
      expect(SEED[k], k).toMatchObject({ default: d, type: 'number', min: mn, max: mx, admin: { group: 'MaxBLD Report' } });
    }
  });
  it('the committed migration is clean', () => {
    expect(migrationProblems(read(MIGRATION))).toEqual([]);
  });
  it('RED: a value that differs from the seed', () => {
    expect(migrationProblems(read(MIGRATION).replace("('nearby_coa_reach_m_houseplex', 1000,", "('nearby_coa_reach_m_houseplex', 900,"))).toContain('nearby_coa_reach_m_houseplex: the value is not the seed default');
  });
  it('RED: a description that drifts from the seed', () => {
    expect(migrationProblems(read(MIGRATION).replace("('nearby_coa_cards_max', 10, NULL, '", "('nearby_coa_cards_max', 10, NULL, 'x")).length).toBeGreaterThan(0);
  });
  it('RED: the insert without ON CONFLICT DO NOTHING', () => {
    expect(migrationProblems(read(MIGRATION).replace(/\s+ON CONFLICT \(variable_key\) DO NOTHING;/, ';')).length).toBeGreaterThan(0);
  });
  it('RED: an UPDATE, a second INSERT or a missing key', () => {
    const t = read(MIGRATION);
    expect(migrationProblems(t.replace('COMMIT;', "UPDATE logic_variables SET variable_value = 1 WHERE variable_key = 'nearby_coa_cards_max';\nCOMMIT;"))).toContain('an UPDATE');
    expect(migrationProblems(t.replace('COMMIT;', "INSERT INTO logic_variables (variable_key) VALUES ('x');\nCOMMIT;")).length).toBeGreaterThan(0);
    expect(migrationProblems(t.replace(/,\n\s+\('nearby_coa_cards_max'[^\n]*/, '')).length).toBeGreaterThan(0);
  });
  it('RED: an uncommented DOWN line', () => {
    expect(migrationProblems(`${read(MIGRATION)}\nDELETE FROM logic_variables WHERE variable_key = 'nearby_coa_cards_max';\n`).length).toBeGreaterThan(0);
  });
  // task-142: the secondary-suite neighbours family as approved (RR-0734 the sentence; RR-0691 2 Unit - Semi-detached in, Converted House out).
  const SECONDARY_SUITE_FAMILY = '(scope_tags holds secondary-suite, or structure_type 2 Unit - Detached (a duplex) or 2 Unit - Semi-detached, or the permit work type Second Suite (New); Converted House is not included; RR-0685, RR-0686 Q3 and RR-0691, for the neighbours only)';
  it('the secondary-suite description carries the family approved by RR-0734 (RR-0691), in the seed and the migration', () => {
    expect(SEED.nearby_coa_reach_m_secondary_suite?.description).toContain(SECONDARY_SUITE_FAMILY);
    expect(read(MIGRATION)).toContain(sql(SECONDARY_SUITE_FAMILY));
    expect(read(MIGRATION)).not.toContain('2 Unit - Detached, a duplex;');
  });
});
