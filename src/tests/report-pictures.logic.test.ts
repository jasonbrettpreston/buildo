// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §6.5 and 11a.7; Spec 135 FE-42 (dated note 2026-12-09, items (1), (4), (5)): this
// file is one of the FE-42 locks task-485 names (the choice and the read).
// task-485 (MF-130), the customer picture read: the facts each option's main picture is chosen by (corner lot, the storeys the option states, RR-1044,
// RR-1045, RR-1049, RR-0632), the nearest declared set (RR-1047 item 2, RR-1071 item 1), the picture place each option reads (RR-0991, RR-0994,
// RR-0995), phone and desktop chosen separately (RR-0986 (3)), one batch of short-lived signed links (RR-0923 (a)), and failures that never fail the
// page (fe.54): each is logged by stage, counts and ids, never a URL.
import { afterEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { projectStoredPage, RECORD_FIELDS, RECORD_TYPES, type LotStamp, type StoredRow } from '@/lib/report-projection/project';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { BLUEPRINTS_SQL, CONCEPT_EDGES_SQL, clampStoreys, mainKeyOf, PICTURE_ROLES, PICTURES_SQL, pictureFactsOf, readOptionPictures, readOptionPictureSet, STOREY_SETS, type PictureFacts, type Signer } from '@/lib/report-projection/pictures';
import cfg from '../../scripts/surfaces/_schema/report-images.json';
import * as P from '@/lib/report-projection/pictures'; // task-138 (MF-141 C1, dated 2026-12-20): T12 reads pictureLabelOf through a cast so the type check passes before the export exists

const STAMP: LotStamp = { lot_gate: null, table_version: 'T485', evaluator_version: 'T485' };
const row = (building_type: string, field_id: string, status: string, value: string | null): StoredRow => ({
  building_type, field_id, increment: 1, status, value, unit: null, reason: null, flags: null,
  content_sha: null, catalogue_sha: CURRENT_SEED_SHAS.catalogue_sha, switchboard_sha: CURRENT_SEED_SHAS.switchboard_sha, settings_sha: null, layer2_table_version: 'T485',
});
const allRows = (over: Record<string, string> = {}, status: Record<string, string> = {}): StoredRow[] =>
  RECORD_TYPES.flatMap((bt) => RECORD_FIELDS.map((f) => (f === 'permitted' ? row(bt, f, status[bt] ?? 'permitted', null) : row(bt, f, 'computed', over[f] ?? '100'))));
const lot = (corner: unknown = false) => ({ id: 485, parcel_id: 'T485-LOT', address: null, zoning: null, columns: { lot_size_sqm: '300', frontage_m: '10', is_corner_lot: corner } });
const factsOf = (rows: StoredRow[], corner: unknown = false) => (projectStoredPage({ lot: lot(corner), stamp: STAMP, rows, current: CURRENT_SEED_SHAS }) as unknown as { picture_facts: Record<string, PictureFacts> }).picture_facts;

// task-574 (MF-161): + lane and entered (the picture facts gain them). Prior form: the five members, typed.
const F = (o: Partial<PictureFacts> = {}): PictureFacts => ({ corner: false, lane: false, entered: null, storeys: 3, frontage_m: 10, lot_size_m2: 300, roof: null, ...o }) as PictureFacts;
const LIMITS = [
  { variable_key: 'media_upload_max_bytes', variable_value: '2000000' }, { variable_key: 'media_signed_url_ttl_seconds', variable_value: '600' },
  { variable_key: 'media_list_page_max', variable_value: '50' }, { variable_key: 'media_list_cache_seconds', variable_value: '60' },
  { variable_key: 'media_storage_timeout_ms', variable_value: '15000' },
];
type MediaRow = { asset_id: string; scenario_key: string; rule: Record<string, unknown> | null; position: number; alt: string; path: string };
let n = 0;
const asset = (scenario_key: string, rule: Record<string, unknown> | null, position = 1): MediaRow => {
  n += 1;
  const id = `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
  return { asset_id: id, scenario_key, rule, position, alt: `Picture ${n}`, path: `report_image/${id}.png` };
};
const fakeDb = (rows: MediaRow[], opts: { fail?: boolean; hang?: boolean } = {}) => {
  const seen: Array<{ sql: string; params: unknown[] | undefined }> = [];
  return {
    seen,
    query: async (sql: string, params?: unknown[]) => {
      seen.push({ sql, params });
      if (sql.includes('logic_variables')) return { rows: LIMITS } as never;
      if (opts.fail) throw new Error('db down');
      if (opts.hang) return new Promise(() => undefined) as never;
      const keys = (params?.[0] as string[]) ?? [];
      return { rows: rows.filter((r) => keys.includes(r.scenario_key)) } as never;
    },
  };
};
const signer = (): Signer & { calls: Array<{ paths: string[]; ttl: number; timeout: number }> } => {
  const calls: Array<{ paths: string[]; ttl: number; timeout: number }> = [];
  const f = (async (paths: string[], ttl: number, timeout: number) => {
    calls.push({ paths, ttl, timeout });
    return paths.map((p) => `https://store.test/sign/${p}?t=1`);
  }) as Signer & { calls: typeof calls };
  f.calls = calls;
  return f;
};
const NOW = Date.parse('2026-12-10T12:00:00.000Z');
const OPTS = { caption: 'Not from a survey. Illustrative.', labelOf: (o: string) => `Option ${o.slice(1)}`, now: () => NOW };
const O1 = 'o1/detached_house/pitched';
const O2 = 'o2/detached_house/flat_or_shallow_roof';

afterEach(() => vi.restoreAllMocks());

describe('the facts: o1 and o2 read the storeys their side line states; the page gates hold', () => {
  // task-132 (MF-119 C1b, dated 2026-12-18; RR-0627, RR-0632): o3 and o4 read the storeys of the shown arm (the stored headline word through the catalogue
  // pairing key): pitched A reads storeys_fit_pitched, flat reads storeys_fit, no word reads null; o5 to o8 stay null. Prior pin: o3 to o8 null.
  // task-554 (MF-142 C1, dated 2026-12-20; RR-1225, RR-1224, AC7, route ruling Sonnet-Route-554-C1): o7 now binds o7.side.storeys to reno_back_storeys (the fitted Back storeys), and allRows computes every RECORD_FIELDS row on every type at '100', so o7 reads 100 here (raw; clampStoreys applies at the picture choice). Prior pin: o3 to o8 null and o5 to o8 [null, null] (:76, :83), true only while o7 had no storeys binding. o7 is already shown under allRows (its size row reno_back_gfa_m2 is computed). The protection that a not-shown o7 reads null stays, with a realistic value, in the TA6 case and its twins (a not_applicable height row with no_back_room or back_below_min_depth, a size row not_evaluated or not_applicable or absent, a storeys row not computed).
  it('o1 storeys is storeys_fit_pitched, o2 is storeys_fit; o3 and o4 read the shown arm; o5 to o8 state none (null)', () => {
    const f = factsOf(allRows({ storeys_fit_pitched: '2', storeys_fit: '3' }));
    expect(f.o1?.storeys).toBe(2);
    expect(f.o2?.storeys).toBe(3);
    for (const o of ['o3', 'o4', 'o5', 'o6', 'o8']) expect(f[o]?.storeys).toBeNull(); // no headline word: roof_none
    expect(f.o7?.storeys).toBe(100); // task-554 re-pin: o7 reads the stored Back storeys raw (allRows computes every field at '100'; clampStoreys applies later, at the choice)
    const worded = allRows({ storeys_fit_pitched: '2', storeys_fit: '3' });
    for (const r of worded) if (r.field_id === 'gfa_max_m2') r.flags = [r.building_type === 'detached_houseplex' ? 'headline:gfa_pitched_a_m2' : 'headline:gfa_flat_m2'];
    const w = factsOf(worded);
    expect([w.o3?.storeys, w.o3?.roof]).toEqual([2, 'pitched']);
    // task-132 C2 (dated 2026-12-19): o4 binds its storeys pair, so the flat arm reads storeys_fit; prior pin (C1b) [null, 'flat_or_shallow_roof'].
    expect([w.o4?.storeys, w.o4?.roof]).toEqual([3, 'flat_or_shallow_roof']);
    // task-554 re-pin, see :73: prior pin o5 to o8 [null, null]
    for (const o of ['o5', 'o6', 'o8']) expect([w[o]?.storeys, w[o]?.roof]).toEqual([null, null]);
    expect([w.o7?.storeys, w.o7?.roof]).toEqual([100, null]);
  });
  it('a row not computed, or an option not shown, gives no storeys fact', () => {
    const rows = allRows({ storeys_fit_pitched: '2', storeys_fit: '3' });
    rows.find((r) => r.field_id === 'storeys_fit_pitched')!.status = 'not_evaluated';
    expect(factsOf(rows).o1?.storeys).toBeNull();
    expect(factsOf(allRows({ storeys_fit: '3' }, { detached_house: 'not_permitted' })).o2?.storeys).toBeNull();
  });
  it('a non-whole or non-finite storeys value gives null (the page prints nothing for it)', () => {
    expect(factsOf(allRows({ storeys_fit: '2.5' })).o2?.storeys).toBeNull();
    expect(factsOf(allRows({ storeys_fit: 'NaN' })).o2?.storeys).toBeNull();
  });
  // task-574 (MF-161, T7; RR-1040 "if no corner lot designation or unknow - run the interior lot"): a null corner now reads interior (false) in the picture
  // facts. Prior title and pin: "corner true, false and null, as read", null read as null.
  it('T7 corner true, false and null read true, false and false (an unknown corner is interior)', () => {
    expect(factsOf(allRows(), true).o1?.corner).toBe(true);
    expect(factsOf(allRows(), false).o1?.corner).toBe(false);
    expect(factsOf(allRows(), null).o1?.corner).toBe(false);
  });
  it('pictureFactsOf is pure over its inputs and gives every option section a fact set', () => {
    const f = pictureFactsOf(lot(true), (k: string) => (k === 'o2.side.storeys' ? '4' : null), ['o1', 'o2']);
    // task-574 (MF-161): + lane (no abuts_laneway column here: false) and entered (null outside the renovations). Prior pin: the five members only.
    expect(f).toEqual({ o1: { corner: true, lane: false, entered: null, storeys: null, frontage_m: 10, lot_size_m2: 300, roof: null }, o2: { corner: true, lane: false, entered: null, storeys: 4, frontage_m: 10, lot_size_m2: 300, roof: null } });
  });
});

// TA6 (task-554, MF-142; PLAN-554-v4 sections 3.7 and 3.11, AC7; route ruling Sonnet-Route-554-C1): Addition Back's picture reads the fitted Back storeys
// through the binding o7.side.storeys (no edit to pictures.ts), through the page's own gates. A realistic, distinct value on each option so a mis-bound or
// shared field fails. Each twin changes one row of the fixture (as the case above edits its rows).
describe('TA6 o7 reads the fitted Back storeys, and null whenever the page shows no Back', () => {
  const base = (): StoredRow[] => allRows({ reno_back_storeys: '2', storeys_fit_pitched: '3', storeys_fit: '4' });
  const edit = (field: string, change: Partial<StoredRow>): StoredRow[] => base().map((r) => (r.building_type === 'renovation_addition' && r.field_id === field ? { ...r, ...change } : r));
  it('the positive control: o7 = 2, o1 = 3, o2 = 4', () => {
    const f = factsOf(base());
    expect([f.o7?.storeys, f.o1?.storeys, f.o2?.storeys]).toEqual([2, 3, 4]);
  });
  it('twins: a not_applicable height row with back_below_min_depth or no_back_room (the No Back fits arm) reads null; any other reason leaves o7 shown with 2', () => {
    for (const reason of ['back_below_min_depth', 'no_back_room']) expect([reason, factsOf(edit('reno_back_height_m', { status: 'not_applicable', value: null, reason })).o7?.storeys]).toEqual([reason, null]);
    for (const reason of ['existing_depth_beyond_lot', 'fitted_height_above_max', null]) expect([reason, factsOf(edit('reno_back_height_m', { status: 'not_applicable', value: null, reason })).o7?.storeys]).toEqual([reason, 2]);
  });
  it('twins: the size row not_evaluated, not_applicable or absent reads null', () => {
    expect(factsOf(edit('reno_back_gfa_m2', { status: 'not_evaluated', value: null, reason: 'fit_inputs_missing' })).o7?.storeys).toBeNull();
    expect(factsOf(edit('reno_back_gfa_m2', { status: 'not_applicable', value: null })).o7?.storeys).toBeNull();
    expect(factsOf(base().filter((r) => !(r.building_type === 'renovation_addition' && r.field_id === 'reno_back_gfa_m2'))).o7?.storeys).toBeNull();
  });
  it('twins: the storeys row not computed, absent, or not whole reads null', () => {
    expect(factsOf(edit('reno_back_storeys', { status: 'not_evaluated', value: null })).o7?.storeys).toBeNull();
    expect(factsOf(base().filter((r) => !(r.building_type === 'renovation_addition' && r.field_id === 'reno_back_storeys'))).o7?.storeys).toBeNull();
    expect(factsOf(edit('reno_back_storeys', { value: '2.5' })).o7?.storeys).toBeNull();
  });
});

describe('the nearest declared set (RR-1047 item 2, RR-1071 item 1)', () => {
  it('the declared sets are 2, 3 and 4 storeys (report-images.json storey_sets)', () => {
    expect(STOREY_SETS).toEqual(cfg.storey_sets);
    expect(STOREY_SETS).toEqual([2, 3, 4]);
  });
  it('1 takes 2, 5 or more takes 4, 2 to 4 unchanged, null stays null', () => {
    expect([1, 2, 3, 4, 5, 9].map((s) => clampStoreys(s))).toEqual([2, 2, 3, 4, 4, 4]);
    expect(clampStoreys(null)).toBeNull();
  });
});

describe('the picture place each option reads', () => {
  it('o1 and o2 their fixed keys; o3, o4 and o8 the house type plus the roof fact; a null roof reads no key', () => {
    expect(mainKeyOf('o1', F())).toBe(O1);
    expect(mainKeyOf('o2', F())).toBe(O2);
    expect(mainKeyOf('o3', F({ roof: null }))).toBeNull();
    expect(mainKeyOf('o3', F({ roof: 'pitched' }))).toBe('o3/detached_houseplex/pitched');
    expect(mainKeyOf('o4', F({ roof: 'flat_or_shallow_roof' }))).toBe('o4/house_with_secondary_suite/flat_or_shallow_roof');
    expect(mainKeyOf('o8', F({ roof: 'pitched' }))).toBe('o8/detached_houseplex/pitched');
    expect(mainKeyOf('o3', F({ roof: 'thatch' }))).toBeNull();
  });
  it('o3 never reads an o8 key, whatever the roof', () => {
    for (const roof of ['pitched', 'flat_or_shallow_roof', null]) expect(String(mainKeyOf('o3', F({ roof })))).not.toMatch(/^o8\//);
  });
  it('o5 and o6 read no key until task-135 binds the suite storeys; o7 reads its fixed key', () => {
    expect(mainKeyOf('o5', F())).toBeNull();
    expect(mainKeyOf('o6', F())).toBeNull();
    expect(mainKeyOf('o7', F())).toBe('o7/renovation_addition/back');
  });
});

describe('readOptionPictures: the choice', () => {
  it('a 4-storey interior lot gets the phone picture and the desktop picture of the 4-storey set', async () => {
    const p4 = asset(O1, { corner: false, storeys: 4, frame: 'phone' });
    const d4 = asset(O1, { corner: false, storeys: 4, frame: 'desktop' });
    const p3 = asset(O1, { corner: false, storeys: 3, frame: 'phone' });
    const out = await readOptionPictures(fakeDb([p4, d4, p3]), { o1: F({ storeys: 4 }) }, signer(), OPTS);
    expect(out.o1?.asset_id).toBe(p4.asset_id);
    expect(out.o1?.desktop?.asset_id).toBe(d4.asset_id);
    expect(out.o1?.field).toBe('o1');
    expect(out.o1?.label).toBe('Option 1');
    expect(out.o1?.caption).toBe(OPTS.caption);
    expect(out.o1?.alt).toBe(p4.alt);
  });
  it('a set naming 2 is never served to a lot stating 3; with only a 2-storey row the box is empty', async () => {
    const p2 = asset(O1, { corner: false, storeys: 2, frame: 'phone' });
    const out = await readOptionPictures(fakeDb([p2]), { o1: F({ storeys: 3 }) }, signer(), OPTS);
    expect(out.o1).toBeUndefined();
  });
  it('nearest set: 1 storey gets the 2-storey set, 5 or more the 4-storey set; 2, 3 and 4 match exactly', async () => {
    const rows = [2, 3, 4].map((s) => asset(O1, { corner: false, storeys: s, frame: 'phone' }));
    for (const [fact, want] of [[1, 0], [2, 0], [3, 1], [4, 2], [5, 2], [7, 2]] as const) {
      const out = await readOptionPictures(fakeDb(rows), { o1: F({ storeys: fact }) }, signer(), OPTS);
      expect(out.o1?.asset_id).toBe(rows[want]!.asset_id);
    }
  });
  it('the default is served when no set matches, and an option stating none gets only a set naming none', async () => {
    const def = asset(O1, null);
    const p3 = asset(O1, { corner: false, storeys: 3, frame: 'phone' });
    expect((await readOptionPictures(fakeDb([def, p3]), { o1: F({ storeys: 2 }) }, signer(), OPTS)).o1?.asset_id).toBe(def.asset_id);
    expect((await readOptionPictures(fakeDb([def, p3]), { o1: F({ storeys: null }) }, signer(), OPTS)).o1?.asset_id).toBe(def.asset_id);
  });
  it('a key with no loaded set: no picture, no throw', async () => {
    expect(await readOptionPictures(fakeDb([]), { o1: F(), o2: F() }, signer(), OPTS)).toEqual({});
  });
  it('an unknown corner matches no corner set', async () => {
    const c = asset(O1, { corner: true, frame: 'phone' });
    expect((await readOptionPictures(fakeDb([c]), { o1: F({ corner: null }) }, signer(), OPTS)).o1).toBeUndefined();
    expect((await readOptionPictures(fakeDb([c]), { o1: F({ corner: true }) }, signer(), OPTS)).o1?.asset_id).toBe(c.asset_id);
  });
  it('phone and desktop are chosen separately: a missing desktop stays empty and the phone picture is never offered as the desktop one', async () => {
    const p = asset(O1, { corner: false, storeys: 3, frame: 'phone' });
    const out = await readOptionPictures(fakeDb([p]), { o1: F() }, signer(), OPTS);
    expect(out.o1?.asset_id).toBe(p.asset_id);
    expect(out.o1?.desktop).toBeUndefined();
  });
  // departure ruling 6 (2026-12-10, grounder Sonnet-Depart-G485; AC #4): a desktop-only option is an entry with the desktop member and no phone fields, so
  // the web shows it from 768 px and nothing below; the desktop picture is never offered as the phone one.
  it('a desktop-only option: the entry carries the desktop picture and no phone fields; the desktop picture is never served as the phone one', async () => {
    const d = asset(O1, { corner: false, storeys: 3, frame: 'desktop' });
    const out = await readOptionPictures(fakeDb([d]), { o1: F() }, signer(), OPTS);
    expect(out.o1).toEqual({ field: 'o1', label: 'Option 1', caption: OPTS.caption, expires_at: '2026-12-10T12:10:00.000Z', desktop: { asset_id: d.asset_id, alt: d.alt, src: `https://store.test/sign/${d.path}?t=1`, expires_at: '2026-12-10T12:10:00.000Z' } });
    expect(out.o1?.src).toBeUndefined();
    expect(out.o1?.asset_id).toBeUndefined();
  });
  it('a desktop-only option whose desktop link could not be signed is left out; a phone picture whose link failed keeps a signed desktop one', async () => {
    const d = asset(O1, { corner: false, storeys: 3, frame: 'desktop' });
    expect(await readOptionPictures(fakeDb([d]), { o1: F() }, (async (paths: string[]) => paths.map(() => null)) as Signer, OPTS)).toEqual({});
    const p = asset(O2, { corner: false, storeys: 3, frame: 'phone' });
    const q = asset(O2, { corner: false, storeys: 3, frame: 'desktop' });
    const out = await readOptionPictures(fakeDb([p, q]), { o2: F() }, (async (paths: string[]) => paths.map((x) => (x === q.path ? 'https://store.test/q' : null))) as Signer, OPTS);
    expect(out.o2?.src).toBeUndefined();
    expect(out.o2?.desktop?.src).toBe('https://store.test/q');
  });
  it('o3 never receives an o8 row; a null roof reads no key; pitched reads only the pitched key', async () => {
    const o8 = asset('o8/detached_houseplex/flat_or_shallow_roof', { corner: false, storeys: 3, frame: 'phone' });
    const o3f = asset('o3/detached_houseplex/flat_or_shallow_roof', { corner: false, storeys: 3, frame: 'phone' });
    const o3p = asset('o3/detached_houseplex/pitched', { corner: false, storeys: 3, frame: 'phone' });
    const db = fakeDb([o8, o3f, o3p]);
    expect((await readOptionPictures(db, { o3: F({ roof: null }) }, signer(), OPTS)).o3).toBeUndefined();
    expect((await readOptionPictures(db, { o3: F({ roof: 'pitched' }) }, signer(), OPTS)).o3?.asset_id).toBe(o3p.asset_id);
    expect((await readOptionPictures(db, { o3: F({ roof: 'flat_or_shallow_roof' }), o8: F({ roof: 'flat_or_shallow_roof' }) }, signer(), OPTS))).toMatchObject({ o3: { asset_id: o3f.asset_id }, o8: { asset_id: o8.asset_id } });
  });
  it('the rows of two options sharing one rule are each served', async () => {
    const a = asset(O1, { corner: false, storeys: 3, frame: 'phone' });
    const b = asset(O2, { corner: false, storeys: 3, frame: 'phone' });
    const out = await readOptionPictures(fakeDb([a, b]), { o1: F(), o2: F() }, signer(), OPTS);
    expect([out.o1?.asset_id, out.o2?.asset_id]).toEqual([a.asset_id, b.asset_id]);
  });
});

describe('readOptionPictures: the read, the links and the failures', () => {
  // task-525 (MF-135, dated 2026-12-11; plan C2 (a)): the one read takes the main and concept roles (role = ANY($2), the role selected) in key, role and
  // position order; prior pin: role = 'main', ORDER BY scenario_key, position, params [[O1, O2]].
  it('one SQL over kind report_image and the roles main and concept, the keys the options name, ordered by key, role and position', async () => {
    expect(PICTURES_SQL).toMatch(/kind = 'report_image'/);
    expect(PICTURES_SQL).not.toMatch(/role = 'main'/);
    expect(PICTURES_SQL).toMatch(/SELECT asset_id, scenario_key, role, rule/);
    expect(PICTURES_SQL).toMatch(/role = ANY\(\$2::text\[\]\)/);
    expect(PICTURES_SQL).toMatch(/scenario_key = ANY\(\$1::text\[\]\)/);
    expect(PICTURES_SQL).toMatch(/ORDER BY scenario_key, role, position/);
    expect(PICTURE_ROLES).toEqual(['main', 'concept']);
    const db = fakeDb([]);
    await readOptionPictures(db, { o1: F(), o2: F(), o3: F({ roof: null }) }, signer(), OPTS);
    const media = db.seen.filter((s) => s.sql === PICTURES_SQL);
    expect(media).toHaveLength(1);
    // task-525 (MF-135 C7, dated 2026-12-11; plan C7 (b)): the side keys of o1 and o2 are read in the same statement, after the main keys; prior pin [[O1, O2], ...].
    expect(media[0]!.params).toEqual([[O1, O2, `${O1}/side`, `${O2}/side`], ['main', 'concept']]);
  });
  it('no option names a key: no media read and no signing', async () => {
    const db = fakeDb([]);
    const s = signer();
    expect(await readOptionPictures(db, { o3: F({ roof: null }), o5: F() }, s, OPTS)).toEqual({});
    expect(db.seen.filter((x) => x.sql === PICTURES_SQL)).toHaveLength(0);
    expect(s.calls).toHaveLength(0);
  });
  it('signs in one batch with the TTL and timeout of the media limits; expires_at is now plus the TTL', async () => {
    const p = asset(O1, { corner: false, storeys: 3, frame: 'phone' });
    const d = asset(O1, { corner: false, storeys: 3, frame: 'desktop' });
    const q = asset(O2, { corner: false, storeys: 3, frame: 'phone' });
    const s = signer();
    const out = await readOptionPictures(fakeDb([p, d, q]), { o1: F(), o2: F() }, s, OPTS);
    expect(s.calls).toEqual([{ paths: [p.path, d.path, q.path], ttl: 600, timeout: 15000 }]);
    expect(out.o1?.src).toBe(`https://store.test/sign/${p.path}?t=1`);
    expect(out.o1?.expires_at).toBe('2026-12-10T12:10:00.000Z');
    expect(out.o1?.desktop).toEqual({ asset_id: d.asset_id, alt: d.alt, src: `https://store.test/sign/${d.path}?t=1`, expires_at: '2026-12-10T12:10:00.000Z' });
  });
  it('a path the signer could not sign leaves that picture out', async () => {
    const p = asset(O1, { corner: false, storeys: 3, frame: 'phone' });
    const out = await readOptionPictures(fakeDb([p]), { o1: F() }, (async (paths: string[]) => paths.map(() => null)) as Signer, OPTS);
    expect(out).toEqual({});
  });
  it('an ImageSelectError on one option is logged and that option is empty; the others are served', async () => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const a = asset(O1, { corner: false, storeys: 3, frame: 'phone' });
    const twin = asset(O1, { corner: false, storeys: 3, frame: 'phone' }); // two sets with identical rules: the selector throws
    const b = asset(O2, { corner: false, storeys: 3, frame: 'phone' });
    const out = await readOptionPictures(fakeDb([a, twin, b]), { o1: F(), o2: F() }, signer(), OPTS);
    expect(out.o1).toBeUndefined();
    expect(out.o2?.asset_id).toBe(b.asset_id);
    expect(err).toHaveBeenCalled();
  });
  it('a database error, a signing error and the deadline each give {} and are logged with no URL', async () => {
    const logged: string[] = [];
    const keep = (...a: unknown[]) => { logged.push(a.map((x) => (x instanceof Error ? x.message : JSON.stringify(x))).join(' ')); };
    vi.spyOn(console, 'error').mockImplementation(keep);
    vi.spyOn(console, 'warn').mockImplementation(keep);
    vi.spyOn(console, 'log').mockImplementation(keep);
    const p = asset(O1, { corner: false, storeys: 3, frame: 'phone' });
    expect(await readOptionPictures(fakeDb([p], { fail: true }), { o1: F() }, signer(), OPTS)).toEqual({});
    const bad = (async () => { throw new Error('sign failed'); }) as unknown as Signer;
    expect(await readOptionPictures(fakeDb([p]), { o1: F() }, bad, OPTS)).toEqual({});
    vi.useFakeTimers();
    try {
      const pending = readOptionPictures(fakeDb([p], { hang: true }), { o1: F() }, signer(), OPTS);
      await vi.advanceTimersByTimeAsync(15001);
      expect(await pending).toEqual({});
    } finally {
      vi.useRealTimers();
    }
    expect(logged.length).toBeGreaterThanOrEqual(3);
    expect(logged.join('\n')).not.toMatch(/https?:\/\//);
    expect(logged.join('\n')).toMatch(/report_pictures_read/);
    expect(logged.join('\n')).toMatch(/report_pictures_deadline/);
  });
});

// task-525 (MF-135; plan C2 (a), section 7 (2)): the concept gallery read beside the main pictures: the option's own key, the main picture's facts (corner
// as read, the nearest declared set, the lot-size band), the blueprints in position order, one batch under the one deadline; a concept failure never
// touches the main pictures (fe.54) and is logged by stage, option and ids.
const EDGES = [
  { variable_key: 'report_image_lot_size_edge1_m2', variable_value: '92.9' }, { variable_key: 'report_image_lot_size_edge2_m2', variable_value: '185.8' },
  { variable_key: 'report_image_lot_size_edge3_m2', variable_value: '278.7' }, { variable_key: 'report_image_lot_size_edge4_m2', variable_value: '371.6' },
  { variable_key: 'report_image_lot_size_edge5_m2', variable_value: '464.5' },
];
type BpRow = { asset_id: string; concept_asset_id: string; position: number; alt: string; path: string };
const concept = (scenario_key: string, rule: Record<string, unknown> | null, position = 1) => ({ ...asset(scenario_key, rule, position), role: 'concept' });
const main = (scenario_key: string, rule: Record<string, unknown> | null, position = 1) => ({ ...asset(scenario_key, rule, position), role: 'main' });
const bp = (of: { asset_id: string }, position: number): BpRow => {
  const a = asset('unused', null, position);
  return { asset_id: a.asset_id, concept_asset_id: of.asset_id, position, alt: `Blueprint ${position}`, path: `blueprint/${a.asset_id}.png` };
};
const conceptDb = (rows: MediaRow[], bps: BpRow[] = [], opts: { edges?: unknown[] | 'throw'; bpThrow?: boolean; hang?: boolean } = {}) => {
  const seen: Array<{ sql: string; params: unknown[] | undefined }> = [];
  return {
    seen,
    query: async (sql: string, params?: unknown[]) => {
      seen.push({ sql, params });
      // the edges statement has the media limits' text (both read logic_variables by key name), so it is told apart by the keys it names
      if (sql === CONCEPT_EDGES_SQL && ((params?.[0] as string[]) ?? []).some((k) => k.startsWith('report_image_lot_size_edge'))) {
        if (opts.edges === 'throw') throw new Error('edges down');
        return { rows: opts.edges ?? EDGES } as never;
      }
      if (sql.includes('logic_variables')) return { rows: LIMITS } as never;
      if (opts.hang) return new Promise(() => undefined) as never;
      if (sql === BLUEPRINTS_SQL) {
        if (opts.bpThrow) throw new Error('bp down');
        const ids = (params?.[0] as string[]) ?? [];
        return { rows: bps.filter((b) => ids.includes(b.concept_asset_id)).sort((a, b) => (a.concept_asset_id < b.concept_asset_id ? -1 : a.concept_asset_id > b.concept_asset_id ? 1 : a.position - b.position)) } as never;
      }
      const keys = (params?.[0] as string[]) ?? [];
      const roles = (params?.[1] as string[]) ?? ['main'];
      return { rows: rows.filter((r) => keys.includes(r.scenario_key) && roles.includes((r as MediaRow & { role?: string }).role ?? 'main')) } as never;
    },
  };
};
const quiet = () => {
  const logged: string[] = [];
  const keep = (...a: unknown[]) => { logged.push(a.map((x) => (x instanceof Error ? x.message : JSON.stringify(x))).join(' ')); };
  vi.spyOn(console, 'error').mockImplementation(keep);
  vi.spyOn(console, 'warn').mockImplementation(keep);
  vi.spyOn(console, 'log').mockImplementation(keep);
  return logged;
};

describe('task-525 readOptionPictureSet: the concept gallery', () => {
  it('the concepts of the chosen set, in position order, each signed with its expiry; the main picture is unchanged', async () => {
    const m = main(O1, { corner: false, storeys: 3, frame: 'phone' });
    const c2 = concept(O1, { corner: false, storeys: 3 }, 2);
    const c1 = concept(O1, { corner: false, storeys: 3 }, 1);
    const c3 = concept(O1, { corner: false, storeys: 3 }, 3);
    const c4 = concept(O1, { corner: false, storeys: 3 }, 4);
    const out = await readOptionPictureSet(conceptDb([m, c2, c1, c3, c4]), { o1: F() }, signer(), OPTS);
    expect(out.images.o1?.asset_id).toBe(m.asset_id);
    expect(out.concepts.o1?.map((c) => c.asset_id)).toEqual([c1.asset_id, c2.asset_id, c3.asset_id, c4.asset_id]);
    expect(out.concepts.o1?.[0]).toEqual({ asset_id: c1.asset_id, alt: c1.alt, src: `https://store.test/sign/${c1.path}?t=1`, expires_at: '2026-12-10T12:10:00.000Z', blueprints: [] });
  });
  it('the concept read uses the option own key only: o3 never receives o8 concept rows', async () => {
    const o8c = concept('o8/detached_houseplex/pitched', { corner: false, storeys: 3 });
    const o3c = concept('o3/detached_houseplex/pitched', { corner: false, storeys: 3 });
    const out = await readOptionPictureSet(conceptDb([o8c, o3c]), { o3: F({ roof: 'pitched' }) }, signer(), OPTS);
    expect(out.concepts.o3?.map((c) => c.asset_id)).toEqual([o3c.asset_id]);
    expect(out.concepts.o8).toBeUndefined();
  });
  it('nearest set: a best fit of 1 takes the 2-storey concept set, 5 or more the 4-storey set', async () => {
    const rows = [2, 3, 4].map((st) => concept(O1, { corner: false, storeys: st }));
    for (const [fact, want] of [[1, 0], [5, 2], [3, 1]] as const) {
      const out = await readOptionPictureSet(conceptDb(rows), { o1: F({ storeys: fact }) }, signer(), OPTS);
      expect(out.concepts.o1?.map((c) => c.asset_id)).toEqual([rows[want]!.asset_id]);
    }
  });
  it('an unknown corner matches no corner concept set', async () => {
    const c = concept(O1, { corner: true });
    expect((await readOptionPictureSet(conceptDb([c]), { o1: F({ corner: null }) }, signer(), OPTS)).concepts.o1).toBeUndefined();
    expect((await readOptionPictureSet(conceptDb([c]), { o1: F({ corner: true }) }, signer(), OPTS)).concepts.o1?.map((x) => x.asset_id)).toEqual([c.asset_id]);
  });
  it('the lot-size band is read from the five edges by key name: a 300 m2 lot is in 3000_4000 sq ft', async () => {
    const mid = concept(O1, { lot_size_band: '3000_4000' });
    const small = concept(O1, { lot_size_band: 'under_1000' });
    const db = conceptDb([mid, small]);
    const out = await readOptionPictureSet(db, { o1: F({ lot_size_m2: 300 }) }, signer(), OPTS);
    expect(out.concepts.o1?.map((c) => c.asset_id)).toEqual([mid.asset_id]);
    // the limits read shares the statement text; the edges statement is the one that names the edge keys
    expect(db.seen.filter((x) => x.sql === CONCEPT_EDGES_SQL).map((x) => x.params)).toContainEqual([EDGES.map((e) => e.variable_key)]);
  });
  it('edges missing give no concepts and a log line; the main picture stays', async () => {
    const logged = quiet();
    const m = main(O1, { corner: false, storeys: 3, frame: 'phone' });
    const c = concept(O1, { lot_size_band: '3000_4000' });
    const out = await readOptionPictureSet(conceptDb([m, c], [], { edges: [] }), { o1: F() }, signer(), OPTS);
    expect(out.concepts).toEqual({});
    expect(out.images.o1?.asset_id).toBe(m.asset_id);
    expect(logged.join('\n')).toMatch(/report_concepts_read/);
  });
  it('a throwing edges statement gives no concepts and keeps the main pictures', async () => {
    const logged = quiet();
    const m = main(O1, { corner: false, storeys: 3, frame: 'phone' });
    const c = concept(O1, { corner: false, storeys: 3 });
    const out = await readOptionPictureSet(conceptDb([m, c], [], { edges: 'throw' }), { o1: F() }, signer(), OPTS);
    expect(out.concepts).toEqual({});
    expect(out.images.o1?.asset_id).toBe(m.asset_id);
    expect(logged.join('\n')).toMatch(/report_concepts_read/);
    expect(logged.join('\n')).not.toMatch(/https?:\/\//);
  });
  it('a throwing blueprint read gives no concepts and keeps the main pictures', async () => {
    quiet();
    const m = main(O1, { corner: false, storeys: 3, frame: 'phone' });
    const c = concept(O1, { corner: false, storeys: 3 });
    const out = await readOptionPictureSet(conceptDb([m, c], [bp(c, 1)], { bpThrow: true }), { o1: F() }, signer(), OPTS);
    expect(out.concepts).toEqual({});
    expect(out.images.o1?.asset_id).toBe(m.asset_id);
  });
  it('an option with no main row still gets its concepts', async () => {
    const c = concept(O2, { corner: false, storeys: 3 });
    const out = await readOptionPictureSet(conceptDb([c]), { o2: F() }, signer(), OPTS);
    expect(out.images).toEqual({});
    expect(out.concepts.o2?.map((x) => x.asset_id)).toEqual([c.asset_id]);
  });
  it('a planted concept row never becomes the main picture and never throws a duplicate; a concept row reaches the concept choice', async () => {
    const c = concept(O1, { corner: false, storeys: 3, frame: 'phone' });
    const m = main(O1, { corner: false, storeys: 3, frame: 'phone' });
    const out = await readOptionPictureSet(conceptDb([c, m]), { o1: F() }, signer(), OPTS);
    expect(out.images.o1?.asset_id).toBe(m.asset_id);
    const only = await readOptionPictureSet(conceptDb([concept(O1, { corner: false, storeys: 3 })]), { o1: F() }, signer(), OPTS);
    expect(only.images.o1).toBeUndefined();
    expect(only.concepts.o1).toHaveLength(1);
  });
  it('blueprints in position order, at most five; an unsigned concept or blueprint is left out and counted in the log line', async () => {
    const logged = quiet();
    const c1 = concept(O1, { corner: false, storeys: 3 }, 1);
    const c2 = concept(O1, { corner: false, storeys: 3 }, 2);
    const b3 = bp(c1, 3); const b1 = bp(c1, 1); const b2 = bp(c1, 2);
    const out = await readOptionPictureSet(conceptDb([c1, c2], [b3, b1, b2]), { o1: F() }, signer(), OPTS);
    expect(out.concepts.o1?.[0]?.blueprints.map((b) => b.asset_id)).toEqual([b1.asset_id, b2.asset_id, b3.asset_id]);
    expect(out.concepts.o1?.[0]?.blueprints[0]).toEqual({ asset_id: b1.asset_id, alt: 'Blueprint 1', src: `https://store.test/sign/${b1.path}?t=1`, expires_at: '2026-12-10T12:10:00.000Z' });
    const unsign = new Set([c2.path, b2.path]);
    const part = await readOptionPictureSet(conceptDb([c1, c2], [b1, b2]), { o1: F() }, (async (paths: string[]) => paths.map((p) => (unsign.has(p) ? null : `https://s/${p}`))) as Signer, OPTS);
    expect(part.concepts.o1?.map((c) => c.asset_id)).toEqual([c1.asset_id]);
    expect(part.concepts.o1?.[0]?.blueprints.map((b) => b.asset_id)).toEqual([b1.asset_id]);
    const line = logged.find((l) => l.includes('report_concepts_sign'));
    expect(line).toContain(c2.asset_id);
    expect(line).toContain(b2.asset_id);
    expect(line).toContain('o1');
  });
  it('main, concept and blueprint paths are signed in one batch with the media limits', async () => {
    const m = main(O1, { corner: false, storeys: 3, frame: 'phone' });
    const c = concept(O1, { corner: false, storeys: 3 });
    const b = bp(c, 1);
    const s = signer();
    await readOptionPictureSet(conceptDb([m, c], [b]), { o1: F() }, s, OPTS);
    expect(s.calls).toEqual([{ paths: [m.path, c.path, b.path], ttl: 600, timeout: 15000 }]);
  });
  it('the blueprint read names only the chosen concept ids', async () => {
    const c = concept(O1, { corner: false, storeys: 3 });
    const other = concept(O1, { corner: false, storeys: 2 });
    const db = conceptDb([c, other], [bp(c, 1), bp(other, 1)]);
    await readOptionPictureSet(db, { o1: F() }, signer(), OPTS);
    expect(db.seen.filter((x) => x.sql === BLUEPRINTS_SQL).map((x) => x.params)).toEqual([[[c.asset_id]]]);
  });
  it('an expired deadline gives no pictures and no concepts, one log line, and does not throw', async () => {
    const logged = quiet();
    const c = concept(O1, { corner: false, storeys: 3 });
    vi.useFakeTimers();
    try {
      const pending = readOptionPictureSet(conceptDb([c], [], { hang: true }), { o1: F() }, signer(), OPTS);
      await vi.advanceTimersByTimeAsync(15001);
      // task-525 C7 (dated 2026-12-11): + sides; prior pin { images: {}, concepts: {} }.
      expect(await pending).toEqual({ images: {}, concepts: {}, sides: {} });
    } finally {
      vi.useRealTimers();
    }
    expect(logged.filter((l) => l.includes('report_pictures_deadline'))).toHaveLength(1);
  });
  it('readOptionPictures still returns the main pictures alone', async () => {
    const m = main(O1, { corner: false, storeys: 3, frame: 'phone' });
    const c = concept(O1, { corner: false, storeys: 3 });
    const out = await readOptionPictures(conceptDb([m, c]), { o1: F() }, signer(), OPTS);
    expect(Object.keys(out)).toEqual(['o1']);
    expect(out.o1?.asset_id).toBe(m.asset_id);
    expect('concepts' in out).toBe(false);
  });
});

// task-525 (MF-135 C7, dated 2026-12-11; plan C7 (b) and section 7 (16); RR-1049, RR-1047 item 2; RR-1018): the From the side pictures. A side picture is a
// main-role row under its own side key (view side), chosen by the same storeys selector at the nearest declared set, read in the one statement and signed in the
// one batch; it never becomes the main picture; no side row gives no side entry.
const S1 = `${O1}/side`;
const sidesOf = (x: unknown): Record<string, { asset_id?: string; desktop?: { asset_id: string }; src?: string }> | undefined => (x as { sides?: Record<string, { asset_id?: string; desktop?: { asset_id: string }; src?: string }> }).sides;
describe('task-525 C7 readOptionPictureSet: the From the side pictures', () => {
  it('a side key is never a main key: every option and roof reads its main key without /side', () => {
    for (const o of ['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o7', 'o8']) for (const roof of [null, 'pitched', 'flat_or_shallow_roof']) expect(mainKeyOf(o, F({ roof })) ?? '').not.toMatch(/\/side$/);
    // task-126 (C7, dated 2026-12-22; K1): + the six renovation side twins (o7's addition and o9 to o13); prior pin 8.
    expect((cfg.picture_keys as Array<{ view?: string }>).filter((k) => k.view === 'side')).toHaveLength(14);
  });
  it('the side picture is chosen at the best-fit storeys, the nearest set: 5 storeys takes the 4-storey side set; the main picture is untouched', async () => {
    const m = main(O1, { corner: false, storeys: 4, frame: 'phone' });
    const s3 = main(S1, { corner: false, storeys: 3, frame: 'phone' });
    const s4 = main(S1, { corner: false, storeys: 4, frame: 'phone' });
    const d4 = main(S1, { corner: false, storeys: 4, frame: 'desktop' });
    const out = await readOptionPictureSet(conceptDb([m, s3, s4, d4]), { o1: F({ storeys: 5 }) }, signer(), OPTS);
    expect(out.images.o1?.asset_id).toBe(m.asset_id);
    expect(sidesOf(out)?.o1?.asset_id).toBe(s4.asset_id);
    expect(sidesOf(out)?.o1?.desktop?.asset_id).toBe(d4.asset_id);
    expect(sidesOf(out)?.o1?.src).toBe(`https://store.test/sign/${s4.path}?t=1`);
  });
  it('main and side paths are signed in one batch; the side rows never reach the main choice', async () => {
    const m = main(O1, { corner: false, storeys: 3, frame: 'phone' });
    const sd = main(S1, { corner: false, storeys: 3, frame: 'phone' });
    const sg = signer();
    const out = await readOptionPictureSet(conceptDb([sd, m]), { o1: F() }, sg, OPTS);
    expect(sg.calls).toHaveLength(1);
    expect(sg.calls[0]!.paths).toEqual([m.path, sd.path]);
    expect(out.images.o1?.asset_id).toBe(m.asset_id);
    const only = await readOptionPictureSet(conceptDb([sd]), { o1: F() }, signer(), OPTS);
    expect(only.images).toEqual({});
    expect(sidesOf(only)?.o1?.asset_id).toBe(sd.asset_id);
  });
  it('no side row gives no side entry; o3 with no roof fact and o5 read no side key', async () => {
    const m = main(O1, { corner: false, storeys: 3, frame: 'phone' });
    const db = conceptDb([m]);
    const out = await readOptionPictureSet(db, { o1: F(), o3: F({ roof: null }), o5: F() }, signer(), OPTS);
    expect(sidesOf(out)).toEqual({});
    expect(db.seen.filter((x) => x.sql === PICTURES_SQL).map((x) => (x.params?.[0] as string[]))).toEqual([[O1, S1]]);
  });
});

// task-525 (MF-135 C7, the label commit, dated 2026-12-11; plan C7 (c) and section 7 (16); RR-1081 item 3, card Q5; RR-1013; RR-1050; grounder Sonnet-Labels-G525):
// the label file and the labels the server sends beside a side picture: the saved row of the key's side, building and roof form at the chosen storeys set, each
// shown label's place, anchor and leader line as strings; a label the saved row switches off is not sent (Main wall height on a flat roof); Option 5 sends none.
const LABEL_FILE = path.join(process.cwd(), 'scripts/surfaces/_schema/report-side-labels.json');
type LabelsOut = Record<string, Record<string, string>>;
const labelsOf = (x: unknown, o: string): LabelsOut | undefined => (x as { sides?: Record<string, { labels?: LabelsOut }> }).sides?.[o]?.labels;
describe('task-525 C7 the From the side labels', () => {
  // task-126 (C7, dated 2026-12-22; K1): the label file names the six renovation side twins too; prior title "... names keys of Options 1 to 4 only", prior list ['o1', 'o2', 'o3', 'o4'].
  it('the label file holds 60 rows (57 placed, 1 start, 2 estimated: r3 and r4 at 2 storeys) from the two saved files, and names keys of Options 1 to 4 and 7', () => {
    expect(fs.existsSync(LABEL_FILE)).toBe(true);
    const f = JSON.parse(fs.readFileSync(LABEL_FILE, 'utf8'));
    expect(f.rows).toHaveLength(60);
    const marks = (m: string) => f.rows.filter((r: { mark: string }) => r.mark === m);
    expect([marks('placed').length, marks('start').length, marks('estimated').length]).toEqual([57, 1, 2]);
    expect(marks('estimated').map((r: { side: string; storeys: number }) => `${r.side}/${r.storeys}`)).toEqual(['r3/2', 'r4/2']);
    expect(f.sources.map((s: { sha256: string }) => s.sha256.slice(0, 8))).toEqual(['0268278f', '31d2289d']);
    expect(Object.keys(f.keys).map((k) => k.split('/')[0]).filter((o, i, a) => a.indexOf(o) === i)).toEqual(['o1', 'o2', 'o3', 'o4', 'o7']);
    expect(f.anchors).toEqual({ storeys: 'left middle', height: 'centre', wall_right: 'left middle', wall_left: 'right middle' });
  });
  it('o1 (pitched) at 2 storeys sends all three labels with the saved places, anchors and leader lines as strings', async () => {
    const sd = main(S1, { corner: false, storeys: 2, frame: 'phone' });
    const out = await readOptionPictureSet(conceptDb([sd]), { o1: F({ storeys: 2 }) }, signer(), OPTS);
    expect(labelsOf(out, 'o1')).toEqual({
      storeys: { across: '18.2%', down: '29.4%', anchor: 'left middle' },
      height: { across: '84.5%', down: '40.7%', anchor: 'centre', from_across: '27.2%', from_down: '47.5%', to_across: '71.5%', to_down: '40.7%' },
      wall: { across: '54.5%', down: '72.5%', anchor: 'left middle', from_across: '50.9%', from_down: '85.9%', to_across: '50.9%', to_down: '59.1%' },
    });
  });
  it('o2 (flat) sends no Main wall height label (the saved flat-roof row switches it off); 5 storeys takes the 4-storey row', async () => {
    const S2 = `${O2}/side`;
    const sd = main(S2, { corner: false, storeys: 4, frame: 'phone' });
    const out = await readOptionPictureSet(conceptDb([sd]), { o2: F({ storeys: 5 }) }, signer(), OPTS);
    expect(Object.keys(labelsOf(out, 'o2') ?? {})).toEqual(['storeys', 'height']);
  });
});

// task-138 (MF-141; PLAN-138-v2 section 3.5 and 4.1 T8, T12; RR-1049, RR-1163): the six renovation picture places and the picture label.
describe('task-138 T8: each renovation section reads its own fixed picture key', () => {
  const KEYS: Record<string, string> = {
    o7: 'o7/renovation_addition/back', o9: 'o7/renovation_addition/back_and_up', o10: 'o7/renovation_expand',
    o11: 'o7/renovation_interior', o12: 'o7/renovation_basement_underpinned', o13: 'o7/renovation_basement_finish',
  };
  it('mainKeyOf of each of the six returns its key, also with a null storeys fact; the rows carry pick fixed and no drawn_by task-138; planted: an unknown option returns null', () => {
    for (const [o, k] of Object.entries(KEYS)) {
      expect([o, mainKeyOf(o, F())]).toEqual([o, k]);
      expect([o, mainKeyOf(o, F({ storeys: null }))]).toEqual([o, k]);
    }
    const rows = (cfg as unknown as { picture_keys: Array<Record<string, unknown>> }).picture_keys.filter((r) => Object.values(KEYS).includes(String(r.key)));
    expect(rows.map((r) => [r.option, r.pick, r.drawn_by ?? null])).toEqual(Object.keys(KEYS).map((o) => [o, 'fixed', null]));
    expect(mainKeyOf('o14', F())).toBeNull();
  });
});
describe('task-138 T12: pictureLabelOf, the label a picture carries', () => {
  const labelOf = (P as unknown as Record<string, unknown>).pictureLabelOf as (option: string, texts: Record<string, unknown>) => string;
  const texts = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'scripts/surfaces/_schema/report-presentation.json'), 'utf8')).page as Record<string, unknown>;
  it('Option 1 reads its label; each of the six reads its title; planted: an option with neither text returns the empty string and never throws', () => {
    expect(typeof labelOf).toBe('function');
    expect(labelOf('o1', texts)).toBe('Option 1');
    expect(['o7', 'o9', 'o10', 'o11', 'o12', 'o13'].map((o) => labelOf(o, texts))).toEqual(['Addition Back', 'Addition Back/Up', 'Expand Envelope · Full', 'Full Gut Job', 'Basement Reno · With Underpinning', 'Basement Reno · No Underpinning']);
    expect(labelOf('o14', texts)).toBe('');
    expect(labelOf('o1', {})).toBe('');
  });
  it('a read of two options where one has no label text still returns the other option\'s picture', async () => {
    const p = asset(O1, { corner: false, storeys: 3, frame: 'phone' });
    const q = asset('o7/renovation_addition/back', { corner: false, storeys: 3, frame: 'phone' });
    const set = await readOptionPictureSet(fakeDb([p, q]), { o1: F(), o7: F() }, signer(), { ...OPTS, labelOf: (o: string) => labelOf(o, { 'option.o1.label': 'Option 1' }) });
    expect([set.images.o1?.asset_id, set.images.o1?.label]).toEqual([p.asset_id, 'Option 1']);
    expect(set.images.o7?.label ?? '').toBe('');
  });
});

// task-556 (MF-144, PLAN-556-v5 sections 3.8 and 5 TC8; RR-1039 "round up to the next whole storey", RR-1035 Expand Envelope one storey more, RR-1049): with
// the house details entered, the five renovation sections o9 to o13 read the entered storeys (pictureFactsOf's houseStoreys), never through wholeOrNull:
// o9, o11, o12 and o13 the entered storeys rounded up, o10 that number plus 1, each to the declared sets; 3.5 and 4 pick the 3-storey base for now (RR-1039,
// pending the operator) and Expand Envelope 4. o7 keeps reno_back_storeys.
describe('TC8 task-556 the renovation pictures read the entered storeys', () => {
  const TABLE: Array<[number, number, number]> = [[0.5, 2, 2], [1, 2, 2], [1.5, 2, 3], [2, 2, 3], [2.5, 3, 4], [3, 3, 4], [3.5, 3, 4], [4, 3, 4]];
  const RENO = ['o7', 'o9', 'o10', 'o11', 'o12', 'o13'];
  for (const [entered, base, expand] of TABLE) {
    it(`entered ${entered}: o9, o11, o12, o13 read ${base}; o10 reads ${expand}; o7 keeps its own binding`, () => {
      const f = pictureFactsOf(lot(false), (k: string) => (k === 'o7.side.storeys' ? '2' : null), RENO, () => null, entered);
      expect(['o9', 'o11', 'o12', 'o13'].map((o) => f[o]?.storeys)).toEqual([base, base, base, base]);
      expect(f.o10?.storeys).toBe(expand);
      expect(f.o7?.storeys).toBe(2);
    });
  }
  it('no entered storeys: the five read null (as today); the new-build options never read the entered storeys', () => {
    const f = pictureFactsOf(lot(false), (k: string) => (k === 'o1.side.storeys' ? '3' : null), ['o1', ...RENO], () => null, null);
    for (const o of ['o9', 'o10', 'o11', 'o12', 'o13']) expect(f[o]?.storeys).toBeNull();
    expect(pictureFactsOf(lot(false), () => null, ['o1', 'o2'], () => null, 2).o1?.storeys).toBeNull();
  });
  it('projectStoredPage passes the stored storeys of an entered house to the pictures (2.5 -> o9 3, o10 4)', () => {
    const f = (projectStoredPage({ lot: lot(false), stamp: STAMP, rows: allRows(), current: CURRENT_SEED_SHAS, house: { enabled: false, owner: { footprint_m2: 90, storeys: 2.5, basement: 'none' }, storeys_max: 4, footprint_min_sqft: 100 } }) as unknown as { picture_facts: Record<string, PictureFacts> }).picture_facts;
    expect([f.o9?.storeys, f.o10?.storeys]).toEqual([3, 4]);
  });
});

// MF-157 (task-569, PLAN-569-v3 sections 3.4 and 5 T2), dated 2026-12-22: servedConceptIds, the selection the report makes before signing, for the
// tracked PATCH's served-concept check. Same asset ids per option as readOptionPictureSet's concepts for the same rows and facts; never calls the signer;
// a selected but unsigned concept is accepted; a hidden or locked option is accepted (the option need not be shown); a failed edges read throws (while
// chooseConcepts in the report read still logs report_concepts_read and gives no concepts); an option with no key gives none. Read through a cast so the
// type check passes before the export exists (the task-138 T12 form above).
type ServedFn = (db: unknown, facts: Record<string, PictureFacts>) => Promise<Record<string, string[]>>;
const served = (): ServedFn => (P as unknown as { servedConceptIds: ServedFn }).servedConceptIds;
describe('MF-157 T2 servedConceptIds: the concept selection without signing', () => {
  it('the same asset ids per option as readOptionPictureSet, and the signer is never called', async () => {
    const c1 = concept(O1, { corner: false, storeys: 3 }, 1);
    const c2 = concept(O1, { corner: false, storeys: 3 }, 2);
    const d1 = concept(O2, { corner: false, storeys: 3 }, 1);
    const rows = [c1, c2, d1];
    const facts = { o1: F(), o2: F() };
    const set = await readOptionPictureSet(conceptDb(rows), facts, signer(), OPTS);
    const s = signer();
    const got = await served()(conceptDb(rows), facts);
    expect(got).toEqual({ o1: set.concepts.o1?.map((c) => c.asset_id), o2: set.concepts.o2?.map((c) => c.asset_id) });
    expect(got.o1).toEqual([c1.asset_id, c2.asset_id]);
    expect(s.calls).toHaveLength(0);
  });
  it('one read of the concept role only, under the options keys', async () => {
    const db = conceptDb([concept(O1, { corner: false, storeys: 3 })]);
    await served()(db, { o1: F() });
    const media = db.seen.filter((x) => x.sql === PICTURES_SQL);
    expect(media).toHaveLength(1);
    expect(media[0]!.params).toEqual([[O1], ['concept']]);
    expect(db.seen.some((x) => x.sql === BLUEPRINTS_SQL)).toBe(false);
  });
  it('a selected but unsigned concept is accepted by servedConceptIds and absent from readOptionPictureSet', async () => {
    quiet();
    const c1 = concept(O1, { corner: false, storeys: 3 }, 1);
    const c2 = concept(O1, { corner: false, storeys: 3 }, 2);
    const unsign: Signer = (async (paths: string[]) => paths.map((p) => (p === c2.path ? null : `https://s/${p}`))) as Signer;
    const set = await readOptionPictureSet(conceptDb([c1, c2]), { o1: F() }, unsign, OPTS);
    expect(set.concepts.o1?.map((c) => c.asset_id)).toEqual([c1.asset_id]);
    expect((await served()(conceptDb([c1, c2]), { o1: F() })).o1).toEqual([c1.asset_id, c2.asset_id]);
  });
  it('a concept of a hidden or locked option is accepted: the facts alone choose, the option need not be shown', async () => {
    const rows = allRows({ storeys_fit_pitched: '3', storeys_fit: '3' }, { detached_house: 'not_permitted' });
    const facts = factsOf(rows);
    const c = concept(O1, { corner: false });
    expect((await served()(conceptDb([c]), { o1: facts.o1 as PictureFacts })).o1).toEqual([c.asset_id]);
  });
  it('a failed edges read throws in servedConceptIds; the report read still logs report_concepts_read and gives no concepts', async () => {
    const logged = quiet();
    const c = concept(O1, { corner: false, storeys: 3 });
    await expect(served()(conceptDb([c], [], { edges: 'throw' }), { o1: F() })).rejects.toThrow('edges down');
    const set = await readOptionPictureSet(conceptDb([c], [], { edges: 'throw' }), { o1: F() }, signer(), OPTS);
    expect(set.concepts).toEqual({});
    expect(logged.join('\n')).toMatch(/report_concepts_read/);
  });
  it('an option with no key (o5, or o3 with no roof word) gives none and reads nothing', async () => {
    const db = conceptDb([concept('o3/detached_houseplex/pitched', { corner: false, storeys: 3 })]);
    expect(await served()(db, { o5: F(), o3: F({ roof: null }) })).toEqual({});
    expect(db.seen.filter((x) => x.sql === PICTURES_SQL)).toHaveLength(0);
  });
});

// task-126 (C7; plan section 3e, K4 and K6): the six renovation side twins. pictures.ts is not changed: sideKeyOf is generic over the side keys.
describe('task-126 C7 the renovation From the side keys', () => {
  const TWINS: Record<string, string> = { o7: 'o7/renovation_addition/back', o9: 'o7/renovation_addition/back_and_up', o10: 'o7/renovation_expand', o11: 'o7/renovation_interior', o12: 'o7/renovation_basement_underpinned', o13: 'o7/renovation_basement_finish' };
  it('K4 sideKeyOf gives <o7 key>/side for each renovation option; a renovation side key with no stored row draws nothing', async () => {
    const sideKeyOf = (P as unknown as { sideKeyOf: (o: string, f: PictureFacts) => string | null }).sideKeyOf;
    for (const [o, k] of Object.entries(TWINS)) expect(sideKeyOf(o, F()), o).toBe(`${k}/side`);
    const db = conceptDb([]);
    const out = await readOptionPictureSet(db, { o9: F() }, signer(), OPTS);
    expect(sidesOf(out)).toEqual({});
    expect(db.seen.filter((x) => x.sql === PICTURES_SQL).map((x) => x.params?.[0] as string[])).toEqual([[TWINS.o9, `${TWINS.o9}/side`]]);
  });
  it('K6 report-side-labels.json keys include the six twins, each naming a side, building and roof its rows hold', () => {
    const f = JSON.parse(fs.readFileSync(LABEL_FILE, 'utf8')) as { keys: Record<string, { side: string; building: string; roof: string }>; rows: Array<{ side: string; building: string; roof: string }> };
    for (const k of Object.values(TWINS)) {
      const e = f.keys[`${k}/side`];
      expect(e, k).toBeDefined();
      expect(f.rows.some((r) => r.side === e?.side && r.building === e?.building && r.roof === e?.roof), k).toBe(true);
    }
    expect(Object.values(TWINS).map((k) => f.keys[`${k}/side`]?.side)).toEqual(['7', 'r5', 'r4', 'r3', 'r2', 'r1']);
  });
});

// task-574 (MF-161, ADOPT.LOTSET; RR-1344, RR-1346, RR-1040, RR-1039): one resolver for the lot, the storeys and the per-option scene facts. Read through a cast
// so the type check passes before the exports exist (the task-138 form above).
type SceneFact = { corner: boolean; lane: boolean; storeys: number | null; roof: string | null };
const R = P as unknown as {
  newBuildStoreys: (raw: unknown) => number | null; renoLoaderStoreys: (entered: unknown) => number | null;
  sceneFactsOf: (facts: Record<string, PictureFacts>) => Record<string, SceneFact>; lotFactsOf: (c: Record<string, unknown>) => { corner: boolean | null; lane: boolean | null };
};
const RENO = ['o7', 'o9', 'o10', 'o11', 'o12', 'o13'];
const NEW_BUILD = ['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o8'];
const FX = (o: Record<string, unknown> = {}): PictureFacts => ({ ...F(), ...o }) as PictureFacts;
describe('task-574 the lot, storeys and scene facts resolver', () => {
  it('T8 newBuildStoreys and sceneFactsOf at raw 0, 1, 4, 5 and null give null, 2, 4, 4 and null; mainKeyOf unchanged for them', () => {
    expect([0, 1, 4, 5, null].map((n) => R.newBuildStoreys(n))).toEqual([null, 2, 4, 4, null]);
    expect([-1, Number.NaN, Number.POSITIVE_INFINITY].map((n) => R.newBuildStoreys(n))).toEqual([null, null, null]);
    for (const [raw, want] of [[0, null], [1, 2], [4, 4], [5, 4], [null, null]] as Array<[number | null, number | null]>) {
      expect(R.sceneFactsOf({ o1: FX({ storeys: raw }) }).o1?.storeys).toBe(want);
      expect(mainKeyOf('o1', FX({ storeys: raw }))).toBe(mainKeyOf('o1', F({ storeys: raw })));
    }
  });
  it('T9 lane true, false and null without the stamp read true, false and false', () => {
    const laneOf = (v: unknown) => pictureFactsOf({ columns: { lot_size_sqm: '300', frontage_m: '10', is_corner_lot: false, abuts_laneway: v } }, () => null, ['o1']).o1 as PictureFacts & { lane: unknown };
    expect([true, false, null, undefined].map((v) => laneOf(v).lane)).toEqual([true, false, false, false]);
  });
  it('T10 sceneFactsOf over every option: corner and lane booleans, storeys 2-4 for new builds and 1-3 for renovations, o1 and o2 with their fixed roof', () => {
    const facts = Object.fromEntries([...NEW_BUILD, ...RENO].map((o) => [o, FX({ corner: true, lane: true, storeys: 9, entered: 0.5, roof: o === 'o3' ? 'flat' : null })]));
    const s = R.sceneFactsOf(facts);
    expect(Object.keys(s).sort()).toEqual([...NEW_BUILD, ...RENO].sort());
    for (const o of [...NEW_BUILD, ...RENO]) expect([o, s[o]?.corner, s[o]?.lane]).toEqual([o, true, true]);
    for (const o of NEW_BUILD) expect([o, s[o]?.storeys]).toEqual([o, 4]);
    for (const o of RENO) expect([o, s[o]?.storeys, s[o]?.roof]).toEqual([o, 1, null]);
    expect([s.o1?.roof, s.o2?.roof, s.o5?.roof, s.o6?.roof, s.o3?.roof, s.o4?.roof, s.o8?.roof]).toEqual(['pitched', 'flat_or_shallow_roof', 'pitched', 'pitched', 'flat', null, null]);
    const unknown = R.sceneFactsOf({ o1: FX({ corner: null, storeys: null }), o9: FX({ entered: null }) });
    expect(unknown.o1).toEqual({ corner: false, lane: false, storeys: null, roof: 'pitched' });
    expect(unknown.o9).toEqual({ corner: false, lane: false, storeys: null, roof: null });
  });
  it('T36 the per-option table: every renovation at entered 0 to 4 and null; o7 reads the entered storeys, never the fitted Back storeys', () => {
    const want: Array<[number | null, number | null]> = [[0, null], [0.5, 1], [1, 1], [1.5, 2], [2, 2], [2.5, 3], [3, 3], [3.5, 3], [4, 3], [null, null]];
    for (const [entered, w] of want) for (const o of RENO) expect([o, entered, R.sceneFactsOf({ [o]: FX({ entered }) })[o]?.storeys]).toEqual([o, entered, w]);
    for (const back of [1, 3, 5, null]) expect(R.sceneFactsOf({ o7: FX({ storeys: back, entered: 2 }) }).o7?.storeys).toBe(2);
    expect(R.sceneFactsOf({ o1: FX({ roof: null }), o2: FX({ roof: null }) })).toMatchObject({ o1: { roof: 'pitched' }, o2: { roof: 'flat_or_shallow_roof' } });
    const viaProject = pictureFactsOf(lot(false), () => null, ['o7', 'o9', 'o1'], () => null, 2.5) as Record<string, PictureFacts & { entered: unknown }>;
    expect([viaProject.o7?.entered, viaProject.o9?.entered, viaProject.o1?.entered]).toEqual([2.5, 2.5, null]);
  });
  it('T28 the lane column: the stored read copies abuts_laneway; the page facts carry lane; with no stamp both flags read null and lane reads false', () => {
    const stored = fs.readFileSync(path.join(process.cwd(), 'src/lib/report-projection/read-stored.ts'), 'utf8');
    expect(stored).toMatch(/LANE_COLUMNS: string\[\] = \['abuts_laneway'\]/);
    expect(stored).toMatch(/\[\.\.\.PARCEL_COLUMNS, \.\.\.LANE_COLUMNS, \.\.\.RESOLUTION_COLUMNS\]/);
    const withLane = { id: 485, parcel_id: 'T485-LOT', address: null, zoning: null, columns: { lot_size_sqm: '300', frontage_m: '10', is_corner_lot: true, abuts_laneway: true } };
    const f = (projectStoredPage({ lot: withLane, stamp: STAMP, rows: allRows(), current: CURRENT_SEED_SHAS }) as unknown as { picture_facts: Record<string, PictureFacts & { lane: unknown }> }).picture_facts;
    expect([f.o1?.corner, f.o1?.lane]).toEqual([true, true]);
    expect(R.lotFactsOf({ is_corner_lot: null, abuts_laneway: null })).toEqual({ corner: null, lane: null });
    const noStamp = { ...withLane, columns: { ...withLane.columns, is_corner_lot: null, abuts_laneway: null } };
    const g = (projectStoredPage({ lot: noStamp, stamp: STAMP, rows: allRows(), current: CURRENT_SEED_SHAS }) as unknown as { picture_facts: Record<string, PictureFacts & { lane: unknown }> }).picture_facts;
    expect([g.o1?.corner, g.o1?.lane]).toEqual([false, false]);
  });
});
