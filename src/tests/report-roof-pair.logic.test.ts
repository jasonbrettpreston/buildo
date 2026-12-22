// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b (the page reads the stored headline word at read time); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
//            FE-05 (the server decides), FE-06 (honest display); RR-0627, RR-0741 (a), RR-0746, RR-0799 ladder step 3, RR-0804.
//
// MF-119 (task-132, C1a) · the roof pairing of Options 3 and 4, read from the stored gfa_max_m2 headline word through the catalogue key
// fitted_family.headline_pairing (scripts/seeds/bylaw/layer3-catalogue.json). RED FIRST on the parent (no roofFlags, no roof flags in the page table).
//   R0 the key exists and its candidates equal the best_of candidates of the live gfa_max_m2 revision; a planted copy with no key fails closed.
//   R1 the arm table: flat, pitched A, pitched B (fit none, RR-0741 (a)), and every no-word case; one true flag per arm; the hidden below-floor houseplex.
//   R7 the picture facts: the o3 and o4 roof form is the title arm's, null on plain (C1b adds the storeys of the shown arm).
//   Digest: the o1, o2, o5, o6 and o7 sections, pinned over role, brief, field, rule, key, content and when (task and why excluded), from C1a to C3.
//   C2 (dated 2026-12-19): R5 the Option 4 Suite Size box reads the suite size of the shown arm; R6 the opposite-copy plant on every o4 paired value;
//   R6b the wrong-type plant (o4 reads house_with_secondary_suite, never detached_houseplex; RR-0708).
import { describe, expect, it } from 'vitest';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { HEADLINE_PAIRING, projectStoredPage, roofArmOf, roofFlags, ROOF_OPTIONS, type StoredRow } from '@/lib/report-projection/project';
import { makeLotStamp, makeStoredScenarioRow } from './factories';
import { buildPage } from '@/lib/surfaces/report/core';
import { reportCtx } from '@/lib/surfaces/report/data';
import type { BylawResultRow } from '@/lib/report-projection/project';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
const ROOT = path.resolve(__dirname, '../..');
const readJson = (p: string): Json => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8')) as Json;
const CAT = (): Json => readJson('scripts/seeds/bylaw/layer3-catalogue.json');
const SW = (): Json => readJson('scripts/seeds/bylaw/switchboard.json');
const PAGE = (): Json => readJson('scripts/surfaces/_schema/report-page.json');
const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x)) as T;
// The Layer 3 evaluator (plain JavaScript), loaded as the by-law tests load it.
const L3 = (await import(pathToFileURL(path.join(ROOT, 'scripts/analysis/bylaw/evaluate-l3.mjs')).href)) as Json;

/** The best_of candidates of the live revision of a row, read as the fitted-family test P1 reads them (the latest revision whose switch is on). */
function liveCandidates(cat: Json, sw: Json, rowId: string): string[] | null {
  const row = (cat.rows as Json[]).find((r) => r.id === rowId);
  if (!row) return null;
  const on = (id: string): boolean => (sw.rows as Json[]).some((s) => s.id === id && s.state === 'on');
  const revs = ((row.revisions ?? []) as Json[]).slice().sort((a, b) => String(b.increment).localeCompare(String(a.increment), 'en', { numeric: true }));
  const expr = String((revs.find((r) => on(r.switch)) ?? row).expression);
  // the best_of with a ceiling: argument (the floor test of the same expression holds a best_of without one)
  for (let at = expr.indexOf('best_of('); at >= 0; at = expr.indexOf('best_of(', at + 1)) {
    const args: string[] = [];
    let depth = 0; let start = at + 'best_of('.length; let i = start;
    for (; i < expr.length; i++) {
      const ch = expr[i];
      if (ch === '(') depth++;
      else if (ch === ')') { if (depth === 0) break; depth--; }
      else if (ch === ';' && depth === 0) { args.push(expr.slice(start, i).trim()); start = i + 1; }
    }
    args.push(expr.slice(start, i).trim());
    const ceil = args.findIndex((x) => x.startsWith('ceiling:'));
    if (ceil >= 0) return args.slice(0, ceil);
  }
  return null;
}

const HP = 'detached_houseplex';
const SS = 'house_with_secondary_suite';
const permitted = (bt: string): StoredRow => makeStoredScenarioRow({ building_type: bt, field_id: 'permitted', status: 'permitted' });
const headline = (bt: string, flags: string[] | null, status = 'computed'): StoredRow => makeStoredScenarioRow({ building_type: bt, field_id: 'gfa_max_m2', status, value: status === 'computed' ? '384.29' : null, unit: 'm2', flags });
const SHOWN = new Set(['o3', 'o4']);
const arms = (f: Record<string, boolean>, o: string): string[] => ['roof_flat', 'roof_pitched', 'roof_none', 'title_flat', 'title_pitched', 'title_plain'].filter((k) => f[`${k}_${o}`] === true);

describe('R0 the catalogue pairing key (MF-119, task-132; RR-0746, RR-0799)', () => {
  it('the key exists on gfa_max_m2 and its candidates are the live best_of candidates, in order', () => {
    const hp = CAT().fitted_family?.headline_pairing as Json;
    expect(hp).toBeDefined();
    expect(hp.row).toBe('gfa_max_m2');
    expect(Object.keys(hp.candidates)).toEqual(liveCandidates(CAT(), SW(), 'gfa_max_m2'));
    expect(Object.keys(HEADLINE_PAIRING?.candidates ?? {})).toEqual(Object.keys(hp.candidates));
    expect(ROOF_OPTIONS).toEqual(['o3', 'o4']);
  });
  it('a planted copy with no key gives roof_none and title_plain on every roof option (fails closed)', () => {
    const rows = [permitted(HP), permitted(SS), headline(HP, ['headline:gfa_pitched_a_m2']), headline(SS, ['headline:gfa_flat_m2'])];
    for (const planted of [undefined, null, {}, { row: 'gfa_max_m2', building_type: [HP, SS] }]) {
      const f = roofFlags(rows, planted, SHOWN);
      for (const o of ROOF_OPTIONS) expect(arms(f, o)).toEqual(['roof_none', 'title_plain']);
    }
  });
});

describe('R1 the roof and title arms (MF-119, task-132; RR-0627, RR-0741 (a))', () => {
  const TABLE: Array<[string, string[] | null, string, string]> = [
    ['flat', ['headline:gfa_flat_m2'], 'roof_flat', 'title_flat'],
    ['pitched A', ['headline:gfa_pitched_a_m2'], 'roof_pitched', 'title_pitched'],
    ['pitched B (RR-0741 (a): no fitted figures)', ['headline:gfa_pitched_b_m2'], 'roof_none', 'title_pitched'],
    ['flags null', null, 'roof_none', 'title_plain'],
    ['no word', ['storeys_from_minimum_ceiling'], 'roof_none', 'title_plain'],
    ['two words', ['headline:gfa_flat_m2', 'headline:gfa_pitched_a_m2'], 'roof_none', 'title_plain'],
    ['an unknown word', ['headline:gfa_tower_m2'], 'roof_none', 'title_plain'],
  ];
  for (const [name, flags, fit, title] of TABLE) {
    it(`${name}: ${fit} and ${title} on both options, one true flag per arm`, () => {
      const f = roofFlags([permitted(HP), permitted(SS), headline(HP, flags), headline(SS, flags)], HEADLINE_PAIRING, SHOWN);
      for (const o of ROOF_OPTIONS) expect(arms(f, o)).toEqual([fit, title]);
    });
  }
  it('companion flags in both orders read the same word', () => {
    for (const flags of [['headline:gfa_pitched_a_m2', 'ridge_at_height_limit', 'front_yard_needs_survey'], ['front_yard_needs_survey', 'ridge_at_height_limit', 'headline:gfa_pitched_a_m2']]) {
      expect(arms(roofFlags([headline(HP, flags)], HEADLINE_PAIRING, SHOWN), 'o3')).toEqual(['roof_pitched', 'title_pitched']);
    }
  });
  it('no row, a row not computed, or an option not shown reads none and plain', () => {
    expect(arms(roofFlags([], HEADLINE_PAIRING, SHOWN), 'o3')).toEqual(['roof_none', 'title_plain']);
    expect(arms(roofFlags([headline(HP, ['headline:gfa_flat_m2'], 'not_evaluated')], HEADLINE_PAIRING, SHOWN), 'o3')).toEqual(['roof_none', 'title_plain']);
    expect(arms(roofFlags([headline(HP, ['headline:gfa_flat_m2'])], HEADLINE_PAIRING, new Set(['o4'])), 'o3')).toEqual(['roof_none', 'title_plain']);
  });
  it('a real-evaluator tie reads flat (the first candidate wins, evaluate-l3 bestOf)', () => {
    const w = L3.bestOf([{ label: 'gfa_flat_m2', value: L3.num(200, 'm2') }, { label: 'gfa_pitched_a_m2', value: L3.num(200, 'm2') }, { label: 'gfa_pitched_b_m2', value: L3.num(150, 'm2') }], null);
    const words = (w.flags as string[]).filter((x) => x.startsWith('headline:'));
    expect(words).toEqual(['headline:gfa_flat_m2']);
    expect(arms(roofFlags([headline(HP, w.flags as string[])], HEADLINE_PAIRING, SHOWN), 'o3')).toEqual(['roof_flat', 'title_flat']);
  });
  it('roofArmOf names the roof form of the title arm and the fitted set of the fit arm', () => {
    expect(roofArmOf([headline(HP, ['headline:gfa_flat_m2'])], HP, HEADLINE_PAIRING)).toEqual({ fit: 'flat', title: 'flat', roof: 'flat_or_shallow_roof' });
    expect(roofArmOf([headline(HP, ['headline:gfa_pitched_a_m2'])], HP, HEADLINE_PAIRING)).toEqual({ fit: 'pitched', title: 'pitched', roof: 'pitched' });
    expect(roofArmOf([headline(HP, ['headline:gfa_pitched_b_m2'])], HP, HEADLINE_PAIRING)).toEqual({ fit: 'none', title: 'pitched', roof: 'pitched' });
    expect(roofArmOf([headline(HP, null)], HP, HEADLINE_PAIRING)).toEqual({ fit: 'none', title: 'plain', roof: null });
  });

  const lot = { id: 1, parcel_id: 'P1', address: '1 Test St', zoning: 'RD', columns: { lot_size_sqm: 400, frontage_m: 10, depth_m: 40, is_corner_lot: false } };
  const current = { catalogue_sha: 'cat', switchboard_sha: 'sw' };
  const project = (rows: StoredRow[], gate: string | null = null) => projectStoredPage({ lot, stamp: makeLotStamp({ lot_gate: gate }), rows, current } as never);
  it('the producer sends the twelve flags, one true per arm, on a shown lot', () => {
    const { response } = project([permitted(HP), permitted(SS), headline(HP, ['headline:gfa_pitched_a_m2']), headline(SS, ['headline:gfa_flat_m2'])]);
    expect(arms(response.flags, 'o3')).toEqual(['roof_pitched', 'title_pitched']);
    expect(arms(response.flags, 'o4')).toEqual(['roof_flat', 'title_flat']);
  });
  it('a gated lot with a stored word reads none and plain', () => {
    const { response } = project([permitted(HP), permitted(SS), headline(HP, ['headline:gfa_pitched_a_m2']), headline(SS, ['headline:gfa_flat_m2'])], 'lot_gate_planted');
    for (const o of ROOF_OPTIONS) expect(arms(response.flags, o)).toEqual(['roof_none', 'title_plain']);
  });
  it('a below-floor houseplex (gfa_max_m2 not_buildable, no word; planted in the shape of lot 12389) hides Option 3 whole; Option 4 stays shown', () => {
    const { response, lineage } = project([permitted(HP), permitted(SS), headline(HP, null, 'not_buildable'), headline(SS, ['headline:gfa_flat_m2'])]);
    expect(response.hidden).toEqual(['o3', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13', 'o5', 'o6', 'o8']); // task-560 (MF-148 C3, dated 2026-12-22; RR-1270 item 4, RR-1301): o5, o6 and o8 are outside ready and hidden at every read; prior pin without them.  task-138 (MF-141 C2, dated 2026-12-20; RULING 1, RR-1228; route ruling Sonnet-Route-138-C2): the six renovation options are hidden with no stored row; prior pin ['o3']
    expect(lineage.options.o3?.shown_as).toBe('hidden');
    expect(arms(response.flags, 'o3')).toEqual(['roof_none', 'title_plain']);
    expect(lineage.options.o4?.shown_as).toBe('shown');
    // Option 4 is unchanged: a not_buildable headline on the suite house does not hide it
    const { response: r4 } = project([permitted(HP), permitted(SS), headline(HP, ['headline:gfa_flat_m2']), headline(SS, null, 'not_buildable')]);
    expect(r4.hidden).toEqual(['o7', 'o9', 'o10', 'o11', 'o12', 'o13', 'o5', 'o6', 'o8']); // task-560 (MF-148 C3, dated 2026-12-22; RR-1270 item 4, RR-1301): o5, o6 and o8 are outside ready and hidden at every read; prior pin without them.  task-138 (MF-141 C2, dated 2026-12-20; RULING 1, RR-1228; route ruling Sonnet-Route-138-C2): the six renovation options are hidden with no stored row; prior pin []
  });
});

describe('R7 the picture facts of Options 3 and 4 (MF-119, task-132; RR-0632)', () => {
  const lot = { id: 1, parcel_id: 'P1', address: '1 Test St', zoning: 'RD', columns: { lot_size_sqm: 400, frontage_m: 10, depth_m: 40, is_corner_lot: false } };
  const current = { catalogue_sha: 'cat', switchboard_sha: 'sw' };
  const facts = (hpFlags: string[] | null) => projectStoredPage({ lot, stamp: makeLotStamp(), rows: [permitted(HP), permitted(SS), headline(HP, hpFlags), headline(SS, hpFlags)], current } as never).picture_facts;
  it('the roof is pitched on pitched A and B, flat_or_shallow_roof on flat, null on plain; Options 1, 2 and 5 to 8 keep null', () => {
    expect(facts(['headline:gfa_pitched_a_m2']).o3?.roof).toBe('pitched');
    expect(facts(['headline:gfa_pitched_b_m2']).o4?.roof).toBe('pitched');
    expect(facts(['headline:gfa_flat_m2']).o3?.roof).toBe('flat_or_shallow_roof');
    expect(facts(null).o3?.roof).toBeNull();
    for (const o of ['o1', 'o2', 'o5', 'o6', 'o7', 'o8']) expect(facts(['headline:gfa_flat_m2'])[o]?.roof).toBeNull();
  });
  it('the storeys are null on roof_none (pitched B and no word)', () => {
    expect(facts(['headline:gfa_pitched_b_m2']).o3?.storeys).toBeNull();
    expect(facts(null).o4?.storeys).toBeNull();
  });
});

describe('Digest of the sections this card does not change (MF-119, task-132 C1a to C3)', () => {
  const MEMBERS = ['role', 'brief', 'field', 'rule', 'key', 'content', 'when'] as const;
  const digest = (page: Json): string => crypto.createHash('sha256').update(JSON.stringify(['o1', 'o2', 'o5', 'o6'].map((id) => {
    const s = (page.sections as Json[]).find((x) => x.id === id) as Json;
    return [id, s.scenario ?? null, (s.parts as Json[]).map((p) => MEMBERS.map((m) => p[m] ?? null))];
  }))).digest('hex');
  // C1a (dated 2026-12-18): measured after the RR-1016 removal of the o1 and o2 cost badge, cost rate and B10.5 cost row value.
  // task-553 (MF-140 C2, dated 2026-12-20; the same kind of re-pin as task-132's own C1a one, ruled by Sonnet-Route-553-C2): the five sections now hold this card's ruled parts, five Building bigger sheet parts on o1 and o2 (replacing one pending part each) and the best-fit note on o1 and o2; o5, o6 and o7 are unchanged. prior pin 7fac95954259e75ec2d7ac8e7262bfd07c19ce52202c27c4c9ab6c8595f4051b (C1a, 2026-12-18).
  // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 rows 28 and 58; route ruling Sonnet-Route-138-C2, E): o7 is rebuilt as Addition Back (locked by T1, T2 and T5), so the digest drops
  // it and covers o1, o2, o5 and o6; the value was computed on the C1 tree f6da8333f and is unchanged by C2. Prior list o1, o2, o5, o6, o7; prior pin
  // 35deafe9d214c4ab3332d662575db61ba4a5ea231c942b22a00350770203542b; prior title 'the five sections hash to the pin'.
  const PINNED = '8304972f98c64557bf607fa5c2e9593f4080846abd937059a61a926473a40270';
  it('the four sections hash to the pin', () => {
    expect(digest(PAGE())).toBe(PINNED);
  });
  it('a planted o2 change in a pinned member is red; a task-only change is green', () => {
    const red = clone(PAGE());
    ((red.sections as Json[]).find((s) => s.id === 'o2')!.parts as Json[])[2]!.content = 'option.o2.title_planted';
    expect(digest(red)).not.toBe(PINNED);
    const green = clone(PAGE());
    const p = ((green.sections as Json[]).find((s) => s.id === 'o2')!.parts as Json[]).find((x) => x.task !== undefined)!;
    p.task = 'task-999 (planted)';
    expect(digest(green)).toBe(PINNED);
  });
});

// ---- C1b (dated 2026-12-18): the Option 3 body reads the shown arm (R2 to R4) and the picture storeys of the shown arm (R7).

const LOT = { id: 7, parcel_id: 'P-173273', address: '1 Test St', zoning: 'RD', columns: { lot_size_sqm: 400, frontage_m: 10, depth_m: 33.57, is_corner_lot: false } };
const CUR = { catalogue_sha: 'cat', switchboard_sha: 'sw' };
const TEXTS = (readJson('scripts/surfaces/_schema/report-presentation.json').page ?? {}) as Record<string, string>;
const sideRow = (cls: string): BylawResultRow => ({ class: cls, structure: 'principal', target: 'side_setback_m', option: null, status: 'applies', value_kind: 'number', value: 0.9, evidence_ref: '10.10.40.70(3)', lot_gate: null } as BylawResultRow);
const fit = (bt: string, vals: Record<string, number>): StoredRow[] => Object.entries(vals).map(([field_id, v]) => makeStoredScenarioRow({ building_type: bt, field_id, status: 'computed', value: String(v) }));
// A0175 (fitted-pitched.json, the detached_houseplex row; base rows from the same lot: width 5.81, front 4.37)
const A0175_PITCHED = { storeys_fit_pitched: 4, wall_storeys_fit_pitched: 3, footprint_fit_pitched_m2: 98.77, depth_fit_pitched_m: 17, height_fit_pitched_m: 11, rear_yard_fit_pitched_m: 12.2, main_wall_height_fit_pitched_m: 8.5 };
const A0175_BASE = { front_rear_wall_width_m: 5.81, front_setback_used_m: 4.37 };
const rowsOf = (word: string | null, sets: Record<string, number>, bt = HP): StoredRow[] => [permitted(bt), headline(bt, word === null ? null : [`headline:${word}`]), ...fit(bt, { ...A0175_BASE, ...sets })];
const valuesOf = (rows: StoredRow[], bylaws?: BylawResultRow[]): Record<string, string> => projectStoredPage({ lot: LOT, stamp: makeLotStamp(), rows, current: CUR, ...(bylaws ? { bylaws } : {}) } as never).response.values;
const o3Texts = (rows: StoredRow[]): Json[] => {
  const { response } = projectStoredPage({ lot: LOT, stamp: makeLotStamp(), rows, current: CUR } as never);
  const page = buildPage(response as unknown as Json, reportCtx);
  return ((page.sections as Json[]).find((s) => s.id === 'o3')?.parts ?? []) as Json[];
};
// The shown-arm keys of each paired row (pitched arm), and the strings A0175 shows (len_ft_m_paren and the two area forms).
const R2_PITCHED: Record<string, string> = {
  'o3.side.storeys_pitched': '4', 'o3.side.wall_storeys_pitched': '3', 'o3.side.height_pitched': '36.1 ft (11.00 m)', 'o3.above.depth_pitched': '55.8 ft (17.00 m)',
  'o3.above.rear_pitched': '40.0 ft (12.20 m)', 'o3.side.walls_pitched': '27.9 ft (8.50 m)', 'o3.above.footprint_pitched': '1,063 sq ft · 99 m²', 'o3.row.footprint_pitched': '1,063 sq ft (99 m²)',
};
const mismatches = (v: Record<string, string>, want: Record<string, string>): string[] => Object.keys(want).filter((k) => v[k] !== want[k]).sort();

describe('R2 Option 3 on the pitched arm, A0175 pitched_a (MF-119, task-132; RR-0663, RR-0706)', () => {
  it('every face and sheet figure of the pitched set, and the pitched title', () => {
    const v = valuesOf(rowsOf('gfa_pitched_a_m2', A0175_PITCHED));
    expect(mismatches(v, R2_PITCHED)).toEqual([]);
    expect(v['o3.above.width']).toBe('19.1 ft (5.81 m)');
    expect(v['o3.above.front']).toBe('14.3 ft (4.37 m)');
    const titles = o3Texts(rowsOf('gfa_pitched_a_m2', A0175_PITCHED)).filter((p) => p.role === 'title').map((p) => p.text);
    expect(titles).toEqual(['Houseplex · 2–4 Units · Pitched Roof']);
  });
  it('the flat-copy plant (the pitched rows hold the flat set) goes red only on Height, Rear, Main wall height and wall storeys', () => {
    // planted flat set of A0175: the same storeys, footprint and depth; height 10.56, rear 11.0, main wall 7.748, wall storeys 2 (labelled planted values)
    const flatCopy = { storeys_fit_pitched: 4, wall_storeys_fit_pitched: 2, footprint_fit_pitched_m2: 98.77, depth_fit_pitched_m: 17, height_fit_pitched_m: 10.56, rear_yard_fit_pitched_m: 11, main_wall_height_fit_pitched_m: 7.748 };
    expect(mismatches(valuesOf(rowsOf('gfa_pitched_a_m2', flatCopy)), R2_PITCHED)).toEqual(['o3.above.rear_pitched', 'o3.side.height_pitched', 'o3.side.wall_storeys_pitched', 'o3.side.walls_pitched']);
  });
  it('a planted lot whose sets differ: reading the flat set in place of the pitched one makes Storeys, Footprint and Depth red', () => {
    const planted = { ...A0175_PITCHED, storeys_fit: 3, wall_storeys_fit: 3, footprint_fit_m2: 120, depth_fit_m: 15, height_fit_m: 11, rear_yard_fit_m: 12.2, main_wall_height_fit_m: 8.5 };
    const flat = valuesOf(rowsOf('gfa_flat_m2', planted));
    const asPitched = Object.fromEntries(Object.entries(flat).filter(([k]) => k.startsWith('o3.') && !k.endsWith('_pitched')).map(([k, x]) => [`${k}_pitched`, x])); // the flat keys read as if they were the pitched ones
    expect(mismatches(asPitched, R2_PITCHED)).toEqual(['o3.above.depth_pitched', 'o3.above.footprint_pitched', 'o3.row.footprint_pitched', 'o3.side.storeys_pitched']);
    expect(mismatches(valuesOf(rowsOf('gfa_pitched_a_m2', planted)), R2_PITCHED)).toEqual([]);
  });
});

describe('R3 Option 3 on the flat arm, A0067 flat (MF-119, task-132)', () => {
  // A0067 (fitted-alone.json, detached_houseplex): storeys 2, footprint 139.5, depth 10.3872, height 5.536; rear 9.0, wall storeys 2 and main wall 6.5 are planted values.
  const A0067 = { storeys_fit: 2, footprint_fit_m2: 139.5, depth_fit_m: 10.3872, height_fit_m: 5.536, rear_yard_fit_m: 9, wall_storeys_fit: 2, main_wall_height_fit_m: 6.5 };
  it('the flat figures on the flat keys, nothing on the pitched keys, and the flat title', () => {
    const rows = rowsOf('gfa_flat_m2', A0067);
    const v = valuesOf(rows);
    expect([v['o3.side.storeys'], v['o3.row.footprint'], v['o3.above.depth'], v['o3.side.height']]).toEqual(['2', '1,502 sq ft (140 m²)', '34.1 ft (10.39 m)', '18.2 ft (5.54 m)']);
    expect([v['o3.above.rear'], v['o3.side.wall_storeys'], v['o3.side.walls']]).toEqual(['29.5 ft (9.00 m)', '2', '21.3 ft (6.50 m)']);
    expect(o3Texts(rows).filter((p) => p.role === 'title').map((p) => p.text)).toEqual(['Houseplex · 2–4 Units · Flat Roof']);
  });
});

describe('R4 Option 3 with no fitted set (pitched B and no word; MF-119, task-132; RR-0741 (a))', () => {
  for (const [name, word, title] of [['A0166 pitched_b (planted word)', 'gfa_pitched_b_m2', 'Houseplex · 2–4 Units · Pitched Roof'], ['A0553 no word (planted)', null, 'Houseplex · 2–4 Units']] as Array<[string, string | null, string]>) {
    it(`${name}: every paired part shows the pending available text read by key; Width, Front and Sides show figures; one title`, () => {
      const rows = rowsOf(word, A0175_PITCHED);
      const { response } = projectStoredPage({ lot: LOT, stamp: makeLotStamp(), rows, current: CUR, bylaws: [sideRow(HP)] } as never);
      const parts = ((buildPage(response as unknown as Json, reportCtx).sections as Json[]).find((s) => s.id === 'o3')?.parts ?? []) as Json[];
      const paired = parts.filter((p) => ['above.row.value', 'side.row.value', 'size.row.value'].includes(String(p.role)) && ['B9.11', 'B9.17', 'B9.15', 'B9.2', 'B9.3', 'B9.18'].includes(String(p.brief)));
      expect(paired.length).toBe(12);
      for (const p of paired) expect(p.text, `${String(p.role)} ${String(p.brief)}`).toBe(TEXTS['pending.available']);
      expect([response.values['o3.above.width'], response.values['o3.above.front'], response.values['o3.above.sides']]).toEqual(['19.1 ft (5.81 m)', '14.3 ft (4.37 m)', '3.0 ft (0.90 m)']);
      expect(parts.filter((p) => p.role === 'title').map((p) => p.text)).toEqual([title]);
    });
  }
  it('every page golden builds one copy of each paired row', () => {
    const dir = path.join(ROOT, 'src/tests/fixtures/report-page');
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json'))) {
      const g = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) as Json;
      const o3 = ((g.rendered_tree?.sections ?? []) as Json[]).find((s) => s.id === 'o3');
      if (!o3) continue;
      const rows = (o3.parts as Json[]).filter((p) => p.role === 'size.row.value' && p.brief === 'B9.11');
      expect(rows.length, f).toBe(1);
    }
  });
});

describe('R7 the picture storeys of the shown arm (MF-119, task-132 C1b)', () => {
  const facts = (word: string | null, sets: Record<string, number>) => projectStoredPage({ lot: LOT, stamp: makeLotStamp(), rows: rowsOf(word, sets), current: CUR } as never).picture_facts.o3;
  it('pitched A reads storeys_fit_pitched, flat reads storeys_fit, pitched B and no word read null', () => {
    expect(facts('gfa_pitched_a_m2', { ...A0175_PITCHED, storeys_fit: 3 })?.storeys).toBe(4);
    expect(facts('gfa_flat_m2', { ...A0175_PITCHED, storeys_fit: 3 })?.storeys).toBe(3);
    expect(facts('gfa_pitched_b_m2', { ...A0175_PITCHED, storeys_fit: 3 })?.storeys).toBeNull();
    expect(facts(null, { ...A0175_PITCHED, storeys_fit: 3 })?.storeys).toBeNull();
  });
});

// ---- C2 (dated 2026-12-19): the Option 4 body reads the shown arm, the Suite Size box included (R5, R6, R6b; RR-0632, RR-0663, RR-0708, RR-0741 (a)).

const o4Parts = (rows: StoredRow[]): Json[] => {
  const { response } = projectStoredPage({ lot: LOT, stamp: makeLotStamp(), rows, current: CUR } as never);
  return ((buildPage(response as unknown as Json, reportCtx).sections as Json[]).find((s) => s.id === 'o4')?.parts ?? []) as Json[];
};
const suiteOf = (rows: StoredRow[]): string[] => o4Parts(rows).filter((p) => ['unit.value', 'unit.unit', 'unit.m2'].includes(String(p.role))).map((p) => String(p.text));
const suiteRows = (word: string | null, suite: Record<string, number>): StoredRow[] => rowsOf(word, { ...A0175_PITCHED, ...suite }, SS);

describe('R5 the Option 4 Suite Size box reads the suite size of the shown arm (MF-119, task-132; suite-size.json, task-130)', () => {
  it('A0182 flat (suite-size.json flat A0182 177.446 m2) shows 1,910 sq ft and 177 m2', () => {
    expect(suiteOf(suiteRows('gfa_flat_m2', { suite_interior_sqm: 177.446 }))).toEqual(['1,910', 'sq ft', '177 m²']);
  });
  it('A0175 (headline pitched_a) shows its pitched suite 83.9545 m2 as 904 sq ft and 84 m2', () => {
    expect(suiteOf(suiteRows('gfa_pitched_a_m2', { suite_interior_pitched_sqm: 83.9545 }))).toEqual(['904', 'sq ft', '84 m²']);
  });
  it('a planted lot (named as planted: headline pitched_a, flat suite 76.5, pitched 85.0) shows the pitched figure, never the flat one', () => {
    const shown = suiteOf(suiteRows('gfa_pitched_a_m2', { suite_interior_sqm: 76.5, suite_interior_pitched_sqm: 85 }));
    expect(shown).toEqual(['915', 'sq ft', '85 m²']);
    expect(shown).not.toContain('823');
  });
  it('an absent or refused suite row shows the null dash, never 0; pitched B shows the pending text read by key', () => {
    const dash = reportCtx.content.states.null_value;
    expect(suiteOf(suiteRows('gfa_flat_m2', {}))).toEqual([dash, dash, dash]);
    const refused = [...suiteRows('gfa_flat_m2', {}), makeStoredScenarioRow({ building_type: SS, field_id: 'suite_interior_sqm', status: 'not_evaluated', value: null })];
    expect(suiteOf(refused)).toEqual([dash, dash, dash]);
    expect(suiteOf(suiteRows('gfa_pitched_b_m2', { suite_interior_pitched_sqm: 83.9545 }))).toEqual([TEXTS['pending.available'], TEXTS['pending.available'], TEXTS['pending.available']]);
  });
  it('the box is the size box form: badge, label, sub, value, unit, m2, See details; no picture', () => {
    const roles = o4Parts(suiteRows('gfa_pitched_a_m2', { suite_interior_pitched_sqm: 83.9545 })).filter((p) => String(p.role).startsWith('unit.')).map((p) => p.role);
    expect(roles).toEqual(['unit.badge', 'unit.label', 'unit.sub', 'unit.value', 'unit.unit', 'unit.m2', 'unit.button']);
  });
});

// The o4 keys of the pitched arm and the strings A0175 shows (with a pitched suite of 85.0 m2, planted).
const R6_PITCHED: Record<string, string> = {
  'o4.side.storeys_pitched': '4', 'o4.side.wall_storeys_pitched': '3', 'o4.side.height_pitched': '36.1 ft (11.00 m)', 'o4.side.walls_pitched': '27.9 ft (8.50 m)',
  'o4.above.depth_pitched': '55.8 ft (17.00 m)', 'o4.above.rear_pitched': '40.0 ft (12.20 m)', 'o4.above.footprint_pitched': '1,063 sq ft · 99 m²',
  'o4.row.storeys_pitched': '4', 'o4.row.wall_storeys_pitched': '3', 'o4.row.height_pitched': '36.1 ft (11.00 m)', 'o4.row.footprint_pitched': '1,063 sq ft (99 m²)', 'o4.row.depth_pitched': '55.8 ft (17.00 m)',
  'o4.unit.value_pitched': '915', 'o4.unit.m2_pitched': '85 m²',
};

describe('R6 the opposite-copy plant on every Option 4 paired value (MF-119, task-132; RR-0741 (a))', () => {
  it('the pitched arm reads every pitched figure', () => {
    expect(mismatches(valuesOf(suiteRows('gfa_pitched_a_m2', { suite_interior_pitched_sqm: 85 })), R6_PITCHED)).toEqual([]);
  });
  it('planted: the pitched rows hold the flat copy (every figure different); every paired value and the suite value go red', () => {
    const flatCopy = { storeys_fit_pitched: 3, wall_storeys_fit_pitched: 2, footprint_fit_pitched_m2: 120, depth_fit_pitched_m: 15, height_fit_pitched_m: 10.56, rear_yard_fit_pitched_m: 11, main_wall_height_fit_pitched_m: 7.748, suite_interior_pitched_sqm: 76.5 };
    expect(mismatches(valuesOf(suiteRows('gfa_pitched_a_m2', flatCopy)), R6_PITCHED)).toEqual(Object.keys(R6_PITCHED).sort());
  });
});

describe('R6b the wrong-type plant: Option 4 reads the house with a suite, never the houseplex (MF-119, task-132; RR-0708)', () => {
  // A0182: the houseplex row is pitched_a, the suite house flat (fitted-alone.json); the suite house suite 177.446 m2 (suite-size.json). The houseplex
  // rows carry other figures (planted), so a binding that read the houseplex rows would show them.
  const HP_ROWS = rowsOf('gfa_pitched_a_m2', { ...A0175_PITCHED, storeys_fit: 3, height_fit_m: 9.5, suite_interior_sqm: 50 });
  const SS_ROWS = rowsOf('gfa_flat_m2', { storeys_fit: 2, height_fit_m: 7.2, footprint_fit_m2: 208.76, depth_fit_m: 14, rear_yard_fit_m: 9, wall_storeys_fit: 2, main_wall_height_fit_m: 6.5, suite_interior_sqm: 177.446 }, SS);
  const want = { 'o4.side.storeys': '2', 'o4.side.height': '23.6 ft (7.20 m)', 'o4.unit.value': '1,910', 'o4.unit.m2': '177 m²' };
  it('the page table names house_with_secondary_suite on o4 and detached_houseplex on o3', () => {
    const sec = (id: string) => (PAGE().sections as Json[]).find((s) => s.id === id)!;
    expect([sec('o3').scenario, sec('o4').scenario]).toEqual([HP, SS]);
  });
  it('o4 shows the suite house figures on A0182; planted: the suite house rows relabelled as the houseplex (a wrong-type read) go red', () => {
    expect(mismatches(valuesOf([...HP_ROWS, ...SS_ROWS]), want)).toEqual([]);
    const wrong = [...HP_ROWS, ...HP_ROWS.map((r) => ({ ...r, building_type: SS }))];
    expect(mismatches(valuesOf(wrong), want)).toEqual(Object.keys(want).sort());
  });
});
