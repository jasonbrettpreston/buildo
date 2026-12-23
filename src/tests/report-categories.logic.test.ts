// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-75 (the three category chips' data: the categories list, the category and
//            roof-form count of every option section, the counts the server makes and the Renovate lock), FE-05 (single source, the client counts
//            nothing), FE-31 (the chip words are page-text keys), FE-34 (the one page tree contract gains category), FE-74 (the house details lock);
//            docs/specs/02-web-admin/mcadopt-standard.md (dated note 2026-12-23: a section key and the categories list, not a 13th standard element).
//
// MF-145 (task-557, PLAN-557-v2 section 12) · the register lock of the chip data. The rulings it rests on, verbatim:
//   RR-1247 "Rental Build like in the MOCK" · RR-1312 "1. count roof forms" · RR-1326 "they can build either in all cases" and "we assume if its not a
//   vacant lot that an existing house has 6 removation options" · RR-1254 "6 with a lock like the mock" · RR-1201 "yes, 6,6,4 is correct - this should be
//   calculated by the server and subject to change depending on the lot" · RR-1327 "1 yes 2 yes 3 yes" (a not yet evaluated card counts; a lot marked
//   vacant reads Renovate 0, locked).
// C1: T12 the table membership, roof forms, order and chip words; T13 the bubble titles; T18 the server section type; T41 the record shape.
// C2: T19 to T30 the counts, the lock and the vacant reading, on categoryCounts and through projectStoredPage; T32 the server view type with counts.
import { describe, expect, it } from 'vitest';
import reportPage from '../../scripts/surfaces/_schema/report-page.json';
import presentation from '../../scripts/surfaces/_schema/report-presentation.json';
import { houseDetailsPageFlags, pageBindings, pageOptions, projectStoredPage, RECORD_FIELDS, RECORD_SHAPE_SHA, RECORD_TYPES, type HouseInput, type LotStamp, type StoredRow } from '@/lib/report-projection/project';
import { categoryCounts, lockedOf, NOT_EVALUATED_COUNTS, type CountItem } from '@/lib/report-projection/counts';
import type { OwnerInput } from '@/lib/report-projection/read-stored';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { canonicalSha } from '@/lib/report-projection/settings-sha';
import { ReportPageViewSchema } from '@/app/api/parcels/lookup/types';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- the page table read as plain JSON
const TABLE = reportPage as unknown as Json;
const PAGE_TEXT = (presentation as unknown as { page: Record<string, string> }).page;
const OPTIONS: Json[] = (TABLE.sections as Json[]).filter((s) => s.kind === 'option');
const idsOf = (cat: string): string[] => OPTIONS.filter((s) => s.category === cat).map((s) => String(s.id));

describe('T12 the categories list and every option section (the mock rows, RR-1247, RR-1312)', () => {
  it('membership from the table equals the mock rows: nb o1, o2, o4, o5, o6; ren o7, o9 to o13; rent o3, o8', () => {
    expect(idsOf('nb')).toEqual(['o1', 'o2', 'o4', 'o5', 'o6']);
    expect(idsOf('ren')).toEqual(['o7', 'o9', 'o10', 'o11', 'o12', 'o13']);
    expect(idsOf('rent')).toEqual(['o3', 'o8']);
    expect(OPTIONS).toHaveLength(13);
  });
  it('roof_forms is 2 on o3, o4 and o8 and 1 elsewhere; o8 has no roof flag behind its 2 (the mock rows option-8 and option-8P)', () => {
    expect(Object.fromEntries(OPTIONS.map((s) => [s.id, s.roof_forms]))).toEqual({ o1: 1, o2: 1, o3: 2, o4: 2, o5: 1, o6: 1, o7: 1, o9: 1, o10: 1, o11: 1, o12: 1, o13: 1, o8: 2 });
    expect((TABLE.flags as string[]).filter((f) => /^roof_[a-z]+_o8$/.test(f))).toEqual([]);
  });
  it('the categories order is nb, ren, rent; only ren carries an unlock flag (house_details_entered)', () => {
    expect((TABLE.categories as Json[]).map((c) => c.id)).toEqual(['nb', 'ren', 'rent']);
    expect((TABLE.categories as Json[]).map((c) => c.unlock_flag ?? null)).toEqual([null, 'house_details_entered', null]);
    expect(TABLE.flags as string[]).toContain('house_details_entered');
  });
  it('the text keys and their page texts are New Build, Renovate Existing and Rental Build (RR-1247)', () => {
    const cats = TABLE.categories as Json[];
    expect(cats.map((c) => c.text)).toEqual(['report.new_build', 'report.renovate_existing', 'report.rental_build']);
    expect(cats.map((c) => PAGE_TEXT[c.text])).toEqual(['New Build', 'Renovate Existing', 'Rental Build']);
  });
});

describe('T13 the short titles for the top bubble', () => {
  it('every option section has a title part whose content key has a non-empty page text', () => {
    const missing = OPTIONS.filter((s) => !(s.parts as Json[]).some((p) => p.role === 'title' && typeof p.content === 'string' && typeof PAGE_TEXT[p.content] === 'string' && PAGE_TEXT[p.content] !== ''));
    expect(missing.map((s) => s.id)).toEqual([]);
  });
});

describe('T18 the server page view type (types.ts, strict)', () => {
  const VIEW = { target: 'mobile', layout: { columns: 1, details: 'collapsed', details_view: 'sheet', meta: 'x', page_break: 'x' } };
  it('a section with category parses; a stray section key is refused', () => {
    expect(ReportPageViewSchema.safeParse({ ...VIEW, sections: [{ kind: 'option', id: 'o1', category: 'nb', parts: [] }] }).success).toBe(true);
    expect(ReportPageViewSchema.safeParse({ ...VIEW, sections: [{ kind: 'option', id: 'o1', category: 'nb', roof_forms: 1, parts: [] }] }).success).toBe(false);
  });
});

describe('T41 the record shape does not move (a survive lock)', () => {
  // task-557 (MF-145 C1, dated 2026-12-23): the chip data is page-table data and a response key, never a stored field, so the record shape sha is the value it
  // read at 23f9e6f48 (prior value, unchanged): 93578a3137c2517a8dd8c65bce317bc2192de07f420c607a9809413def430640.
  it('RECORD_SHAPE_SHA equals its value at 23f9e6f48; a planted category field in RECORD_FIELDS moves it', () => {
    expect(RECORD_SHAPE_SHA).toBe('93578a3137c2517a8dd8c65bce317bc2192de07f420c607a9809413def430640');
    expect(canonicalSha({ types: RECORD_TYPES, fields: [...RECORD_FIELDS, 'category'].sort() })).not.toBe(RECORD_SHAPE_SHA);
  });
});

// ---- C2 (PLAN-557-v2 section 2.3 and section 12 rows 19 to 30 and 32): the counts made on the server, by roof form, with the Renovate lock and the vacant
// reading. A not yet evaluated card counts (RR-1327 item 1, NOT_EVALUATED_COUNTS); a lot marked vacant reads Renovate 0, locked (RR-1327 item 2).
const ALL_IDS = OPTIONS.map((s) => String(s.id));
const READY = TABLE.ready as string[];
const RENO = idsOf('ren');
const OPEN = { house_details_entered: true };
const SHUT = { house_details_entered: false };
type CountsArgs = Parameters<typeof categoryCounts>[0];
const run = (over: Partial<CountsArgs> = {}, notEvaluatedCounts?: boolean) =>
  categoryCounts({ page: TABLE as CountsArgs['page'], hidden: [], not_evaluated: [], flags: OPEN, texts: PAGE_TEXT, vacant: false, ...over }, notEvaluatedCounts);
const nums = (r: CountItem[]): number[] => r.map((c) => c.count);
const ren = (r: CountItem[]): CountItem => r.find((c) => c.category === 'ren') as CountItem;
const withReady = (ready: string[]): CountsArgs['page'] => ({ ...(TABLE as CountsArgs['page']), ready });

describe('T19 the committed table, nothing hidden, details entered, not vacant', () => {
  it('4 / 6 / 2, all unlocked, the words from page text', () => {
    expect(run()).toEqual([
      { category: 'nb', word: 'New Build', count: 4, locked: false },
      { category: 'ren', word: 'Renovate Existing', count: 6, locked: false },
      { category: 'rent', word: 'Rental Build', count: 2, locked: false },
    ]);
  });
});

describe('T20 every option section in ready (a planted ready list from the table ids)', () => {
  it('6 / 6 / 4, the mock numbers (RR-1201)', () => {
    expect(nums(run({ page: withReady(ALL_IDS) }))).toEqual([6, 6, 4]);
  });
});

describe('T21 roof forms count together (RR-1312, RR-1326)', () => {
  it('a hidden o3 gives rent 0; a hidden o4 gives nb 2 (both roof forms dropped together)', () => {
    expect(nums(run({ hidden: ['o3'] }))[2]).toBe(0);
    expect(nums(run({ hidden: ['o4'] }))[0]).toBe(2);
  });
  it('an o3 shown with roof_none_o3 true (plain title) counts 2', () => {
    expect(nums(run({ flags: { ...OPEN, roof_none_o3: true, title_plain_o3: true } }))[2]).toBe(2);
  });
  it('an o3 in not_evaluated counts 2 (RR-1327 item 1); with NOT_EVALUATED_COUNTS false planted it counts 0', () => {
    expect(NOT_EVALUATED_COUNTS).toBe(true);
    expect(nums(run({ not_evaluated: ['o3'] }))[2]).toBe(2);
    expect(nums(run({ not_evaluated: ['o3'] }, false))[2]).toBe(0);
  });
});

// task-557 output review round 1 review#1 (LOW, Output-Grounder-T4; dated 2026-12-23): the fallback arm of unitsOf (counts.ts: a roof_forms that is not a
// whole number of 1 or more counts as 1) had no pin; RS-16 refuses such a table at commit time, so this plants it in memory only.
describe('T21b review#1 a roof_forms that is 0, 1.5 or missing counts the section as 1', () => {
  const plantO1 = (rf: unknown): CountsArgs['page'] => {
    const page = JSON.parse(JSON.stringify(TABLE)) as Json;
    const o1 = (page.sections as Json[]).find((s) => s.id === 'o1') as Json;
    if (rf === undefined) delete o1.roof_forms;
    else o1.roof_forms = rf;
    return page as CountsArgs['page'];
  };
  it('New Build reads o1 1 + o2 1 + o4 2 = 4 with o1 roof_forms 0, then 1.5, then missing', () => {
    for (const rf of [0, 1.5, undefined]) expect(nums(run({ page: plantO1(rf) }))[0], String(rf)).toBe(4);
  });
});

describe('T22 a section outside ready is in no count', () => {
  it('o4 out of ready and not hidden: nb 2; o5, o6 and o8 (outside ready today) count nothing', () => {
    expect(nums(run({ page: withReady(READY.filter((x) => x !== 'o4')) }))[0]).toBe(2);
    expect(['o5', 'o6', 'o8'].filter((x) => READY.includes(x))).toEqual([]);
    expect(nums(run())).toEqual([4, 6, 2]);
  });
});

describe('T23 the Renovate lock (RR-1254 "6 with a lock like the mock"; RR-1326; RR-1327 item 2)', () => {
  it('locked, not vacant, all six hidden: ren 6, locked', () => {
    expect(ren(run({ flags: SHUT, hidden: RENO }))).toMatchObject({ count: 6, locked: true });
  });
  it('variant: locked with one ready renovation hidden by a stored hidden state still counts it: ren 6', () => {
    expect(ren(run({ flags: SHUT, hidden: ['o10'] })).count).toBe(6);
  });
  it('locked and vacant: ren 0, still locked', () => {
    expect(ren(run({ flags: SHUT, hidden: RENO, vacant: true }))).toMatchObject({ count: 0, locked: true });
  });
});

describe('T24 unlocked: entering the details does not itself change the count', () => {
  it('none hidden: ren 6 unlocked, the same count as locked', () => {
    expect(ren(run({ flags: OPEN }))).toMatchObject({ count: 6, locked: false });
    expect(ren(run({ flags: SHUT })).count).toBe(6);
  });
});

describe('T25 a lot with five renovation options reads 5, not 6', () => {
  const five = READY.filter((x) => x !== 'o13');
  it('a five-id ready list, locked and unlocked', () => {
    expect(ren(run({ page: withReady(five), flags: SHUT })).count).toBe(5);
    expect(ren(run({ page: withReady(five), flags: OPEN })).count).toBe(5);
  });
  it('after details, one renovation hidden by its stored row: 5', () => {
    expect(ren(run({ flags: OPEN, hidden: ['o12'] })).count).toBe(5);
  });
});

describe('T26 lockedOf is total over the input states (through houseDetailsPageFlags)', () => {
  const REN = (TABLE.categories as Json[])[1] as Parameters<typeof lockedOf>[0];
  const FULL: OwnerInput = { footprint_m2: 94.76, storeys: 2, basement: 'finished' };
  it('the owner states', () => {
    const cases: Array<[string, OwnerInput | null, boolean, boolean]> = [
      ['owner null, switch on', null, true, true],
      ['owner null, switch off', null, false, true],
      ['one key stored', { storeys: 2 }, true, true],
      ['two keys stored', { storeys: 2, basement: 'none' }, true, true],
      ['all three stored', FULL, true, false],
      ['empty_lot only', { empty_lot: true }, true, true],
      ['all three plus empty_lot', { ...FULL, empty_lot: true }, false, false],
    ];
    for (const [label, owner, enabled, want] of cases) expect(lockedOf(REN, { ...houseDetailsPageFlags(owner, enabled) }), label).toBe(want);
  });
  it('no house input: locked (projectStoredPage sets house_details_entered false)', () => {
    expect(ren(projectStoredPage({ lot: lotAt(400), stamp: STAMP, rows: fullRows(), current: CURRENT_SEED_SHAS }).response.counts ?? []).locked).toBe(true);
  });
  it('a flag absent or not a boolean, and a flags object null or undefined: locked, no throw', () => {
    for (const flags of [{}, { house_details_entered: 'true' }, { house_details_entered: 1 }, null, undefined]) expect(lockedOf(REN, flags as Record<string, unknown> | null | undefined), JSON.stringify(flags)).toBe(true);
  });
});

describe('T27 a category with no unlock flag is never locked', () => {
  it('nb and rent read unlocked whatever the flags', () => {
    for (const flags of [OPEN, SHUT, {}, null, undefined]) {
      const r = run({ flags: flags as CountsArgs['flags'] });
      expect([r[0]?.locked, r[2]?.locked], JSON.stringify(flags)).toEqual([false, false]);
    }
  });
});

// The projection cases build stored rows in the report-lot-size-rule form: a renovation type stores only its own size rows, never a permitted row.
const BINDINGS = pageBindings();
const RENO_TYPES: ReadonlySet<string> = new Set(pageOptions().filter((o) => RENO.includes(o.id)).map((o) => o.building_type));
const row = (building_type: string, field_id: string, status: string, value: string | null, reason: string | null = null): StoredRow => ({
  building_type, field_id, increment: 1, status, value, unit: null, reason, flags: null,
  content_sha: null, catalogue_sha: CURRENT_SEED_SHAS.catalogue_sha, switchboard_sha: CURRENT_SEED_SHAS.switchboard_sha, settings_sha: null, layer2_table_version: 'T557',
});
const ownFields = (bt: string): string[] => [...new Set(BINDINGS.flatMap((b) => (b.building_type === bt && b.source.kind === 'catalogue' && b.source.field_id !== 'permitted' ? [b.source.field_id] : [])))];
const newBuildRows = (): StoredRow[] => RECORD_TYPES.filter((bt) => !RENO_TYPES.has(bt)).flatMap((bt) => RECORD_FIELDS.map((f) => (f === 'permitted' ? row(bt, f, 'permitted', null) : row(bt, f, 'computed', '100'))));
const renoRows = (status = 'computed', reason: string | null = null): StoredRow[] => [...RENO_TYPES].flatMap((bt) => ownFields(bt).map((f) => row(bt, f, status, status === 'computed' ? '100' : null, reason)));
const fullRows = (): StoredRow[] => [...newBuildRows(), ...renoRows()];
const STAMP: LotStamp = { lot_gate: null, table_version: 'T557', evaluator_version: 'T557' };
const lotAt = (m: number | null) => ({ id: 557, parcel_id: 'T557-LOT', address: null, zoning: null, columns: { lot_size_sqm: m === null ? null : String(m) } });
const houseOf = (owner: OwnerInput | null, enabled = true): HouseInput => ({ enabled, owner, storeys_max: 4, footprint_min_sqft: 100 });
const project = (rows: StoredRow[] | null, house?: HouseInput, size: number | null = 400) => projectStoredPage({ lot: lotAt(size), stamp: STAMP, rows, current: CURRENT_SEED_SHAS, ...(house ? { house } : {}) }).response;
const countsOf = (rows: StoredRow[] | null, house?: HouseInput, size: number | null = 400): Array<[number, boolean]> => (project(rows, house, size).counts ?? []).map((c) => [c.count, c.locked]);
const ENTERED: OwnerInput = { footprint_m2: 94.76, storeys: 2, basement: 'finished' };

describe('T28 projectStoredPage always sends counts (the unlocked cases planted: no dev lot reaches them before the turn-on card)', () => {
  it('the admin preview (no house input) with ready rows: 4 / 6 locked / 2', () => {
    expect(countsOf(fullRows())).toEqual([[4, false], [6, true], [2, false]]);
  });
  it('a lot with no stored rows: 4 / 6 locked / 2', () => {
    expect(countsOf([])).toEqual([[4, false], [6, true], [2, false]]);
    expect(countsOf(null)).toEqual([[4, false], [6, true], [2, false]]);
  });
  it('a lot whose options are not evaluated (the lot-size rule): 4 / 6 locked / 2', () => {
    const r = project(fullRows(), undefined, 22820);
    expect(r.not_evaluated).toEqual(expect.arrayContaining(['o1', 'o3', 'o7']));
    expect((r.counts ?? []).map((c) => [c.count, c.locked])).toEqual([[4, false], [6, true], [2, false]]);
  });
  it('a houseplex hidden by a stored hidden state before the lot-size rule runs (implausible size): 4 / 6 locked / 0', () => {
    const o3 = pageOptions().find((o) => o.id === 'o3')?.building_type;
    const rows = fullRows().map((r) => (r.building_type === o3 && r.field_id === 'permitted' ? { ...r, status: 'not_permitted' } : r));
    const r = project(rows, undefined, 17.76);
    expect(r.hidden).toContain('o3');
    expect((r.counts ?? []).map((c) => [c.count, c.locked])).toEqual([[4, false], [6, true], [0, false]]);
  });
  it('details entered with no renovation rows (the failed-store state): ren 0, unlocked', () => {
    expect(countsOf(newBuildRows(), houseOf(ENTERED))[1]).toEqual([0, false]);
  });
});

describe('T29 the read error path: a failed settings read (enabled false) with all three stored', () => {
  it('ren unlocked, 6', () => {
    expect(countsOf(fullRows(), houseOf(ENTERED, false))[1]).toEqual([6, false]);
  });
});

describe('T30 a lot marked vacant (owner empty_lot only; RR-1327 item 2)', () => {
  const HIDDEN = (presentation as unknown as { states: { hidden: string[] } }).states.hidden;
  const VACANT_STATE = 'not_applicable'; // renovation.js gives every renovation row not_applicable with the word vacant_lot
  it('the vacant state is a hidden state of the presentation', () => {
    expect(HIDDEN).toContain(VACANT_STATE);
  });
  it('no renovation rows: ren 0, locked', () => {
    expect(countsOf(newBuildRows(), houseOf({ empty_lot: true }))[1]).toEqual([0, true]);
  });
  it('renovation rows in the vacant_lot not_applicable state: ren 0, locked', () => {
    expect(countsOf([...newBuildRows(), ...renoRows(VACANT_STATE, 'vacant_lot')], houseOf({ empty_lot: true }))[1]).toEqual([0, true]);
  });
  it('the same lot with no owner rows: ren 6, locked (the RR-1326 assumption)', () => {
    expect(countsOf(newBuildRows(), houseOf(null))[1]).toEqual([6, true]);
  });
  it('all three stored plus empty_lot, the rows vacant: ren 0, unlocked', () => {
    expect(countsOf([...newBuildRows(), ...renoRows(VACANT_STATE, 'vacant_lot')], houseOf({ ...ENTERED, empty_lot: true }))[1]).toEqual([0, false]);
  });
});

describe('T32 the server page view type carries counts (types.ts, strict)', () => {
  const VIEW = { target: 'mobile', layout: { columns: 1, details: 'collapsed', details_view: 'sheet', meta: 'x', page_break: 'x' }, sections: [] };
  const COUNTS = [{ category: 'nb', word: 'New Build', count: 4, locked: false }];
  it('a view with counts parses; a stray item key and a count of -1 are refused', () => {
    expect(ReportPageViewSchema.safeParse({ ...VIEW, counts: COUNTS }).success).toBe(true);
    expect(ReportPageViewSchema.safeParse({ ...VIEW, counts: [{ ...COUNTS[0], extra: 1 }] }).success).toBe(false);
    expect(ReportPageViewSchema.safeParse({ ...VIEW, counts: [{ ...COUNTS[0], count: -1 }] }).success).toBe(false);
  });
});
