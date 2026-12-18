// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b (the page reads the stored headline word at read time); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
//            FE-05 (the server decides), FE-06 (honest display); RR-0627, RR-0741 (a), RR-0746, RR-0799 ladder step 3, RR-0804.
//
// MF-119 (task-132, C1a) · the roof pairing of Options 3 and 4, read from the stored gfa_max_m2 headline word through the catalogue key
// fitted_family.headline_pairing (scripts/seeds/bylaw/layer3-catalogue.json). RED FIRST on the parent (no roofFlags, no roof flags in the page table).
//   R0 the key exists and its candidates equal the best_of candidates of the live gfa_max_m2 revision; a planted copy with no key fails closed.
//   R1 the arm table: flat, pitched A, pitched B (fit none, RR-0741 (a)), and every no-word case; one true flag per arm; the hidden below-floor houseplex.
//   R7 the picture facts: the o3 and o4 roof form is the title arm's, null on plain (C1b adds the storeys of the shown arm).
//   Digest: the o1, o2, o5, o6 and o7 sections, pinned over role, brief, field, rule, key, content and when (task and why excluded), from C1a to C3.
import { describe, expect, it } from 'vitest';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { HEADLINE_PAIRING, projectStoredPage, roofArmOf, roofFlags, ROOF_OPTIONS, type StoredRow } from '@/lib/report-projection/project';
import { makeLotStamp, makeStoredScenarioRow } from './factories';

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
    expect(response.hidden).toEqual(['o3']);
    expect(lineage.options.o3?.shown_as).toBe('hidden');
    expect(arms(response.flags, 'o3')).toEqual(['roof_none', 'title_plain']);
    expect(lineage.options.o4?.shown_as).toBe('shown');
    // Option 4 is unchanged: a not_buildable headline on the suite house does not hide it
    const { response: r4 } = project([permitted(HP), permitted(SS), headline(HP, ['headline:gfa_flat_m2']), headline(SS, null, 'not_buildable')]);
    expect(r4.hidden).toEqual([]);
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
  const digest = (page: Json): string => crypto.createHash('sha256').update(JSON.stringify(['o1', 'o2', 'o5', 'o6', 'o7'].map((id) => {
    const s = (page.sections as Json[]).find((x) => x.id === id) as Json;
    return [id, s.scenario ?? null, (s.parts as Json[]).map((p) => MEMBERS.map((m) => p[m] ?? null))];
  }))).digest('hex');
  // C1a (dated 2026-12-18): measured after the RR-1016 removal of the o1 and o2 cost badge, cost rate and B10.5 cost row value.
  const PINNED = '7fac95954259e75ec2d7ac8e7262bfd07c19ce52202c27c4c9ab6c8595f4051b';
  it('the five sections hash to the pin', () => {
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
