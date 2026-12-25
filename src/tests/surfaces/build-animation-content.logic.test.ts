// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (dated note 2026-12-04, task-499 W: the story on the report screen),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05, FE-35, FE-44 (the dated task-499 deviations),
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md §0b item 8 (fe.48: the mock is a design input, never copied).
//
// task-499 W (MF-114; PLAN-499-v4 section 5 and section 6 W, BC1-BC9): the phone story's words are content of the report screen
// (mobile_parcel_detail.content.json, regenerated into the phone slice); the option names and the report name are the report's own (RR-0772,
// SW-NAMES-ROUTE built arm: copied and pinned equal here, so the second of task-506 / task-503 to fold re-pins them); the check list is fixed
// content, the same for every lot (RR-0770). The phone files are read unchanged from their paths (the property test's form), never copied.
// task-510 (MF-133; PLAN-510-v3b sections D and G; RR-1017): BC2 gains build.cover_max, the cover's "Max build:" line; BC5 pins it equal to the
// page's own summary.max (the page cover and the loading cover read the same words; the alert's "Max Build:" is unchanged, BC3).
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@/constants/buildAnimation', async () => import(`${process.cwd()}/mobile/src/constants/buildAnimation.ts`));
vi.mock('@/lib/buildScene', async () => import(`${process.cwd()}/mobile/src/lib/buildScene.ts`));
const PHONE = `${process.cwd()}/mobile/src/`;
const rows = (await import(`${PHONE}constants/buildAnimation.ts`)) as {
  BUILD_LIST: readonly { key: string; n?: number; t?: number }[]; BUILD_OPTION_KEYS: readonly string[];
  BUILD_ROLLER: { sampleSqftPerM2: number }; BUILD_CARD_PAIRS: { roll: readonly { id: string; title: string }[]; settled: readonly { id: string; title: string }[] };
  BUILD_LI_MARK: { viewBox: string; d: string; strokeWidth: number };
};
// task-564 (MF-152 C2): MODEL_ROWS, the engine's model count (the existing house plus the eight options), read for the loader length pin (T1).
const scene = (await import(`${PHONE}lib/buildScene.ts`)) as { MODEL_ROWS: number };
const card = (await import(`${process.cwd()}/src/lib/parcels/build-card.ts`)) as { BUILD_CARD_ROLL: unknown; BUILD_CARD_SETTLED: unknown };

const REPO = process.cwd();
const read = (p: string): string => fs.readFileSync(path.join(REPO, p), 'utf8');
const rj = (p: string): Record<string, unknown> => JSON.parse(read(p)) as Record<string, unknown>;
const CONTENT = rj('scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json') as Record<string, string>;
const SLICE = rj('mobile/src/generated/surfaces/mobile_parcel_detail.json') as { content: Record<string, string> };
const TEXT = rj('scripts/surfaces/_schema/report-v2-seed/page-text.json');
/** A page text by key, wherever the seed file nests its text table. */
const pageText = (k: string): string | undefined => {
  const hit = Object.values(TEXT).find((v) => v !== null && typeof v === 'object' && k in (v as object)) as Record<string, string> | undefined;
  return hit?.[k];
};
const BUILD = Object.fromEntries(Object.entries(CONTENT).filter(([k]) => k.startsWith('build.')));
const OPT = rows.BUILD_OPTION_KEYS;
const NAMED = new Set(OPT.flatMap((k) => [`build.option.${k}.label`, `build.option.${k}.title`]));
// task-572 (MF-159): the 24 build keys the loader and the closing add (the 25th word, shell.skip_loading_animation, is not a build key)
const TASK572_BUILD_KEYS = ['build.now_s_yours_explore', 'build.close.locked', 'build.close.unlocked', 'build.lot', 'build.laws', 'build.complete',
  'build.watch_lot_become_options', 'build.then_tap_explore', 'build.bar.options', 'build.bubble.start.unit',
  'build.finding_lot', 'build.reading_laws_2', 'build.measuring_lot', 'build.measuring_house', 'build.checking_permits',
  'build.checking_zoning', 'build.checking_height', 'build.checking_setbacks', 'build.checking_coverage', 'build.checking_depth',
  'build.fitting_best_build', 'build.drawing_house', 'build.drawing_blueprints', 'build.finishing_model'];
const CHECKS = ['height', 'setbacks', 'lot_coverage', 'building_depth', 'best_build_fit', 'concepts', 'blueprints'];

describe('task-499 W the story content (BC1-BC9)', () => {
  it('BC1 no build word holds a digit, except the ruled check word 3D concepts and the report\'s own option labels and names (BC5 pins those)', () => {
    const digits = Object.entries(BUILD).filter(([k, v]) => /\d/.test(v) && !NAMED.has(k)).map(([k, v]) => `${k}=${v}`);
    expect(digits).toEqual(['build.check.concepts=3D concepts']);
  });
  it('BC2 every key the stage reads is in the content and in the regenerated phone slice, with the same text', () => {
    const want = ['build.max', 'build.cover_max', 'build.achieved', 'build.unit', 'build.loading', 'build.not_evaluated', 'build.wordmark', 'build.tm', 'build.report_name', 'build.a11y',
      'build.count', 'build.option_done', 'build.check_on', 'build.check_done',
      ...CHECKS.map((c) => `build.check.${c}`),
      ...OPT.flatMap((k) => [`build.option.${k}.label`, `build.option.${k}.title`]),
      ...rows.BUILD_LIST.flatMap((r) => [`build.list.${r.key}.load`, `build.list.${r.key}.done`]),
      // task-572 (MF-159; PLAN-572-v2 T19; prior pin: the list above ended at the BUILD_LIST rows, 57 keys): + the 24 build words of the loader and the
      // closing under the mock's keys (scope ruling Q4 and re-ruling H2): ten texts and the fourteen Trade working words
      ...TASK572_BUILD_KEYS];
    expect(want.filter((k) => typeof CONTENT[k] !== 'string' || CONTENT[k] === '')).toEqual([]);
    expect(Object.keys(BUILD).sort()).toEqual([...want].sort());
    expect(want.filter((k) => SLICE.content[k] !== CONTENT[k])).toEqual([]);
  });
  it('BC3 the waiting words: Loading… while the report is out, Not yet evaluated with no number, Max Build: and Achieved, Building your report', () => {
    expect([BUILD['build.loading'], BUILD['build.not_evaluated'], BUILD['build.max'], BUILD['build.achieved'], BUILD['build.a11y']])
      .toEqual(['Loading…', 'Not yet evaluated', 'Max Build:', 'Achieved', 'Building your report']);
  });
  it('BC4 the cover\'s house icon is the Lot Intelligence house (staticIcons.tsx house), not a new drawing', () => {
    const house = /house: \{ box: '([^']+)', width: (\d+), d: \['([^']+)'\]/.exec(read('src/components/surfaces/web/staticIcons.tsx'));
    expect([rows.BUILD_LI_MARK.viewBox, rows.BUILD_LI_MARK.strokeWidth, rows.BUILD_LI_MARK.d]).toEqual([house?.[1], Number(house?.[2]), house?.[3]]);
  });
  it('BC5 the option labels and names, the report name and the ravine and heritage labels equal the report texts (RR-0772; page-text.json)', () => {
    // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 54): the report has no option.o7.label (no renovation option carries a number), so the o7 case
    // compares the title only; the loader's label stays Option 7 until task-537 (RR-1163 item 2). Prior pin: label and title for every option.
    OPT.forEach((k, i) => {
      if (i + 1 === 7) { expect([k, BUILD[`build.option.${k}.title`]]).toEqual([k, pageText(`option.o${i + 1}.title`)]); return; }
      expect([k, BUILD[`build.option.${k}.label`], BUILD[`build.option.${k}.title`]]).toEqual([k, pageText(`option.o${i + 1}.label`), pageText(`option.o${i + 1}.title`)]);
    });
    expect(BUILD['build.report_name']).toBe(pageText('page.title'));
    expect(BUILD['build.cover_max']).toBe(pageText('summary.max')); // task-510: "Max build:" on the cover, the page's own word
    expect(BUILD['build.cover_max']).toBe('Max build:');
    expect(BUILD['build.list.ravine.done']).toBe(pageText('lot.ravine'));
    expect(BUILD['build.list.heritage.done']).toBe(pageText('lot.heritage'));
  });
  it('BC6 the roller\'s sq ft factor equals the setting parcels_sqm_to_sqft (a dated FE-44 deviation; migration 262)', () => {
    const m = /\('parcels_sqm_to_sqft', ([\d.]+),/.exec(read('migrations/262_parcels_unit_constants.sql'));
    expect(rows.BUILD_ROLLER.sampleSqftPerM2).toBe(Number(m?.[1]));
  });
  it('BC7 the by-law card pairs equal build-card.ts', () => {
    expect([rows.BUILD_CARD_PAIRS.roll, rows.BUILD_CARD_PAIRS.settled]).toEqual([card.BUILD_CARD_ROLL, card.BUILD_CARD_SETTLED]);
  });
  it('BC8 section one: the ten rows and their counts in the artifact\'s order (literals typed here; the mock template.html:341, :672, :673)', () => {
    expect(rows.BUILD_LIST.map((r) => [r.key, r.n ?? null, r.t ?? null, CONTENT[`build.list.${r.key}.load`], CONTENT[`build.list.${r.key}.done`]])).toEqual([
      ['lots', 496536, null, 'Loading the lot…', '{n} lots scanned'],
      ['regulations', 4356, null, 'Pulling by-law results…', '{n} by-law rules searched'],
      ['buildings', 427077, null, 'Measuring the building…', '{n} buildings measured'],
      ['builds', 194110, null, 'Loading permits and applications…', '{n} builds examined'],
      ['mapAreas', 27759, null, 'Loading zoning maps…', '{n} map areas checked'],
      ['ravine', null, null, 'Loading ravine areas…', 'Ravine protection area'],
      ['heritage', null, null, 'Loading heritage records…', 'Heritage'],
      ['decisions', null, null, 'Matching nearby applications…', 'Committee of Adjustment decisions'],
      ['lotArea', null, null, 'Measuring the lot…', 'Lot area'],
      ['limits', 196, 8, 'Matching by-law limits…', '{n} by-law checks across {t} house types'],
    ]);
  });
  it('BC9 the list reads no checked view and no lot value: listAt and its plan name neither (RR-0770)', () => {
    const src = read('mobile/src/lib/buildFrame.ts');
    const from = src.indexOf('function planOf(');
    const to = src.indexOf('\n}\n', src.indexOf('export function listAt('));
    expect(from).toBeGreaterThan(0);
    const code = src.slice(from, to).split('\n').filter((l) => !/^\s*(\/\/|\/?\*)/.test(l)).join('\n'); // the code lines, not the doc comment that names what it does not read
    expect(code).not.toMatch(/checked|CheckedView|StoryRow|address/);
  });
});

// task-564 (MF-152 C2; PLAN-564-v2 section 5 T1): the option lists of the story are page-table data: the loader list of eight rows {key, option} in
// report-page.json, emitted into the phone slice, replaces STORY_OPTION_KEYS and STORY_OPTION_IDS in ReportBinding.tsx.
type LoaderRow = { key: string; option: string };
const PRIOR_IDS = ['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o7', 'o8']; // the prior STORY_OPTION_IDS literal (ReportBinding.tsx:1172 at the C2 parent)
const loaderProblems = (table: Record<string, unknown>, slice: Record<string, unknown>, models: number): string[] => {
  const loader = table.loader as LoaderRow[] | undefined;
  if (!Array.isArray(loader)) return ['no loader list'];
  const sections = (table.sections as { id: string; kind: string }[]).filter((x) => x.kind === 'option').map((x) => x.id);
  return [
    ...(JSON.stringify(loader.map((r) => r.key)) === JSON.stringify(OPT) ? [] : ['keys differ from BUILD_OPTION_KEYS']),
    ...(JSON.stringify(loader.map((r) => r.option)) === JSON.stringify(PRIOR_IDS) ? [] : ['options differ from the prior ids']),
    ...loader.filter((r) => !sections.includes(r.option)).map((r) => `${r.option} is not an option section`),
    ...(JSON.stringify(slice.loader) === JSON.stringify(loader) ? [] : ['slice loader differs']),
    ...(loader.length === models - 1 ? [] : ['length differs from MODEL_ROWS less the existing house']),
  ];
};
describe('task-564 the page table loader rows (BC10)', () => {
  const TABLE = rj('scripts/surfaces/_schema/report-page.json');
  const S = SLICE as unknown as Record<string, unknown>;
  it('BC10 the loader keys equal BUILD_OPTION_KEYS in order, the options are o1 to o8 and each an option section, the slice copies the rows, eight rows for MODEL_ROWS less the existing house', () => {
    expect(loaderProblems(TABLE, S, scene.MODEL_ROWS)).toEqual([]);
  });
  it('BC10 planted: rows 3 and 4 swapped, a slice with no loader, a ninth row each fail', () => {
    const clone = (): Record<string, unknown> => JSON.parse(JSON.stringify(TABLE)) as Record<string, unknown>;
    const a = clone();
    const rowsA = a.loader as LoaderRow[];
    [rowsA[2], rowsA[3]] = [rowsA[3]!, rowsA[2]!];
    expect(loaderProblems(a, { ...S, loader: rowsA }, scene.MODEL_ROWS)).toEqual(['keys differ from BUILD_OPTION_KEYS', 'options differ from the prior ids']);
    const noLoader = { ...S };
    delete noLoader.loader;
    expect(loaderProblems(TABLE, noLoader, scene.MODEL_ROWS)).toEqual(['slice loader differs']);
    const c = clone();
    const rowsC = [...(c.loader as LoaderRow[]), { key: 'houseplex_6', option: 'o9' }];
    c.loader = rowsC;
    expect(loaderProblems(c, { ...S, loader: rowsC }, scene.MODEL_ROWS)).toEqual(['keys differ from BUILD_OPTION_KEYS', 'options differ from the prior ids', 'length differs from MODEL_ROWS less the existing house']);
  });
});

// task-572 (MF-159; PLAN-572-v2 section 2.3 and T20; RR-1018 note of 2026-12-23): the emit step checks the loader rows' shape before it writes the slice:
// each row an object with a non-empty string key and option, exactly LOADER_ROWS rows; a planted bad row throws with its index, the real rows pass.
describe('task-572 the emit step checks the loader rows (T20)', () => {
  it('T20 the real rows pass; a row {key: 7}, a bare 7, an empty option and seven rows each throw, naming the row', async () => {
    const emit = (await import(`${process.cwd()}/scripts/surfaces/emit-mobile-surfaces.mjs`)) as { checkLoader: (id: string, l: unknown) => void; LOADER_ROWS: number };
    const real = rj('scripts/surfaces/_schema/report-page.json').loader as LoaderRow[];
    expect(emit.LOADER_ROWS).toBe(OPT.length);
    expect(() => emit.checkLoader('mobile_parcel_detail', real)).not.toThrow();
    const at = (i: number, r: unknown): unknown[] => real.map((x, k) => (k === i ? r : x));
    expect(() => emit.checkLoader('s', at(2, { key: 7, option: 'o3' }))).toThrow('loader row 2 is not an object with a string key and option');
    expect(() => emit.checkLoader('s', at(0, 7))).toThrow('loader row 0 is not');
    expect(() => emit.checkLoader('s', at(5, { key: 'laneway_suite', option: '' }))).toThrow('loader row 5 is not');
    expect(() => emit.checkLoader('s', real.slice(0, 7))).toThrow('has 7 loader rows, not 8');
    expect(() => emit.checkLoader('s', { rows: real })).toThrow('has no loader list');
  });
  // review#7: the emit step itself refuses a planted row (buildOutputs on a copy of the inputs), so the one wiring line in buildOutputs is proven
  it('T20 buildOutputs on a copy with a planted loader row {key: 7} throws naming the row; the unplanted copy builds the report slice', async () => {
    const emit = (await import(`${process.cwd()}/scripts/surfaces/emit-mobile-surfaces.mjs`)) as { buildOutputs: (root: string) => Map<string, string> };
    const root = fs.mkdtempSync(path.join(process.env.TMPDIR ?? '/tmp', 't20-'));
    for (const rel of ['scripts/surfaces', 'scripts/seeds/logic_variables.json', 'src/tests/fixtures/surfaces', 'mobile/src/generated/surfaces', 'mobile/__tests__/fixtures/surfaces']) {
      fs.cpSync(path.join(process.cwd(), rel), path.join(root, rel), { recursive: true });
    }
    expect([...emit.buildOutputs(root).keys()]).toContain('mobile/src/generated/surfaces/mobile_parcel_detail.json');
    const table = path.join(root, 'scripts/surfaces/_schema/report-page.json');
    const t = JSON.parse(fs.readFileSync(table, 'utf8')) as { loader: unknown[] };
    t.loader[2] = { key: 7, option: 'o3' };
    fs.writeFileSync(table, JSON.stringify(t, null, 2));
    expect(() => emit.buildOutputs(root)).toThrow('loader row 2 is not an object with a string key and option');
    fs.rmSync(root, { recursive: true, force: true });
  });
});

// task-574 (MF-161, ADOPT.LOTSET; RR-1344, fe.47): the page table's scene_facts member reaches the phone slice with its storeys bounds read from
// report-images.json storey_sets (no duplicate number in the page table); the emit step checks the member before it writes.
describe('task-574 the slice scene facts (T11, T35)', () => {
  type SceneFacts = { keys: string[]; fallback: string; forms: Record<string, string>; roof_flip: string[]; round: string; expand: { option: string; plus: number }; new_build: { min: number; max: number }; renovation: { min: number; max: number } };
  const slice = (): SceneFacts | undefined => (rj('mobile/src/generated/surfaces/mobile_parcel_detail.json') as { scene_facts?: SceneFacts }).scene_facts;
  it('T11 the slice carries scene_facts as the page table declares it; checkSceneFacts refuses a bad member', async () => {
    const table = rj('scripts/surfaces/_schema/report-page.json') as { scene_facts?: Record<string, unknown> };
    expect(table.scene_facts).toBeDefined();
    const s = slice();
    expect(s).toMatchObject(table.scene_facts as object);
    expect(s?.keys).toEqual(['corner', 'lane', 'storeys', 'roof']);
    const emit = (await import(`${process.cwd()}/scripts/surfaces/emit-mobile-surfaces.mjs`)) as { checkSceneFacts: (id: string, f: unknown) => void };
    expect(() => emit.checkSceneFacts('mobile_parcel_detail', table.scene_facts)).not.toThrow();
    for (const bad of [undefined, { ...table.scene_facts, keys: ['corner'] }, { ...table.scene_facts, renovation_min: 0 }, { ...table.scene_facts, forms: { o1: 7 } }, { ...table.scene_facts, expand: { option: 'o10' } }]) {
      expect(() => emit.checkSceneFacts('s', bad)).toThrow(/scene_facts/);
    }
  });
  it('T35 the slice bounds equal the STOREY_SETS ends and BASE_STOREYS_MAX (one below the highest set), and the renovation minimum is the table\'s', () => {
    const sets = [...(rj('scripts/surfaces/_schema/report-images.json') as { storey_sets: number[] }).storey_sets].sort((a, b) => a - b);
    const table = rj('scripts/surfaces/_schema/report-page.json') as { scene_facts?: { renovation_min?: number } };
    expect(slice()?.new_build).toEqual({ min: sets[0], max: sets[sets.length - 1] });
    expect(slice()?.renovation).toEqual({ min: table.scene_facts?.renovation_min, max: sets[sets.length - 2] });
    expect(JSON.stringify(table.scene_facts)).not.toMatch(/"(min|max)"/);
  });
});

// task-578 (MF-165 P1, ADOPT.NAV; RR-1350, RR-1382; the mock's railModel and REN_GROUPS, M:6763-6783): the page table's rail list (the category presses,
// the toggle rows of New Build and Rental Build and the one-of rows of Renovate Existing) reaches the phone slice exactly as the table declares it, so
// input_sha covers it; the binding reads it there, no list in code. RS-17 (report-schema.mjs) checks its shape.
describe('task-578 the slice rail list (P1)', () => {
  it('P1 the slice carries rail exactly as the page table declares it', () => {
    const table = rj('scripts/surfaces/_schema/report-page.json') as { rail?: unknown };
    expect(table.rail).toBeDefined();
    expect((rj('mobile/src/generated/surfaces/mobile_parcel_detail.json') as { rail?: unknown }).rail).toEqual(table.rail);
  });
});
