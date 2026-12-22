// SPEC LINK: docs/specs/00-architecture/114_rls_policy_catalog.md section 2 (Class B user_tracked_lots, Class E placements);
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md section 6.3 rows 4-6 (the placements seed); docs/specs/03-mobile/99_mobile_state_architecture.md section 4 B1.
//
// MF-157 (task-569, McAdopt card 11, ADOPT.STORED; PLAN-569-v3 sections 3.1, 3.2 and 5 T3) · reads migrations 349 and 350 as text (no DB; the
// orchestrator's DB job MF157-349 rehearses both on the test stack, the operator's typed GO applies them on dev; its live twin is
// src/tests/db/user-tracked-lots.db.test.ts). 349: exactly one ADD COLUMN IF NOT EXISTS saved_concept_asset_id uuid NULL REFERENCES
// media_assets(asset_id) ON DELETE SET NULL, no table, index, grant, revoke or policy, one transaction, the WRITTEN, NOT APPLIED and Rollback header
// lines, a comment-only DOWN. 350: one placements INSERT whose keys equal ad-contract.json caller_resolved_slots, ON CONFLICT (placement_key) DO
// NOTHING, and no other statement. Each RED plant is an in-memory copy of the text.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const M349 = 'migrations/349_user_tracked_lots_saved_concept.sql';
const M350 = 'migrations/350_placements_ad_positions.sql';
const textOf = (p: string): string => (fs.existsSync(path.join(ROOT, p)) ? fs.readFileSync(path.join(ROOT, p), 'utf8') : '');
/** The UP half with comment lines dropped. */
const upOf = (s: string): string => (s.split(/^--\s*DOWN/m)[0] ?? '').split('\n').filter((l) => !/^\s*--/.test(l)).join('\n');
const downLines = (s: string): string[] => (s.split(/^--\s*DOWN/m)[1] ?? '').split('\n').slice(1);
const CONTRACT = JSON.parse(textOf('scripts/surfaces/_schema/ad-contract.json')) as { caller_resolved_slots?: string[] };
const ADD = 'ALTER TABLE user_tracked_lots ADD COLUMN IF NOT EXISTS saved_concept_asset_id uuid NULL REFERENCES media_assets(asset_id) ON DELETE SET NULL;';

const common = (s: string): string[] => {
  const out: string[] = [];
  const up = upOf(s).trim();
  if (!up.startsWith('BEGIN;') || !up.endsWith('COMMIT;')) out.push('not one transaction');
  if (/CREATE TABLE|CREATE INDEX|\bGRANT\b|\bREVOKE\b|POLICY/i.test(up)) out.push('a table, index, grant, revoke or policy');
  if (downLines(s).some((l) => l.trim() !== '' && !l.trim().startsWith('--'))) out.push('a DOWN line is not a comment');
  if (!/^-- WRITTEN, NOT APPLIED here: /m.test(s)) out.push('no WRITTEN, NOT APPLIED header line');
  if (!/^-- Rollback: the commented DOWN and the job MF157-349 r-restore/m.test(s)) out.push('no Rollback header line');
  return out;
};
export const problems349 = (s: string): string[] => {
  if (s === '') return ['349 is missing'];
  const out = common(s);
  const up = upOf(s);
  if (up.split(ADD).length - 1 !== 1) out.push('not exactly one ADD COLUMN of saved_concept_asset_id with the SET NULL FK');
  const stmts = up.split(';').map((x) => x.trim()).filter((x) => x !== '');
  if (stmts.length !== 3) out.push(`expected BEGIN, the ALTER and COMMIT, found ${stmts.length} statements`);
  // the FK clause's own ON DELETE SET NULL is not a data write: the ADD statement is taken out before the check
  if (/\bUPDATE\b|\bINSERT\b|\bDELETE\b|\bDROP\b/i.test(up.split(ADD).join(''))) out.push('a data write or a drop');
  return out;
};
export const problems350 = (s: string, slots: readonly string[] = CONTRACT.caller_resolved_slots ?? []): string[] => {
  if (s === '') return ['350 is missing'];
  const out = common(s);
  const up = upOf(s);
  if ((up.match(/INSERT INTO/g) ?? []).length !== 1) out.push('not exactly one INSERT');
  const m = /INSERT INTO placements \(placement_key, surface_archetype, max_slots, disclosure_required\) VALUES([\s\S]*?)\s+ON CONFLICT \(placement_key\) DO NOTHING;/.exec(up);
  if (!m) { out.push('no placements INSERT ... ON CONFLICT (placement_key) DO NOTHING'); return out; }
  const keys = [...(m[1] ?? '').matchAll(/\('([a-z0-9_]+)', 'REPORT', 1, true\)/g)].map((r) => r[1]);
  if (JSON.stringify(keys) !== JSON.stringify([...slots])) out.push(`keys ${keys.join(',')} differ from caller_resolved_slots ${slots.join(',')}`);
  const stmts = up.split(';').map((x) => x.trim()).filter((x) => x !== '');
  if (stmts.length !== 3) out.push(`expected BEGIN, the INSERT and COMMIT, found ${stmts.length} statements`);
  if (/\bUPDATE\b|\bDELETE\b|\bALTER\b|\bDROP\b/i.test(up)) out.push('another statement');
  return out;
};

describe('MF-157 migration 349: one nullable column on the lot heart row', () => {
  it('the file holds exactly the ADD COLUMN with the SET NULL FK, in one transaction, and nothing else', () => {
    expect(problems349(textOf(M349))).toEqual([]);
  });
  it('RED plants: a second statement, an index, a RESTRICT FK, an uncommented DOWN line, a lost header line', () => {
    const s = textOf(M349);
    expect(problems349(s.replace('COMMIT;', 'UPDATE user_tracked_lots SET saved_concept_asset_id = NULL;\nCOMMIT;')).join('\n')).toMatch(/statements|data write/);
    expect(problems349(s.replace('COMMIT;', 'CREATE INDEX x ON user_tracked_lots (saved_concept_asset_id);\nCOMMIT;')).join('\n')).toMatch(/index/);
    expect(problems349(s.replace('ON DELETE SET NULL;', 'ON DELETE RESTRICT;')).join('\n')).toMatch(/not exactly one ADD COLUMN/);
    expect(problems349(s.replace('--   ALTER TABLE', '  ALTER TABLE')).join('\n')).toMatch(/DOWN line is not a comment/);
    expect(problems349(s.replace('-- WRITTEN, NOT APPLIED here: ', '-- written: ')).join('\n')).toMatch(/WRITTEN, NOT APPLIED/);
    expect(problems349(s.replace('-- Rollback: ', '-- Undo: ')).join('\n')).toMatch(/Rollback/);
  });
});

describe('MF-157 migration 350: the four ad positions as placement rows', () => {
  it('one placements INSERT of the caller-resolved slots, ON CONFLICT DO NOTHING, and no other statement', () => {
    expect(CONTRACT.caller_resolved_slots).toEqual(['ad_position_1', 'ad_position_2', 'ad_position_3', 'ad_position_4']);
    expect(problems350(textOf(M350))).toEqual([]);
  });
  it('RED plants: a dropped key, a key outside the slots, a max_slots 2 tuple, no ON CONFLICT, a second statement', () => {
    const s = textOf(M350);
    expect(problems350(s.replace(/,\s*\('ad_position_4', 'REPORT', 1, true\)/, '')).join('\n')).toMatch(/differ from caller_resolved_slots/);
    expect(problems350(s.replace("('ad_position_4',", "('banner_top', 'REPORT', 1, true),\n  ('ad_position_4',")).join('\n')).toMatch(/differ from caller_resolved_slots/);
    expect(problems350(s.replace("('ad_position_2', 'REPORT', 1, true)", "('ad_position_2', 'REPORT', 2, true)")).join('\n')).toMatch(/differ from caller_resolved_slots/);
    expect(problems350(s.replace(/\s+ON CONFLICT \(placement_key\) DO NOTHING/, '')).join('\n')).toMatch(/ON CONFLICT/);
    expect(problems350(s.replace('COMMIT;', "DELETE FROM placements WHERE placement_key = 'scenario_card';\nCOMMIT;")).join('\n')).toMatch(/statements|another statement/);
  });
});
