// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §6.5 and 11a.7; Spec 135 FE-42 (dated note 2026-12-09, items (1), (4), (5)): this
// file is one of the FE-42 locks task-485 names (the choice and the read).
// task-485 (MF-130), the customer picture read: the facts each option's main picture is chosen by (corner lot, the storeys the option states, RR-1044,
// RR-1045, RR-1049, RR-0632), the nearest declared set (RR-1047 item 2, RR-1071 item 1), the picture place each option reads (RR-0991, RR-0994,
// RR-0995), phone and desktop chosen separately (RR-0986 (3)), one batch of short-lived signed links (RR-0923 (a)), and failures that never fail the
// page (fe.54): each is logged by stage, counts and ids, never a URL.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { projectStoredPage, RECORD_FIELDS, RECORD_TYPES, type LotStamp, type StoredRow } from '@/lib/report-projection/project';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { clampStoreys, mainKeyOf, PICTURES_SQL, pictureFactsOf, readOptionPictures, STOREY_SETS, type PictureFacts, type Signer } from '@/lib/report-projection/pictures';
import cfg from '../../scripts/surfaces/_schema/report-images.json';

const STAMP: LotStamp = { lot_gate: null, table_version: 'T485', evaluator_version: 'T485' };
const row = (building_type: string, field_id: string, status: string, value: string | null): StoredRow => ({
  building_type, field_id, increment: 1, status, value, unit: null, reason: null, flags: null,
  content_sha: null, catalogue_sha: CURRENT_SEED_SHAS.catalogue_sha, switchboard_sha: CURRENT_SEED_SHAS.switchboard_sha, settings_sha: null, layer2_table_version: 'T485',
});
const allRows = (over: Record<string, string> = {}, status: Record<string, string> = {}): StoredRow[] =>
  RECORD_TYPES.flatMap((bt) => RECORD_FIELDS.map((f) => (f === 'permitted' ? row(bt, f, status[bt] ?? 'permitted', null) : row(bt, f, 'computed', over[f] ?? '100'))));
const lot = (corner: unknown = false) => ({ id: 485, parcel_id: 'T485-LOT', address: null, zoning: null, columns: { lot_size_sqm: '300', frontage_m: '10', is_corner_lot: corner } });
const factsOf = (rows: StoredRow[], corner: unknown = false) => (projectStoredPage({ lot: lot(corner), stamp: STAMP, rows, current: CURRENT_SEED_SHAS }) as unknown as { picture_facts: Record<string, PictureFacts> }).picture_facts;

const F = (o: Partial<PictureFacts> = {}): PictureFacts => ({ corner: false, storeys: 3, frontage_m: 10, lot_size_m2: 300, roof: null, ...o });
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
  it('o1 storeys is storeys_fit_pitched, o2 is storeys_fit; o3 to o8 state none (null)', () => {
    const f = factsOf(allRows({ storeys_fit_pitched: '2', storeys_fit: '3' }));
    expect(f.o1?.storeys).toBe(2);
    expect(f.o2?.storeys).toBe(3);
    for (const o of ['o3', 'o4', 'o5', 'o6', 'o7', 'o8']) expect(f[o]?.storeys).toBeNull();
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
  it('corner true, false and null, as read', () => {
    expect(factsOf(allRows(), true).o1?.corner).toBe(true);
    expect(factsOf(allRows(), false).o1?.corner).toBe(false);
    expect(factsOf(allRows(), null).o1?.corner).toBeNull();
  });
  it('pictureFactsOf is pure over its inputs and gives every option section a fact set', () => {
    const f = pictureFactsOf(lot(true), (k: string) => (k === 'o2.side.storeys' ? '4' : null), ['o1', 'o2']);
    expect(f).toEqual({ o1: { corner: true, storeys: null, frontage_m: 10, lot_size_m2: 300, roof: null }, o2: { corner: true, storeys: 4, frontage_m: 10, lot_size_m2: 300, roof: null } });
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
  it('one SQL over kind report_image and role main, the keys the options name, ordered by key and position', async () => {
    expect(PICTURES_SQL).toMatch(/kind = 'report_image'/);
    expect(PICTURES_SQL).toMatch(/role = 'main'/);
    expect(PICTURES_SQL).toMatch(/scenario_key = ANY\(\$1::text\[\]\)/);
    expect(PICTURES_SQL).toMatch(/ORDER BY scenario_key, position/);
    const db = fakeDb([]);
    await readOptionPictures(db, { o1: F(), o2: F(), o3: F({ roof: null }) }, signer(), OPTS);
    const media = db.seen.filter((s) => s.sql === PICTURES_SQL);
    expect(media).toHaveLength(1);
    expect(media[0]!.params).toEqual([[O1, O2]]);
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
// task-485 C3 part A red proof redone 2026-12-10 (departure ruling 8, grounder Sonnet-Depart-G485): run against signature-only stubs; docs/reports/red-evidence/MF-130/c3a-red.txt.
