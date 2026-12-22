// 🔗 SPEC LINK: docs/specs/00-architecture/114_rls_policy_catalog.md §2 (Class B: RLS on, no policy; the parcel_user_inputs precedent, migration 305), §4;
//   docs/specs/00-architecture/115_scheduling.md offboarding_sweep_30day (the per-user DELETE FROM auth.users and its cascade);
//   docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (Tracked Lots, MF-51).
//
// MF-51 · task-269 T1 (PLAN-269-v6 section 5) · live-DB proof of migration 335 (user_tracked_lots). Every write here is inside BEGIN ... ROLLBACK.
// WRITTEN, NOT RUN in the build lane (no DB there): it runs under npm run test:db, first at the test-stack rehearsal (Spec 08 section 11.8).
//   (a) columns, types, nullability and defaults (exact list); the primary key (user_id, parcel_id), the two foreign keys and the list index;
//   (b) one row per (user, lot): a second insert of the same pair is 23505; the add SQL of the library twice leaves one row ('added' then 'already');
//   (c) the cascades: deleting the auth.users row (the offboarding sweep's statement) removes the user's rows; deleting the parcel removes its rows;
//       an unknown lot is refused by the FK (23503) and the library answers 'not_found' without a write;
//   (d) Class B: RLS on, zero policies, no standing grant to anon or authenticated; with a transient grant, authenticated reads zero rows;
//   (e) the list SQL of the library on live rows: own rows only (another user's row never appears), newest first, the address of a lot with no
//       number reads null, the nearby approval found / none / not_evaluated; the remove SQL removes only the caller's row and an absent row is 'absent'.
//   (f) MF-106 (task-484 commit 4, fold 9): setFavourite writes only the caller's row (another user's row for the same lot keeps its value); a
//       same-value write returns the row (the route answers 200); clearing writes null; a lot the caller does not track is 'not_found', no write.
//   (g) MF-157 (task-569, PLAN-569-v3 section 5 T9; migration 349), dated 2026-12-22: setFavourite with a concept stores it with its option; deleting
//       the concept's media asset sets the column NULL and keeps the favourite (ON DELETE SET NULL); a write without a concept clears it. The file-side
//       twin is src/tests/migration-349-350-adopt-stored.infra.test.ts. (a) gains the column and its FK; (f) gains concept null on every result.
import type { Pool, PoolClient } from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { dbAvailable, getTestPool } from './setup-testcontainer';
import { addTrackedLot, listTrackedLots, removeTrackedLot, setFavourite } from '@/lib/parcels/tracked';

const USER = '00000000-0000-0000-0000-00000000c269';
const OTHER = '00000000-0000-0000-0000-00000000d269';
const LOT_A = 'MF51-TEST-A';
const LOT_B = 'MF51-TEST-B';
const LOT_C = 'MF51-TEST-C';
const NBHD = 990269; // a neighbourhood id no real row uses (no FK on parcels.neighbourhood_id or coa_applications.neighbourhood_id)
const NBHD_EMPTY = 990270;
let arms = 0;

/** A transaction that always rolls back, with the two users and three lots (A: an address and a neighbourhood with an approval; B: no number,
 * a neighbourhood with no approval; C: no neighbourhood). */
const inTxn = async (pool: Pool, fn: (c: PoolClient) => Promise<void>): Promise<void> => {
  const c = await pool.connect();
  try {
    await c.query('BEGIN');
    await c.query("SELECT set_config('request.jwt.claims', '{}', true)");
    await c.query('INSERT INTO auth.users (id) VALUES ($1), ($2) ON CONFLICT DO NOTHING', [USER, OTHER]);
    await c.query(
      `INSERT INTO parcels (parcel_id, address_number, linear_name_full, neighbourhood_id) VALUES
         ($1, '12', 'Test Ave', $4), ($2, NULL, 'Test Ave', $5), ($3, '14', 'Test Ave', NULL)`,
      [LOT_A, LOT_B, LOT_C, NBHD, NBHD_EMPTY],
    );
    await c.query(
      `INSERT INTO coa_applications (application_number, address, decision, decision_date, neighbourhood_id) VALUES
         ('MF51-A0001', '20 Near St', 'Approved', DATE '2026-10-14', $1),
         ('MF51-A0002', '22 Near St', 'Approved', DATE '2026-09-02', $1),
         ('MF51-A0003', '24 Near St', 'Refused', DATE '2026-11-01', $1),
         ('MF51-A0004', '26 Near St', 'Approved', CURRENT_DATE + 30, $1)`,
      [NBHD],
    );
    await fn(c);
  } finally {
    await c.query('ROLLBACK');
    c.release();
  }
};
const code = async (c: PoolClient, sql: string, params: unknown[] = []): Promise<string | null> => {
  await c.query('SAVEPOINT s');
  try { await c.query(sql, params); await c.query('RELEASE SAVEPOINT s'); return null; } catch (e) { await c.query('ROLLBACK TO SAVEPOINT s'); return (e as { code?: string }).code ?? 'error'; }
};
const count = async (c: PoolClient, uid: string): Promise<number> =>
  (await c.query<{ n: number }>('SELECT count(*)::int AS n FROM user_tracked_lots WHERE user_id = $1', [uid])).rows[0]!.n; // count(*) always returns one row

describe.skipIf(!dbAvailable())('migration 335: user_tracked_lots (live DB)', () => {
  let pool: Pool;
  beforeAll(() => { pool = getTestPool() as Pool; });
  afterAll(() => { expect(arms).toBe(7); }); // P7 (MF-157, dated 2026-12-22; prior pin: 6 arms): + (g)

  it('(a) columns, types, nullability, defaults; the primary key, the foreign keys and the list index', async () => {
    const cols = (await pool.query<{ c: string }>(
      "SELECT column_name || ' ' || data_type || ' ' || is_nullable || ' ' || coalesce(column_default, '-') AS c FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'user_tracked_lots' ORDER BY ordinal_position")).rows.map((r) => r.c);
    expect(cols).toEqual([
      'user_id uuid NO -',
      'parcel_id character varying NO -',
      'created_at timestamp with time zone NO now()',
      "jurisdiction text NO 'Toronto, ON'::text",
      'favourite_scenario_key text YES -',
      'saved_concept_asset_id uuid YES -', // MF-157 (migration 349), dated 2026-12-22
    ]);
    const pk = await pool.query<{ d: string }>("SELECT pg_get_constraintdef(oid) AS d FROM pg_constraint WHERE conrelid = 'user_tracked_lots'::regclass AND contype = 'p'");
    expect(pk.rows.map((r) => r.d)).toEqual(['PRIMARY KEY (user_id, parcel_id)']);
    const fks = await pool.query<{ d: string }>("SELECT pg_get_constraintdef(oid) AS d FROM pg_constraint WHERE conrelid = 'user_tracked_lots'::regclass AND contype = 'f' ORDER BY 1");
    expect(fks.rows.map((r) => r.d)).toEqual([
      'FOREIGN KEY (parcel_id) REFERENCES parcels(parcel_id) ON DELETE CASCADE',
      'FOREIGN KEY (saved_concept_asset_id) REFERENCES media_assets(asset_id) ON DELETE SET NULL', // MF-157 (migration 349), dated 2026-12-22
      'FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE',
    ]);
    const idx = await pool.query<{ d: string }>("SELECT indexdef AS d FROM pg_indexes WHERE tablename = 'user_tracked_lots' AND indexname = 'idx_user_tracked_lots_user_created'");
    expect(idx.rows[0]?.d).toMatch(/\(user_id, created_at DESC\)/);
    arms++;
  });

  it("(b) one row per (user, lot): a second raw insert is 23505; the library's add twice is 'added' then 'already', one row", async () => {
    await inTxn(pool, async (c) => {
      expect(await code(c, 'INSERT INTO user_tracked_lots (user_id, parcel_id) VALUES ($1, $2)', [USER, LOT_A])).toBeNull();
      expect(await code(c, 'INSERT INTO user_tracked_lots (user_id, parcel_id) VALUES ($1, $2)', [USER, LOT_A])).toBe('23505');
      expect(await addTrackedLot(c, USER, LOT_B)).toBe('added');
      expect(await addTrackedLot(c, USER, LOT_B)).toBe('already');
      expect(await count(c, USER)).toBe(2);
      const j = await c.query('SELECT jurisdiction, favourite_scenario_key FROM user_tracked_lots WHERE user_id = $1 AND parcel_id = $2', [USER, LOT_B]);
      expect(j.rows).toEqual([{ jurisdiction: 'Toronto, ON', favourite_scenario_key: null }]);
    });
    arms++;
  });

  it("(c) cascades: the sweep's DELETE FROM auth.users removes the user's rows; a deleted parcel removes its rows; an unknown lot is 'not_found'", async () => {
    await inTxn(pool, async (c) => {
      await addTrackedLot(c, USER, LOT_A);
      await addTrackedLot(c, USER, LOT_B);
      await addTrackedLot(c, OTHER, LOT_A);
      await c.query('DELETE FROM auth.users WHERE id = $1', [USER]);
      expect(await count(c, USER)).toBe(0);
      expect(await count(c, OTHER)).toBe(1);
      await c.query('DELETE FROM parcels WHERE parcel_id = $1', [LOT_A]);
      expect(await count(c, OTHER)).toBe(0);
      expect(await code(c, 'INSERT INTO user_tracked_lots (user_id, parcel_id) VALUES ($1, $2)', [OTHER, 'MF51-NO-SUCH-LOT'])).toBe('23503');
      expect(await addTrackedLot(c, OTHER, 'MF51-NO-SUCH-LOT')).toBe('not_found');
      expect(await count(c, OTHER)).toBe(0);
    });
    arms++;
  });

  it('(d) Class B: RLS on, zero policies, no standing client grant; a transiently granted authenticated role reads zero rows', async () => {
    const rls = await pool.query("SELECT relrowsecurity FROM pg_class WHERE relname = 'user_tracked_lots' AND relnamespace = 'public'::regnamespace");
    expect(rls.rows[0]?.relrowsecurity).toBe(true);
    expect((await pool.query("SELECT count(*)::int AS n FROM pg_policies WHERE tablename = 'user_tracked_lots'")).rows[0].n).toBe(0);
    for (const role of ['anon', 'authenticated']) {
      const g = await pool.query<{ s: boolean; i: boolean }>("SELECT has_table_privilege($1, 'public.user_tracked_lots', 'SELECT') AS s, has_table_privilege($1, 'public.user_tracked_lots', 'INSERT') AS i", [role]);
      expect(g.rows[0]).toEqual({ s: false, i: false });
    }
    await inTxn(pool, async (c) => {
      await addTrackedLot(c, USER, LOT_A);
      await c.query('GRANT SELECT, INSERT ON user_tracked_lots TO authenticated');
      await c.query('SET LOCAL ROLE authenticated');
      expect((await c.query('SELECT count(*)::int AS n FROM user_tracked_lots')).rows[0].n).toBe(0);
      await c.query('SAVEPOINT r');
      const msg = await c.query('INSERT INTO user_tracked_lots (user_id, parcel_id) VALUES ($1, $2)', [USER, LOT_B]).then(() => '', (e: Error) => e.message);
      await c.query('ROLLBACK TO SAVEPOINT r');
      expect(msg).toMatch(/row-level security/);
    });
    arms++;
  });

  it('(e) the list and remove SQL on live rows: own rows only, newest first, null address, the three nearby states; remove is scoped', async () => {
    await inTxn(pool, async (c) => {
      await c.query(
        `INSERT INTO user_tracked_lots (user_id, parcel_id, created_at) VALUES
           ($1, $3, NOW() - interval '3 days'), ($1, $4, NOW() - interval '2 days'), ($1, $5, NOW() - interval '1 day'), ($2, $3, NOW())`,
        [USER, OTHER, LOT_A, LOT_B, LOT_C],
      );
      const list = await listTrackedLots(c, USER, { access: 'parcel_tool' });
      expect(list.count).toBe(3);
      expect(list.jurisdiction).toBe('Toronto, ON');
      expect(list.lots.map((l) => l.parcelId)).toEqual([LOT_C, LOT_B, LOT_A]);
      const byId = Object.fromEntries(list.lots.map((l) => [l.parcelId, l]));
      expect(byId[LOT_A]!.address).toBe('12 Test Ave');
      expect(byId[LOT_B]!.address).toBeNull();
      // the newest approved, decided, not future-dated approval in the lot's neighbourhood (the refused and the future-dated rows are skipped)
      expect(byId[LOT_A]!.nearbyCoa).toEqual({ status: 'found', address: '20 Near St', date: '14 Oct 2026' });
      expect(byId[LOT_B]!.nearbyCoa).toEqual({ status: 'none', address: null, date: null });
      expect(byId[LOT_C]!.nearbyCoa).toEqual({ status: 'not_evaluated', address: null, date: null });
      // task-556 (dated 2026-12-21; RR-1259 item 3): no record row: no size (the report data switch is on; this holds only where migration 337 is applied on
      // the test database; prior comment: the live switch is off in committed code: no size); task-531 C1 (dated 2026-12-09; RR-0967): a lot with no favourite reads Option 1 (prior: no option)
      for (const l of list.lots) expect([l.optionId, l.optionUnits, l.maxBuild, l.maxCoaBuild]).toEqual(['o1', null, null, null]);
      expect(await removeTrackedLot(c, USER, LOT_A)).toBe('removed');
      expect(await removeTrackedLot(c, USER, LOT_A)).toBe('absent');
      expect(await count(c, USER)).toBe(2);
      expect(await count(c, OTHER)).toBe(1); // the other user's row for the same lot is untouched
    });
    arms++;
  });

  it("(f) setFavourite: only the caller's row; a same-value write returns the row; clear writes null; an untracked lot is 'not_found'", async () => {
    await inTxn(pool, async (c) => {
      await addTrackedLot(c, USER, LOT_A);
      await addTrackedLot(c, OTHER, LOT_A);
      const fav = async (uid: string): Promise<unknown> => (await c.query('SELECT favourite_scenario_key AS f FROM user_tracked_lots WHERE user_id = $1 AND parcel_id = $2', [uid, LOT_A])).rows[0]?.f;
      expect(await setFavourite(c, USER, LOT_A, 'o2')).toEqual({ parcelId: LOT_A, favourite: 'o2', concept: null });
      expect(await fav(USER)).toBe('o2');
      expect(await fav(OTHER)).toBeNull();
      expect(await setFavourite(c, USER, LOT_A, 'o2')).toEqual({ parcelId: LOT_A, favourite: 'o2', concept: null });
      expect(await setFavourite(c, USER, LOT_A, null)).toEqual({ parcelId: LOT_A, favourite: null, concept: null });
      expect(await fav(USER)).toBeNull();
      expect(await setFavourite(c, USER, LOT_B, 'o1')).toBe('not_found');
      expect(await count(c, USER)).toBe(1);
    });
    arms++;
  });

  it('(g) MF-157: a concept saved with its option; deleting its media asset sets the column NULL and keeps the favourite; a write without one clears it', async () => {
    const ASSET = '00000000-0000-4000-8000-00000000c569';
    await inTxn(pool, async (c) => {
      await c.query(
        `INSERT INTO media_assets (asset_id, kind, path, mime, bytes, alt, scenario_key, position, role, rule) VALUES ($1, 'report_image', $2, 'image/png', 10, 'MF-157 test concept', 'o2/detached_house/flat_or_shallow_roof', 1, 'concept', $3)`,
        [ASSET, `report_image/${ASSET}.png`, JSON.stringify({ corner: false, storeys: 3 })],
      );
      await addTrackedLot(c, USER, LOT_A);
      const row = async (): Promise<unknown> => (await c.query('SELECT favourite_scenario_key AS f, saved_concept_asset_id AS a FROM user_tracked_lots WHERE user_id = $1 AND parcel_id = $2', [USER, LOT_A])).rows[0];
      expect(await setFavourite(c, USER, LOT_A, 'o2', ASSET)).toEqual({ parcelId: LOT_A, favourite: 'o2', concept: ASSET });
      expect(await row()).toEqual({ f: 'o2', a: ASSET });
      await c.query('DELETE FROM media_assets WHERE asset_id = $1', [ASSET]);
      expect(await row()).toEqual({ f: 'o2', a: null });
      await c.query(
        `INSERT INTO media_assets (asset_id, kind, path, mime, bytes, alt, scenario_key, position, role, rule) VALUES ($1, 'report_image', $2, 'image/png', 10, 'MF-157 test concept', 'o2/detached_house/flat_or_shallow_roof', 1, 'concept', $3)`,
        [ASSET, `report_image/${ASSET}-2.png`, JSON.stringify({ corner: false, storeys: 3 })],
      );
      expect(await setFavourite(c, USER, LOT_A, 'o2', ASSET)).toEqual({ parcelId: LOT_A, favourite: 'o2', concept: ASSET });
      expect(await setFavourite(c, USER, LOT_A, 'o2')).toEqual({ parcelId: LOT_A, favourite: 'o2', concept: null });
      expect(await row()).toEqual({ f: 'o2', a: null });
      expect(await setFavourite(c, USER, LOT_A, 'o2', '00000000-0000-4000-8000-00000000d569')).toBe('bad_concept');
    });
    arms++;
  });
});
