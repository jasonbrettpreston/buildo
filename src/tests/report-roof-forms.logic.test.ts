// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.2 (the server builds the page view; MF-48 D-4 a); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
//            FE-67 (an invalid entry is dropped whole), FE-68 (an empty or absent list gives no part); docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.67, fe.68.
//
// MF-171 (task-586, ROOF.FORMS; RR-1393, RR-1350; plan rulings A1 to L1, docs/reports/reviews/task-586/GROUNDER-PLAN-2.md) · both roof forms of a shown Option 3
// or 4, sent beside the page as the optional key roof_forms, derived at every read from the stored rows (project.ts roofFormsFactsOf on the picture facts;
// report-page.ts roofFormsOf; core.ts validRoofForms; the lookup flow sets page.roof_forms). RED FIRST on the parent: no forms facts, no roofFormsOf, no
// validRoofForms, and the strict page schema refuses the key.
//   RF-1 member, shown and title (flat headline, pitched A, tie lots; pitched B under RR-1398) and the second picture read at that form's storeys.
//   RF-2 stored (flat only, pitched only, both, neither; o4 headline not_buildable; o3 headline not_evaluated; the flat footprint refused).
//   RF-3 the other form's title and size; RF-3b its size text equals the page's own text with the headline word flipped; its omissions.
//   RF-4 a form not stored is null; a form whose size row is not computed is not stored and sends no size values.
//   RF-5 no member: no word, two words, an unknown word, the headline row not computed, a hidden and a not-evaluated o3, every option the ready
//        list hides (read from the page table, never an id literal); unrelated options untouched.
//   RF-7 additive through the lookup flow; the fast read sends no key.   RF-8 the closed validator and the strict schema.
//   RF-9 each form's scene and picture facts use that form's storeys and roof; the existing facts members keep today's values.
//   RF-10 no gallery or side part in the other form's section.   RF-11 no by-law value in the other form's section.   RF-12 lot.response unchanged.
//   RF-13 a failed second picture read: form pictures null, images, concepts and sides as today.   RF-14 a failed member build still serves the page.
// RF-6 (the refusal bodies) is a GUARD in src/tests/parcel-routes.security.test.ts.
// Dated 2026-12-24 (RR-1398, operator verbatim "yes" to "Do you want the flat roof figures shown on those 86 lots?"; shape by a separate grounder,
// Pitched-B-Shape-Grounder): a pitched B lot (fit none, title pitched) with the flat form stored gets a member: shown none, title pitched, the flat form's own
// section, scene and picture, the pitched form all null with stored false. Prior text: RF-5 listed pitched B among the no-member cases.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const second = vi.hoisted(() => ({ fn: vi.fn() }));
vi.mock('@/lib/report-projection/pictures', async (orig) => {
  const a = await orig<typeof import('@/lib/report-projection/pictures')>();
  return { ...a, readOptionPictureSet: (...x: unknown[]) => second.fn(...x) };
});
const log = vi.hoisted(() => ({ warn: vi.fn() }));
vi.mock('@/lib/logger', () => ({ logInfo: vi.fn(), logWarn: (...a: unknown[]) => log.warn(...a), logError: vi.fn() }));
vi.mock('@/lib/db/client', () => ({ pool: { query: vi.fn() }, withTransaction: vi.fn() }));
vi.mock('@/lib/admin/parcel-lookup', async (orig) => ({
  ...(await orig<typeof import('@/lib/admin/parcel-lookup')>()),
  resolveAddress: vi.fn(),
  fetchParcelById: vi.fn(async () => ({ parcel_id: 'P-586', lot_size_sqm: 400, neighbourhood_id: null, __display_address: '5 Elm St' })),
  fetchCoaProjects: vi.fn(async () => []),
}));
vi.mock('@/lib/parcels/report-record', async (orig) => ({ ...(await orig<typeof import('@/lib/parcels/report-record')>()), readOrComputeLot: vi.fn() }));
vi.mock('@/lib/parcels/lot-form', async (orig) => ({
  ...(await orig<typeof import('@/lib/parcels/lot-form')>()),
  readLotForm: vi.fn(async () => ({ detected: 'detached', basis: 'o4_not_met', unsure: false })),
}));

import { pageOptionIds, pageReadyIds, projectStoredPage, ROOF_OPTIONS, type BylawResultRow, type FormFacts, type RoofFormsFacts, type StoredRow } from '@/lib/report-projection/project';
import { sceneFactsOf, type PictureFacts, type PictureSet } from '@/lib/report-projection/pictures';
import { mobilePageView, roofFormsOf, type RoofPictureArgs } from '@/lib/parcels/report-page';
import { validRoofForms, validScenes, type RoofFormsView } from '@/lib/surfaces/report/core';
import { readOrComputeLot } from '@/lib/parcels/report-record';
import { runLookupFlow } from '@/lib/parcels/lookup-flow';
import { ReportPageViewSchema, type ReportPageView } from '@/app/api/parcels/lookup/types';
import { makeLotStamp, makeStoredScenarioRow } from './factories';

type Json = Record<string, unknown>;
type Part = { role: string; key?: string; field?: string; text: string; kind: string };
const ROOT = path.resolve(__dirname, '../..');
const HIDDEN_STATE = (JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/surfaces/_schema/report-presentation.json'), 'utf8')) as { states: { hidden: string[] } }).states.hidden[0] as string;

const HP = 'detached_houseplex';
const SS = 'house_with_secondary_suite';
const FLAT_SIZE = 384.29;
const PITCHED_SIZE = 350.5;
const LOT = { id: 586, parcel_id: 'P-586', address: '5 Elm St', zoning: 'RD', columns: { lot_size_sqm: 400, frontage_m: 10, depth_m: 40, is_corner_lot: false } };
const CUR = { catalogue_sha: 'cat', switchboard_sha: 'sw' };
const BASE = { front_rear_wall_width_m: 5.81, front_setback_used_m: 4.37, unit_count: 4, unit_area_m2: 90 };
const FLAT_SET = { storeys_fit: 3, wall_storeys_fit: 3, footprint_fit_m2: 120, depth_fit_m: 15, height_fit_m: 11, rear_yard_fit_m: 12.2, main_wall_height_fit_m: 8.5, suite_interior_sqm: 80 };
const PITCHED_SET = { storeys_fit_pitched: 4, wall_storeys_fit_pitched: 3, footprint_fit_pitched_m2: 98.77, depth_fit_pitched_m: 17, height_fit_pitched_m: 12, rear_yard_fit_pitched_m: 11, main_wall_height_fit_pitched_m: 8, suite_interior_pitched_sqm: 70 };
const WORD = { flat: 'gfa_flat_m2', a: 'gfa_pitched_a_m2', b: 'gfa_pitched_b_m2' } as const;

const computed = (bt: string, vals: Record<string, number>): StoredRow[] => Object.entries(vals).map(([field_id, v]) => makeStoredScenarioRow({ building_type: bt, field_id, status: 'computed', value: String(v) }));
const permitted = (bt: string, status = 'permitted'): StoredRow => makeStoredScenarioRow({ building_type: bt, field_id: 'permitted', status });
interface TypeOpts { flat?: boolean; pitched?: boolean; flatSize?: number; pitchedSize?: number; headStatus?: string; flags?: string[] | null; refuseFlatFoot?: boolean; refusePitchedFoot?: boolean; pitchedSizeStatus?: string; permit?: string }
/** One building type's stored rows: permitted, the headline row with its word, the shared rows, and each form's fitted set and size row when asked. */
const typeRows = (bt: string, word: string | null, o: TypeOpts = {}): StoredRow[] => {
  const flat = o.flat ?? true;
  const pitched = o.pitched ?? true;
  const flatSize = o.flatSize ?? FLAT_SIZE;
  const pitchedSize = o.pitchedSize ?? PITCHED_SIZE;
  const head = word === WORD.a || word === WORD.b ? pitchedSize : flatSize;
  const status = o.headStatus ?? 'computed';
  const flags = o.flags !== undefined ? o.flags : word === null ? [] : [`headline:${word}`];
  const out: StoredRow[] = [permitted(bt, o.permit), makeStoredScenarioRow({ building_type: bt, field_id: 'gfa_max_m2', status, value: status === 'computed' ? String(head) : null, unit: 'm2', flags }), ...computed(bt, BASE)];
  if (flat) out.push(...computed(bt, { gfa_flat_m2: flatSize, ...FLAT_SET }));
  if (pitched) {
    out.push(...computed(bt, PITCHED_SET));
    out.push(makeStoredScenarioRow({ building_type: bt, field_id: 'gfa_pitched_m2', status: o.pitchedSizeStatus ?? 'computed', value: (o.pitchedSizeStatus ?? 'computed') === 'computed' ? String(pitchedSize) : null }));
  }
  const refused = [o.refuseFlatFoot ? 'footprint_fit_m2' : null, o.refusePitchedFoot ? 'footprint_fit_pitched_m2' : null];
  return out.map((r) => (refused.includes(r.field_id) ? { ...r, status: 'not_applicable', value: null } : r));
};
const sideRow = (cls: string): BylawResultRow => ({ class: cls, structure: 'principal', target: 'side_setback_m', option: null, status: 'applies', value_kind: 'number', value: 0.9, evidence_ref: '10.10.40.70(3)', lot_gate: null });
const SIDE_TEXT = '3.0 ft (0.90 m)';
const ID = '00000000-0000-4000-8000-000000000586';
const picture = (field: string, alt: string): Json => ({ field, label: 'Option', asset_id: ID, alt, caption: 'Not from a survey. Illustrative.', src: `https://store.test/${alt}.png`, expires_at: '2026-12-24T12:00:00.000Z' });
const NO_SET: PictureSet = { images: {}, concepts: {}, sides: {} };
const FULL_SET: PictureSet = {
  images: { o3: picture('o3', 'flat-3') as never },
  concepts: { o3: [{ asset_id: ID, alt: 'concept', src: 'https://store.test/c.png', expires_at: '2026-12-24T12:00:00.000Z', blueprints: [] }] },
  sides: { o3: picture('o3', 'side') as never },
};
const ARGS: RoofPictureArgs = { db: { query: vi.fn() } as unknown as RoofPictureArgs['db'], signer: vi.fn(async () => []), opts: { caption: 'Not from a survey. Illustrative.', labelOf: () => 'Option', now: () => 0 } };

interface Run { response: Json & { values: Record<string, string> }; before: string; page: ReportPageView; pageBefore: string; facts: Record<string, PictureFacts>; forms: RoofFormsView | null }
/** One lot as the lookup flow serves it: the projection, the page (with the set's concepts and sides, as the flow builds it), scenes and images, then roofFormsOf. */
async function run(rows: StoredRow[], o: { bylaws?: BylawResultRow[]; set?: PictureSet; gate?: string | null } = {}): Promise<Run> {
  const { response, picture_facts } = projectStoredPage({ lot: LOT, stamp: makeLotStamp({ lot_gate: o.gate ?? null }), rows, current: CUR, ...(o.bylaws ? { bylaws: o.bylaws } : {}) } as never);
  const r = response as unknown as Json & { values: Record<string, string> };
  const before = JSON.stringify(r);
  const set = o.set ?? NO_SET;
  const extra: Json = {};
  if (Object.keys(set.concepts).length) extra.concepts = set.concepts;
  if (Object.keys(set.sides).length) extra.sides = set.sides;
  const page = mobilePageView({ ...r, ...extra });
  const scenes = validScenes(sceneFactsOf(picture_facts));
  if (scenes !== null) page.scenes = scenes;
  if (Object.keys(set.images).length) page.images = set.images as never;
  if (Object.keys(set.concepts).length) page.concepts = set.concepts as never;
  if (Object.keys(set.sides).length) page.sides = set.sides as never;
  const pageBefore = JSON.stringify(page);
  const forms = await roofFormsOf(r, page, picture_facts, set, ARGS);
  return { response: r, before, page, pageBefore, facts: picture_facts, forms };
}
const both = (hp: string | null, ss: string | null, o: TypeOpts = {}): StoredRow[] => [...typeRows(HP, hp, o), ...typeRows(SS, ss, o)];
const partsOf = (s: unknown): Part[] => ((s as { parts?: Part[] } | null)?.parts ?? []);
const sizeParts = (s: unknown): string[] => partsOf(s).filter((p) => p.field === 'gfa_max_m2' && p.kind === 'value').map((p) => `${p.role}=${p.text}`);
const titleOf = (s: unknown): string[] => partsOf(s).filter((p) => p.role === 'title').map((p) => p.text);
const ownSection = (page: ReportPageView, id: string): unknown => page.sections.find((s) => s.id === id);

beforeEach(() => {
  second.fn.mockReset();
  second.fn.mockResolvedValue({ images: {}, concepts: {}, sides: {} });
  log.warn.mockReset();
});

describe('RF-1 member and shown (MF-171; plan ruling A1)', () => {
  it('a flat headline with both forms stored: shown flat, the shown form is the page\'s own, the pitched form has its own section (o3 and o4)', async () => {
    const r = await run(both(WORD.flat, WORD.flat));
    for (const id of ['o3', 'o4']) {
      const m = r.forms?.[id];
      expect(m?.shown, id).toBe('flat');
      expect(m?.title, id).toBe('flat');
      expect(m?.flat.section, id).toEqual(ownSection(r.page, id));
      expect(m?.flat.stored).toBe(true);
      expect(m?.pitched.stored).toBe(true);
      expect((m?.pitched.section as { id?: string } | null)?.id).toBe(id);
    }
  });
  it('pitched A: shown pitched, with a built flat section', async () => {
    const r = await run(both(WORD.a, WORD.a));
    expect(r.forms?.o3?.shown).toBe('pitched');
    expect(r.forms?.o3?.title).toBe('pitched');
    expect(r.forms?.o3?.pitched.section).toEqual(ownSection(r.page, 'o3'));
    expect((r.forms?.o3?.flat.section as { id?: string } | null)?.id).toBe('o3');
  });
  it('a tie lot (flat headline, pitched stored, equal size): shown flat with both sections', async () => {
    const r = await run(both(WORD.flat, WORD.flat, { pitchedSize: FLAT_SIZE }));
    expect([r.forms?.o3?.shown, r.forms?.o3?.title]).toEqual(['flat', 'flat']);
    expect(r.forms?.o3?.flat.section).not.toBeNull();
    expect(r.forms?.o3?.pitched.section).not.toBeNull();
    expect(sizeParts(r.forms?.o3?.pitched.section)).toEqual(sizeParts(r.forms?.o3?.flat.section));
  });
  it('the other form\'s picture comes from one second read at that form\'s storeys and roof, keyed by the real option id; images, concepts and sides stay', async () => {
    second.fn.mockImplementation(async (_db: unknown, facts: Record<string, PictureFacts>) => ({ images: Object.fromEntries(Object.entries(facts).map(([o, f]) => [o, picture(o, `${String(f.roof)}-${String(f.storeys)}`)])), concepts: {}, sides: {} }));
    const r = await run(typeRows(HP, WORD.flat), { set: FULL_SET });
    expect(second.fn).toHaveBeenCalledTimes(1);
    const facts = second.fn.mock.calls[0]?.[1] as Record<string, PictureFacts>;
    expect(Object.keys(facts)).toEqual(['o3']);
    expect([facts.o3?.storeys, facts.o3?.roof]).toEqual([4, 'pitched']);
    expect(r.forms?.o3?.pitched.picture).toEqual(picture('o3', 'pitched-4'));
    expect(r.forms?.o3?.flat.picture).toEqual(FULL_SET.images.o3);
    expect(JSON.stringify(r.page)).toBe(r.pageBefore);
  });
  it('RR-1398 pitched B (fit none, title pitched, the pitched fitted rows not computed): shown none, title pitched, the flat form\'s own section, scene and picture; the pitched form all null (o3 and o4)', async () => {
    second.fn.mockImplementation(async (_db: unknown, facts: Record<string, PictureFacts>) => ({ images: Object.fromEntries(Object.entries(facts).map(([o, f]) => [o, picture(o, `${String(f.roof)}-${String(f.storeys)}`)])), concepts: {}, sides: {} }));
    const r = await run(both(WORD.b, WORD.b, { refusePitchedFoot: true }));
    expect(second.fn).toHaveBeenCalledTimes(1);
    for (const id of ['o3', 'o4']) {
      const f = r.facts[id]?.forms;
      expect([f?.shown, f?.title, f?.flat.stored, f?.pitched.stored], id).toEqual(['none', 'pitched', true, false]);
      const m = r.forms?.[id];
      expect([m?.shown, m?.title], id).toEqual(['none', 'pitched']);
      expect((m?.flat.section as { id?: string } | null)?.id, id).toBe(id);
      expect(m?.flat.scene, id).toEqual({ corner: false, lane: false, storeys: 3, roof: 'flat_or_shallow_roof' });
      expect(m?.flat.picture, id).toEqual(picture(id, 'flat_or_shallow_roof-3'));
      expect(m?.pitched, id).toEqual({ stored: false, section: null, scene: null, picture: null });
    }
    expect(titleOf(r.forms?.o3?.flat.section)).toEqual(['Houseplex · 2–4 Units · Flat Roof']);
    expect(JSON.stringify(r.page)).toBe(r.pageBefore);
  });
});

describe('RF-2 stored (MF-171; plan ruling L1)', () => {
  const formsOf = async (rows: StoredRow[], id = 'o3'): Promise<RoofFormsFacts | undefined> => (await run(rows)).facts[id]?.forms;
  it('flat only: flat stored, pitched not stored (null section, scene and picture)', async () => {
    const r = await run(typeRows(HP, WORD.flat, { pitched: false }));
    expect([r.facts.o3?.forms?.flat.stored, r.facts.o3?.forms?.pitched.stored]).toEqual([true, false]);
    expect(r.forms?.o3?.pitched).toEqual({ stored: false, section: null, scene: null, picture: null });
  });
  it('pitched only (pitched A): pitched stored, flat not stored', async () => {
    const f = await formsOf(typeRows(HP, WORD.a, { flat: false }));
    expect([f?.shown, f?.title, f?.flat.stored, f?.pitched.stored]).toEqual(['pitched', 'pitched', false, true]);
  });
  it('both stored', async () => {
    const f = await formsOf(typeRows(HP, WORD.flat));
    expect([f?.flat.stored, f?.pitched.stored]).toEqual([true, true]);
  });
  it('neither stored: no member', async () => {
    const r = await run(typeRows(HP, WORD.flat, { flat: false, pitched: false }));
    expect(r.facts.o3?.forms).toBeUndefined();
    expect(r.forms?.o3).toBeUndefined();
  });
  it('o4 permitted with its headline not_buildable, and o3 permitted with its headline not_evaluated: no member', async () => {
    expect(await formsOf(typeRows(SS, WORD.flat, { headStatus: 'not_buildable' }), 'o4')).toBeUndefined();
    expect(await formsOf(typeRows(HP, WORD.flat, { headStatus: 'not_evaluated' }), 'o3')).toBeUndefined();
  });
  it('a flat headline with the flat footprint refused: no member (fail closed)', async () => {
    expect(await formsOf(typeRows(HP, WORD.flat, { refuseFlatFoot: true }))).toBeUndefined();
  });
  it('RR-1398 pitched B with the flat form not stored (no flat rows, or the flat footprint refused): no member (fail closed)', async () => {
    expect(await formsOf(typeRows(HP, WORD.b, { flat: false, refusePitchedFoot: true }))).toBeUndefined();
    expect(await formsOf(typeRows(HP, WORD.b, { refuseFlatFoot: true, refusePitchedFoot: true }))).toBeUndefined();
  });
  it('RR-1398 pitched B with a pitched footprint row computed: the pitched form is still not stored (RR-0741 stands: no pitched fitted figures on fit none)', async () => {
    const r = await run(typeRows(HP, WORD.b));
    expect([r.facts.o3?.forms?.shown, r.facts.o3?.forms?.pitched.stored]).toEqual(['none', false]);
    expect(r.forms?.o3?.pitched).toEqual({ stored: false, section: null, scene: null, picture: null });
  });
});

describe('RF-3 the other form\'s section: its title and size, and what it leaves off (MF-171; plan ruling B1)', () => {
  it('the pitched section of a flat lot carries the pitched title and the pitched size, the flat section of a pitched lot the flat ones', async () => {
    const flatLot = await run(typeRows(HP, WORD.flat));
    expect(titleOf(flatLot.forms?.o3?.pitched.section)).toEqual(['Houseplex · 2–4 Units · Pitched Roof']);
    expect(titleOf(flatLot.forms?.o3?.flat.section)).toEqual(['Houseplex · 2–4 Units · Flat Roof']);
    expect(sizeParts(flatLot.forms?.o3?.pitched.section)).not.toEqual(sizeParts(flatLot.forms?.o3?.flat.section));
  });
  it('RF-3b each stored form\'s size text equals the page\'s own text on the same rows with the headline word flipped', async () => {
    const flatLot = await run(both(WORD.flat, WORD.flat));
    const pitchedLot = await run(both(WORD.a, WORD.a));
    for (const id of ['o3', 'o4']) {
      expect(sizeParts(flatLot.forms?.[id]?.pitched.section).length, id).toBeGreaterThan(0);
      expect(sizeParts(flatLot.forms?.[id]?.pitched.section), id).toEqual(sizeParts(ownSection(pitchedLot.page, id)));
      expect(sizeParts(pitchedLot.forms?.[id]?.flat.section), id).toEqual(sizeParts(ownSection(flatLot.page, id)));
    }
  });
  it('RR-1398 pitched B: RF-3b does not hold there (the page\'s own size is the headline gfa_max_m2); the flat section carries the flat lot\'s flat size, Most space false and the B1 omissions', async () => {
    const bLot = await run(typeRows(HP, WORD.b, { refusePitchedFoot: true }), { bylaws: [sideRow(HP)], set: FULL_SET });
    const flatLot = await run(typeRows(HP, WORD.flat, { refusePitchedFoot: true }));
    expect(sizeParts(bLot.forms?.o3?.flat.section).length).toBeGreaterThan(0);
    expect(sizeParts(bLot.forms?.o3?.flat.section)).toEqual(sizeParts(ownSection(flatLot.page, 'o3')));
    expect(sizeParts(bLot.forms?.o3?.flat.section)).not.toEqual(sizeParts(ownSection(bLot.page, 'o3')));
    const headLot = await run(typeRows(HP, WORD.a)); // the same headline row value (gfa_max_m2 = PITCHED_SIZE) under a fitted word
    expect(bLot.response.values['o3.size.value']).toBe(headLot.response.values['o3.size.value']);
    expect(bLot.response.values['o3.size.value']).not.toBe(flatLot.response.values['o3.size.value']);
    expect(bLot.facts.o3?.forms?.flat.flags).toMatchObject({ most_space_o3: false, roof_flat_o3: true, title_flat_o3: true, title_pitched_o3: false });
    expect(bLot.facts.o3?.forms?.flat.drop).toEqual(expect.arrayContaining(['o3.unit.value', 'o3.above.sides']));
    const sec = bLot.forms?.o3?.flat.section;
    expect(partsOf(sec).some((p) => p.role.startsWith('bylaws.') || p.role.startsWith('gal.'))).toBe(false);
  });
  it('the other form of o3 sends no unit area value and no by-law list; the shown form keeps both', async () => {
    const r = await run(typeRows(HP, WORD.flat), { bylaws: [sideRow(HP)] });
    const unit = (s: unknown): string[] => partsOf(s).filter((p) => p.field === 'unit_area_m2' && p.kind === 'value').map((p) => p.text);
    expect(r.response.values).toHaveProperty(['o3.unit.value']);
    expect(r.facts.o3?.forms?.pitched.drop).toEqual(expect.arrayContaining(['o3.unit.value', 'o3.unit.unit', 'o3.unit.m2', 'o3.row.unit_size']));
    expect(unit(r.forms?.o3?.pitched.section)).not.toContain(r.response.values['o3.unit.value']);
    expect(partsOf(ownSection(r.page, 'o3')).some((p) => p.role.startsWith('bylaws.'))).toBe(true);
    expect(partsOf(r.forms?.o3?.pitched.section).some((p) => p.role.startsWith('bylaws.'))).toBe(false);
  });
  it('o4 unit parts are per form already: no Suite Size figure is dropped there, and the other form sets Most space false', async () => {
    const f = (await run(typeRows(SS, WORD.flat))).facts.o4?.forms;
    expect(f?.pitched.drop.filter((k) => /^o4\.unit\.(value|unit|m2)/.test(k))).toEqual([]); // the Suite Size figures are gated per form; the badge reads the form's own size row
    expect(f?.pitched.flags).toMatchObject({ most_space_o4: false, roof_pitched_o4: true, roof_flat_o4: false, roof_none_o4: false, title_pitched_o4: true, title_flat_o4: false, title_plain_o4: false });
  });
});

describe('RF-4 a form not stored', () => {
  it('a not-shown form that is not stored is null; a form whose size row is not computed is not stored and sends no size values', async () => {
    const r = await run(typeRows(HP, WORD.flat, { pitchedSizeStatus: 'not_evaluated' }));
    const f = r.facts.o3?.forms;
    expect(f?.pitched.stored).toBe(false);
    expect(f?.pitched.values).toEqual({});
    expect(f?.pitched.drop).toEqual(expect.arrayContaining(['o3.size.value', 'o3.size.unit', 'o3.size.m2', 'o3.row.max']));
    expect(r.forms?.o3?.pitched).toEqual({ stored: false, section: null, scene: null, picture: null });
  });
});

describe('RF-5 no member when the headline fails closed or the option is not shown (MF-171; plan rulings A1, K1; pitched B moved to RF-1 by RR-1398)', () => {
  it('control: the control lot has an o3 member', async () => {
    expect((await run(typeRows(HP, WORD.flat))).forms?.o3).toBeDefined();
  });
  const cases: Array<[string, StoredRow[]]> = [
    ['no word', typeRows(HP, null)],
    ['null flags', typeRows(HP, WORD.flat, { flags: null })],
    ['two words', typeRows(HP, WORD.flat, { flags: ['headline:gfa_flat_m2', 'headline:gfa_pitched_a_m2'] })],
    ['an unknown word', typeRows(HP, WORD.flat, { flags: ['headline:gfa_unknown_m2'] })],
    ['the headline row not computed', typeRows(HP, WORD.flat, { headStatus: 'not_evaluated' })],
    ['a hidden o3', typeRows(HP, WORD.flat, { permit: HIDDEN_STATE })],
  ];
  for (const [name, rows] of cases) {
    it(`${name}: no member`, async () => {
      const r = await run(rows);
      expect(r.facts.o3?.forms).toBeUndefined();
      expect(r.forms?.o3).toBeUndefined();
    });
  }
  it('a not-evaluated o3 (a gated lot): no member', async () => {
    const r = await run(typeRows(HP, WORD.flat), { gate: 'gated' });
    expect(r.facts.o3?.forms).toBeUndefined();
  });
  it('every option the ready list hides has no member (read from the page table, never an id literal); every member is a roof option', async () => {
    const r = await run(both(WORD.flat, WORD.flat));
    const hidden = pageOptionIds().filter((id) => !pageReadyIds().includes(id));
    expect(hidden.length).toBeGreaterThan(0);
    for (const id of hidden) expect(r.facts[id]?.forms, id).toBeUndefined();
    expect(Object.keys(r.forms ?? {}).every((id) => ROOF_OPTIONS.includes(id))).toBe(true);
  });
  it('unrelated options are untouched: the page sections are today\'s', async () => {
    const r = await run(both(WORD.flat, WORD.flat));
    expect(JSON.stringify(r.page)).toBe(r.pageBefore);
  });
});

describe('RF-7 additive through the lookup flow (MF-171; plan rulings D1, H1)', () => {
  const served = (rows: StoredRow[], strip = false): void => {
    const { response, picture_facts } = projectStoredPage({ lot: LOT, stamp: makeLotStamp(), rows, current: CUR } as never);
    const facts = strip ? Object.fromEntries(Object.entries(picture_facts).map(([o, f]) => [o, { corner: f.corner, lane: f.lane, entered: f.entered, storeys: f.storeys, frontage_m: f.frontage_m, lot_size_m2: f.lot_size_m2, roof: f.roof }])) : picture_facts;
    vi.mocked(readOrComputeLot).mockResolvedValueOnce({ response: response as unknown as Json, source: 'stored', computeMs: null, pending: null, phases: null, picture_facts: facts } as never);
  };
  it('a lookup whose facts carry forms sends roof_forms; with the key removed the page is byte-identical to the page from the same inputs without forms', async () => {
    served(both(WORD.flat, WORD.flat));
    const withForms = (await runLookupFlow({ parcelId: 'P-586', candidateCap: 10 })).body.page as Json;
    served(both(WORD.flat, WORD.flat), true);
    const without = (await runLookupFlow({ parcelId: 'P-586', candidateCap: 10 })).body.page as Json;
    expect(withForms).toHaveProperty('roof_forms');
    expect(without).not.toHaveProperty('roof_forms');
    const { roof_forms: _rf, ...rest } = withForms;
    expect(_rf).toBeDefined();
    expect(JSON.stringify(rest)).toBe(JSON.stringify(without));
  });
  it('the fast read sends no roof_forms', async () => {
    served(both(WORD.flat, WORD.flat));
    const page = (await runLookupFlow({ parcelId: 'P-586', candidateCap: 10, fast: { db: { query: vi.fn() } as never } })).body.page as Json | null;
    expect(page).not.toBeNull();
    expect(page).not.toHaveProperty('roof_forms');
  });
  it('RF-14 a member build that throws: the page is served with no roof_forms and one warn (stage report_roof_forms, option and form, no parcel field)', async () => {
    const { response, picture_facts } = projectStoredPage({ lot: LOT, stamp: makeLotStamp(), rows: typeRows(HP, WORD.flat), current: CUR } as never);
    const real = picture_facts.o3?.forms as RoofFormsFacts;
    const planted: FormFacts = { ...real.pitched, get values(): Record<string, string> { throw new Error('planted'); } };
    const facts = { ...picture_facts, o3: { ...(picture_facts.o3 as PictureFacts), forms: { ...real, pitched: planted } } };
    vi.mocked(readOrComputeLot).mockResolvedValueOnce({ response: response as unknown as Json, source: 'stored', computeMs: null, pending: null, phases: null, picture_facts: facts } as never);
    const body = (await runLookupFlow({ parcelId: 'P-586', candidateCap: 10 })).body;
    expect(body.page).not.toBeNull();
    expect(body.page).not.toHaveProperty('roof_forms');
    expect(log.warn).toHaveBeenCalledTimes(1);
    const ctx = log.warn.mock.calls[0]?.[2] as Json;
    expect(ctx).toMatchObject({ stage: 'report_roof_forms', option: 'o3', form: 'pitched' });
    expect(Object.keys(ctx).some((k) => /parcel/.test(k))).toBe(false);
  });
});

describe('RF-8 the closed validator and the strict schema (MF-171; fe.67)', () => {
  it('a good entry passes both; each malformed entry is dropped whole by validRoofForms and refused by the strict schema', async () => {
    const r = await run(typeRows(HP, WORD.flat, { pitched: false }));
    const good = r.forms?.o3 as unknown as Json;
    expect(validRoofForms({ o3: good })).toEqual({ o3: good });
    expect(ReportPageViewSchema.safeParse({ ...r.page, roof_forms: { o3: good } }).success).toBe(true);
    const sec = (good.flat as Json).section;
    const bad: Array<[string, Json]> = [
      ['an unknown key', { ...good, extra: true }],
      ['shown outside flat, pitched and none', { ...good, shown: 'x' }],
      ['no title', Object.fromEntries(Object.entries(good).filter(([k]) => k !== 'title'))],
      ['title plain', { ...good, title: 'plain' }],
      ['shown flat with title pitched', { ...good, title: 'pitched' }],
      ['shown none with title flat', { ...good, shown: 'none', title: 'flat' }],
      ['shown none with the flat form not stored', { ...good, shown: 'none', title: 'pitched', flat: { stored: false, section: null, scene: null, picture: null } }],
      ['shown pitched with the pitched form not stored', { ...good, shown: 'pitched', title: 'pitched' }],
      ['a non-boolean stored', { ...good, flat: { ...(good.flat as Json), stored: 'yes' } }],
      ['a bad scene', { ...good, flat: { ...(good.flat as Json), scene: { corner: 'no', lane: false, storeys: 3, roof: null } } }],
      ['stored true with a null section', { ...good, flat: { ...(good.flat as Json), section: null } }],
      ['stored false with a section', { ...good, pitched: { stored: false, section: sec, scene: null, picture: null } }],
      ['stored false with a scene', { ...good, pitched: { stored: false, section: null, scene: { corner: false, lane: false, storeys: 3, roof: null }, picture: null } }],
      ['stored false with a picture', { ...good, pitched: { stored: false, section: null, scene: null, picture: picture('o3', 'x') } }],
    ];
    const b = await run(typeRows(HP, WORD.b, { refusePitchedFoot: true }));
    const goodB = b.forms?.o3 as unknown as Json;
    expect([goodB.shown, goodB.title]).toEqual(['none', 'pitched']);
    expect(validRoofForms({ o3: goodB })).toEqual({ o3: goodB });
    expect(ReportPageViewSchema.safeParse({ ...b.page, roof_forms: { o3: goodB } }).success).toBe(true);
    bad.push(['shown none with the pitched form stored', { ...goodB, pitched: { ...(goodB.flat as Json), stored: true } }]);
    for (const [name, e] of bad) {
      expect(validRoofForms({ o3: e }), name).toBeNull();
      expect(ReportPageViewSchema.safeParse({ ...r.page, roof_forms: { o3: e } }).success, name).toBe(false);
    }
  });
});

describe('RF-9 each form\'s scene uses that form\'s storeys and roof; the existing facts members keep today\'s values', () => {
  it('flat stored at 3 storeys and pitched at 4: each form\'s facts and scene; the option\'s own facts unchanged', async () => {
    const r = await run(typeRows(HP, WORD.flat));
    const f = r.facts.o3 as PictureFacts;
    expect({ corner: f.corner, lane: f.lane, entered: f.entered, storeys: f.storeys, frontage_m: f.frontage_m, lot_size_m2: f.lot_size_m2, roof: f.roof }).toEqual({ corner: false, lane: false, entered: null, storeys: 3, frontage_m: 10, lot_size_m2: 400, roof: 'flat_or_shallow_roof' });
    expect([f.forms?.flat.storeys, f.forms?.flat.roof, f.forms?.pitched.storeys, f.forms?.pitched.roof]).toEqual([3, 'flat_or_shallow_roof', 4, 'pitched']);
    expect(r.forms?.o3?.pitched.scene).toEqual({ corner: false, lane: false, storeys: 4, roof: 'pitched' });
    expect(r.forms?.o3?.flat.scene).toEqual(r.page.scenes?.o3);
  });
});

describe('RF-10 and RF-11 the other form\'s section leaves off the gallery, the side picture and the by-law values', () => {
  it('RF-10 no gallery or side part in the other form\'s section where the shown section has them', async () => {
    const r = await run(typeRows(HP, WORD.flat), { set: FULL_SET });
    const has = (s: unknown, pre: string): boolean => partsOf(s).some((p) => p.role.startsWith(pre));
    expect(has(ownSection(r.page, 'o3'), 'gal.')).toBe(true);
    expect(has(r.forms?.o3?.pitched.section, 'gal.')).toBe(false);
    const sidePic = (s: unknown): boolean => partsOf(s).some((p) => p.role === 'view.picture' || p.role.startsWith('side.picture'));
    expect(sidePic(r.forms?.o3?.pitched.section)).toBe(false);
  });
  it('RF-11 a lot with a by-law value: the shown section carries it, the other form sends none', async () => {
    const r = await run(typeRows(HP, WORD.flat), { bylaws: [sideRow(HP)] });
    expect(r.response.values['o3.above.sides']).toBe(SIDE_TEXT);
    expect(r.facts.o3?.forms?.pitched.drop).toContain('o3.above.sides');
    expect(partsOf(r.forms?.o3?.pitched.section).filter((p) => p.key === 'o3.above.sides').map((p) => p.text)).not.toContain(SIDE_TEXT);
  });
});

describe('RF-12 lot.response is never mutated', () => {
  it('the page response deep-equals its snapshot after the build', async () => {
    const r = await run(both(WORD.flat, WORD.a), { bylaws: [sideRow(HP)], set: FULL_SET });
    expect(r.forms?.o3).toBeDefined();
    expect(JSON.stringify(r.response)).toBe(r.before);
  });
});

describe('RF-13 a failed second picture read loses only the form pictures', () => {
  it('a throw, or no pictures: the other form\'s picture is null; its section stays; images, concepts and sides are today\'s', async () => {
    second.fn.mockRejectedValueOnce(new Error('select failed'));
    const thrown = await run(typeRows(HP, WORD.flat), { set: FULL_SET });
    expect(thrown.forms?.o3?.pitched.picture).toBeNull();
    expect(thrown.forms?.o3?.pitched.section).not.toBeNull();
    expect(JSON.stringify(thrown.page)).toBe(thrown.pageBefore);
    second.fn.mockResolvedValueOnce({ images: {}, concepts: {}, sides: {} });
    const none = await run(typeRows(HP, WORD.flat), { set: FULL_SET });
    expect(none.forms?.o3?.pitched.picture).toBeNull();
    expect(none.page.images).toEqual(FULL_SET.images);
  });
});
