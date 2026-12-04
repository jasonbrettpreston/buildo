// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md items 9 and 12 to 18 (the neighbours answer: the reach and any date window are
//            always printed; "decided" is keyed on the classified decision text only); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
//            FE-54, FE-65; docs/specs/00_engineering_standards.md (parameterised SQL).
//
// MF-110 · task-506 commit 1 (T10): the stored neighbours read (src/lib/report-projection/read-stored.ts readCoaNeighbours) against a live database.
// The subject lot and its neighbours sit far out in the Pacific (the compute-centroids-full-recompute.db.test.ts isolation), each planted with
// ST_Project at an exact geodesic distance and bearing, so no real City row is in reach. Every reach is set to 400 m here, so the box of the read is
// the 400 m box (the largest reach) and the edge rows test it. The stored coordinates are DECIMAL(10,7) (about 1 cm), so the edge rows sit at 399 m
// and 399.9 m and the exactly-at-reach case stays with selectNeighbours (report-neighbours.logic.test.ts). The settings are restored after the file.
// Run by the orchestrator only, on a throw-away container: npm run test:db (skipped unless BUILDO_TEST_DB=1).
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { Pool, PoolClient } from 'pg';
import { dbAvailable, getTestPool } from './setup-testcontainer';
import { makeCoaNeighbourApplication, makeCoaNeighbourPermit, type CoaNeighbourApplicationRow } from '../factories';
import { readCoaNeighbours, type InTransaction, type Queryable } from '@/lib/report-projection/read-stored';
import type { LotFacts } from '@/lib/report-projection/project';
import { NEIGHBOUR_SETTING_KEYS } from '@/lib/report-projection/neighbours';

const pool = getTestPool() as Pool | null;
const FX = 'T506NBR';
const LAT = -45.5;
const LNG = 165.5;
const TIMEOUT_KEY = 'parcel_tool_meter_statement_timeout_ms';
const SETTINGS: Record<string, number> = {
  [NEIGHBOUR_SETTING_KEYS.reachDetached]: 400,
  [NEIGHBOUR_SETTING_KEYS.reachSecondarySuite]: 400,
  [NEIGHBOUR_SETTING_KEYS.reachRearSuite]: 400,
  [NEIGHBOUR_SETTING_KEYS.reachHouseplex]: 400,
  [NEIGHBOUR_SETTING_KEYS.reachRenovationExpand]: 400,
  [NEIGHBOUR_SETTING_KEYS.sinceDate]: 0,
  [NEIGHBOUR_SETTING_KEYS.cardsMax]: 10,
  [TIMEOUT_KEY]: 5000,
};

type Call = { text: string; values: unknown[] | undefined };

/** The pool's own one-client transaction (the withTransaction shape), with every statement text and its values recorded. */
function txOn(p: Pool, calls: Call[], after?: (c: PoolClient) => Promise<void>): InTransaction {
  return async (fn) => {
    const client = await p.connect();
    try {
      await client.query('BEGIN');
      const recording = { query: (text: string, values?: unknown[]) => { calls.push({ text, values }); return client.query(text, values); } } as unknown as Queryable;
      const out = await fn(recording);
      if (after) await after(client);
      await client.query('COMMIT');
      return out;
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  };
}

describe.skipIf(!dbAvailable())('T10 task-506: the stored neighbours read (live DB)', () => {
  if (!pool) {
    if (process.env.BUILDO_TEST_DB === '1' || process.env.CI === 'true') throw new Error('dbAvailable() is true but pool is missing — refusing to silently register zero tests.');
    return;
  }
  let lot: LotFacts;
  let prior: Array<{ variable_key: string; variable_value: string }> = [];

  /** Plants one application at `metres` from the subject centroid on `bearing` degrees (0 north, 90 east); its lat/lng come from ST_Project. */
  async function plant(row: Partial<CoaNeighbourApplicationRow>, metres: number, bearing: number): Promise<void> {
    const a = makeCoaNeighbourApplication({ application_number: `${FX}-${metres}-${bearing}`, ...row });
    await pool!.query(
      `WITH pt AS (SELECT ST_Project(ST_MakePoint($13::float8, $14::float8)::geography, $15::float8, radians($16::float8))::geometry AS g)
       INSERT INTO coa_applications (application_number, address, description, decision, decision_date, hearing_date, structure_type, scope_tags,
              project_type, coa_type_class, zoning_dominant_parcel_id, linked_permit_num, latitude, longitude)
       SELECT $1, $2, $3, $4, $5::date, $6::date, $7, $8::text[], $9, $10, $11, $12, ST_Y(g), ST_X(g) FROM pt`,
      [a.application_number, a.address, a.description, a.decision, a.decision_date, a.hearing_date, a.structure_type, a.scope_tags, a.project_type,
        a.coa_type_class, a.zoning_dominant_parcel_id, a.linked_permit_num, LNG, LAT, metres, bearing],
    );
  }

  beforeAll(async () => {
    const keys = Object.keys(SETTINGS);
    prior = (await pool.query(`SELECT variable_key, variable_value::text AS variable_value FROM logic_variables WHERE variable_key = ANY($1::text[])`, [keys])).rows;
    await pool.query(
      `INSERT INTO logic_variables (variable_key, variable_value, description)
       SELECT k, v, 'task-506 T10 test seed' FROM unnest($1::text[], $2::numeric[]) AS t(k, v)
       ON CONFLICT (variable_key) DO UPDATE SET variable_value = EXCLUDED.variable_value`,
      [keys, keys.map((k) => SETTINGS[k])],
    );
    const box = JSON.stringify({ type: 'Polygon', coordinates: [[[LNG - 0.0001, LAT - 0.0001], [LNG + 0.0001, LAT - 0.0001], [LNG + 0.0001, LAT + 0.0001], [LNG - 0.0001, LAT + 0.0001], [LNG - 0.0001, LAT - 0.0001]]] });
    const p = (await pool.query<{ id: number; parcel_id: string }>(
      `INSERT INTO parcels (parcel_id, feature_type, geometry, geom, centroid_lat, centroid_lng)
       VALUES ($1, 'TEST', $2::jsonb, ST_SetSRID(ST_GeomFromGeoJSON($2::text), 4326), $3, $4) RETURNING id, parcel_id`,
      [`${FX}-LOT`, box, LAT, LNG],
    )).rows[0]!;
    lot = { id: Number(p.id), parcel_id: p.parcel_id, address: null, zoning: null, columns: {} };
    await plant({}, 399, 0);
    await plant({}, 401, 0);
    await plant({ decision: 'Refused' }, 399, 90);
    await plant({}, 399, 270);
    await plant({}, 399.9, 180);
    await plant({ zoning_dominant_parcel_id: lot.id }, 100, 45);
    await plant({ decision: 'Deferred' }, 100, 135);
    await plant({ structure_type: '3+ Unit - Detached' }, 200, 225);
    await plant({ linked_permit_num: `${FX}-P1` }, 300, 315);
    for (const rev of ['00', '01']) {
      const pm = makeCoaNeighbourPermit({ permit_num: `${FX}-P1`, revision_num: rev, residential_sqm: rev === '01' ? 240 : 200 });
      await pool.query('INSERT INTO permits (permit_num, revision_num, residential_sqm, work) VALUES ($1, $2, $3, $4)', [pm.permit_num, pm.revision_num, pm.residential_sqm, pm.work]);
    }
  });

  afterAll(async () => {
    await pool.query('DELETE FROM coa_applications WHERE application_number LIKE $1', [`${FX}-%`]);
    await pool.query('DELETE FROM permits WHERE permit_num LIKE $1', [`${FX}-%`]);
    await pool.query('DELETE FROM parcels WHERE parcel_id LIKE $1', [`${FX}-%`]);
    const keys = Object.keys(SETTINGS);
    await pool.query('DELETE FROM logic_variables WHERE variable_key = ANY($1::text[])', [keys]);
    if (prior.length) {
      await pool.query(
        `INSERT INTO logic_variables (variable_key, variable_value, description)
         SELECT k, v, 'restored by task-506 T10 teardown' FROM unnest($1::text[], $2::numeric[]) AS t(k, v)`,
        [prior.map((r) => r.variable_key), prior.map((r) => r.variable_value)],
      );
    }
    await pool.end();
  });

  it('counts the decided detached rows in reach: 399 m north, east and west and the 399.9 m south edge in; 401 m out; the lot own, undecided and other-family rows out', async () => {
    const r = await readCoaNeighbours(lot, txOn(pool, []));
    expect(r.status).toBe('read');
    if (r.status !== 'read') return;
    const det = r.result.detached as { approved: number; refused: number; cards: Array<{ application_number: string }> };
    expect(det.approved).toBe(4); // 399 N, 399 W, 399.9 S, 300 NW (with its permit)
    expect(det.refused).toBe(1); // 399 E
    const names = det.cards.map((c) => c.application_number);
    for (const out of ['401-0', '100-45', '100-135', '200-225']) expect(names).not.toContain(`${FX}-${out}`);
    expect(r.reach_m.detached).toBe(400);
    expect(r.since).toBeNull();
    expect((r.result.houseplex as { approved: number }).approved).toBe(1);
  });

  it('one application with two permit revisions is one card and one count, with the newest revision floor area', async () => {
    const r = await readCoaNeighbours(lot, txOn(pool, []));
    if (r.status !== 'read') throw new Error(`expected read, got ${r.status}`);
    const det = r.result.detached as { cards: Array<{ application_number: string; floor_area_sqm: number | null }> };
    const mine = det.cards.filter((c) => c.application_number === `${FX}-300-315`);
    expect(mine).toHaveLength(1);
    expect(mine[0]?.floor_area_sqm).toBe(240);
  });

  it('every statement is static text, parameterised by the lot id, and the time limit is set first', async () => {
    const calls: Call[] = [];
    await readCoaNeighbours(lot, txOn(pool, calls));
    expect(calls).toHaveLength(4);
    expect(calls[0]?.values).toEqual([TIMEOUT_KEY]);
    expect(calls[1]?.text).toMatch(/set_config\('statement_timeout', \$1, true\)/);
    expect(calls[1]?.values).toEqual(['5000ms']);
    expect(calls.slice(2).every((c) => Array.isArray(c.values) && c.values[0] === lot.id)).toBe(true);
    // The same text for another lot: nothing of the lot is written into a statement.
    const other: Call[] = [];
    await readCoaNeighbours({ ...lot, id: lot.id + 100000, parcel_id: `${FX}-NONE` }, txOn(pool, other));
    expect(other.slice(0, 3).map((c) => c.text)).toEqual(calls.slice(0, 3).map((c) => c.text));
    for (const c of calls) expect(c.text).not.toContain(lot.parcel_id);
  });

  it('a statement past the time limit throws (the caller logs it and shows Not yet available)', async () => {
    await pool.query('UPDATE logic_variables SET variable_value = 500 WHERE variable_key = $1', [TIMEOUT_KEY]);
    try {
      await expect(readCoaNeighbours(lot, txOn(pool, [], async (c) => { await c.query('SELECT pg_sleep(1.5)'); }))).rejects.toThrow(/statement timeout/);
    } finally {
      await pool.query('UPDATE logic_variables SET variable_value = 5000 WHERE variable_key = $1', [TIMEOUT_KEY]);
    }
  });

  it('a lot with no centroid is bad, naming centroid:missing, and reads no coa row', async () => {
    const calls: Call[] = [];
    const r = await readCoaNeighbours({ ...lot, id: -1 }, txOn(pool, calls));
    expect(r).toEqual({ status: 'bad', bad: ['centroid:missing'] });
    expect(calls.some((c) => /coa_applications/.test(c.text))).toBe(false);
  });
});
