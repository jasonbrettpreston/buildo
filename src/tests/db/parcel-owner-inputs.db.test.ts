// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.9 (form -> input contract -> McBylaws re-evaluates -> stored, shared results);
//   docs/specs/00-architecture/114_rls_policy_catalog.md §2 (Class B: RLS on, no policy, the anon and authenticated grants revoked, D-86), §4, §10.
//
// MB-42 / task-97 (PLAN-97-v4 section 4 T3) · live-DB proof of migration 342 (parcel_owner_inputs) and of the new RECORD_INPUT_SQL (readRecordInputs).
// WRITTEN, NOT RUN in the build lane (no DB there): J6 (task-100) runs it on the test stack under npm run test:db with zero skipped; every write here is
// inside BEGIN ... ROLLBACK. Times are planted explicitly: now() is fixed inside one transaction, so a default entered_at cannot order two entries.
//   (a) the exact columns, the three foreign keys, the four indexes;
//   (b) Class B: RLS on, zero policies, no table grant to anon or authenticated;
//   (c) every good value accepted; each bad value refused (23514, or 23502 for a NULL key);
//   (d) entered once per lot and key (23505); after a revert a new active row is accepted; a revert and an insert in one transaction leave one active row;
//   (e) readRecordInputs: none, a house entry, a newer lot_area entry, a reverted entry (never read, its reverted_at moves the stamp), one row always;
//   (f) records written for lots A and B, then a plant on A: A's current stamp differs from its record's, B's equals; the revert-older case.
//   (g) MF-143 (task-555, PLAN-555-v4 section 5; WRITTEN, NOT RUN in the lane; the orchestrator runs it under npm run test:db after the MF143-347
//       rehearsal): insertHouseDetailsEntry on the real table writes three active rows with one entered_at; a bad basement word planted by a direct
//       statement is refused (23514) and leaves no row; a second entry is 23505 on uq_parcel_owner_inputs_active; readRecordInputs then returns the
//       typed owner_input and a moved stamp. Dated 2026-12-21 (prior: six arms, afterAll counted 6; RR-1226): the arm count moves 6 -> 7.
import type { Pool, PoolClient } from 'pg';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { dbAvailable, getTestPool } from './setup-testcontainer';
import { makeOwnerEntryRow, type OwnerEntryRow } from '../factories';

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

import { readRecordInputs } from '@/lib/report-projection/read-stored';
import { writeLotRecord, type PendingRecord } from '@/lib/parcels/report-record';
import { insertHouseDetailsEntry } from '@/lib/parcels/house-details-entry';

const USER = '00000000-0000-0000-0000-00000000c342';
const T = (h: number): string => `2026-12-09T${String(h).padStart(2, '0')}:00:00.000Z`;
let arms = 0;

/** A transaction that always rolls back, with one user and two lots (A and B); returns their pks. */
const inTxn = async (pool: Pool, fn: (c: PoolClient, a: number, b: number) => Promise<void>): Promise<void> => {
  const c = await pool.connect();
  try {
    await c.query('BEGIN');
    await c.query('INSERT INTO auth.users (id) VALUES ($1) ON CONFLICT DO NOTHING', [USER]);
    const a = (await c.query<{ id: number }>("INSERT INTO parcels (parcel_id, lot_size_sqm) VALUES ('MB42-TEST-A', 290) RETURNING id")).rows[0]!.id;
    const b = (await c.query<{ id: number }>("INSERT INTO parcels (parcel_id, lot_size_sqm) VALUES ('MB42-TEST-B', 310) RETURNING id")).rows[0]!.id;
    bound.client = c;
    await fn(c, a, b);
  } finally {
    await c.query('ROLLBACK');
    bound.client = null;
    c.release();
  }
};
const code = async (c: PoolClient, sql: string, params: unknown[] = []): Promise<string | null> => {
  await c.query('SAVEPOINT s');
  try { await c.query(sql, params); await c.query('RELEASE SAVEPOINT s'); return null; } catch (e) { await c.query('ROLLBACK TO SAVEPOINT s'); return (e as { code?: string }).code ?? 'error'; }
};
/** The INSERT of one owner entry row (the typed builder's columns), parameterised. */
const ins = (r: OwnerEntryRow): [string, unknown[]] => {
  const cols = ['parcel_id', 'input_key', 'value_num', 'value_word', 'source', 'status', 'entered_at', 'reverted_at'] as const;
  return [`INSERT INTO parcel_owner_inputs (${cols.join(', ')}, entered_by) VALUES (${cols.map((_, i) => `$${i + 1}`).join(', ')}, '${USER}')`, cols.map((k) => r[k])];
};
const plant = async (c: PoolClient, r: OwnerEntryRow): Promise<string | null> => { const [s, p] = ins(r); return code(c, s, p); };
const revert = (c: PoolClient, pk: number, key: string, at: string): Promise<unknown> =>
  c.query("UPDATE parcel_owner_inputs SET status = 'reverted', reverted_at = $3, reverted_by = $4 WHERE parcel_id = $1 AND input_key = $2 AND status = 'active'", [pk, key, at, USER]);
const pending = (pk: number, stamp: string | null): PendingRecord => ({
  parcel_pk: pk,
  computed_at: T(12),
  options: [{
    option_key: 'detached_house', layer2_table_version: 'T1', layer2_evaluator_version: 'E1', settings_sha: 's', catalogue_sha: 'c', switchboard_sha: 'w',
    building_types_sha: 'b', shape_sha: 'h', input_stamp: stamp,
    fields: [{ id: 'permitted', increment: 1, status: 'permitted', value: null, unit: null, reason: null, flags: [], switches: [] }], content_sha: 'x1',
  }],
});
const recordStamp = async (c: PoolClient, pk: number): Promise<string | null> => {
  const v = (await c.query<{ input_stamp: Date | null }>('SELECT input_stamp FROM parcel_report_records WHERE parcel_pk = $1', [pk])).rows[0]?.input_stamp ?? null;
  return v === null ? null : new Date(v).toISOString();
};

describe.skipIf(!dbAvailable())('migration 342: parcel_owner_inputs and the record input read (live DB)', () => {
  let pool: Pool;
  beforeAll(() => { pool = getTestPool() as Pool; });
  afterAll(() => { expect(arms).toBe(7); }); // 2026-12-21 MF-143 part (g): prior 6

  it('(a) the exact columns, the three foreign keys and the four indexes', async () => {
    const cols = (await pool.query<{ c: string }>(
      "SELECT column_name || ' ' || data_type || ' ' || is_nullable AS c FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'parcel_owner_inputs' ORDER BY ordinal_position")).rows.map((r) => r.c);
    expect(cols).toEqual([
      'id bigint NO', 'parcel_id integer NO', 'input_key text NO', 'value_num numeric YES', 'value_word text YES', 'source text NO',
      'entered_at timestamp with time zone NO', 'entered_by uuid YES', 'status text NO', 'reverted_at timestamp with time zone YES', 'reverted_by uuid YES',
    ]);
    const fks = (await pool.query<{ d: string }>(
      "SELECT pg_get_constraintdef(oid) AS d FROM pg_constraint WHERE conrelid = 'public.parcel_owner_inputs'::regclass AND contype = 'f' ORDER BY 1")).rows.map((r) => r.d);
    expect(fks).toEqual([
      'FOREIGN KEY (entered_by) REFERENCES auth.users(id) ON DELETE SET NULL',
      'FOREIGN KEY (parcel_id) REFERENCES parcels(id)',
      'FOREIGN KEY (reverted_by) REFERENCES auth.users(id) ON DELETE SET NULL',
    ]);
    const idx = (await pool.query<{ i: string }>("SELECT indexname AS i FROM pg_indexes WHERE schemaname = 'public' AND tablename = 'parcel_owner_inputs' ORDER BY 1")).rows.map((r) => r.i);
    expect(idx).toEqual(['idx_parcel_owner_inputs_entered_by', 'idx_parcel_owner_inputs_history', 'parcel_owner_inputs_pkey', 'uq_parcel_owner_inputs_active']);
    arms++;
  });

  it('(b) Class B: RLS on, zero policies, no table grant to anon or authenticated', async () => {
    const rls = (await pool.query<{ r: boolean }>("SELECT relrowsecurity AS r FROM pg_class WHERE oid = 'public.parcel_owner_inputs'::regclass")).rows[0]?.r;
    expect(rls).toBe(true);
    const pol = await pool.query("SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'parcel_owner_inputs'");
    expect(pol.rowCount).toBe(0);
    const grants = await pool.query("SELECT grantee, privilege_type FROM information_schema.role_table_grants WHERE table_schema = 'public' AND table_name = 'parcel_owner_inputs' AND grantee IN ('anon', 'authenticated')");
    expect(grants.rows).toEqual([]);
    arms++;
  });

  it('(c) each good value is accepted; each bad value is refused', async () => {
    await inTxn(pool, async (c, a) => {
      const good: OwnerEntryRow[] = [
        makeOwnerEntryRow({ parcel_id: a }),
        makeOwnerEntryRow({ parcel_id: a, input_key: 'storeys', value_num: 1.5 }),
        makeOwnerEntryRow({ parcel_id: a, input_key: 'basement', value_num: null, value_word: 'finished' }),
        makeOwnerEntryRow({ parcel_id: a, input_key: 'empty_lot', value_num: null, value_word: 'no' }),
        makeOwnerEntryRow({ parcel_id: a, input_key: 'lawfully_existing_status', value_num: null, value_word: 'yes' }),
      ];
      for (const r of good) expect(await plant(c, r), r.input_key).toBeNull();
      const bad: [string, OwnerEntryRow][] = [
        ['footprint 0', makeOwnerEntryRow({ parcel_id: a, value_num: 0 })],
        ['footprint -1', makeOwnerEntryRow({ parcel_id: a, value_num: -1 })],
        ['storeys 1.3', makeOwnerEntryRow({ parcel_id: a, input_key: 'storeys', value_num: 1.3 })],
        ['storeys 0', makeOwnerEntryRow({ parcel_id: a, input_key: 'storeys', value_num: 0 })],
        ['a NULL value', makeOwnerEntryRow({ parcel_id: a, value_num: null })],
        ['basement maybe', makeOwnerEntryRow({ parcel_id: a, input_key: 'basement', value_num: null, value_word: 'maybe' })],
        ['empty_lot true', makeOwnerEntryRow({ parcel_id: a, input_key: 'empty_lot', value_num: null, value_word: 'true' })],
        ['status unknown', makeOwnerEntryRow({ parcel_id: a, input_key: 'lawfully_existing_status', value_num: null, value_word: 'unknown' })],
        ['the key wall_distance_m', makeOwnerEntryRow({ parcel_id: a, input_key: 'wall_distance_m', value_num: 3 })],
        ['source admin', makeOwnerEntryRow({ parcel_id: a, source: 'admin' })],
        ['reverted without reverted_at', makeOwnerEntryRow({ parcel_id: a, status: 'reverted', reverted_at: null })],
      ];
      for (const [name, r] of bad) expect(await plant(c, r), name).toBe('23514');
    });
    arms++;
  });

  it('(d) entered once per lot and key; a revert leaves room; a revert and an insert in one transaction leave one active row', async () => {
    await inTxn(pool, async (c, a) => {
      expect(await plant(c, makeOwnerEntryRow({ parcel_id: a, entered_at: T(1) }))).toBeNull();
      expect(await plant(c, makeOwnerEntryRow({ parcel_id: a, value_num: 80, entered_at: T(2) }))).toBe('23505');
      await revert(c, a, 'footprint_m2', T(3));
      expect(await plant(c, makeOwnerEntryRow({ parcel_id: a, value_num: 80, entered_at: T(4) }))).toBeNull();
      // the correction: a revert then an insert, together
      await revert(c, a, 'footprint_m2', T(5));
      expect(await plant(c, makeOwnerEntryRow({ parcel_id: a, value_num: 81, entered_at: T(6) }))).toBeNull();
      const active = await c.query("SELECT value_num FROM parcel_owner_inputs WHERE parcel_id = $1 AND status = 'active'", [a]);
      expect(active.rows).toEqual([{ value_num: '81.00' }]);
      expect((await c.query('SELECT 1 FROM parcel_owner_inputs WHERE parcel_id = $1', [a])).rowCount).toBe(3); // history kept
      expect((await readRecordInputs(c, a)).owner_input).toEqual({ footprint_m2: 81 });
    });
    arms++;
  });

  it('(e) readRecordInputs: the stamp over every row of the lot, active and reverted; the owner map of the active rows only', async () => {
    await inTxn(pool, async (c, a) => {
      const none = await readRecordInputs(c, a);
      expect(none).toMatchObject({ input_stamp: null, owner_input: null, lot_area_sqm: null });
      expect(typeof none.read_at).toBe('string');
      expect(await plant(c, makeOwnerEntryRow({ parcel_id: a, entered_at: T(1) }))).toBeNull();
      expect(await readRecordInputs(c, a)).toMatchObject({ input_stamp: T(1), owner_input: { footprint_m2: 72.68 }, lot_area_sqm: null });
      await c.query("INSERT INTO parcel_user_inputs (parcel_id, input_key, value_sqm, typed_value, typed_unit, entered_at) VALUES ($1, 'lot_area', 300, 300, 'm2', $2)", [a, T(2)]);
      expect(await readRecordInputs(c, a)).toMatchObject({ input_stamp: T(2), lot_area_sqm: 300 });
      for (const [k, n, w] of [['storeys', 2, null], ['basement', null, 'unfinished'], ['empty_lot', null, 'no'], ['lawfully_existing_status', null, 'yes']] as const) {
        expect(await plant(c, makeOwnerEntryRow({ parcel_id: a, input_key: k, value_num: n, value_word: w, entered_at: T(1) })), k).toBeNull();
      }
      const five = await readRecordInputs(c, a);
      expect(five.owner_input).toEqual({ footprint_m2: 72.68, storeys: 2, basement: 'unfinished', empty_lot: false, lawfully_existing_status: 'yes' });
      await revert(c, a, 'storeys', T(3));
      const after = await readRecordInputs(c, a);
      expect(after.owner_input).not.toHaveProperty('storeys');
      expect(after.input_stamp).toBe(T(3)); // the reverted_at moves the stamp
    });
    arms++;
  });

  it('(f) only the planted lot\'s stamp moves; a revert of an older entry moves it too', async () => {
    await inTxn(pool, async (c, a, b) => {
      expect(await writeLotRecord(pending(a, (await readRecordInputs(c, a)).input_stamp))).toBe('written');
      expect(await writeLotRecord(pending(b, (await readRecordInputs(c, b)).input_stamp))).toBe('written');
      expect(await plant(c, makeOwnerEntryRow({ parcel_id: a, entered_at: T(1) }))).toBeNull();
      expect((await readRecordInputs(c, a)).input_stamp).not.toBe(await recordStamp(c, a));
      expect((await readRecordInputs(c, b)).input_stamp).toBe(await recordStamp(c, b));
      // revert-older: footprint at t1, storeys at t2, the record written, then footprint (the older) reverted
      expect(await plant(c, makeOwnerEntryRow({ parcel_id: a, input_key: 'storeys', value_num: 2, entered_at: T(2) }))).toBeNull();
      expect(await writeLotRecord({ ...pending(a, (await readRecordInputs(c, a)).input_stamp), computed_at: T(13) })).toBe('written');
      expect((await readRecordInputs(c, a)).input_stamp).toBe(await recordStamp(c, a));
      await revert(c, a, 'footprint_m2', T(4));
      expect((await readRecordInputs(c, a)).input_stamp).toBe(T(4));
      expect(await recordStamp(c, a)).toBe(T(2));
    });
    arms++;
  });

  it('(g) MF-143: insertHouseDetailsEntry writes the three rows once with one entered_at; the CHECK and the unique index hold; the stamp moves', async () => {
    await inTxn(pool, async (c, a) => {
      // task-556 (MF-144, dated 2026-12-21; PLAN-556-v5 section 3.4): + footprint_lot_ratio_max 3, the sixth setting (the planted lot has no area here or a
      // plausible one, so 94.76 m2 is never wild); prior literal without it.
      const settings = { enabled: true, footprint_min_sqft: 100, footprint_max_sqft: 9999, storeys_max: 4, per_day: 5, footprint_lot_ratio_max: 3 };
      expect((await readRecordInputs(c, a)).input_stamp).toBeNull();
      // a bad basement word planted by a direct statement is refused and leaves no row
      expect(await code(c, "INSERT INTO parcel_owner_inputs (parcel_id, input_key, value_word, entered_by) VALUES ($1, 'basement', 'cellar', $2)", [a, USER])).toBe('23514');
      expect(Number((await c.query('SELECT count(*) AS n FROM parcel_owner_inputs WHERE parcel_id = $1', [a])).rows[0].n)).toBe(0);
      const view = await insertHouseDetailsEntry(c, { parcel_id: 'MB42-TEST-A', footprint_sqft: 1020, storeys: 2, basement: 'finished' }, USER, settings);
      expect(view).toMatchObject({ footprint_m2: 94.76, footprint_display: '1,020 sq ft', storeys: 2, basement: 'finished', source: 'user' });
      const rows = (await c.query<{ input_key: string; entered_at: Date; entered_by: string; status: string; source: string }>(
        'SELECT input_key, entered_at, entered_by, status, source FROM parcel_owner_inputs WHERE parcel_id = $1 ORDER BY input_key', [a])).rows;
      expect(rows.map((r) => r.input_key)).toEqual(['basement', 'footprint_m2', 'storeys']);
      expect(new Set(rows.map((r) => new Date(r.entered_at).toISOString())).size).toBe(1);
      expect(rows.every((r) => r.entered_by === USER && r.status === 'active' && r.source === 'user')).toBe(true);
      // a second entry for the same lot and key is 23505 on the named constraint
      await c.query('SAVEPOINT g');
      let err: { code?: string; constraint?: string } = {};
      try { await c.query("INSERT INTO parcel_owner_inputs (parcel_id, input_key, value_num, entered_by) VALUES ($1, 'footprint_m2', 90, $2)", [a, USER]); } catch (e) { err = e as typeof err; }
      await c.query('ROLLBACK TO SAVEPOINT g');
      expect([err.code, err.constraint]).toEqual(['23505', 'uq_parcel_owner_inputs_active']);
      const after = await readRecordInputs(c, a);
      expect(after.owner_input).toEqual({ footprint_m2: 94.76, storeys: 2, basement: 'finished' });
      expect(after.input_stamp).toBe(new Date(rows[0]?.entered_at ?? 0).toISOString());
    });
    arms++;
  });
});
