// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md item 12 (the reach settings "seeded by one settings migration (an operator DB job)");
//            docs/specs/02-web-admin/86_control_panel.md section 5.
//
// MF-110 (task-487, Phase A part A3) · migration 338 on the repo's disposable testcontainer (every migration applied by the harness). Run by the
// DB job MF110-338's rehearsal driver (red before its c2, green after its c3), never by the lane. Checks: the seven rows exist with the seed default
// as variable_value, variable_value_json NULL and the seed description; neighbourSettings reads them as good; a re-apply of the migration's UP text
// inserts nothing and changes no value (ON CONFLICT (variable_key) DO NOTHING). Read-only apart from the idempotent re-apply.
import fs from 'node:fs';
import path from 'node:path';
import type { Pool } from 'pg';
import { beforeAll, describe, expect, it } from 'vitest';
import { dbAvailable, getTestPool } from './setup-testcontainer';
import { neighbourSettings, NEIGHBOUR_SETTING_KEYS, type NeighbourSettingRow } from '@/lib/report-projection/neighbours';

const ROOT = path.resolve(__dirname, '..', '..', '..');
const SEED = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/seeds/logic_variables.json'), 'utf8')) as Record<string, { default: number; description: string }>;
const MIGRATION = fs.readFileSync(path.join(ROOT, 'migrations/338_nearby_coa_reach_settings.sql'), 'utf8');
const UP = (MIGRATION.split(/^--\s*DOWN/m)[0] ?? '').split('\n').filter((l) => !/^\s*--/.test(l)).join('\n');
const KEYS: string[] = Object.values(NEIGHBOUR_SETTING_KEYS);

const readRows = async (pool: Pool) =>
  (await pool.query<{ variable_key: string; variable_value: string; variable_value_json: unknown; description: string }>(
    'SELECT variable_key, variable_value::text AS variable_value, variable_value_json, description FROM logic_variables WHERE variable_key = ANY($1::text[]) ORDER BY variable_key',
    [KEYS],
  )).rows;

describe.skipIf(!dbAvailable())('MF-110 migration 338: the seven neighbours settings (live DB)', () => {
  let pool: Pool;
  beforeAll(() => {
    pool = getTestPool() as Pool;
  });

  it('the seven rows exist with the seed values and descriptions, number rows with variable_value_json NULL', async () => {
    const rows = await readRows(pool);
    expect(rows.map((r) => r.variable_key)).toEqual([...KEYS].sort());
    for (const r of rows) {
      expect(Number(r.variable_value), r.variable_key).toBe(SEED[r.variable_key]?.default);
      expect(r.variable_value_json, r.variable_key).toBeNull();
      expect(r.description, r.variable_key).toBe(SEED[r.variable_key]?.description);
    }
  });

  it('neighbourSettings reads the stored rows as good (reach per family, all years, 10 cards)', async () => {
    const rows: NeighbourSettingRow[] = (await readRows(pool)).map((r) => ({ variable_key: r.variable_key, variable_value: r.variable_value }));
    expect(neighbourSettings(rows, { today: '2026-12-02', centroid: { lat: 43.65, lng: -79.38 } })).toEqual({
      reach: { detached: 400, secondary_suite: 400, rear_suite: 750, houseplex: 1000, renovation_expand: 400 }, since: null, cardsMax: 10,
    });
  });

  it('a re-apply of the UP text inserts nothing and changes no value', async () => {
    const before = await readRows(pool);
    const count = async () => Number((await pool.query<{ n: string }>('SELECT count(*)::text AS n FROM logic_variables')).rows[0]?.n);
    const n0 = await count();
    await pool.query(UP);
    expect(await count()).toBe(n0);
    expect(await readRows(pool)).toEqual(before);
  });
});
