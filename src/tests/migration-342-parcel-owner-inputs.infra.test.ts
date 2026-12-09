// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md section 11a.9 (form -> input contract -> McBylaws re-evaluates -> stored,
//            shared results; FE-20 verified > user > City); docs/specs/00-architecture/114_rls_policy_catalog.md section 2 (Class B: RLS on, no
//            policy, the anon and authenticated grants revoked, D-86).
//
// MB-42 / MF-129 (task-97, PLAN-97-v4 section 2.1, T2) · reads migrations/342_parcel_owner_inputs.sql as text (no DB; J6 (task-100) rehearses it on the
// test stack and the operator's typed GO (task-163) applies it, RR-0709). R4 / D-71: "it needs a new table, not a wider check"; "one active row per lot
// and key, history and revert fields as 305". Checks: one transaction; the eleven columns; the key CHECK with the five keys; one named shape CHECK per
// key with each value side written IS NOT NULL / IS NULL (a bare "x > 0" is NULL and a CHECK passes on NULL); source and status CHECKs and the revert
// pairing; the partial unique index, the history index and the entered_by index; RLS on, no policy, the REVOKE; a comment-only DOWN; the words equal
// the building-types.json renovation words; the header names J6 and the GO. Each RED plant is an in-memory copy of the text, never a file edit.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MIGRATION = 'migrations/342_parcel_owner_inputs.sql';
const read = (p: string): string => fs.readFileSync(path.join(ROOT, p), 'utf8');
const exists = (p: string): boolean => fs.existsSync(path.join(ROOT, p));
const upOf = (s: string): string => (s.split(/^--\s*DOWN/m)[0] ?? '').split('\n').filter((l) => !/^\s*--/.test(l)).join('\n');
const headerOf = (s: string): string => s.split(/^BEGIN;/m)[0] ?? '';
const flat = (s: string): string => s.replace(/\s+/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')');
const esc = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const SEED = JSON.parse(read('scripts/seeds/bylaw/building-types.json')) as { renovation: { words: { basement: Record<string, string>; lawful: Record<string, string> } } };
const BASEMENT = Object.values(SEED.renovation.words.basement);
const LAWFUL = Object.values(SEED.renovation.words.lawful);
const KEYS = ['footprint_m2', 'storeys', 'basement', 'empty_lot', 'lawfully_existing_status'];
const list = (ws: string[]): string => ws.map((w) => `'${w}'`).join(', ');

const COLUMNS: [string, RegExp][] = [
  ['id', /\bid bigserial PRIMARY KEY\b/i],
  ['parcel_id', /\bparcel_id integer NOT NULL REFERENCES parcels\(id\)/i],
  ['input_key', /\binput_key text NOT NULL\b/i],
  ['value_num', /\bvalue_num numeric\(12,2\) NULL\b/i],
  ['value_word', /\bvalue_word text NULL\b/i],
  ['source', /\bsource text NOT NULL DEFAULT 'user'/i],
  ['entered_at', /\bentered_at timestamptz NOT NULL DEFAULT now\(\)/i],
  ['entered_by', /\bentered_by uuid NULL REFERENCES auth\.users\(id\) ON DELETE SET NULL/i],
  ['status', /\bstatus text NOT NULL DEFAULT 'active'/i],
  ['reverted_at', /\breverted_at timestamptz NULL\b/i],
  ['reverted_by', /\breverted_by uuid NULL REFERENCES auth\.users\(id\) ON DELETE SET NULL/i],
];

/** The shape CHECK of each key, as PLAN-97-v4 section 2.1 writes it (the words read from the seed). */
const SHAPES: [string, string][] = [
  ['footprint_m2', "input_key <> 'footprint_m2' OR (value_num IS NOT NULL AND value_num > 0 AND value_word IS NULL)"],
  ['storeys', "input_key <> 'storeys' OR (value_num IS NOT NULL AND value_num > 0 AND value_num * 2 = trunc(value_num * 2) AND value_word IS NULL)"],
  ['basement', `input_key <> 'basement' OR (value_word IS NOT NULL AND value_word IN (${list(BASEMENT)}) AND value_num IS NULL)`],
  ['empty_lot', `input_key <> 'empty_lot' OR (value_word IS NOT NULL AND value_word IN (${list(LAWFUL)}) AND value_num IS NULL)`],
  ['lawfully_existing_status', `input_key <> 'lawfully_existing_status' OR (value_word IS NOT NULL AND value_word IN (${list(LAWFUL)}) AND value_num IS NULL)`],
];

export const migrationProblems = (s: string): string[] => {
  const up = flat(upOf(s));
  const out: string[] = [];
  const need = (re: RegExp, what: string): void => { if (!re.test(up)) out.push(what); };
  if (!upOf(s).trim().startsWith('BEGIN;') || !upOf(s).trim().endsWith('COMMIT;')) out.push('not one transaction');
  const table = /CREATE TABLE parcel_owner_inputs \((.*?)\);/i.exec(up)?.[1] ?? '';
  if (!table) out.push('no CREATE TABLE parcel_owner_inputs');
  for (const [name, re] of COLUMNS) if (!re.test(table)) out.push(`column ${name}`);
  const cols = table.split(/,(?![^(]*\))/).map((c) => c.trim()).filter((c) => !/^CONSTRAINT\b/i.test(c));
  if (cols.length !== COLUMNS.length) out.push(`${cols.length} columns, not ${COLUMNS.length}`);
  need(new RegExp(`CONSTRAINT chk_parcel_owner_inputs_key CHECK \\(input_key IN \\(${esc(list(KEYS))}\\)\\)`), 'key CHECK with the five keys');
  for (const [k, body] of SHAPES) need(new RegExp(`CONSTRAINT chk_parcel_owner_inputs_${k} CHECK \\(${esc(body)}\\)`), `shape CHECK ${k}`);
  // A shape CHECK whose value side has no IS NOT NULL passes on NULL: refuse any bare comparison (no IS NOT NULL before it in the same CHECK).
  for (const m of up.matchAll(/CONSTRAINT chk_parcel_owner_inputs_(\w+) CHECK \((.*?)\)(?=, CONSTRAINT|\);|$)/g)) {
    const body = m[2] ?? '';
    if (/value_num > 0/.test(body) && !/value_num IS NOT NULL AND value_num > 0/.test(body)) out.push(`bare value_num > 0 in ${m[1]}`);
    if (/value_word IN/.test(body) && !/value_word IS NOT NULL AND value_word IN/.test(body)) out.push(`bare value_word IN in ${m[1]}`);
  }
  need(/CONSTRAINT chk_parcel_owner_inputs_source CHECK \(source = 'user'\)/, 'source CHECK');
  need(/CONSTRAINT chk_parcel_owner_inputs_status CHECK \(status IN \('active', 'reverted'\)\)/, 'status CHECK');
  need(/CONSTRAINT chk_parcel_owner_inputs_reverted CHECK \(\(status = 'reverted'\) = \(reverted_at IS NOT NULL\)\)/, 'revert pairing CHECK');
  need(/CREATE UNIQUE INDEX uq_parcel_owner_inputs_active ON parcel_owner_inputs \(parcel_id, input_key\) WHERE status = 'active';/, 'partial unique index (one active row per lot and key)');
  need(/CREATE INDEX idx_parcel_owner_inputs_history ON parcel_owner_inputs \(parcel_id, input_key, entered_at DESC\);/, 'history index');
  need(/CREATE INDEX idx_parcel_owner_inputs_entered_by ON parcel_owner_inputs \(entered_by\) WHERE entered_by IS NOT NULL;/, 'entered_by index');
  need(/ALTER TABLE parcel_owner_inputs ENABLE ROW LEVEL SECURITY;/, 'RLS on');
  if (/CREATE POLICY/i.test(up)) out.push('a policy (Class B has none)');
  need(/REVOKE ALL ON parcel_owner_inputs FROM anon, authenticated;/, 'the REVOKE (D-86)');
  if (/logic_variables|UPDATE |DELETE FROM|INSERT INTO/i.test(up)) out.push('a setting, backfill or row write (none in 342)');
  if (/\b343_|parcel_cost_lines/i.test(up)) out.push('names an object of 343');
  const down = (s.split(/^--\s*DOWN/m)[1] ?? '').split('\n').slice(1);
  if (!/^--\s*DOWN/m.test(s)) out.push('no DOWN section');
  if (down.some((l) => l.trim() !== '' && !l.trim().startsWith('--'))) out.push('a DOWN line is not a comment');
  if (!down.join('\n').includes('DROP TABLE IF EXISTS parcel_owner_inputs')) out.push('DOWN misses: DROP TABLE IF EXISTS parcel_owner_inputs');
  const head = headerOf(s);
  if (!/WRITTEN, NOT APPLIED/.test(head)) out.push('header: WRITTEN, NOT APPLIED');
  if (!/J6/.test(head) || !/task-100/.test(head)) out.push('header: J6 (task-100)');
  if (!/typed GO/.test(head) || !/task-163/.test(head)) out.push('header: the typed GO (task-163)');
  if (!/TypeScript key map/.test(head)) out.push('header: a later key ships its TypeScript key map in the same commit');
  if (!/SPEC LINK: docs\/specs\/02-web-admin\/126_maxbld_surface_standard\.md/.test(head)) out.push('header: SPEC LINK 126');
  if (!/SPEC LINK: docs\/specs\/00-architecture\/114_rls_policy_catalog\.md/.test(head)) out.push('header: SPEC LINK 114');
  return out;
};

describe('migration 342: parcel_owner_inputs, the house details store (MB-42, task-97)', () => {
  it('the migration file exists', () => {
    expect(exists(MIGRATION)).toBe(true);
  });
  it('the committed migration is clean', () => {
    expect(migrationProblems(read(MIGRATION))).toEqual([]);
  });
  it('the word lists equal the building-types.json renovation words (basement three words, the lawful pair two)', () => {
    expect(BASEMENT).toEqual(['none', 'unfinished', 'finished']);
    expect(LAWFUL).toEqual(['yes', 'no']);
  });
  it('the semi keys (task-213, increment 7) are not admitted', () => {
    const up = flat(upOf(read(MIGRATION)));
    expect(up).not.toMatch(/wall_distance|semi/);
  });
  it('RED plants: each constraint removed or weakened is caught', () => {
    const t = exists(MIGRATION) ? read(MIGRATION) : '';
    const plants: [string, string | RegExp, string][] = [
      ['a key CHECK naming wall_distance_m', "'lawfully_existing_status'))", "'lawfully_existing_status', 'wall_distance_m'))"],
      ['storeys without the half-step test', ' AND value_num * 2 = trunc(value_num * 2)', ''],
      ['the basement list without finished', "'unfinished', 'finished')", "'unfinished')"],
      ['a bare value_num > 0 (no IS NOT NULL)', "(value_num IS NOT NULL AND value_num > 0 AND value_word IS NULL)", '(value_num > 0 AND value_word IS NULL)'],
      ['no partial unique index', /CREATE UNIQUE INDEX uq_parcel_owner_inputs_active[^;]*;/, ''],
      ['the REVOKE missing', /REVOKE ALL ON parcel_owner_inputs FROM anon, authenticated;/, ''],
      ['no history index', /CREATE INDEX idx_parcel_owner_inputs_history[^;]*;/, ''],
      ['the revert pairing removed', /,\s*CONSTRAINT chk_parcel_owner_inputs_reverted[^\n]*\n/, '\n'],
      ['RLS off', 'ALTER TABLE parcel_owner_inputs ENABLE ROW LEVEL SECURITY;', ''],
    ];
    for (const [name, from, to] of plants) {
      const planted = t.replace(from, to);
      expect(planted, name).not.toBe(t);
      expect(migrationProblems(planted).length, name).toBeGreaterThan(0);
    }
  });
  it('RED: a CREATE POLICY and an uncommented DOWN line are caught', () => {
    const t = read(MIGRATION);
    expect(migrationProblems(t.replace(/COMMIT;/, 'CREATE POLICY p ON parcel_owner_inputs FOR SELECT USING (true);\nCOMMIT;'))).toContain('a policy (Class B has none)');
    expect(migrationProblems(`${t}\nDROP TABLE parcel_owner_inputs;\n`)).toContain('a DOWN line is not a comment');
  });
});
