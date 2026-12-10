// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7 (dated note 2026-11-11, MF-38: single image per option),
//            docs/specs/02-web-admin/128_surface_standard_policy.md Rule 16 (no maths; dated note 2026-11-11: the scan reaches the selection),
//            docs/specs/01-pipeline/114_rls_policy_catalog.md section 6 (thresholds are logic_variables values, injected);
//            Spec 126 11a.7 dated note 2026-12-07 (MF-124, task-502: main and concept roles, the lot-size bands, RR-0877 corner first).
//
// MF-38 · McFrontend queue · lane MF-38. THE selector lock (operator 2026-11-09 "targeted scenario images": a closed selector list, precedence
// corner > storeys > frontage band (RR-0877; MF-38 had storeys first) > design group > income band, the most specific matching set wins, step-wise fallback to the scenario default;
// v1 ships default images only). Single image per option (O-1 b, 2026-11-11): the chosen set yields its lowest-position image.
// The function is pure; every threshold is injected; the closed selector list is report-images.json. No DB, no network.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { ImageSelectError, selectConcepts, selectImage, type ImageSet } from '../../lib/surfaces/report-images/select';
import { loadInputs } from '../../../scripts/analysis/report-schema.mjs';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON under test
const ROOT = process.cwd();
const CFG: Json = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/surfaces/_schema/report-images.json'), 'utf8'));
const EDGES = { narrow_max: 9, wide_min: 15 }; // injected test values; the real ones are logic_variables rows (D-3 a)
const FACTS = { storeys: 3, corner: true, frontage_m: 12 };
// The five seed values in m² (IMG-1 b: 1,000 to 5,000 sq ft; scripts/seeds/logic_variables.json, migration 341), injected as the server will.
const LOT_EDGES = { edge1: 92.9, edge2: 185.81, edge3: 278.71, edge4: 371.61, edge5: 464.52 };
const img = (asset_id: string, position = 0, alt = `Alt ${asset_id}`): Json => ({ asset_id, alt, position });
const set = (rule: Json | null, ...images: Json[]): ImageSet => ({ rule, images } as ImageSet);
const pick = (sets: ImageSet[], facts: Json = FACTS, edges: Json = EDGES): string | null => selectImage(sets, facts as never, edges as never, CFG)?.asset_id ?? null;
const throwsWith = (fn: () => unknown, text: string): void => {
  let got: unknown = null;
  try { fn(); } catch (e) { got = e; }
  expect(got).toBeInstanceOf(ImageSelectError);
  expect((got as ImageSelectError).message).toContain(text);
};

describe('MF-38 selector: the data file is the ruled precedence', () => {
  it('main selector order is corner, storeys, frontage_band (RR-0877); design_group, income_band and style are named and deferred', () => {
    expect(CFG.selectors.map((s: Json) => s.id)).toEqual(['corner', 'storeys', 'frontage_band']);
    expect(CFG.deferred).toEqual(['design_group', 'income_band', 'style']);
  });
  it('concept selector order is corner, storeys, lot_size_band (RR-0877); no frontage; storeys reads the fitted storeys', () => {
    expect(CFG.concept_selectors.map((s: Json) => s.id)).toEqual(['corner', 'storeys', 'lot_size_band']);
    for (const list of [CFG.selectors, CFG.concept_selectors] as Json[][]) {
      const st = list.find((s) => s.id === 'storeys') as Json;
      expect(st).toMatchObject({ member: 'catalogue:storeys_fit', member_pitched: 'catalogue:storeys_fit_pitched' });
    }
    expect(CFG.concept_selectors.find((s: Json) => s.id === 'lot_size_band').member).toBe('parcels:lot_size_sqm');
  });
  it('every selector member resolves through the RS-1 resolvers (catalogue row, parcels migration column) and its kind is in the closed binding set', () => {
    const inp = loadInputs(ROOT);
    const kinds = Object.keys(inp.bindingSources.sources);
    const rows = new Set(inp.catalogue.rows.map((r: Json) => r.id));
    for (const s of [...CFG.selectors, ...CFG.concept_selectors] as Json[]) for (const member of [s.member, s.member_pitched].filter(Boolean)) {
      const [kind, ref] = String(member).split(':');
      expect(kinds, member).toContain(kind);
      if (kind === 'catalogue') expect(rows.has(ref), member).toBe(true);
      else if (kind === 'parcels') expect(inp.parcels_columns, member).toContain(ref);
      else throw new Error(`selector ${s.id}: kind ${kind} has no resolver here`);
    }
  });
  it('the frontage bands are declared with the two logic_variables key names (the values are injected, never in this file)', () => {
    expect(CFG.bands.frontage.ids).toEqual(['narrow', 'standard', 'wide']);
    expect(Object.keys(CFG.bands.frontage.edges).sort()).toEqual(['narrow_max', 'wide_min']);
    for (const v of Object.values(CFG.bands.frontage.edges)) expect(String(v)).toMatch(/^[a-z][a-z0-9_]*$/);
  });
  it('the lot-size bands are the six IMG-1 b ids with the five edge key names of migration 341', () => {
    expect(CFG.bands.lot_size.ids).toEqual(['under_1000', '1000_2000', '2000_3000', '3000_4000', '4000_5000', '5000_plus']);
    expect(CFG.bands.lot_size.edges).toEqual({ edge1: 'report_image_lot_size_edge1_m2', edge2: 'report_image_lot_size_edge2_m2', edge3: 'report_image_lot_size_edge3_m2', edge4: 'report_image_lot_size_edge4_m2', edge5: 'report_image_lot_size_edge5_m2' });
  });
});

describe('MF-38 selector: choice', () => {
  it('a. default only -> the default image', () => {
    expect(pick([set(null, img('d0'))])).toBe('d0');
  });
  it('b. corner beats storeys beats frontage (three sets, three matching facts; RR-0877)', () => {
    const s = [set({ frontage_band: 'standard' }, img('f')), set({ corner: true }, img('c')), set({ storeys: 3 }, img('s')), set(null, img('d'))];
    expect(pick(s)).toBe('c');
    expect(pick(s.filter((x) => x.rule?.corner === undefined))).toBe('s');
    expect(pick(s.filter((x) => x.rule?.storeys === undefined && x.rule?.corner === undefined))).toBe('f');
  });
  it('c. {storeys, corner} beats {storeys}; {corner, frontage_band} beats {storeys} (lexicographic over the ordered list)', () => {
    expect(pick([set({ storeys: 3 }, img('s')), set({ storeys: 3, corner: true }, img('sc')), set(null, img('d'))])).toBe('sc');
    expect(pick([set({ corner: true, frontage_band: 'standard' }, img('cf')), set({ storeys: 3 }, img('s')), set(null, img('d'))])).toBe('cf');
  });
  it('d. conditioned sets all miss -> the default (a miss never empties the card)', () => {
    expect(pick([set({ storeys: 2 }, img('s')), set({ corner: false }, img('c')), set(null, img('d'))])).toBe('d');
  });
  it('e. a null fact never matches a condition, not even corner:false', () => {
    expect(pick([set({ corner: false }, img('c')), set(null, img('d'))], { ...FACTS, corner: null })).toBe('d');
    expect(pick([set({ storeys: 3 }, img('s')), set(null, img('d'))], { ...FACTS, storeys: null })).toBe('d');
    expect(pick([set({ frontage_band: 'standard' }, img('f')), set(null, img('d'))], { ...FACTS, frontage_m: null })).toBe('d');
  });
  it('f. no default and no match -> null (nothing is rendered)', () => {
    expect(pick([set({ storeys: 2 }, img('s'))])).toBeNull();
    expect(pick([])).toBeNull();
  });
  it('j. frontage at each edge value lands in the ruled band (< narrow_max narrow, >= wide_min wide, else standard)', () => {
    const s = [set({ frontage_band: 'narrow' }, img('n')), set({ frontage_band: 'standard' }, img('st')), set({ frontage_band: 'wide' }, img('w'))];
    expect(pick(s, { ...FACTS, frontage_m: 8.99 })).toBe('n');
    expect(pick(s, { ...FACTS, frontage_m: 9 })).toBe('st');
    expect(pick(s, { ...FACTS, frontage_m: 14.99 })).toBe('st');
    expect(pick(s, { ...FACTS, frontage_m: 15 })).toBe('w');
  });
  it('k. single image per option: the lowest position of the chosen set, whatever the list order', () => {
    expect(pick([set(null, img('p2', 2), img('p0', 0), img('p1', 1))])).toBe('p0');
  });
  it('a matched set with no images is skipped in favour of the next match or the default', () => {
    expect(pick([set({ storeys: 3 }), set({ corner: true }, img('c')), set(null, img('d'))])).toBe('c');
  });
  it('rule {} is the default set', () => {
    expect(pick([set({}, img('d'))])).toBe('d');
  });
});

describe('MF-38 selector: RED inputs throw (FE-24 spirit: never a guess)', () => {
  it('g. a rule key outside the closed list, or a deferred selector, throws', () => {
    throwsWith(() => pick([set({ roof: 'flat' }, img('x'))]), 'not a selector');
    throwsWith(() => pick([set({ design_group: 'a' }, img('x'))]), 'deferred');
    throwsWith(() => pick([set({ income_band: 'a' }, img('x'))]), 'deferred');
  });
  it('h. an undeclared band id throws', () => {
    throwsWith(() => pick([set({ frontage_band: 'huge' }, img('x'))]), 'band');
  });
  it('i. two defaults, two identical rules (in any key order), duplicate position, empty or placeholder alt throw', () => {
    throwsWith(() => pick([set(null, img('a')), set({}, img('b'))]), 'two default sets');
    throwsWith(() => pick([set({ storeys: 3, corner: true }, img('a')), set({ corner: true, storeys: 3 }, img('b'))]), 'identical rules');
    throwsWith(() => pick([set(null, img('a', 0), img('b', 0))]), 'duplicate position');
    throwsWith(() => pick([set(null, img('a', 0, ''))]), 'alt');
    throwsWith(() => pick([set(null, img('a', 0, '   '))]), 'alt');
    throwsWith(() => pick([set(null, img('a', 0, 'Houseplex {dwelling_units} units'))]), 'alt');
  });
  // OUTPUT panel fold (code reviewer LOW-2): a rule value of the wrong type would never match and say nothing, so it throws.
  it('a rule value of the wrong type (or null) throws', () => {
    throwsWith(() => pick([set({ corner: 'true' }, img('x'))]), 'corner');
    throwsWith(() => pick([set({ corner: null }, img('x'))]), 'corner');
    throwsWith(() => pick([set({ storeys: null }, img('x'))]), 'storeys');
    throwsWith(() => pick([set({ storeys: '3' }, img('x'))]), 'storeys');
    throwsWith(() => pick([set({ frontage_band: null }, img('x'))]), 'band');
  });
  it('a string or non-finite frontage, a non-integer storeys and overlapping edges throw', () => {
    // task-485 (lazy edges, F6): the frontage and its edges are read only when a main set names frontage_band, so these name one.
    const fb = set({ frontage_band: 'standard' }, img('f'));
    throwsWith(() => pick([fb, set(null, img('d'))], { ...FACTS, frontage_m: '12' }), 'frontage_m');
    throwsWith(() => pick([fb, set(null, img('d'))], { ...FACTS, frontage_m: Infinity }), 'frontage_m');
    throwsWith(() => pick([fb, set(null, img('d'))], { ...FACTS, frontage_m: NaN }), 'frontage_m');
    throwsWith(() => pick([fb, set(null, img('d'))], FACTS, { narrow_max: 15, wide_min: 9 }), 'edges');
    throwsWith(() => pick([fb, set(null, img('d'))], FACTS, { narrow_max: '9', wide_min: 15 }), 'edges');
  });
});

// MF-124 (task-502): the three kinds of picture (RR-0874), concepts chosen by corner lot, storeys, then lot size (RR-0877), the six IMG-1 b bands.
const cset = (rule: Json | null, ...images: Json[]): ImageSet => ({ rule, images, role: 'concept' } as ImageSet);
const concepts = (sets: ImageSet[], facts: Json = { ...FACTS, lot_size_m2: 200 }, lot: Json | null = LOT_EDGES): string[] =>
  selectConcepts(sets, facts as never, lot as never, CFG).map((i) => i.asset_id);
const BAND_IDS = ['under_1000', '1000_2000', '2000_3000', '3000_4000', '4000_5000', '5000_plus'];
const BAND_SETS = BAND_IDS.map((b) => cset({ lot_size_band: b }, img(b)));

describe('MF-124 concepts: choice (RR-0877 corner lot, storeys, then size)', () => {
  it('corner beats storeys beats lot_size_band', () => {
    const s = [cset({ lot_size_band: '2000_3000' }, img('l')), cset({ storeys: 3 }, img('s')), cset({ corner: true }, img('c')), cset(null, img('d'))];
    expect(concepts(s)).toEqual(['c']);
    expect(concepts(s.filter((x) => x.rule?.corner === undefined))).toEqual(['s']);
    expect(concepts(s.filter((x) => x.rule?.corner === undefined && x.rule?.storeys === undefined))).toEqual(['l']);
    expect(concepts([cset({ storeys: 3, lot_size_band: '2000_3000' }, img('sl')), cset({ corner: true }, img('c'))])).toEqual(['c']);
    expect(concepts([cset({ corner: true, lot_size_band: '2000_3000' }, img('cl')), cset({ corner: true, storeys: 3 }, img('cs'))])).toEqual(['cs']);
  });
  it('every picture of the chosen set comes back in position order (pictures that differ in style)', () => {
    expect(concepts([cset({ corner: true }, img('modern', 2), img('classic', 0), img('craft', 1)), cset(null, img('d'))])).toEqual(['classic', 'craft', 'modern']);
  });
  it('no match falls back to the concept default in position order, else []', () => {
    expect(concepts([cset({ corner: false }, img('c')), cset(null, img('d1', 1), img('d0', 0))])).toEqual(['d0', 'd1']);
    expect(concepts([cset({ corner: false }, img('c'))])).toEqual([]);
    expect(concepts([])).toEqual([]);
  });
  it('each band edge one cent below, at and above lands in the ruled band (an exact edge goes up)', () => {
    const cases: [number, string][] = [
      [0, 'under_1000'], [92.89, 'under_1000'], [92.9, '1000_2000'], [92.91, '1000_2000'],
      [185.8, '1000_2000'], [185.81, '2000_3000'], [185.82, '2000_3000'],
      [278.7, '2000_3000'], [278.71, '3000_4000'], [278.72, '3000_4000'],
      [371.6, '3000_4000'], [371.61, '4000_5000'], [371.62, '4000_5000'],
      [464.51, '4000_5000'], [464.52, '5000_plus'], [464.53, '5000_plus'], [5000, '5000_plus'],
    ];
    for (const [lot, band] of cases) expect(concepts(BAND_SETS, { ...FACTS, lot_size_m2: lot }), String(lot)).toEqual([band]);
  });
  it('null and unmatched facts never match: storeys null, 1 and 4; lot size null or absent', () => {
    const s = [cset({ storeys: 2 }, img('s2')), cset({ storeys: 3 }, img('s3')), cset(null, img('d'))];
    for (const st of [null, 1, 4]) expect(concepts(s, { ...FACTS, storeys: st }), String(st)).toEqual(['d']);
    expect(concepts([...BAND_SETS, cset(null, img('d'))], { ...FACTS, lot_size_m2: null })).toEqual(['d']);
    expect(concepts([...BAND_SETS, cset(null, img('d'))], FACTS)).toEqual(['d']);
  });
  it('lazy edges: with no lot_size_band set the lot edges are not read', () => {
    expect(concepts([cset({ corner: true }, img('c'))], FACTS, null)).toEqual(['c']);
  });
});

describe('MF-124 roles: main and concept are kept apart (RR-0873, RR-0874)', () => {
  it('a main set and a concept set with the same rule do not throw; selectImage never returns a concept', () => {
    const s = [set({ corner: true }, img('m')), cset({ corner: true }, img('c')), cset(null, img('cd'))];
    expect(pick(s)).toBe('m');
    expect(concepts(s)).toEqual(['c']);
    expect(pick([cset({ corner: true }, img('c')), cset(null, img('cd'))])).toBeNull();
  });
  it('two identical concept rules throw, and so do two concept defaults', () => {
    throwsWith(() => concepts([cset({ corner: true }, img('a')), cset({ corner: true }, img('b'))]), 'identical rules');
    throwsWith(() => concepts([cset(null, img('a')), cset({}, img('b'))]), 'two default sets');
  });
  it('a blueprint-role set or a third role throws in both functions', () => {
    const bp = { rule: null, images: [img('b')], role: 'blueprint' } as unknown as ImageSet;
    const odd = { rule: null, images: [img('x')], role: 'side' } as unknown as ImageSet;
    for (const extra of [bp, odd]) {
      throwsWith(() => pick([set(null, img('d')), extra]), 'role');
      throwsWith(() => concepts([cset(null, img('d')), extra]), 'role');
    }
  });
  it('a main set naming lot_size_band, or a concept set naming frontage_band, is not a selector', () => {
    throwsWith(() => pick([set({ lot_size_band: '2000_3000' }, img('x'))]), 'not a selector');
    throwsWith(() => concepts([cset({ frontage_band: 'standard' }, img('x'))]), 'not a selector');
  });
  it('style is deferred and refused in both lists (RR-0877: styling varies inside a set, it is not a selector)', () => {
    throwsWith(() => pick([set({ style: 'modern' }, img('x'))]), 'deferred');
    throwsWith(() => concepts([cset({ style: 'modern' }, img('x'))]), 'deferred');
  });
  it('an undeclared lot band, edges out of order, non-finite, only four or absent, and a bad lot size throw', () => {
    throwsWith(() => concepts([cset({ lot_size_band: 'huge' }, img('x'))]), 'lot_size_band');
    throwsWith(() => concepts(BAND_SETS, undefined, { ...LOT_EDGES, edge3: 100 }), 'lot-size edges');
    throwsWith(() => concepts(BAND_SETS, undefined, { ...LOT_EDGES, edge2: Infinity }), 'lot-size edges');
    throwsWith(() => concepts(BAND_SETS, undefined, { edge1: 1, edge2: 2, edge3: 3, edge4: 4 }), 'lot-size edges');
    throwsWith(() => concepts(BAND_SETS, undefined, null), 'lot-size edges');
    throwsWith(() => concepts(BAND_SETS, { ...FACTS, lot_size_m2: '200' }), 'lot_size_m2');
    throwsWith(() => concepts(BAND_SETS, { ...FACTS, lot_size_m2: NaN }), 'lot_size_m2');
  });
});

// task-485 (MF-130; RR-0986 (3), RR-0915 "just phone and desktop"): the frame is a filter, not a selector. A main set naming another frame
// is dropped; a set naming no frame serves every frame; frame is removed from the rule before the identical-rule and duplicate checks.
const pickF = (sets: ImageSet[], frame: string | undefined, facts: Json = FACTS): string | null =>
  (selectImage as unknown as (...args: unknown[]) => { asset_id: string } | null)(sets, facts, undefined, CFG, frame)?.asset_id ?? null;
describe('task-485 frames: phone and desktop are chosen separately', () => {
  it('report-images.json names the two frames', () => {
    expect(CFG.frames).toEqual({ ids: ['phone', 'desktop'] });
  });
  it('a set naming phone serves phone only; a set naming desktop serves desktop only (both ways)', () => {
    const sets = [set({ storeys: 3, frame: 'phone' }, img('p')), set({ storeys: 3, frame: 'desktop' }, img('d'))];
    expect(pickF(sets, 'phone')).toBe('p');
    expect(pickF(sets, 'desktop')).toBe('d');
    expect(pickF([sets[0]!], 'desktop')).toBeNull(); // never the other frame's picture (MF-38 empty state)
    expect(pickF([sets[1]!], 'phone')).toBeNull();
  });
  it('a set naming no frame serves both frames', () => {
    const sets = [set({ storeys: 3 }, img('any'))];
    expect(pickF(sets, 'phone')).toBe('any');
    expect(pickF(sets, 'desktop')).toBe('any');
  });
  it('frame is stripped before the identical-rule check: the same set for two frames is not a duplicate', () => {
    const sets = [set({ corner: true, storeys: 3, frame: 'phone' }, img('p')), set({ corner: true, storeys: 3, frame: 'desktop' }, img('d'))];
    expect(pickF(sets, 'phone')).toBe('p');
    expect(pickF(sets, 'desktop')).toBe('d');
    throwsWith(() => pickF([...sets, set({ corner: true, storeys: 3, frame: 'phone' }, img('p2'))], 'phone'), 'identical');
  });
  it('an unknown frame throws, in the call and in a rule', () => {
    throwsWith(() => pickF([set(null, img('d'))], 'tablet'), 'frame');
    throwsWith(() => pickF([set({ frame: 'tablet' }, img('d'))], 'phone'), 'frame');
  });
  it('lazy edges: with no frontage_band set the frontage edges are not read', () => {
    expect(pickF([set({ storeys: 3, frame: 'phone' }, img('p'))], 'phone')).toBe('p');
  });
});
