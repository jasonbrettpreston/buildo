// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7 (MF-38, the report images; dated note 2026-12-10, task-485 MF-130),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-02 (generated, never hand-drawn).
//
// task-485 McReport card 2 (MF-130), plan section 2a (RR-0985, RR-0979, RR-0784; RR-0924 and RR-0983 the Option 3 check; RR-0915 no stage picture) ·
// the pure parse, map and check functions of scripts/surfaces/report-pictures.ts (no browser here; the tuner page is outside the repo, so its
// STOREY_SETS and RN_GUT lines are quoted below as the excerpt the functions read, from index.html :1296-1305 and :1429, sha256 106eeb8a…):
//   (a) parseSet reads every saved-file form: " | ", tab and four-space rows; the frame cells "report phone 342:204", "Report (phone)",
//       "report desktop 712:320", "Report (desktop)" and the cut "Report (desktop"; the lot cells "interior", "Interior", "Corner (sketch)"; the set
//       header with "Not saved yet", "Set N:" and the pasted "et:";
//   (b) every report-frame row (1 to 8, 5b, 6b, r1 to r5) maps to exactly one picture key, its own tuner_row, skipping none;
//   (c) the roof of rows 1 to 4 and 8 follows the roof piece the tuner draws (roofP pitched, roofF and roofF2 flat_or_shallow_roof);
//   (d) mock-stage and animation rows are refused;
//   (e) the rule {corner, the set's storeys, frame}, alt = the Name cell · the set name, and the admin words;
//   (f) the stops: any value cleanOpt changes (rear and variant included), an unread cell, a lot that differs from the set, an --out inside the repo;
//   (g) the Option 3 check: equal to Option 8's still, or holding a rear block;
//   (h) no browser import at module load.
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import cfg from '../../../scripts/surfaces/_schema/report-images.json';
import {
  PIXELS, diffPaths, drawnRoofs, gutVariants, option3Problems, optionState, outsideRepo, parseSet, rowToUpload, type Mapped, type PictureKey,
  SIDE_PIXELS, parseSideLine, sideDefault, sideManifestFiles, sideRowToUploads, sideValuesOf, type SideKey, type SideMapped, type SideRow,
} from '../../../scripts/surfaces/report-pictures';
import crypto from 'node:crypto'; // task-126 fix review#2: R8 writes the still's own sha256
import os from 'node:os';
import { listInputs, planFiles } from '../../../scripts/surfaces/media-import';

const KEYS = cfg.picture_keys as PictureKey[];
const WORDS = cfg.admin_words as Record<string, string>;
const TUNER_EXCERPT = [
  'const STOREY_SETS = {',
  "  1: [{ key: 'house', label: 'Storeys', ids: ['f1', 'f2', 'f3'], roof: ['roofP'], choices: [2, 3, 4] }],",
  "  2: [{ key: 'house', label: 'Storeys', ids: ['f1', 'f2', 'f3', 'f4'], roof: ['roofF2'], choices: [2, 3, 4] }],",
  "  3: [{ key: 'house', label: 'Storeys', ids: ['f1', 'f2'], also: ['b1', 'b2'], roof: ['roofF'], choices: [2, 3, 4] }],",
  "  4: [{ key: 'house', label: 'Storeys (ground floor is the suite)', ids: ['su', 'f2', 'f3'], roof: ['roofP'], choices: [2, 3, 4] }],",
  "  5: [{ key: 'house', label: 'House storeys', ids: ['h1', 'h2'], roof: ['hroof'], choices: [2, 3, 4] }, { key: 'suite', label: 'Garden suite storeys', ids: ['g1', 'g2'], roof: ['groof'], choices: [1, 2] }],",
  "  8: [{ key: 'house', label: 'Storeys', ids: ['f1', 'f2', 'f3'], also: ['b1', 'b2', 'b3'], roof: ['roofF'], choices: [2, 3, 4], maybe: [4] }],",
  '};',
  "const RN_GUT = [{ key: 'outline', label: 'Outline' }, { key: 'roof', label: 'Roof off' }, { key: 'see', label: 'See-through' }];",
].join('\n');
const ROOFS = drawnRoofs(TUNER_EXCERPT);
const GUT = gutVariants(TUNER_EXCERPT);
const NB = 'west 5.8×13.0×8.6 m, east 5.8×13.0×9.0 m';

// (a) the pipe form, as the tuner's own results text writes it (set1-interior-2storey-report-phone-20261206.txt)
const PIPE = [
  'Set: Interior lot · 2 storeys',
  'Picture tuner results (angle in degrees; zoom 1.00 = the mock camera; …)',
  'Option | Name | Angle | Tilt | Zoom | Move across | Move up/down | Storeys | Neighbours (width×depth×height) | Lot | Frame',
  '1 | Detached House (Pitched Roof) | 90.89 (mock 116.00) | fixed | 1.85 | 4.1 | 11.3 | 2 * | west 5.8×13.1×7.3 m, east 5.8×13.0×7.3 m * | interior | report phone 342:204',
  '3 | Houseplex (4 Units) | 115.50 (mock 90.00) | fixed | 2.60 | 2.7 | 11.0 | 2, front and rear blocks | west 5.8×13.0×5.7 m, east 5.8×13.0×5.3 m * | interior | report phone 342:204',
  '5b | Garden Suite + Detached House, suite at 1 storey | 93.15 (mock 40.00) | fixed | 2.76 | 5.7 | 13.4 | house 2, garden suite 1 * | west 5.8×13.0×8.3 m, east 5.8×13.0×8.3 m * | interior | report phone 342:204',
].join('\n');
// the tab form with no column header (set1-interior-2storey-renovations-report-desktop-20261207.txt), the cut last cell kept as pasted
const TAB = [
  'Set: Interior lot · 2 storeys · renovation scenarios r1 to r5 · frame "Report (desktop)"',
  'Orchestrator note (not his words): the last row arrived cut short.',
  '',
  `r3\tGut job (envelope unchanged) (picture: Outline)\t156.25°\tfixed\t4.00\t-2.9\t12.2\t2\t${NB}\tInterior\tReport (desktop)`,
  `r5\tAddition (Back/Up)\t161.55°\tfixed\t1.85\t1.9\t11.3\thouse 1, plus 1 added storey\t${NB}\tInterior\tReport (desktop`,
].join('\n');
// the four-space form (set4-corner-2storey-report-desktop-20261207.txt), header "Not saved yet"
const SPACES = [
  'Operator paste, 2026-12-07 evening, verbatim.',
  '',
  'Set: Corner lot · 2 storeys · Not saved yet',
  'Option    Name    Angle    Tilt    Zoom    Move across    Move up/down    Storeys    Neighbours (w×d×h)    Lot    Frame',
  `1    Detached House (Pitched Roof)    80.40°    fixed    1.58    6.9    9.0    2    west 5.8×13.2×6.0 m, east 5.3×13.2×6.0 m    Corner (sketch)    Report (desktop)`,
  `7    Renovation (Rear Addition)    17.70°    fixed    1.25    1.8    3.6    house 2, addition 2    ${NB}    Corner (sketch)    Report (desktop)`,
].join('\n');

/** A full report-frame set: every row id the tuner writes, in the tab form. */
const ROW_IDS = ['1', '2', '3', '4', '5', '5b', '6', '6b', '7', '8', 'r1', 'r2', 'r3', 'r4', 'r5'];
const storeysCell = (id: string): string => (id === '3' || id === '8' ? '3, front and rear blocks' : id === '5' ? 'house 3, garden suite 2' : id === '5b' ? 'house 3, garden suite 1'
  : id === '6' ? 'house 3, laneway suite 2' : id === '6b' ? 'house 3, laneway suite 1' : id === '7' ? 'house 3, addition 2' : id === 'r5' ? 'house 2, plus 1 added storey' : '3');
const fullSet = (frameCell: string, lotCell = 'Interior', head = 'Set 2: Interior lot · 3 storeys'): string => [head, '']
  .concat(ROW_IDS.map((id) => `${id}\t${id === 'r3' ? 'Gut job (envelope unchanged) (picture: Roof off)' : `Name ${id}`}\t100.00°\tfixed\t1.50\t2.0\t11.0\t${storeysCell(id)}\t${NB}\t${lotCell}\t${frameCell}`)).join('\n');

describe('(a) parseSet reads every saved-file form', () => {
  it('the pipe form: angle with its mock note, starred storeys and neighbours, "interior", "report phone 342:204"', () => {
    const s = parseSet(PIPE);
    expect(s.head).toEqual({ lot: 'interior', storeys: 2, name: 'Interior lot · 2 storeys', unsaved: false });
    expect(s.rows.map((r) => r.id)).toEqual(['1', '3', '5b']);
    expect(s.rows[0]).toEqual({
      id: '1', nameCell: 'Detached House (Pitched Roof)', name: 'Detached House (Pitched Roof)', variantLabel: null, angle: 90.89, zoom: 1.85, dx: 4.1, dy: 11.3,
      storeys: { house: 2 }, rear: true, nb: { west: { w: 5.8, d: 13.1, h: 7.3 }, east: { w: 5.8, d: 13, h: 7.3 } }, corner: false, frame: 'phone',
    });
    expect([s.rows[1]!.storeys, s.rows[1]!.rear]).toEqual([{ house: 2 }, true]);
    expect(s.rows[2]!.storeys).toEqual({ house: 2, suite: 1 });
  });
  it('the tab form: "Interior", "Report (desktop)" and the cut "Report (desktop", the gut job picture, r5 house storeys, a negative move', () => {
    const s = parseSet(TAB);
    expect(s.head.name).toBe('Interior lot · 2 storeys');
    expect(s.rows.map((r) => [r.id, r.frame, r.corner, r.variantLabel, r.storeys])).toEqual([
      ['r3', 'desktop', false, 'Outline', { house: 2 }], ['r5', 'desktop', false, null, { house: 1 }],
    ]);
    expect([s.rows[0]!.name, s.rows[0]!.nameCell, s.rows[0]!.dx, s.rows[0]!.angle]).toEqual(['Gut job (envelope unchanged)', 'Gut job (envelope unchanged) (picture: Outline)', -2.9, 156.25]);
  });
  it('the four-space form: "Corner (sketch)", the header "Not saved yet", house and addition storeys', () => {
    const s = parseSet(SPACES);
    expect(s.head).toEqual({ lot: 'corner', storeys: 2, name: 'Corner lot · 2 storeys', unsaved: true });
    expect(s.rows.map((r) => [r.id, r.corner, r.frame, r.storeys])).toEqual([['1', true, 'desktop', { house: 2 }], ['7', true, 'desktop', { house: 2, addition: 2 }]]);
    expect(s.rows[0]!.nb).toEqual({ west: { w: 5.8, d: 13.2, h: 6 }, east: { w: 5.3, d: 13.2, h: 6 } });
  });
  it('the header forms "Set N:" and the pasted "et:", and the report desktop ratio cell', () => {
    const body = `2 | Detached House (Flat Roof) | 92.35 (mock 130.00) | fixed | 1.26 | 2.8 | 8.4 | 4 | ${NB} | interior | report desktop 712:320`;
    expect(parseSet(`et: Interior lot · 4 storeys\n${body}`).head).toEqual({ lot: 'interior', storeys: 4, name: 'Interior lot · 4 storeys', unsaved: false });
    expect(parseSet(`Set 3: Interior lot · 4 storeys · options 1 to 8\n${body}`).rows[0]!.frame).toBe('desktop');
  });
  it('a front block only row reads rear false; the tuner\'s own lot words read as corner', () => {
    const s = parseSet(`Set: Corner lot · 3 storeys\n8 | Houseplex (6 Units) | 90.00 (mock 100.00) | fixed | 1.50 | 1.0 | 10.0 | 3, front block only * | ${NB} | corner (tool sketch, not from the mock) | report phone 342:204`);
    expect([s.rows[0]!.rear, s.rows[0]!.corner, s.rows[0]!.storeys]).toEqual([false, true, { house: 3 }]);
  });
});

describe('(b) every report-frame row maps to exactly one picture key', () => {
  for (const [frameCell, frame] of [['Report (phone)', 'phone'], ['Report (desktop)', 'desktop']] as const) {
    it(`all fifteen rows, ${frame}: one key each, from its own tuner_row, none skipped, no key twice`, () => {
      const s = parseSet(fullSet(frameCell));
      const m = s.rows.map((r) => rowToUpload(r, s.head, ROOFS, KEYS, WORDS));
      expect(m.filter((x) => !x.ok)).toEqual([]);
      expect(m.map((x) => x.id)).toEqual(ROW_IDS);
      const keys = m.map((x) => (x.ok ? x.upload.scenario_key : ''));
      expect(new Set(keys).size).toBe(ROW_IDS.length);
      for (const [i, id] of ROW_IDS.entries()) expect(KEYS.find((k) => k.key === keys[i])!.tuner_row).toBe(id);
      expect(m.every((x) => x.ok && x.upload.frame === frame && x.upload.storeys === 3 && x.upload.corner === false)).toBe(true);
    });
  }
  it('a row no picture key names is refused', () => {
    const s = parseSet(fullSet('Report (phone)'));
    expect(rowToUpload(s.rows[0]!, s.head, ROOFS, KEYS.filter((k) => k.tuner_row !== '1'), WORDS)).toEqual({ ok: false, id: '1', reason: 'row 1: no picture key names this tuner row' });
  });
});

describe('(c) the roof follows the roof piece the tuner draws', () => {
  it('the tuner excerpt: rows 1 and 4 roofP, row 2 roofF2, rows 3 and 8 roofF', () => {
    expect(ROOFS).toEqual({ 1: 'roofP', 2: 'roofF2', 3: 'roofF', 4: 'roofP', 5: 'hroof', 8: 'roofF' });
  });
  it('rows 1 to 4 and 8 map to the form drawn', () => {
    const s = parseSet(fullSet('Report (phone)'));
    const key = (id: string): string => { const x = rowToUpload(s.rows.find((r) => r.id === id)!, s.head, ROOFS, KEYS, WORDS); return x.ok ? x.upload.scenario_key : x.reason; };
    expect(['1', '2', '3', '4', '8'].map(key)).toEqual([
      'o1/detached_house/pitched', 'o2/detached_house/flat_or_shallow_roof', 'o3/detached_houseplex/flat_or_shallow_roof',
      'o4/house_with_secondary_suite/pitched', 'o8/detached_houseplex/flat_or_shallow_roof',
    ]);
  });
  it('planted: a tuner drawing Option 3 with roofP gives the pitched key; an unknown roof piece is refused; a drawn form with no key is refused', () => {
    const s = parseSet(fullSet('Report (phone)'));
    const row3 = s.rows.find((r) => r.id === '3')!;
    const pitched = rowToUpload(row3, s.head, drawnRoofs(TUNER_EXCERPT.replace("also: ['b1', 'b2'], roof: ['roofF']", "also: ['b1', 'b2'], roof: ['roofP']")), KEYS, WORDS);
    expect(pitched.ok && pitched.upload.scenario_key).toBe('o3/detached_houseplex/pitched');
    expect(rowToUpload(row3, s.head, { ...ROOFS, 3: 'roofX' }, KEYS, WORDS)).toEqual({ ok: false, id: '3', reason: 'row 3: the tuner draws no known roof piece for this row (roofX)' });
    expect(rowToUpload(s.rows[0]!, s.head, { ...ROOFS, 1: 'roofF' }, KEYS, WORDS)).toEqual({ ok: false, id: '1', reason: 'row 1: 0 picture keys fit this row' });
  });
});

describe('(d) mock-stage and animation rows are refused (RR-0915)', () => {
  for (const cell of ['mock stage 358:424', 'Animation stage']) {
    it(`"${cell}"`, () => {
      const s = parseSet(fullSet(cell));
      const m = s.rows.map((r) => rowToUpload(r, s.head, ROOFS, KEYS, WORDS));
      expect(m.every((x) => !x.ok && x.reason === `row ${x.id}: a mock-stage or animation row is not a report picture (RR-0915)`)).toBe(true);
    });
  }
  it('an unknown frame cell stops the read', () => {
    expect(() => parseSet(fullSet('Square 1:1'))).toThrow('frame cell "Square 1:1" is not a known frame');
  });
});

describe('(e) the rule, the alt and the admin words', () => {
  it('a corner desktop row: the upload fields, the words to load it with, and the file name', () => {
    const s = parseSet(SPACES);
    expect(rowToUpload(s.rows[0]!, s.head, ROOFS, KEYS, WORDS)).toEqual({
      ok: true, id: '1',
      upload: { kind: 'report_image', role: 'main', scenario_key: 'o1/detached_house/pitched', corner: true, storeys: 2, frame: 'desktop', alt: 'Detached House (Pitched Roof) · Corner lot · 2 storeys' },
      words: 'Option 1 · Detached house · Pitched roof · Corner lot · 2 storeys · Desktop',
      file: 'o1__detached_house__pitched__corner__2storey__desktop.png',
    });
  });
  it('the gut job keeps its picture in the alt; r5 takes the set\'s storeys, not its house count', () => {
    const s = parseSet(TAB);
    const [r3, r5] = s.rows.map((r) => rowToUpload(r, s.head, ROOFS, KEYS, WORDS)) as [Mapped, Mapped];
    expect(r3.ok && [r3.upload.scenario_key, r3.upload.alt, r3.words]).toEqual(['o7/renovation_interior', 'Gut job (envelope unchanged) (picture: Outline) · Interior lot · 2 storeys', 'Option 7 · Renovation · Interior · Interior lot · 2 storeys · Desktop']);
    expect(r5.ok && [r5.upload.scenario_key, r5.upload.storeys]).toEqual(['o7/renovation_addition/back_and_up', 2]);
  });
  it('every alt passes the upload alt pattern (no { or }), and the files are twice the frame', () => {
    const s = parseSet(fullSet('Report (phone)'));
    for (const r of s.rows) { const x = rowToUpload(r, s.head, ROOFS, KEYS, WORDS); expect(x.ok && /^[^{}]*$/.test(x.upload.alt)).toBe(true); }
    expect(PIXELS).toEqual({ phone: { w: 684, h: 408 }, desktop: { w: 1424, h: 640 } });
  });
});

describe('(f) the stops', () => {
  it('the stored value a row states, with the gut picture as its key', () => {
    const s = parseSet(TAB);
    expect(optionState(s.rows[0]!, GUT)).toEqual({ angle: 156.25, zoom: 4, dx: -2.9, dy: 12.2, storeys: { house: 2 }, rear: true, nb: { west: { w: 5.8, d: 13, h: 8.6 }, east: { w: 5.8, d: 13, h: 9 } }, variant: 'outline' });
    expect(GUT).toEqual({ Outline: 'outline', 'Roof off': 'roof', 'See-through': 'see' });
  });
  it('a value cleanOpt leaves alone gives no difference', () => {
    const s = parseSet(SPACES);
    const v = optionState(s.rows[1]!, GUT);
    expect(diffPaths(v, JSON.parse(JSON.stringify(v)))).toEqual([]);
  });
  it('every change cleanOpt can make is found: an added storeys key, a raised house, the rear block, the variant, a neighbour', () => {
    const s = parseSet(TAB);
    const v = optionState(s.rows[0]!, GUT);
    const c = { ...v, storeys: { house: 3, addition: 2 }, rear: false, variant: 'roof', nb: { ...v.nb, east: { w: 5.8, d: 13, h: 9.1 } } };
    expect(diffPaths(v, c)).toEqual(['nb.east.h: 9 -> 9.1', 'rear: true -> false', 'storeys.addition: undefined -> 2', 'storeys.house: 2 -> 3', 'variant: "outline" -> "roof"']);
    expect(optionState({ ...s.rows[0]!, variantLabel: 'Glass' }, GUT).variant).toBe('Glass');
  });
  it('a row whose lot differs from the set is refused', () => {
    const s = parseSet(fullSet('Report (phone)', 'Corner (sketch)'));
    expect(rowToUpload(s.rows[0]!, s.head, ROOFS, KEYS, WORDS)).toEqual({ ok: false, id: '1', reason: 'row 1: the lot cell says corner, the set is Interior lot · 3 storeys' });
  });
  it('an unread file stops: no header, no rows, a short row, an unread storeys part, a repeated row', () => {
    expect(() => parseSet(`1\tName\t1.00°\tfixed\t1\t1\t1\t2\t${NB}\tInterior\tReport (phone)`)).toThrow('no set header');
    expect(() => parseSet('Set: Interior lot · 2 storeys\nnotes only')).toThrow('no option rows');
    expect(() => parseSet(`Set: Interior lot · 2 storeys\n1\tName\t1.00°\tfixed\t1\t1\t1\t2\t${NB}\tInterior`)).toThrow('row 1: 10 cells, not 11');
    expect(() => parseSet(`Set: Interior lot · 2 storeys\n1\tName\t1.00°\tfixed\t1\t1\t1\tbasement 2\t${NB}\tInterior\tReport (phone)`)).toThrow('row 1: storeys part "basement 2" is not read');
    const line = `1\tName\t1.00°\tfixed\t1\t1\t1\t2\t${NB}\tInterior\tReport (phone)`;
    expect(() => parseSet(`Set: Interior lot · 2 storeys\n${line}\n${line}`)).toThrow('row 1 appears twice');
  });
  it('--out inside the repo is refused; outside is allowed', () => {
    expect(outsideRepo('/repo/tmp/pics', '/repo')).toBe(false);
    expect(outsideRepo('/repo', '/repo')).toBe(false);
    expect(outsideRepo('/scratch/pics', '/repo')).toBe(true);
  });
});

describe('(g) the Option 3 check (RR-0924, RR-0983)', () => {
  it('distinct stills and no rear piece pass', () => {
    expect(option3Problems({ 3: '<svg>a</svg>', 8: '<svg>b</svg>' }, ['f1', 'f2', 'f2+1', 'roofF'], ['b1', 'b2'])).toEqual([]);
  });
  it('planted: Option 3 equal to Option 8, and an Option 3 still holding b1 and b2+1, are each found', () => {
    expect(option3Problems({ 3: '<svg>a</svg>', 8: '<svg>a</svg>' }, [], ['b1', 'b2'])).toEqual(['the Option 3 still equals the Option 8 still of this set and frame']);
    expect(option3Problems({ 3: '<svg>a</svg>' }, ['f1', 'b1', 'b2+1', 'b10'], ['b1', 'b2'])).toEqual(['the Option 3 still holds a rear block (b1, b2+1)']);
  });
});

describe('(h) no browser import at module load', () => {
  it('the module imports only node built-ins statically; Chromium comes by a computed specifier inside main', () => {
    const src = fs.readFileSync(path.resolve(__dirname, '../../../scripts/surfaces/report-pictures.ts'), 'utf8');
    const statics = [...src.matchAll(/^import .* from '([^']+)';$/gm)].map((m) => m[1]);
    expect(statics).toEqual(['node:crypto', 'node:fs', 'node:path', 'node:url']);
    expect(src).toContain("await import(spec('playwright'))");
    expect(src.indexOf("await import(spec('playwright'))")).toBeGreaterThan(src.indexOf('async function main('));
  });
});

// task-126 (C6; plan section 3e): the --side pure functions. The side lines are tiny inline strings in the tuner's sideLine form
// (MaxBLD-Picture-Tuner.html :2327); the rows are the shape sideMain reads from the tuner's SIDE_ROWS (:2025); no tuner file is read here.
describe('task-126 --side: the From the side pictures', () => {
  const SKEYS = cfg.picture_keys as SideKey[];
  const SETS = cfg.storey_sets;
  const row = (id: string, st: number, roof: string | null = 'pitched', building = 'house', key = `${id}|${building}|${st}`): SideRow =>
    ({ key, id, building, roof, roofText: roof === 'flat' ? 'flat' : 'pitched (roof over the top storey)', storeysText: `${st} storeys`, st, name: `Option ${id}` });
  const LINE = 'side 1 | Detached House (Pitched Roof) | house | pitched (roof over the top storey) | 3 storeys | level | 1.10 | 0.5 | -0.3 | report From the side box 400:206 | saved 2026-12-20T10:00:00.000Z';
  const R3 = 'side r3 | Gut job (envelope unchanged) (picture: Roof off) | house | pitched (roof over the top storey) | 2 storeys | level | 1.00 | 0.0 | 0.0 | report From the side box 400:206 | saved 2026-12-20T10:00:00.000Z';

  it('R1 a saved side line (the :2327 form) is read', () => {
    expect(parseSideLine(LINE)).toEqual({ id: '1', name: 'Detached House (Pitched Roof)', variantLabel: null, building: 'house', roofText: 'pitched (roof over the top storey)', storeysText: '3 storeys', zoom: 1.1, dx: 0.5, dy: -0.3 });
    expect(parseSideLine(R3).variantLabel).toBe('Roof off');
  });

  it('R2 an unclean or unreadable values file stops', () => {
    expect(() => parseSideLine(LINE.replace('| 1.10 |', '| big |'))).toThrow('side 1: zoom "big" is not a number');
    expect(() => parseSideLine(LINE.replace(' | level', ' | tilted'))).toThrow('side 1: tilt "tilted" is not level');
    expect(() => parseSideLine('side 1 | too few')).toThrow("is not the tuner's sideLine form (11 cells)");
    const rows = [row('1', 3), row('r3', 2)];
    expect(() => sideValuesOf(rows, [parseSideLine(R3.replace('Roof off', 'Glass box'))], GUT)).toThrow('side r3: the gut job picture "Glass box" is not one of the tuner\'s (Outline, Roof off, See-through)');
    expect(() => sideValuesOf(rows, [parseSideLine(LINE.replace('3 storeys', '4 storeys'))], GUT)).toThrow('side 1: no side row of the tuner is house, pitched (roof over the top storey), 4 storeys');
    expect(() => sideValuesOf(rows, [parseSideLine(LINE), parseSideLine(LINE)], GUT)).toThrow('side 1: 3 storeys is saved twice');
    const src = fs.readFileSync(path.resolve(__dirname, '../../../scripts/surfaces/report-pictures.ts'), 'utf8');
    expect(src).toContain('fail(`the side values file ${valuesPath} cannot be read`)');
  });

  it('R3 with no values file every row is at zoom 1.00, move 0.0, 0.0, and row r3 carries the sideDEF gut picture', () => {
    const v = sideValuesOf([row('1', 3), row('4', 2, 'flat', 'house', '4|house|2|flat'), row('r3', 2)], [], GUT);
    expect(v).toEqual({ '1|house|3': { zoom: 1, dx: 0, dy: 0 }, '4|house|2|flat': { zoom: 1, dx: 0, dy: 0 }, 'r3|house|2': { zoom: 1, dx: 0, dy: 0, variant: 'outline' } });
    expect(sideDefault({ id: 'r3' }, GUT).variant).toBe(Object.values(GUT)[0]);
    expect(sideValuesOf([row('1', 3), row('r3', 2)], [parseSideLine(LINE), parseSideLine(R3)], GUT)).toEqual({ '1|house|3': { zoom: 1.1, dx: 0.5, dy: -0.3 }, 'r3|house|2': { zoom: 1, dx: 0, dy: 0, variant: 'roof' } });
  });

  it('R4 one still gives four uploads with the /side key, role main, at 1600 x 824', () => {
    const m = sideRowToUploads(row('1', 3), SKEYS, SETS);
    expect(m.ok && m.file).toBe('o1__detached_house__pitched__side__3storey.png');
    expect(m.ok && m.uploads.map((u) => [u.scenario_key, u.role, u.corner, u.frame, u.storeys])).toEqual([
      ['o1/detached_house/pitched/side', 'main', true, 'phone', 3], ['o1/detached_house/pitched/side', 'main', true, 'desktop', 3],
      ['o1/detached_house/pitched/side', 'main', false, 'phone', 3], ['o1/detached_house/pitched/side', 'main', false, 'desktop', 3],
    ]);
    expect(SIDE_PIXELS).toEqual({ w: 1600, h: 824 });
    const flat = sideRowToUploads(row('3', 2, 'flat', 'house', '3|house|2'), SKEYS, SETS);
    expect(flat.ok && flat.key.key).toBe('o3/detached_houseplex/flat_or_shallow_roof/side');
  });

  it('R5 a row with no side key, and a suite row, are listed "not made"', () => {
    const m = sideRowToUploads(row('6', 2), SKEYS, SETS);
    expect(m.ok ? null : m.reason).toBe('side 6: no picture key names this side row');
    const su = sideRowToUploads(row('5', 1, null, 'garden suite', '5|suite|1'), SKEYS, SETS);
    expect(su.ok ? null : su.reason).toBe('side 5 garden suite: a suite side row is not a report picture place');
  });

  it('R6 an unknown roof stops', () => {
    expect(() => sideRowToUploads(row('3', 2, 'mansard'), SKEYS, SETS)).toThrow('side 3: the roof "mansard" is not pitched or flat');
  });

  it('R7 storeys outside 2, 3, 4 stop', () => {
    expect(() => sideRowToUploads(row('1', 5), SKEYS, SETS)).toThrow('side 1: 5 storeys is outside the storey sets 2, 3, 4');
  });

  it('R8 the manifest gains side rows (side: true, all four naming the one still), and the import reads them as four main rows', () => {
    const made = [sideRowToUploads(row('1', 3), SKEYS, SETS)].filter((m): m is Extract<SideMapped, { ok: true }> => m.ok);
    // task-126 fix review#2 (dated 2026-12-23): the info is the written still's own sha256 and bytes, which the import now checks; prior info { sha256: 'ab', bytes: 9 }.
    const png = Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex');
    const sha = crypto.createHash('sha256').update(png).digest('hex');
    const files = sideManifestFiles(made, { 'o1__detached_house__pitched__side__3storey.png': { sha256: sha, bytes: png.length } });
    expect(files.map((f) => [f.file, f.side, f.side_row, f.upload.corner, f.upload.frame, f.sha256, f.bytes])).toEqual([
      ['o1__detached_house__pitched__side__3storey.png', true, '1', true, 'phone', sha, 16], ['o1__detached_house__pitched__side__3storey.png', true, '1', true, 'desktop', sha, 16],
      ['o1__detached_house__pitched__side__3storey.png', true, '1', false, 'phone', sha, 16], ['o1__detached_house__pitched__side__3storey.png', true, '1', false, 'desktop', sha, 16],
    ]);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'side-manifest-'));
    fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({ side: true, files }));
    fs.writeFileSync(path.join(dir, 'o1__detached_house__pitched__side__3storey.png'), png);
    const plan = planFiles(listInputs(dir), 2_000_000);
    expect(plan.refused).toEqual([]);
    expect(plan.rows.map((r) => [r.file, r.group, r.body.scenario_key, r.body.position])).toEqual([
      ['o1__detached_house__pitched__side__3storey.png (corner, desktop)', 'main', 'o1/detached_house/pitched/side', 0],
      ['o1__detached_house__pitched__side__3storey.png (corner, phone)', 'main', 'o1/detached_house/pitched/side', 0],
      ['o1__detached_house__pitched__side__3storey.png (interior, desktop)', 'main', 'o1/detached_house/pitched/side', 0],
      ['o1__detached_house__pitched__side__3storey.png (interior, phone)', 'main', 'o1/detached_house/pitched/side', 0],
    ]);
  });

  it('R10 a run without --side keeps its required args, stops and manifest keys; the side branch never reads --set', () => {
    const src = fs.readFileSync(path.resolve(__dirname, '../../../scripts/surfaces/report-pictures.ts'), 'utf8');
    const main = src.slice(src.indexOf('async function main('), src.indexOf('async function sideMain('));
    expect(main.indexOf("if (argv.includes('--side')) return sideMain(argv);")).toBeLessThan(main.indexOf("arg(argv, '--set')"));
    for (const a of ["arg(argv, '--tuner')", "arg(argv, '--set')", "arg(argv, '--out')"]) expect(main, a).toContain(a);
    expect(main).toContain("files.push({ file: m.file, sha256: sha256(png), bytes: png.length, upload: m.upload, words: m.words, tuner_row: m.id });");
    const side = src.slice(src.indexOf('async function sideMain('), src.indexOf('if (process.argv[1]'));
    expect(side).not.toContain("'--set'");
    expect(side).toContain("arg(argv, '--tuner')");
  });

  it('R9 rows 7 and r1 to r5 map to the six renovation side keys at storeys 2, 3 and 4, with r3 carrying its gut picture', () => {
    const want: Record<string, string> = { '7': 'o7/renovation_addition/back/side', r5: 'o7/renovation_addition/back_and_up/side', r4: 'o7/renovation_expand/side', r3: 'o7/renovation_interior/side', r2: 'o7/renovation_basement_underpinned/side', r1: 'o7/renovation_basement_finish/side' };
    for (const [id, key] of Object.entries(want)) for (const st of [2, 3, 4]) {
      const m = sideRowToUploads(row(id, st), SKEYS, SETS);
      expect(m.ok && [m.key.key, m.uploads.length, m.uploads[0]?.storeys], `${id} ${st}`).toEqual([key, 4, st]);
    }
    expect(sideValuesOf([row('r3', 3)], [], GUT)['r3|house|3']).toEqual({ zoom: 1, dx: 0, dy: 0, variant: 'outline' });
  });
});
