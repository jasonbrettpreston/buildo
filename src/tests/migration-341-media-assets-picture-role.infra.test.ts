// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7 (dated note 2026-12-07, MF-124: the main, concept and blueprint
//            roles; the lot-size band edges); docs/specs/00-architecture/114_rls_policy_catalog.md section 2 (RLS unchanged: one admin-select policy);
//            docs/specs/02-web-admin/86_control_panel.md section 5 (settings as data).
//
// MF-124 (task-502) · reads migrations/341_media_assets_picture_role_blueprint.sql as text (no DB; the DB job MF124-341 applies it on the
// operator typed GO, RR-0709). RR-0874: three kinds of picture, a concept has none to five blueprints; RR-0632: blueprints belong to concepts only;
// IMG-1 b: six lot-size bands, five edges. Checks: one transaction; role NOT NULL DEFAULT 'main' with its three-value CHECK; concept_asset_id with
// ON DELETE RESTRICT; the kind CHECK with blueprint; the pairing, shape and link-only CHECKs; the guard function and its BEFORE INSERT OR UPDATE
// trigger; media_assets_blueprint_order; media_assets_report_order remade with role; the five settings equal to the seed; no policy; a comment-only
// DOWN naming every reversal; the upload route INSERT names neither new column. Each RED plant is an in-memory copy of the text, never a file edit.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MIGRATION = 'migrations/341_media_assets_picture_role_blueprint.sql';
// task-126 (C3, dated 2026-12-22): ROUTE re-pointed to src/lib/media/write.ts, the one owner of the upload INSERT; prior target src/app/api/admin/media/route.ts.
const ROUTE = 'src/lib/media/write.ts';
const read = (p: string): string => fs.readFileSync(path.join(ROOT, p), 'utf8');
const exists = (p: string): boolean => fs.existsSync(path.join(ROOT, p));
const upOf = (s: string): string => (s.split(/^--\s*DOWN/m)[0] ?? '').split('\n').filter((l) => !/^\s*--/.test(l)).join('\n');
const flat = (s: string): string => s.replace(/\s+/g, ' ');
const SEED = JSON.parse(read('scripts/seeds/logic_variables.json')) as Record<string, { default: number; type: string; min: number; max: number; description: string; on_invalid?: string; admin?: { group?: string } }>;
const sql = (t: string): string => t.replace(/'/g, "''");
// The five edges: sq ft x 0.09290304 rounded half-up to 2 decimals (the numeric(12,2) scale of parcels.lot_size_sqm), derived once (plan section 1).
const EDGES: [string, string, string][] = [
  ['report_image_lot_size_edge1_m2', '92.90', '1,000 sq ft'], ['report_image_lot_size_edge2_m2', '185.81', '2,000 sq ft'],
  ['report_image_lot_size_edge3_m2', '278.71', '3,000 sq ft'], ['report_image_lot_size_edge4_m2', '371.61', '4,000 sq ft'],
  ['report_image_lot_size_edge5_m2', '464.52', '5,000 sq ft'],
];

export const migrationProblems = (s: string): string[] => {
  const up = flat(upOf(s));
  const out: string[] = [];
  const need = (re: RegExp, what: string): void => { if (!re.test(up)) out.push(what); };
  if (!upOf(s).trim().startsWith('BEGIN;') || !upOf(s).trim().endsWith('COMMIT;')) out.push('not one transaction');
  need(/ADD COLUMN role text NOT NULL DEFAULT 'main' CONSTRAINT media_assets_role_known CHECK \(role IN \('main', 'concept', 'blueprint'\)\)/, 'role column');
  need(/ADD COLUMN concept_asset_id uuid NULL CONSTRAINT media_assets_concept_asset_fk REFERENCES media_assets\(asset_id\) ON DELETE RESTRICT/, 'concept_asset_id link with ON DELETE RESTRICT');
  if (/concept_asset_id[^;]*ON DELETE (SET NULL|CASCADE)/.test(up)) out.push('the link clears or cascades');
  need(/ADD CONSTRAINT media_assets_kind_check CHECK \(kind IN \('report_image', 'ad_creative', 'blueprint'\)\)/, 'kind CHECK with blueprint');
  need(/ADD CONSTRAINT media_assets_role_kind_pair CHECK \(\(kind = 'blueprint'\) = \(role = 'blueprint'\) AND \(role <> 'concept' OR kind = 'report_image'\)\)/, 'pairing CHECK');
  need(/ADD CONSTRAINT media_assets_blueprint_shape CHECK \(kind <> 'blueprint' OR \(concept_asset_id IS NOT NULL AND scenario_key IS NULL AND rule IS NULL AND position IS NOT NULL AND position BETWEEN 1 AND 5\)\)/, 'blueprint shape CHECK');
  need(/ADD CONSTRAINT media_assets_link_blueprint_only CHECK \(kind = 'blueprint' OR concept_asset_id IS NULL\)/, 'link-only CHECK');
  need(/CREATE OR REPLACE FUNCTION media_assets_blueprint_target_guard\(\) RETURNS trigger/, 'guard function');
  need(/role = 'concept'/, 'guard reads the target role');
  need(/TG_OP = 'UPDATE' AND OLD\.role = 'concept' AND NEW\.role <> 'concept'/, 'guard refuses a linked concept leaving its role');
  need(/CREATE TRIGGER media_assets_blueprint_target BEFORE INSERT OR UPDATE ON media_assets FOR EACH ROW EXECUTE FUNCTION media_assets_blueprint_target_guard\(\)/, 'guard trigger');
  need(/CREATE UNIQUE INDEX media_assets_blueprint_order ON media_assets \(concept_asset_id, position\) WHERE kind = 'blueprint'/, 'blueprint order index');
  need(/DROP INDEX media_assets_report_order;/, 'report order index dropped');
  need(/CREATE UNIQUE INDEX media_assets_report_order ON media_assets \(scenario_key, rule, role, position\) NULLS NOT DISTINCT WHERE kind = 'report_image'/, 'report order index with role');
  if (/CREATE POLICY|DROP POLICY|ROW LEVEL SECURITY/i.test(up)) out.push('a policy or RLS change');
  const m = /INSERT INTO logic_variables \(variable_key, variable_value, variable_value_json, description\) VALUES (.*?) ON CONFLICT \(variable_key\) DO NOTHING;/.exec(up);
  if (!m) out.push('no settings INSERT ... ON CONFLICT (variable_key) DO NOTHING');
  else {
    const rows = [...(m[1] ?? '').matchAll(/\('([a-z0-9_]+)', (\d+\.\d\d), NULL, '((?:[^']|'')*)'\)/g)];
    if (JSON.stringify(rows.map((r) => r[1])) !== JSON.stringify(EDGES.map((e) => e[0]))) out.push('the five edge keys are not in order');
    for (const r of rows) {
      const want = EDGES.find((e) => e[0] === r[1]);
      if (r[2] !== want?.[1]) out.push(`${r[1]}: the value is not the derived edge`);
      if (Number(r[2]) !== SEED[r[1] as string]?.default) out.push(`${r[1]}: the value is not the seed default`);
      if (r[3] !== sql(flat(SEED[r[1] as string]?.description ?? ''))) out.push(`${r[1]}: the description is not the seed description`);
    }
  }
  const down = (s.split(/^--\s*DOWN/m)[1] ?? '').split('\n').slice(1);
  if (down.some((l) => l.trim() !== '' && !l.trim().startsWith('--'))) out.push('a DOWN line is not a comment');
  const d = down.join('\n');
  for (const r of ['DROP TRIGGER IF EXISTS media_assets_blueprint_target', 'DROP FUNCTION IF EXISTS media_assets_blueprint_target_guard', 'DROP INDEX IF EXISTS media_assets_blueprint_order',
    'DROP CONSTRAINT IF EXISTS media_assets_role_kind_pair', 'DROP CONSTRAINT IF EXISTS media_assets_blueprint_shape', 'DROP CONSTRAINT IF EXISTS media_assets_link_blueprint_only',
    "CHECK (kind IN ('report_image', 'ad_creative'))", 'ON media_assets (scenario_key, rule, position) NULLS NOT DISTINCT', 'DROP COLUMN IF EXISTS concept_asset_id', 'DROP COLUMN IF EXISTS role',
    'DELETE FROM logic_variables', "DELETE FROM schema_migrations WHERE filename = '341_media_assets_picture_role_blueprint.sql'"]) {
    if (!d.includes(r)) out.push(`DOWN misses: ${r}`);
  }
  return out;
};

describe('migration 341: the picture role, the blueprint link and the lot-size edges (RR-0874, RR-0632, IMG-1 b)', () => {
  it('the migration file exists', () => {
    expect(exists(MIGRATION)).toBe(true);
  });
  it('the committed migration is clean', () => {
    expect(migrationProblems(read(MIGRATION))).toEqual([]);
  });
  it('the seed holds the five edges in "MaxBLD Report": the derived values, bounds 1 to 100000, no on_invalid, the sq ft edge first, task-485 named', () => {
    for (const [k, v, ft] of EDGES) {
      expect(SEED[k], k).toMatchObject({ default: Number(v), type: 'number', min: 1, max: 100000, admin: { group: 'MaxBLD Report' } });
      expect(SEED[k]?.on_invalid, k).toBeUndefined();
      expect(SEED[k]?.description.startsWith(ft), k).toBe(true);
      expect(SEED[k]?.description, k).toContain('task-485');
      expect(SEED[k]?.description, k).toContain('migration 341');
    }
  });
  // task-485 (MF-130) moves this pin once: the upload route now names role, rule and concept_asset_id (a role-less post inserts main, rule NULL).
  it('the upload route INSERT names role, rule and concept_asset_id after the nine columns of 300 (task-485)', () => {
    const ins = /INSERT INTO media_assets \(([^)]*)\)/.exec(read(ROUTE));
    expect(ins?.[1]).toBe('asset_id, kind, path, mime, bytes, alt, scenario_key, position, uploaded_by, role, rule, concept_asset_id');
  });
  it('RED plants: each constraint removed or weakened is caught', () => {
    const t = exists(MIGRATION) ? read(MIGRATION) : '';
    const plants: [string, string | RegExp, string][] = [
      ['role CHECK without blueprint', "CHECK (role IN ('main', 'concept', 'blueprint'))", "CHECK (role IN ('main', 'concept'))"],
      ['pairing CHECK removed', /ALTER TABLE media_assets ADD CONSTRAINT media_assets_role_kind_pair[^;]*;/, ''],
      ['shape position 1 to 6', 'position BETWEEN 1 AND 5', 'position BETWEEN 1 AND 6'],
      ['shape without position IS NOT NULL', 'position IS NOT NULL AND ', ''],
      ['link-only CHECK removed', /ALTER TABLE media_assets ADD CONSTRAINT media_assets_link_blueprint_only[^;]*;/, ''],
      ['kind CHECK without blueprint', "CHECK (kind IN ('report_image', 'ad_creative', 'blueprint'))", "CHECK (kind IN ('report_image', 'ad_creative'))"],
      ['trigger removed', /CREATE TRIGGER media_assets_blueprint_target[^;]*;/, ''],
      ['ON DELETE SET NULL on the link', 'REFERENCES media_assets(asset_id) ON DELETE RESTRICT', 'REFERENCES media_assets(asset_id) ON DELETE SET NULL'],
      ['blueprint order index removed', /CREATE UNIQUE INDEX media_assets_blueprint_order[^;]*;/, ''],
      ['report order index without role', '(scenario_key, rule, role, position)', '(scenario_key, rule, position)'],
    ];
    for (const [name, from, to] of plants) {
      const planted = t.replace(from, to);
      expect(planted, name).not.toBe(t);
      expect(migrationProblems(planted).length, name).toBeGreaterThan(0);
    }
  });
  it('RED: a policy, a value off the seed, an uncommented DOWN line', () => {
    const t = read(MIGRATION);
    expect(migrationProblems(t.replace('COMMIT;', 'CREATE POLICY p ON media_assets FOR SELECT USING (true);\nCOMMIT;'))).toContain('a policy or RLS change');
    expect(migrationProblems(t.replace("('report_image_lot_size_edge2_m2', 185.81,", "('report_image_lot_size_edge2_m2', 185.80,")).length).toBeGreaterThan(0);
    expect(migrationProblems(`${t}\nDROP TABLE media_assets;\n`)).toContain('a DOWN line is not a comment');
  });
});
