// 🔗 SPEC LINK: docs/specs/00-architecture/114_rls_policy_catalog.md §2 (Class B: RLS on, no policy; the user_tracked_lots precedent, migration 335);
//   backlog/docs/doc-16 - McStorage-policy-v2.md P6 (one record per (parcel, option); a recompute replaces the row; two equal writes change nothing);
//   docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (the stored report record, ST.P1).
//
// ST.P1 · task-265 R2 (PLAN-265-v2 section 5) · live-DB proof of migration 337 (parcel_report_records). Every write here is inside BEGIN ... ROLLBACK.
// WRITTEN, NOT RUN in the build lane (no DB there): it runs under npm run test:db, first at the test-stack rehearsal of the DB lane (Spec 08 section 11.8).
// Red on a stub table of the wrong shape (one defect planted per lock: a missing column, a policy that must not exist, a standing grant to authenticated),
// then on the designed assertions:
//   (a) the exact 13-column list with types, nullability and defaults; the key (parcel_pk, option_key); the one foreign key to parcels(id) and its cascade;
//       one index (the key's); no other constraint;
//   (b) Class B: RLS on and not forced, zero policies, no standing grant to anon or authenticated; with a transient grant, authenticated reads zero rows;
//   (c) the writer's own upsert (writeLotRecord): two writes of the same record leave one row per option and the second changes nothing; an older
//       compute loses to a newer row; a type the compute did not return keeps its row; deleting the parcel removes its records.
import type { Pool, PoolClient } from 'pg';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { dbAvailable, getTestPool } from './setup-testcontainer';

// writeLotRecord opens its own transaction through withTransaction; here it is bound to the test's client, so every write stays inside the rollback.
const bound = vi.hoisted(() => ({ client: null as unknown }));
vi.mock('@/lib/db/client', async (orig) => ({
  ...(await orig<typeof import('@/lib/db/client')>()),
  withTransaction: async (fn: (c: unknown) => Promise<unknown>) => {
    const c = bound.client as PoolClient;
    await c.query('SAVEPOINT w');
    try { const r = await fn(c); await c.query('RELEASE SAVEPOINT w'); return r; } catch (e) { await c.query('ROLLBACK TO SAVEPOINT w'); throw e; }
  },
}));

import { writeLotRecord, type PendingRecord } from '@/lib/parcels/report-record';

const LOT = 'ST-P1-TEST-A';
let arms = 0;

const inTxn = async (pool: Pool, fn: (c: PoolClient, pk: number) => Promise<void>): Promise<void> => {
  const c = await pool.connect();
  try {
    await c.query('BEGIN');
    const pk = (await c.query<{ id: number }>('INSERT INTO parcels (parcel_id) VALUES ($1) RETURNING id', [LOT])).rows[0]?.id as number;
    bound.client = c;
    await fn(c, pk);
  } finally {
    await c.query('ROLLBACK');
    bound.client = null;
    c.release();
  }
};
const pending = (pk: number, computedAt: string, o: { options?: string[]; content?: string } = {}): PendingRecord => ({
  parcel_pk: pk,
  computed_at: computedAt,
  options: (o.options ?? ['detached_house', 'detached_houseplex']).map((option_key) => ({
    option_key, layer2_table_version: 'T1', layer2_evaluator_version: 'E1', settings_sha: 's', catalogue_sha: 'c', switchboard_sha: 'w',
    building_types_sha: 'b', shape_sha: 'h', input_stamp: null,
    fields: [{ id: 'permitted', increment: 1, status: 'permitted', value: null, unit: null, reason: null, flags: [], switches: [] }],
    content_sha: o.content ?? 'x1',
  })),
});
const rows = async (c: PoolClient, pk: number): Promise<Array<{ option_key: string; content_sha: string; computed_at: Date }>> =>
  (await c.query('SELECT option_key, content_sha, computed_at FROM parcel_report_records WHERE parcel_pk = $1 ORDER BY option_key', [pk])).rows;

describe.skipIf(!dbAvailable())('migration 337: parcel_report_records (live DB)', () => {
  let pool: Pool;
  beforeAll(() => { pool = getTestPool() as Pool; });
  afterAll(() => { expect(arms).toBe(3); });

  it('(a) the exact 13 columns, the key, the one foreign key and its cascade, one index, no other constraint', async () => {
    const cols = (await pool.query<{ c: string }>(
      "SELECT column_name || ' ' || data_type || ' ' || is_nullable || ' ' || coalesce(column_default, '-') AS c FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'parcel_report_records' ORDER BY ordinal_position")).rows.map((r) => r.c);
    expect(cols).toEqual([
      'parcel_pk integer NO -',
      'option_key text NO -',
      'layer2_table_version text NO -',
      'layer2_evaluator_version text NO -',
      'settings_sha text NO -',
      'catalogue_sha text NO -',
      'switchboard_sha text NO -',
      'building_types_sha text NO -',
      'shape_sha text NO -',
      'input_stamp timestamp with time zone YES -',
      'fields jsonb NO -',
      'content_sha text NO -',
      'computed_at timestamp with time zone NO now()',
    ]);
    const cons = await pool.query<{ t: string; d: string }>("SELECT contype::text AS t, pg_get_constraintdef(oid) AS d FROM pg_constraint WHERE conrelid = 'parcel_report_records'::regclass ORDER BY 1");
    expect(cons.rows.map((r) => `${r.t} ${r.d}`)).toEqual([
      'f FOREIGN KEY (parcel_pk) REFERENCES parcels(id) ON DELETE CASCADE',
      'p PRIMARY KEY (parcel_pk, option_key)',
    ]);
    const idx = await pool.query<{ n: string }>("SELECT indexname AS n FROM pg_indexes WHERE schemaname = 'public' AND tablename = 'parcel_report_records'");
    expect(idx.rows.map((r) => r.n)).toEqual(['parcel_report_records_pkey']);
    arms++;
  });

  it('(b) Class B: RLS on and not forced, zero policies, no standing client grant; a transient grant reads zero rows', async () => {
    const rls = await pool.query<{ on: boolean; forced: boolean }>("SELECT relrowsecurity AS on, relforcerowsecurity AS forced FROM pg_class WHERE oid = 'parcel_report_records'::regclass");
    expect(rls.rows[0]).toEqual({ on: true, forced: false });
    const pol = await pool.query<{ n: number }>("SELECT count(*)::int AS n FROM pg_policies WHERE schemaname = 'public' AND tablename = 'parcel_report_records'");
    expect(pol.rows[0]?.n).toBe(0);
    const grants = await pool.query<{ g: string }>(
      "SELECT grantee || ':' || privilege_type AS g FROM information_schema.role_table_grants WHERE table_schema = 'public' AND table_name = 'parcel_report_records' AND grantee IN ('anon', 'authenticated')");
    expect(grants.rows).toEqual([]);
    await inTxn(pool, async (c, pk) => {
      expect(await writeLotRecord(pending(pk, '2026-11-29T12:00:00.000Z'))).toBe('written');
      await c.query('GRANT SELECT ON parcel_report_records TO authenticated');
      await c.query('SET LOCAL ROLE authenticated');
      const seen = await c.query<{ n: number }>('SELECT count(*)::int AS n FROM parcel_report_records');
      expect(seen.rows[0]?.n).toBe(0);
      await c.query('RESET ROLE');
    });
    arms++;
  });

  it('(c) the upsert: two equal writes leave one row per option and change nothing; an older compute loses; a missing type keeps its row; the cascade', async () => {
    await inTxn(pool, async (c, pk) => {
      expect(await writeLotRecord(pending(pk, '2026-11-29T12:00:00.000Z'))).toBe('written');
      expect(await writeLotRecord(pending(pk, '2026-11-29T12:00:00.000Z'))).toBe('unchanged');
      expect((await rows(c, pk)).map((r) => r.option_key)).toEqual(['detached_house', 'detached_houseplex']);
      // a newer compute with other content replaces the rows
      expect(await writeLotRecord(pending(pk, '2026-11-29T13:00:00.000Z', { content: 'x2' }))).toBe('written');
      // an older compute (begun before the newer row) loses: the row is kept
      expect(await writeLotRecord(pending(pk, '2026-11-29T12:30:00.000Z', { content: 'x0' }))).toBe('unchanged');
      expect((await rows(c, pk)).map((r) => r.content_sha)).toEqual(['x2', 'x2']);
      // a compute that returned only one type: the other type keeps its row
      expect(await writeLotRecord(pending(pk, '2026-11-29T14:00:00.000Z', { options: ['detached_house'], content: 'x3' }))).toBe('written');
      expect((await rows(c, pk)).map((r) => `${r.option_key}:${r.content_sha}`)).toEqual(['detached_house:x3', 'detached_houseplex:x2']);
      // deleting the parcel removes its records
      await c.query('DELETE FROM parcels WHERE id = $1', [pk]);
      expect(await rows(c, pk)).toEqual([]);
    });
    arms++;
  });
});
