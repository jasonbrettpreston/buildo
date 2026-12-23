// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (the server formats; no maths in the report folders), FE-34 (the v21
//            page contract), FE-18 (every displayed field binds to a source in the closed set); docs/specs/01-pipeline/69a_mcbylaw_register.md M-384
//            (Layer 3 stored tables); docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7; docs/specs/02-web-admin/33_web_admin_engineering_protocol.md section 8.
//
// MB-93 · the internal preview producer (operator 2026-11-11 "D-1 b and D-2 to D-8 a"; plan ~/Buildo-scratch/mcfrontend/PREVIEW/plan.md sections 3-6
// with the section 9 folds). Locks, red first (docs/reports/red-evidence/MB-93/producer-red.txt):
//   F   the FE-05 formatter: the v21 golden strings, the pinned grouping, parity with the mobile helpers, honest refusals, its directory and no imports;
//   G25 the golden-25 key equals the producer's payload wherever the key states a Layer 3 value the page binds (rows from the step's own compute);
//   L4  every payload passes buildPage, never carries `synthetic`, only page-table keys;
//   ST  option states (permitted / hidden / not_evaluated / not_modelled / gated / no rows / table absent) and freshness verdicts;
//   INV the cross-field invariants on the 25 (fold 7);
//   L3/L6 the DB side: an invalid id or the switch off / missing / garbage / errored reads no lot data; id resolution parcel_id -> parcels.id;
//   L1  the import fence: no customer route or mobile file imports the producer; the producer imports no meter, entitlement or consumer lookup.
// task-442 (FINAL.7, plan section 3; operator RR-0385 "interface between the frontend and databse"), red first through the real hooks:
//   B1  fe.05, fe.18: every number in an option section is a McBylaws row the engine writes for that section's building type.
//   B2  fe.05: no number reaches the page through a content text of the `page` block, except the three listed entries.
import { describe, expect, it, vi, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

vi.mock('@/lib/logger', () => ({ logError: vi.fn(), logWarn: vi.fn(), logInfo: vi.fn() }));

import { formatPageRule as formatPageRuleWith, PAGE_RULES, TEXT_RULES, DATA_DATE_RULE, NEIGHBOURS_RULE, NEIGHBOURS_CARDS_RULE, VERSION_RULE, BYLAWS_RULE } from '@/lib/report-projection/format';
import { M_TO_FT, SQM_TO_SQFT } from '@/lib/parcels/geometry';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { CURRENT_BUILDING_TYPES_SHA, settingsShaOf } from '@/lib/report-projection/settings-sha';
import { pageBindings, pageOptions, projectStoredPage, SQFT_PER_M2, type StoredRow, type LotStamp } from '@/lib/report-projection/project';
// FIX.PROJ (task-372): the formatter takes the factor as a parameter (it imports nothing); the page reads it once in project.ts.
const formatPageRule = (rule: string, n: number) => formatPageRuleWith(rule, n, SQFT_PER_M2);
// task-491 (MF-108; RR-0705, RR-0706): the length rule len_ft_m_paren also takes the pinned parcels_m_to_ft (the same M_TO_FT project.ts passes), as the
// fourth argument; the three-argument wrapper above refuses it (null), so the fitted loop (G25f) formats through this one.
const formatPageRuleLen = (rule: string, n: number) => formatPageRuleWith(rule, n, SQFT_PER_M2, M_TO_FT);
import { readPreviewSwitch, storedPageResponse, PREVIEW_SWITCH_KEY, type Queryable } from '@/lib/admin/report-preview-live/stored-page';
import { buildPage } from '@/lib/surfaces/report/core';
import { reportCtx } from '@/lib/surfaces/report/data';
import { logError, logInfo } from '@/lib/logger';
import { makeOwnerInput } from './factories'; // task-138 (MF-141 C2, dated 2026-12-20): the B1 harness run with a house entry

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped CommonJS module surface and fixture JSON
const ROOT = process.cwd();
const req = createRequire(path.join(ROOT, 'package.json'));
const readJson = (rel: string): Json => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const readJsonl = (rel: string): Json[] => fs.readFileSync(path.join(ROOT, rel), 'utf8').split('\n').filter((l) => l.trim() !== '').map((l) => JSON.parse(l));
const DIR = 'src/lib/admin/report-preview-live';
// MB-44 W share-out (task-123): the pure core (project, format, seed-shas) and the stored read moved here, shared by the admin preview and the customer read module.
const PROJ = 'src/lib/report-projection';
const PAGE = readJson('scripts/surfaces/_schema/report-page.json');
const PAGE_KEYS = new Set<string>((PAGE.sections as Json[]).flatMap((s) => [...(s.field ? [s.field] : []), ...((s.parts ?? []) as Json[]).filter((p) => p.field).map((p) => p.key)]));

// ---- the golden-25 stored rows: the step's OWN compute on the fixture inputs (the golden-25.logic.test.ts loader, unchanged) ----
const FIX = 'src/tests/fixtures/layer3/golden-25';
const SEEDS: Json = {
  catalogue: readJson('scripts/seeds/bylaw/layer3-catalogue.json'),
  switchboard: readJson('scripts/seeds/bylaw/switchboard.json'),
  buildingTypes: readJson('scripts/seeds/bylaw/building-types.json'),
  logicVariables: readJson('scripts/seeds/logic_variables.json'),
  vocab: readJson('scripts/seeds/bylaw/vocab.json'),
  layer2Classes: readJson('scripts/seeds/bylaw/layer2-scope.json').classes,
  layer2Options: readJson('scripts/seeds/bylaw/layer2-scope.json').options,
};
const META = { layer2_table_version: 'golden-25', settings_sha: 'golden-25' };
const toCell = (c: Json): Json => {
  if (c.status === 'not_evaluated') return { s: 'not_evaluated', kind: null, value: null, clause: null, reason: c.reason };
  if (c.status === 'not_applicable') return { s: 'not_applicable', clause: c.clause, reason: null };
  return { s: 'applies', kind: c.kind, value: c.value, clause: c.clause, reason: null };
};
const optionRow = (o: Json, cls: string): Json => ({
  class: cls, structure: 'principal', target: o.target, option: o.option, shared_with_base: o.shared === true, status: o.status,
  value_kind: o.kind === '' ? null : o.kind, value: o.value, reason: o.reason === '' ? null : o.reason, winner_unit_id: o.clause === '' ? null : o.clause,
});
const parcelInput = (line: Json, parcelId: number, hp: boolean): Json => {
  const C = req(path.join(ROOT, 'scripts/lib/compute/maxbld/layer2-cells.js')) as Json;
  const MZ = req(path.join(ROOT, 'scripts/lib/bylaw-materialize.js')) as Json;
  const cls = hp ? 'detached_houseplex' : 'detached_house';
  const l2Options = C.decodeOptionCells(((hp ? line.phase2_options_houseplex : line.phase2_options) || []).map((o: Json) => optionRow(o, cls)), cls, 'principal', { designOptions: SEEDS.vocab.design_options, notAbove: MZ.withNotAbove });
  const parcel = line.parcel || {};
  const l2: Json = {};
  for (const [t, c] of Object.entries((hp ? line.phase2_houseplex : line.phase2) || {})) l2[t] = toCell(c as Json);
  const neighbours = (line.abutments || []).map((a: Json) => ({ same_street: a.sameStreet, residential: a.res, bldg_m: a.bldg, est: a.est, est_status: a.st }));
  const street = line.street_pool ? line.street_pool.values.map((v: number, i: number) => ({ id: i + 1, est: v })) : [];
  return {
    parcel_id: parcelId, l2, l2Options, perm: { code: line.permitted_word.code, gate: line.permitted_word.gate },
    geometry: { lot_frontage_m: parcel.frontage, lot_depth_m: parcel.depth, lot_area_m2: parcel.area }, flags: { corner_lot: parcel.corner },
    neighbours: { user: [], neighbours, own: null, street, zone: [], ring: [], bt_units: hp ? 4 : 1 },
  };
};
const S = req(path.join(ROOT, 'scripts/lib/compute/compute-maxbld-scenarios.js')) as Json;
const CASES = readJsonl(`${FIX}/inputs.jsonl`);
const KEY = readJsonl(`${FIX}/expected.jsonl`);
const PARCELS = readJson(`${FIX}/parcels-rows.json`) as unknown as Json[];
/** As stored: the detached house rows of the house run and the houseplex rows of the houseplex run (what golden-25.logic.test.ts checks). */
const storedRowsOf = (k: Json): StoredRow[] => {
  const line = CASES.find((c) => c.case === k.case) as Json;
  // task-484: + the suite house rows of the same house run (Option 4 binds house_with_secondary_suite gfa_max_m2; layer3-catalogue.json gfa_max_m2 lists the type)
  const house = (S.buildParcelRows(parcelInput(line, k.parcel_id, false), SEEDS, META) as Json[]).filter((r) => r.building_type === 'detached_house' || r.building_type === 'house_with_secondary_suite');
  const hp = (S.buildParcelRows(parcelInput(line, k.parcel_id, true), SEEDS, META) as Json[]).filter((r) => r.building_type === 'detached_houseplex');
  // pg returns NUMERIC as a string: store the value the way the read returns it
  return [...house, ...hp].map((r) => ({ ...r, value: r.value === null ? null : String(r.value) }) as StoredRow);
};
// task-138 (MF-141 C2, dated 2026-12-20; plan 3.3 and 5; route ruling Sonnet-Route-138-C2): the same harness run with a house entry, so the engine writes the renovation rows
// (renovation.js:17, ST-4: no entry, no renovation row); storedRowsOf stays the no-entry run the other cases read.
const RENO_TYPES: readonly string[] = ((SEEDS.buildingTypes as Json).renovation as { ids: string[] }).ids; // building-types.json renovation.ids
const storedRowsWithEntryOf = (k: Json): StoredRow[] => {
  const line = CASES.find((c) => c.case === k.case) as Json;
  const reno = (S.buildParcelRows({ ...parcelInput(line, k.parcel_id, false), owner_input: makeOwnerInput() }, SEEDS, META) as Json[]).filter((r) => RENO_TYPES.includes(r.building_type));
  return [...storedRowsOf(k), ...reno.map((r) => ({ ...r, value: r.value === null ? null : String(r.value) }) as StoredRow)];
};
const lotOf = (k: Json) => {
  const p = PARCELS.find((x) => Number(x.id) === Number(k.parcel_id)) as Json;
  return { id: Number(p.id), parcel_id: String(p.parcel_id), address: k.addr as string, zoning: String(p.zoning_zn_string), columns: { lot_size_sqm: p.lot_size_sqm } };
};
const STAMP: LotStamp = { lot_gate: null, table_version: 'golden-25', evaluator_version: 'golden-25' };
const fmt = (rule: string, n: number, unit = false): string => {
  const f = formatPageRule(rule, n) as { value: string; unit?: string };
  return (unit ? f.unit : f.value) as string;
};

describe('F: the FE-05 server formatter (outside the no-maths directories)', () => {
  it('gives the v21 synthetic golden strings', () => {
    expect(formatPageRule('area_sqft', 248.05)).toEqual({ value: '2,670', unit: 'sq ft' });
    expect(formatPageRule('area_m2', 248.05)).toEqual({ value: '248 m²' });
    expect(formatPageRule('area_sqft_m2_paren', 248.05)).toEqual({ value: '2,670 sq ft (248 m²)' });
    expect(formatPageRule('area_sqft_m2_paren', 120)).toEqual({ value: '1,292 sq ft (120 m²)' });
    expect(formatPageRule('area_sqft_m2_paren', 68.65)).toEqual({ value: '739 sq ft (69 m²)' });
    expect(formatPageRule('area_sqft_m2_dot', 284)).toEqual({ value: '3,057 sq ft · 284 m²' });
    expect(formatPageRule('int', 3)).toEqual({ value: '3' });
    expect(formatPageRule('int', 12)).toEqual({ value: '12' });
  });
  it('pins the grouping, formats a stored 0 as "0", and refuses honestly', () => {
    expect(formatPageRule('area_sqft', 1076 / SQFT_PER_M2)?.value).toBe('1,076');
    expect(formatPageRule('int', 1234567)?.value).toBe('1,234,567');
    expect(formatPageRule('area_m2', 0)?.value).toBe('0 m²');
    expect(formatPageRule('int', 0)?.value).toBe('0');
    expect(formatPageRule('int', 2.5)).toBeNull();
    for (const bad of [Number.NaN, Number.POSITIVE_INFINITY, -1]) expect(formatPageRule('area_m2', bad)).toBeNull();
    expect(formatPageRule('pct0', 3)).toBeNull();
  });
  it('the page rules, the text rules, reason_text and data_date are exactly the rules the page table binds; the flagged rules stay pending', () => {
    // D-46 (dated 2026-11-11): a user_input field is never formatted by the preview (never a value), so its rule (date_dmy on entered.date) is not a preview rule.
    const bound = new Set(pageBindings().filter((b) => b.source.kind !== 'user_input').map((b) => b.rule));
    // task-484 the footer date commit (dated 2026-12-01; RR-0661 Q2, RR-0664): + data_date, the footer's Data as of rule (format.ts DATA_DATE_RULE); prior pin without it.
    // task-506 (MF-110 stage 2; dated 2026-12-04): + neighbours_answer, the rule of the neighbours answer (format.ts NEIGHBOURS_RULE, the coa_neighbours source
    // only); prior pin: [...PAGE_RULES, ...TEXT_RULES, 'reason_text', DATA_DATE_RULE].
    // task-522 (MF-127 commit 1; dated 2026-12-07): + version_line, the size sheet version line (format.ts VERSION_RULE, the bylaw_resolution_lots source,
    // column table_version only); prior pin: [...PAGE_RULES, ...TEXT_RULES, 'reason_text', DATA_DATE_RULE, NEIGHBOURS_RULE].
    // task-522 (MF-127 commit 2; dated 2026-12-07): + exception_note, the size sheet exception note (format.ts EXCEPTION_NOTE_RULE, the parcels column
    // exception_number only); prior pin: [...PAGE_RULES, ...TEXT_RULES, 'reason_text', DATA_DATE_RULE, NEIGHBOURS_RULE, VERSION_RULE].
    // task-519 (MF-122 C1; dated 2026-12-08): + neighbours_cards, the rule of the neighbours project cards (format.ts NEIGHBOURS_CARDS_RULE, the coa_neighbours
    // member projects only; never a value); prior pin: [...PAGE_RULES, ...TEXT_RULES, 'reason_text', DATA_DATE_RULE, NEIGHBOURS_RULE, VERSION_RULE, 'exception_note'].
    expect([...bound].sort()).toEqual([...PAGE_RULES, ...TEXT_RULES, 'reason_text', DATA_DATE_RULE, NEIGHBOURS_RULE, VERSION_RULE, 'exception_note', NEIGHBOURS_CARDS_RULE, BYLAWS_RULE].sort()); // task-520 (MF-125 C2, dated 2026-12-11): + BYLAWS_RULE, the By-laws that apply list. K2: the closed text rules and the reason rule (project.ts)
    for (const r of PAGE.fe05_flagged_rules as string[]) expect(bound.has(r)).toBe(false);
  });
  it('formats square feet to literal expected strings (FIX.AREA-FACTOR: the phone no longer types the factor, so its helper is not the oracle) and matches the mobile m2 helper', async () => {
    // a runtime path: the root tsconfig excludes mobile/ (its @/ alias is the app's); the runner loads the file and erases its type-only import
    const MOBILE = path.join(ROOT, 'mobile/src/lib/parcelCostFormat.ts');
    const { formatSqm, formatServedSqft } = (await import(MOBILE)) as { formatSqm: (m: number) => string | null; formatServedSqft: (sqft: number) => string | null };
    const SQFT: Array<[number, string]> = [[0, '0'], [1, '11'], [9.29, '100'], [99.96, '1,076'], [120, '1,292'], [248.05, '2,670'], [284, '3,057'], [395.6, '4,258'], [1000, '10,764'], [5000, '53,820'], [92903.04, '999,999']];
    for (const [m, expected] of SQFT) expect(`${fmt('area_sqft', m)} sq ft`).toBe(`${expected} sq ft`);
    for (const [m] of SQFT) expect(fmt('area_m2', m)).toBe(formatSqm(m));
    // parity (web to phone): the phone formatter fed the pinned-factor product, as the API serves it, prints what the web page prints
    for (const [m] of SQFT) expect(formatServedSqft(m * SQM_TO_SQFT)).toBe(`${fmt('area_sqft', m)} sq ft`);
  });
  it('lives outside the four directories the no-maths lock scans, and the formatter imports nothing', () => {
    const lock = fs.readFileSync('src/tests/surfaces/report-no-maths.logic.test.ts', 'utf8');
    const dirs = JSON.parse(((/const DIRS = (\[[^\]]*\])/.exec(lock) as RegExpExecArray)[1] as string).replace(/'/g, '"')) as string[];
    expect(dirs.length).toBe(4);
    for (const d of dirs) { expect(DIR.startsWith(d)).toBe(false); expect(PROJ.startsWith(d)).toBe(false); }
    expect(fs.readFileSync(`${PROJ}/format.ts`, 'utf8')).not.toMatch(/^\s*import\b|require\(/m);
    expect(fs.existsSync(`${PROJ}/format.ts`)).toBe(true);
  });
});

// B1 (task-442 T1; fe.05 "every number from McBylaws", fe.18 the closed binding set, 136:46 and 136:85). The rows are the engine's own stored rows
// from this file's harness (storedRowsOf), so the check copies no rule of the generator and reads no switch. pageBindings emits three source kinds:
// catalogue (checked here), parcels (task-442 T2, customer-report-read.logic.test.ts) and user_input (the lot-size entry, a design exception by fe.18).
// Not checked here: the declared half (RS-1 and RS-3, scripts/analysis/report-schema.mjs:148-203), one declared field per effective-ON row
// (src/tests/surfaces/report-generator-fields.logic.test.ts:83), and the design option of o1 and o2 (the type before the slash only, as project.ts does).
type Bindings = ReturnType<typeof pageBindings>;
/** One finding `<section> <field_id> <building_type>` per catalogue-bound option pair whose row the engine did not write, or wrote switched off. */
const unwritten = (bindings: Bindings, rows: StoredRow[]): { findings: string[]; checked: number } => {
  const pairs = new Map<string, { field_id: string; building_type: string }>();
  for (const b of bindings) {
    if (b.building_type === null || b.source.kind !== 'catalogue') continue;
    // task-138 (MF-141 C2, dated 2026-12-20; plan 3.3, RR-1228; route ruling Sonnet-Route-138-C2): a reason_text part of a renovation section stays on field permitted (project.ts:264) but a
    // renovation type stores no permitted row (layer3-catalogue.json lists three types); the sentence is read from the stored row of the section's own size field (project.ts reasonField),
    // which this lock checks through the section's size.value binding. The exemption needs both: the rule reason_text on a renovation type AND a size.value catalogue binding in the same section.
    // Prior form: every catalogue pair was checked.
    if (b.rule === 'reason_text' && RENO_TYPES.includes(b.building_type) && bindings.some((x) => x.section === b.section && x.key === `${b.section}.size.value` && x.source.kind === 'catalogue')) continue;
    pairs.set(`${b.section} ${b.source.field_id} ${b.building_type}`, { field_id: b.source.field_id, building_type: b.building_type });
  }
  const findings: string[] = [];
  for (const [pair, p] of pairs) {
    const r = rows.find((x) => x.building_type === p.building_type && x.field_id === p.field_id);
    // no row: the catalogue row is missing, does not list the type, or is off with an increment other than 1 (rows.js:511 drops it);
    // switched_off: an increment-1 row that is off is still written, as not_evaluated (rows.js:402)
    if (!r || String(r.reason ?? '').startsWith('switched_off:')) findings.push(pair);
  }
  return { findings, checked: pairs.size };
};

describe('B1: every number in an option section is a McBylaws row the engine writes for that section\'s building type (fe.05, fe.18)', () => {
  const k = KEY[0] as Json;
  // task-138 (MF-141 C2, dated 2026-12-20): prior title '(a) control: the committed page and seeds give no finding, over at least 17 checked pairs (non-vacuous)'.
  // task-554 (MF-142 C2, dated 2026-12-20; plan section 5 pin 10; RR-1224, RR-1225): the seven Back pairs of o7 join (each a stored renovation_addition field the
  // engine writes with a house entry), so the floor is re-pinned from the run; prior floor 71, prior title '... over at least 71 checked pairs (non-vacuous)'.
  it('(a) control: the committed page and seeds (with a house entry) give no finding, over at least 78 checked pairs (non-vacuous)', () => {
    const rows = storedRowsWithEntryOf(k);
    const { findings, checked } = unwritten(pageBindings(), rows);
    expect(findings).toEqual([]);
    // task-138 (MF-141 C2, dated 2026-12-20; route ruling Sonnet-Route-138-C2): the six renovation size pairs join (the permitted reason parts exempt), so the floor gains six;
    // the run reads 71 checked pairs. Prior floor 17.
    // task-138 (MF-141 C3, dated 2026-12-20; size-stop ruling Sonnet-Size-138, RULING 5 (i)): prior floor 17; 23 set in 7adbb28c2 by hand, corrected to the run value 71
    // (a floor of 23 would let 48 catalogue pairs disappear and stay green). Prior title '... over at least 23 checked pairs (non-vacuous)'.
    expect(checked).toBeGreaterThanOrEqual(78); // task-554 C2: prior floor 71
  });
  // task-138 (MF-141 C2, dated 2026-12-20; route ruling Sonnet-Route-138-C2): B1 reads the harness run with a house entry (storedRowsWithEntryOf); prior: storedRowsOf(k) in (a) to (d2).
  // task-554 (MF-142 C2, dated 2026-12-20; plan section 5 pin 10): with no house entry the seven o7 Back pairs are unwritten too (no renovation row exists
  // before an entry), so the exact list gains them in table order; prior list: the six size pairs only; prior title '(a2) task-138: ... the six renovation size pairs ...'.
  it('(a2) task-138: with no house entry the findings are exactly the six renovation size pairs and the seven o7 Back pairs (the permitted reason parts exempt); with the entry none', () => {
    expect(unwritten(pageBindings(), storedRowsOf(k)).findings).toEqual([
      'o7 reno_back_depth_fit_m renovation_addition', 'o7 reno_back_width_m renovation_addition', 'o7 reno_back_rear_yard_m renovation_addition',
      'o7 reno_back_footprint_fit_m2 renovation_addition', 'o7 reno_back_storeys renovation_addition', 'o7 reno_back_height_m renovation_addition', 'o7 reno_back_main_wall_m renovation_addition',
      'o7 reno_back_gfa_m2 renovation_addition', 'o9 reno_addition_gfa_m2 renovation_addition', 'o10 reno_expand_gain_m2 renovation_expand',
      'o11 reno_existing_gfa_m2 renovation_interior', 'o12 reno_basement_underpinned_m2 renovation_basement_underpinned', 'o13 reno_basement_finish_m2 renovation_basement_finish',
    ]);
    expect(unwritten(pageBindings(), storedRowsWithEntryOf(k)).findings).toEqual([]);
  });
  it('(e1) (e2) (e3) task-138 planted: the exemption needs the size.value binding, the reason_text rule and a renovation type', () => {
    const rows = storedRowsWithEntryOf(k);
    const noSize = pageBindings().filter((b) => b.key !== 'o7.size.value');
    expect(unwritten(noSize, rows).findings.filter((x) => x.startsWith('o7 '))).toEqual(['o7 permitted renovation_addition']);
    const numberRule = pageBindings().map((b) => (b.section === 'o7' && b.rule === 'reason_text' ? { ...b, rule: 'area_m2' } : b));
    expect(unwritten(numberRule, rows).findings).toEqual(['o7 permitted renovation_addition']);
    const noO1 = rows.filter((r) => !(r.building_type === 'detached_house' && r.field_id === 'permitted'));
    expect(unwritten(pageBindings(), noO1).findings.filter((x) => x.includes(' permitted ') && x.startsWith('o1 '))).toEqual(['o1 permitted detached_house']);
  });
  it('(b) a copy of the rows without the gfa_max_m2 row of detached_houseplex gives exactly one finding, in o3', () => {
    const rows = storedRowsWithEntryOf(k).filter((r) => !(r.building_type === 'detached_houseplex' && r.field_id === 'gfa_max_m2'));
    expect(unwritten(pageBindings(), rows).findings).toEqual(['o3 gfa_max_m2 detached_houseplex']);
  });
  // task-491 (MF-108; RR-0663, RR-0703 item 3), dated 2026-12-03, prior form: storeys_max of detached_house switched off gave ['o1 storeys_max detached_house',
  // 'o2 storeys_max detached_house']; no section binds storeys_max for detached_house now (o3 binds it on detached_houseplex), Option 2 reads storeys_fit.
  // task-132 (MF-119 C2, dated 2026-12-19; plan section 4): since C1b no section binds storeys_max at all (o3 reads the fitted storeys pair, RR-0663); prior
  // comment clause: "o3 binds it on detached_houseplex".
  it('(c) a copy of the rows whose storeys_fit row of detached_house is switched off gives a finding for o2', () => {
    const rows = storedRowsWithEntryOf(k).map((r) => (r.building_type === 'detached_house' && r.field_id === 'storeys_fit' ? { ...r, status: 'not_evaluated', value: null, reason: 'switched_off:formula:storeys_fit' } : r));
    expect(unwritten(pageBindings(), rows).findings).toEqual(['o2 storeys_fit detached_house']);
  });
  it('(d) a copy of the rows without any detached_houseplex row gives one finding per o3 pair', () => {
    const o3Pairs = new Set(pageBindings().flatMap((b) => (b.section === 'o3' && b.source.kind === 'catalogue' ? [b.source.field_id] : []))).size;
    const rows = storedRowsWithEntryOf(k).filter((r) => r.building_type !== 'detached_houseplex');
    const { findings } = unwritten(pageBindings(), rows);
    expect(o3Pairs).toBeGreaterThanOrEqual(1);
    expect(findings).toHaveLength(o3Pairs);
    expect(findings.every((f) => f.startsWith('o3 ') && f.endsWith(' detached_houseplex'))).toBe(true);
  });
  // task-132 (MF-119 C2, dated 2026-12-19; plan section 4 test (d) "re-pinned with o4 pairs"): the same for Option 4 and the house with a secondary suite.
  it('(d2) a copy of the rows without any house_with_secondary_suite row gives one finding per o4 pair', () => {
    const o4Pairs = new Set(pageBindings().flatMap((b) => (b.section === 'o4' && b.source.kind === 'catalogue' ? [b.source.field_id] : []))).size;
    const rows = storedRowsWithEntryOf(k).filter((r) => r.building_type !== 'house_with_secondary_suite');
    const { findings } = unwritten(pageBindings(), rows);
    expect(o4Pairs).toBeGreaterThanOrEqual(1);
    expect(findings).toHaveLength(o4Pairs);
    expect(findings.every((f) => f.startsWith('o4 ') && f.endsWith(' house_with_secondary_suite'))).toBe(true);
  });
});

// B2 (task-442 T3; fe.05 "every number from McBylaws", 136:46). Every key of the presentation registry's `page` block is scanned (all 90 today),
// so a key no page part names is covered too. A text holding a digit is a finding keyed by its content key, counted in digit runs. The list below
// is fail-closed both ways (the nav-by-route.logic.test.ts form): a finding no entry explains fails, and an entry whose count differs (a stale
// entry: 0) fails; the list only shrinks. Limits: digits only (a number written in words passes); the other registry blocks (status_text,
// display_label, disclosure_texts, trust_label and the rest) are the next round of this card for fe.05: today their digits are notes, ids and
// ruling labels, plus one shown status text (not_evaluated:coa_factor_unfitted:suite) that cites Q-4. No renderer code is scanned (task-367, fe.45).
// Dated note 2026-12-01 (task-484, MF-106; RR-0674 "Option 8 name: Houseplex (6 Units)", RR-0676 "1 belongs to the decision above"): the operator
// ruled the Option 8 title, so the list gains one entry of a new kind ruled_name (option.o8.title, 1 run); no exception entry; otherwise it only shrinks.
// Dated note 2026-12-01 (task-484, MF-106; RR-0661 Q4 "Fixed"; round 1 fix G10-1): the list also gained the eight fixed position labels "Option N"
// (option.o1.label .. option.o8.label, 1 run each), a kind position; no exception entry.
// Dated note 2026-12-10 (task-485, MF-130; RR-1018 item 3, RR-1004; departure ruling, grounder Sonnet-Depart-G485, and the orchestrator decision adding this
// file to the card's Files line, basis RR-0570): the list gains eight entries of kind position, the option number badge texts "1" to "8"
// (option.o1.number .. option.o8.number, 1 run each); still no exception entry.
interface DigitText { key: string; count: number; kind: 'legal' | 'input_hint' | 'position' | 'ruled_name' | 'exception'; why: string }
const DIGIT_TEXTS: DigitText[] = [
  { key: 'legal.line', count: 1, kind: 'legal', why: 'legal copy is a content field (fe.18, 136:85)' },
  { key: 'sheet.width_placeholder', count: 1, kind: 'input_hint', why: 'an example hint of the lot-size entry box; it shows no value of the lot and is help text, a content field by fe.18 (136:85)' },
  { key: 'sheet.depth_placeholder', count: 1, kind: 'input_hint', why: 'an example hint of the lot-size entry box; it shows no value of the lot and is help text, a content field by fe.18 (136:85)' },
  // Dated note 2026-12-21 (task-556, MF-144 C2; PLAN-556-v5 section 3.6, the mock's footprint box): the list gains the footprint box hint "1,020" of the
  // house details form, kind input_hint as the two sheet hints above (2 digit runs: 1 and 020); still no exception entry.
  { key: 'house.footprint_placeholder', count: 2, kind: 'input_hint', why: 'task-556: an example hint of the house details footprint box (the mock text 1,020); it shows no value of the lot and is help text, a content field by fe.18 (136:85)' },
  { key: 'option.o1.label', count: 1, kind: 'position', why: 'task-484: the fixed position label "Option 1" (RR-0661 Q4 "Fixed"); an ordinal, not a value of the lot' },
  { key: 'option.o2.label', count: 1, kind: 'position', why: 'task-484: the fixed position label "Option 2" (RR-0661 Q4 "Fixed"); an ordinal, not a value of the lot' },
  { key: 'option.o3.label', count: 1, kind: 'position', why: 'task-484: the fixed position label "Option 3" (RR-0661 Q4 "Fixed"); an ordinal, not a value of the lot' },
  { key: 'option.o4.label', count: 1, kind: 'position', why: 'task-484: the fixed position label "Option 4" (RR-0661 Q4 "Fixed"); an ordinal, not a value of the lot' },
  { key: 'option.o5.label', count: 1, kind: 'position', why: 'task-484: the fixed position label "Option 5" (RR-0661 Q4 "Fixed"); an ordinal, not a value of the lot' },
  { key: 'option.o6.label', count: 1, kind: 'position', why: 'task-484: the fixed position label "Option 6" (RR-0661 Q4 "Fixed"); an ordinal, not a value of the lot' },
  // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 rows 30 and 47; acceptance 4): the option.o7.label and option.o7.number texts are removed (no renovation option carries a number; the list only shrinks); prior entry: { key: 'option.o7.label', count: 1, kind: 'position', why: '...
  { key: 'option.o8.label', count: 1, kind: 'position', why: 'task-484: the fixed position label "Option 8" (RR-0661 Q4 "Fixed"); an ordinal, not a value of the lot' },
  // Dated note 2026-12-11 (task-520, MF-125 round 1; grounder Sonnet-Out-G520R1 follow-up ruling on departure 16 (A), route (i)): the list gains the by-law
  // label "Roof slope above the 2nd storey" as draft v4 candidate 5 :1821 draws it, a kind position (an ordinal of the storey, not a value of the lot).
  { key: 'bylaw.target.roof_slope_max', count: 1, kind: 'position', why: 'task-520: the c5 label Roof slope above the 2nd storey (RR-0796 "the build is of the actual mock", RR-1070 c5 the one approved edition, RR-0839 no question the protocol answers); 2nd is an ordinal of the storey, not a value of the lot' },
  { key: 'option.o1.number', count: 1, kind: 'position', why: 'task-485: the option number badge text 1 (RR-1018 item 3, RR-1004); the visible form of the fixed position label; an ordinal, not a value of the lot' },
  { key: 'option.o2.number', count: 1, kind: 'position', why: 'task-485: the option number badge text 2 (RR-1018 item 3, RR-1004); the visible form of the fixed position label; an ordinal, not a value of the lot' },
  { key: 'option.o3.number', count: 1, kind: 'position', why: 'task-485: the option number badge text 3 (RR-1018 item 3, RR-1004); the visible form of the fixed position label; an ordinal, not a value of the lot' },
  { key: 'option.o4.number', count: 1, kind: 'position', why: 'task-485: the option number badge text 4 (RR-1018 item 3, RR-1004); the visible form of the fixed position label; an ordinal, not a value of the lot' },
  { key: 'option.o5.number', count: 1, kind: 'position', why: 'task-485: the option number badge text 5 (RR-1018 item 3, RR-1004); the visible form of the fixed position label; an ordinal, not a value of the lot' },
  { key: 'option.o6.number', count: 1, kind: 'position', why: 'task-485: the option number badge text 6 (RR-1018 item 3, RR-1004); the visible form of the fixed position label; an ordinal, not a value of the lot' },
  // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 rows 30 and 47; acceptance 4): the option.o7.label and option.o7.number texts are removed (no renovation option carries a number; the list only shrinks); prior entry: { key: 'option.o7.number', count: 1, kind: 'position', why: ...
  { key: 'option.o8.number', count: 1, kind: 'position', why: 'task-485: the option number badge text 8 (RR-1018 item 3, RR-1004); the visible form of the fixed position label; an ordinal, not a value of the lot' },
  { key: 'option.o8.title', count: 1, kind: 'ruled_name', why: 'task-484: the operator-ruled name "Houseplex (6 Units)" (RR-0674; kind ruled_name by RR-0676); a fixed title, not a value of the lot' },
  // Dated note 2026-12-18 (task-132, MF-119 C1b; RR-1181, RR-1107, RR-1192 item 1): the list gains the three Option 3 titles (plain, flat, pitched), kind
  // ruled_name, 2 digit runs each (the 2 and the 4 of the unit range); still no exception entry.
  { key: 'option.o3.title', count: 2, kind: 'ruled_name', why: "task-132: the operator-ruled name Houseplex · 2–4 Units (RR-1181 \"I like the Mock wording for the examples above\", RR-1107 \"Option3 Houseplex (2-4 Units)\"), from the frozen v19 labels file labels-app-changes.json (sha256 f8c0767e9e5e9e2a); the unit range 2 to 4 is a fixed part of the name, not a value of the lot" },
  { key: 'option.o3.title_flat', count: 2, kind: 'ruled_name', why: "task-132: the operator-ruled name Houseplex · 2–4 Units (RR-1181 \"I like the Mock wording for the examples above\", RR-1107 \"Option3 Houseplex (2-4 Units)\"), from the frozen v19 labels file labels-app-changes.json (sha256 f8c0767e9e5e9e2a); the unit range 2 to 4 is a fixed part of the name, not a value of the lot; with the roof word of the flat arm (RR-1170 (1a))" },
  { key: 'option.o3.title_pitched', count: 2, kind: 'ruled_name', why: "task-132: the operator-ruled name Houseplex · 2–4 Units (RR-1181 \"I like the Mock wording for the examples above\", RR-1107 \"Option3 Houseplex (2-4 Units)\"), from the frozen v19 labels file labels-app-changes.json (sha256 f8c0767e9e5e9e2a); the unit range 2 to 4 is a fixed part of the name, not a value of the lot; with the roof word of the pitched arm (RR-1170 (1a))" },
];
/** Every problem of a `page` text block against the list: an unexplained digit text, or an entry whose count does not match (stale = 0). */
const digitAudit = (texts: Record<string, string>, list: DigitText[]): { problems: string[]; scanned: number } => {
  const found = new Map<string, number>();
  for (const [key, text] of Object.entries(texts)) {
    const runs = String(text).match(/\d+/g)?.length ?? 0;
    if (runs > 0) found.set(key, runs);
  }
  const problems: string[] = [];
  for (const [key, runs] of found) if (!list.some((e) => e.key === key)) problems.push(`unexplained: ${key} (${runs} digit run${runs === 1 ? '' : 's'})`);
  for (const e of list) if ((found.get(e.key) ?? 0) !== e.count) problems.push(`stale: ${e.key} (listed ${e.count}, found ${found.get(e.key) ?? 0})`);
  return { problems, scanned: Object.keys(texts).length };
};
const PAGE_TEXT = readJson('scripts/surfaces/_schema/report-presentation.json').page as Record<string, string>;

describe('B2: no number reaches the page through a content text, except the listed entries (fe.05)', () => {
  it('(a) every digit text is explained by an entry, every entry matches exactly its count, and every key of `page` is scanned', () => {
    const texts = { ...PAGE_TEXT };
    const { problems, scanned } = digitAudit(texts, DIGIT_TEXTS);
    expect(problems).toEqual([]);
    expect(scanned).toBe(Object.keys(PAGE_TEXT).length);
    expect(scanned).toBeGreaterThanOrEqual(90);
  });
  it('(b) a page-text copy with "5 m" added to row.unit_size_basis fails, naming that key; a stale entry fails too', () => {
    const planted = { ...PAGE_TEXT, 'row.unit_size_basis': `${PAGE_TEXT['row.unit_size_basis']} 5 m` };
    expect(digitAudit(planted, DIGIT_TEXTS).problems).toEqual(['unexplained: row.unit_size_basis (1 digit run)']);
    const stale: DigitText = { key: 'row.unit_size_basis', count: 1, kind: 'legal', why: 'planted stale entry' };
    expect(digitAudit(PAGE_TEXT, [...DIGIT_TEXTS, stale]).problems).toEqual(['stale: row.unit_size_basis (listed 1, found 0)']);
    // task-485 (dated 2026-12-10): a badge number with its entry removed fails by name
    expect(digitAudit(PAGE_TEXT, DIGIT_TEXTS.filter((e) => e.key !== 'option.o1.number')).problems).toEqual(['unexplained: option.o1.number (1 digit run)']);
  });
  // task-484 (MF-106), dated 2026-12-01: + the eight fixed position labels "Option N" (kind position, RR-0661 Q4 "Fixed"); still no exception.
  // task-485 (MF-130), dated 2026-12-10: + the eight option number badge texts (kind position); still no exception.
  // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 47): seven position labels and seven badge numbers (o7 has neither); prior title '(c) the list holds exactly the three entries, the eight position labels, the eight badge numbers and the four ruled names, ...' and prior lists 1 to 8.
  it('(c) the list holds exactly the three entries, the seven position labels, the seven badge numbers and the four ruled names, none of kind exception, each with a why (the list only shrinks)', () => {
    expect(DIGIT_TEXTS.map((e) => e.key)).toEqual(['legal.line', 'sheet.width_placeholder', 'sheet.depth_placeholder', 'house.footprint_placeholder', ...[1, 2, 3, 4, 5, 6, 8].map((n) => `option.o${n}.label`), 'bylaw.target.roof_slope_max', ...[1, 2, 3, 4, 5, 6, 8].map((n) => `option.o${n}.number`), 'option.o8.title', 'option.o3.title', 'option.o3.title_flat', 'option.o3.title_pitched']); // task-520 round 1 (dated 2026-12-11): + bylaw.target.roof_slope_max; task-132 C1b (dated 2026-12-18): + the three Option 3 titles, prior list without them; task-556 C2 (dated 2026-12-21): + house.footprint_placeholder (an input hint, the fourth entry), prior list without it
    expect(DIGIT_TEXTS.filter((e) => e.kind === 'exception')).toEqual([]);
    for (const e of DIGIT_TEXTS) expect(e.why.length, e.key).toBeGreaterThan(20);
  });
});

describe('the current seed hashes equal the step\'s own (twin parity)', () => {
  it('catalogue and switchboard', () => {
    const cat = req(path.join(ROOT, 'scripts/lib/compute/maxbld/catalogue.js')) as Json;
    const theirs = cat.seedShas(SEEDS);
    expect(CURRENT_SEED_SHAS).toEqual({ catalogue_sha: theirs.catalogue_sha, switchboard_sha: theirs.switchboard_sha });
  });
  // ST.P1 (task-265, plan R7): the record's two other current stamp parts are twins of the core's own hashes.
  it('ST.P1: the building-types sha twin equals the catalogue seedShas building_types_sha over the committed seed', () => {
    const cat = req(path.join(ROOT, 'scripts/lib/compute/maxbld/catalogue.js')) as Json;
    const bt = req(path.join(ROOT, 'scripts/seeds/bylaw/building-types.json')) as Json;
    expect(CURRENT_BUILDING_TYPES_SHA).toBe(cat.seedShas({ buildingTypes: bt }).building_types_sha);
  });
  it('ST.P1: the settings-sha twin equals the core\'s hex (lookupsFor over the same validated config), and moves when one setting moves', async () => {
    const core = req(path.join(ROOT, 'scripts/lib/compute/compute-maxbld-scenarios.js')) as Json;
    const lv = req(path.join(ROOT, 'scripts/seeds/logic_variables.json')) as Record<string, { default: unknown }>;
    const desc = req(path.join(ROOT, 'scripts/compute-maxbld-scenarios.descriptor.json')) as { config: { logic_variables: Array<{ name: string }> } };
    const config: Json = {};
    for (const d of desc.config.logic_variables) config[d.name] = lv[d.name]?.default;
    const theirs = core.lookupsFor({ bylaw_resolution_units: [], bylaw_resolution_texts: [] }, config).settings_sha as string;
    expect(theirs).toMatch(/^[0-9a-f]{64}$/);
    expect(await settingsShaOf(config)).toBe(theirs);
    const catalogue = req(path.join(ROOT, 'scripts/seeds/bylaw/layer3-catalogue.json')) as { settings: Array<{ id: string }> };
    const first = catalogue.settings[0]?.id as string;
    expect(await settingsShaOf({ ...config, [first]: 999 })).not.toBe(theirs);
  });
});

describe('G25: the golden-25 key equals the producer payload wherever the key states a bound Layer 3 value', () => {
  let compared = 0;
  const o1Sent: Record<string, number> = {}; // task-503 T7: how many of the 25 send each bound Option 1 key
  const o3Sent: Record<string, number> = {}; // task-132 C-3: how many of the 25 send each bound Option 3 key
  let c3Population = 0; // task-132 C-3: the cases where the population check compared two headlines
  const o4Sent: Record<string, number> = {}; // task-132 C-4: how many of the 25 send each bound Option 4 key
  for (const k of KEY) {
    it(`case ${k.case}`, () => {
      const { response, lineage } = projectStoredPage({ lot: lotOf(k), stamp: STAMP, rows: storedRowsOf(k), current: CURRENT_SEED_SHAS });
      expect(() => buildPage(response, reportCtx)).not.toThrow();
      expect(lineage.freshness.verdict).toBe('current');
      const v = response.values;
      const expectKey = (key: string, want: string | undefined): void => {
        compared += 1;
        expect(v[key], `${k.case} ${key}`).toBe(want);
      };
      // the detached house (o1 pitched, o2 flat): permitted and units; the gfa headline names its variant.
      // task-491 (MF-108; RR-0663, RR-0703 item 3), dated 2026-12-03: the o1 and o2 storeys and footprint rows no longer read the by-law maximums the key
      // states (storeys_max, footprint_max_m2), so their expectKey calls are retired on purpose; Option 2 reads the stored fitted rows, compared below (G25f)
      // with the step's own rows, and in increment5-fitted-walls.logic.test.ts (the seven oracle lines) and report-page.logic.test.ts (task-491 producer).
      expect(k.permitted.s).toBe('permitted');
      for (const o of ['o1', 'o2']) {
        expect(response.hidden).not.toContain(o);
        expect(response.not_evaluated).not.toContain(o);
        expectKey(`${o}.row.homes`, k.units.s === 'number' ? fmt('int', k.units.v) : undefined);
      }
      // G25f (task-491, plan fold F6): every bound Option 2 fitted key equals its stored row of the step's own compute, formatted by its rule, or is absent
      // when the row is not computed; task-503 (2026-12-06): Option 1's bound keys are compared the same way (prior: Option 1 sent only the front setback
      // actually used). The key file expected.jsonl is the operator's and is not edited.
      const rows = storedRowsOf(k);
      for (const b of pageBindings().filter((x) => (x.section === 'o1' || x.section === 'o2') && x.source.kind === 'catalogue' && /^o[12]\.(row|above|side)\./.test(x.key) && x.key !== `${x.section}.row.max` && x.key !== `${x.section}.row.homes`)) {
        const r = rows.find((x) => x.building_type === 'detached_house' && b.source.kind === 'catalogue' && x.field_id === b.source.field_id);
        const n = r && r.status === 'computed' ? Number(r.value) : null;
        const f = n === null ? null : formatPageRuleLen(b.rule, n);
        expectKey(b.key, f === null ? undefined : f.value);
        if (b.section === 'o1' && typeof v[b.key] === 'string') o1Sent[b.key] = (o1Sent[b.key] ?? 0) + 1;
      }
      // task-503 T7 (MF-113; RR-0777 b), dated 2026-12-06, prior line: the seven Option 1 row keys were expected absent (no pitched fitted row). Option 1 now
      // binds the pitched fitted rows task-495 stores, so the loop above compares them with the step's own rows; their sends are counted below.
      const head = ((k.gfa.flags ?? []) as string[]).find((f) => f.startsWith('headline:'));
      const o = head === 'headline:gfa_flat_m2' ? 'o2' : head === 'headline:gfa_pitched_m2' ? 'o1' : null;
      if (o && k.gfa.s === 'number') {
        expectKey(`${o}.size.value`, fmt('area_sqft', k.gfa.v));
        expectKey(`${o}.size.unit`, 'sq ft');
        expectKey(`${o}.size.m2`, fmt('area_m2', k.gfa.v));
        expectKey(`${o}.row.max`, fmt('area_sqft_m2_paren', k.gfa.v));
      }
      // the detached houseplex (o3): gfa, storeys, units where the key states them
      const hp: Json = k.houseplex ?? {};
      const hpPermitted = lineage.options.o3?.stored_status === 'permitted';
      if (hpPermitted) {
        if (hp.gfa) {
          expectKey('o3.size.value', hp.gfa.s === 'number' ? fmt('area_sqft', hp.gfa.v) : undefined);
          expectKey('o3.row.max', hp.gfa.s === 'number' ? fmt('area_sqft_m2_paren', hp.gfa.v) : undefined);
        }
        // task-132 (MF-119 C1b, dated 2026-12-18; RR-0663): o3.row.storeys no longer reads the by-law maximum the key states (storeys_max); it is the flat arm
        // of the fitted storeys pair, compared below with the step's own rows (C-3), so its expectKey call is retired on purpose. Prior line:
        // if (hp.storeys) expectKey('o3.row.storeys', hp.storeys.s === 'number' ? fmt('int', hp.storeys.v) : undefined);
        if (hp.units) expectKey('o3.row.units', hp.units.s === 'number' ? fmt('int', hp.units.v) : undefined);
      } else {
        expect([...response.hidden, ...response.not_evaluated]).toContain('o3');
      }
      // C-3 (task-132, MF-119 C1b; joined task-210): the houseplex card is bound, served and populated. Every bound Option 3 face and sheet key equals its stored
      // detached_houseplex row of the step's own compute, formatted by its rule, or is absent when the row is not computed or Option 3 is not shown; the
      // population check: the houseplex headline is at least the detached house's when both are permitted and computed (no INV token; INV-5 stays not assessed).
      const o3Shown = lineage.options.o3?.shown_as === 'shown';
      for (const b of pageBindings().filter((x) => x.section === 'o3' && x.source.kind === 'catalogue' && /^o3\.(row|above|side)\./.test(x.key) && !['o3.row.max', 'o3.row.units', 'o3.row.unit_size'].includes(x.key))) {
        const r = rows.find((x) => x.building_type === 'detached_houseplex' && b.source.kind === 'catalogue' && x.field_id === b.source.field_id);
        const n = o3Shown && r && r.status === 'computed' ? Number(r.value) : null;
        const f = n === null ? null : formatPageRuleLen(b.rule, n);
        expectKey(b.key, f === null ? undefined : f.value);
        if (typeof v[b.key] === 'string') o3Sent[b.key] = (o3Sent[b.key] ?? 0) + 1;
      }
      // C-4 (task-132, MF-119 C2; joined task-211): the suite house card is bound, served and populated. Every bound Option 4 face and sheet key, and the
      // Suite Size number, equals its stored house_with_secondary_suite row of the step's own compute, formatted by its rule, or is absent when the row is
      // not computed or Option 4 is not shown.
      const o4Shown = lineage.options.o4?.shown_as === 'shown';
      for (const b of pageBindings().filter((x) => x.section === 'o4' && x.source.kind === 'catalogue' && (/^o4\.(row|above|side)\./.test(x.key) || /^o4\.unit\.value(_pitched)?$/.test(x.key)) && !['o4.row.max', 'o4.row.homes'].includes(x.key))) {
        const r = rows.find((x) => x.building_type === 'house_with_secondary_suite' && b.source.kind === 'catalogue' && x.field_id === b.source.field_id);
        const n = o4Shown && r && r.status === 'computed' ? Number(r.value) : null;
        const f = n === null ? null : formatPageRuleLen(b.rule, n);
        expectKey(b.key, f === null ? undefined : f.value);
        if (typeof v[b.key] === 'string') o4Sent[b.key] = (o4Sent[b.key] ?? 0) + 1;
      }
      // task-132 review#2 (MF-119, dated 2026-12-19): the three Option 4 keys the loop above leaves out (its pattern does not reach o4.size.value; o4.row.max and
      // o4.row.homes were excluded) are compared with the same stored house_with_secondary_suite rows, in the o1, o2 homes and o3 max form; prior: not compared.
      const s4 = (fid: string): number | null => { const r = rows.find((x) => x.building_type === 'house_with_secondary_suite' && x.field_id === fid); return o4Shown && r && r.status === 'computed' ? Number(r.value) : null; };
      const g4 = s4('gfa_max_m2');
      const u4 = s4('units_max');
      expectKey('o4.size.value', g4 === null ? undefined : fmt('area_sqft', g4));
      expectKey('o4.row.max', g4 === null ? undefined : fmt('area_sqft_m2_paren', g4));
      expectKey('o4.row.homes', u4 === null ? undefined : fmt('int', u4));
      for (const key of ['o4.size.value', 'o4.row.max', 'o4.row.homes']) if (typeof v[key] === 'string') o4Sent[key] = (o4Sent[key] ?? 0) + 1;
      const g = (bt: string): number | null => { const r = rows.find((x) => x.building_type === bt && x.field_id === 'gfa_max_m2'); return r && r.status === 'computed' ? Number(r.value) : null; };
      const permittedOf = (bt: string): boolean => rows.some((x) => x.building_type === bt && x.field_id === 'permitted' && x.status === 'permitted');
      if (permittedOf('detached_houseplex') && permittedOf('detached_house') && g('detached_houseplex') !== null && g('detached_house') !== null) {
        expect(g('detached_houseplex')!, `${k.case} C-3 population`).toBeGreaterThanOrEqual(g('detached_house')!);
        c3Population += 1;
      }
      // the lot size from the parcels row
      const lot = Number(lotOf(k).columns.lot_size_sqm);
      expectKey('lot.size', fmt('area_sqft_m2_dot', lot));
      expectKey('sheet.record', fmt('area_sqft_m2_dot', lot));
    });
  }
  // task-491 (MF-108), dated 2026-12-03: four cells per case left (the o1 and o2 storeys and footprint) and the G25f fitted cells joined (eight Option 2 keys
  // and seven Option 1 absences per case in commit 1), so the floor 25 x 10 stands with a wider margin.
  it('compared cells were counted (non-vacuous)', () => {
    expect(compared).toBeGreaterThan(25 * 10);
  });
  // task-503 T7 (MF-113; plan-error-paths#4, regression#5): each of the seven Option 1 size-sheet keys is sent on at least one of the 25 (the step's own rows),
  // so the G25f comparison of the pitched binding is not vacuous.
  // task-132 C-3 (MF-119 C1b; plan-error-paths#2 pile, the non-empty guard): the comparison is not vacuous: some Option 3 key is sent on at least one case
  // and the population check ran on at least one case.
  it('task-132 C-3: Option 3 keys are sent on at least one case and the population check compared at least one case', () => {
    expect(Object.keys(o3Sent).length).toBeGreaterThan(0);
    expect(c3Population).toBeGreaterThan(0);
  });
  // task-132 C-4 (MF-119 C2; plan-error-paths#2): the Option 4 comparison is not vacuous: some Option 4 key is sent on at least one case.
  it('task-132 C-4: Option 4 keys are sent on at least one case', () => {
    expect(Object.keys(o4Sent).length).toBeGreaterThan(0);
    // task-132 review#2 (dated 2026-12-19): the three added compares are not vacuous either.
    for (const key of ['o4.size.value', 'o4.row.max', 'o4.row.homes']) expect(o4Sent[key] ?? 0, key).toBeGreaterThan(0);
  });
  it('task-503: every Option 1 size-sheet key bound to a pitched fitted row is sent on at least one case', () => {
    for (const key of ['storeys', 'wall_storeys', 'height', 'footprint', 'rear', 'depth', 'main_wall']) expect(o1Sent[`o1.row.${key}`] ?? 0, key).toBeGreaterThan(0);
  });
});

describe('INV: cross-field invariants of the stored values on the 25 (fold 7)', () => {
  for (const k of KEY) {
    it(`case ${k.case}`, () => {
      const rows = storedRowsOf(k);
      const n = (bt: string, f: string): number | null => {
        const r = rows.find((x) => x.building_type === bt && x.field_id === f);
        return r && r.status === 'computed' ? Number(r.value) : null;
      };
      const lot = Number(lotOf(k).columns.lot_size_sqm);
      for (const bt of ['detached_house', 'detached_houseplex']) {
        const fp = n(bt, 'footprint_max_m2');
        if (fp !== null) expect(fp, `${k.case} ${bt} footprint <= lot`).toBeLessThanOrEqual(lot);
        const um = n(bt, 'units_max');
        if (um !== null) expect(um, `${k.case} ${bt} units_max >= 1`).toBeGreaterThanOrEqual(1);
      }
      const uc = n('detached_houseplex', 'unit_count');
      const um = n('detached_houseplex', 'units_max');
      const ua = n('detached_houseplex', 'unit_area_m2');
      const gm = n('detached_houseplex', 'gfa_max_m2');
      const fh = n('detached_houseplex', 'footprint_max_m2');
      if (uc !== null && um !== null) expect(uc, `${k.case} unit_count <= units_max`).toBeLessThanOrEqual(um);
      // The catalogue row unit_area_m2 (layer3-catalogue.json, M-496) counts the basement: (1 - circulation) x (gfa_max + footprint) / unit_count.
      // So the ruled bound is gfa_max + footprint, not gfa_max alone (the plan fold 7 / reality F-6 wording; measured: 24 of 25 exceed gfa_max alone).
      if (uc !== null && ua !== null && gm !== null && fh !== null) expect(uc * ua, `${k.case} unit_count x unit_area <= gfa_max + footprint`).toBeLessThanOrEqual(gm + fh + 0.01);
    });
  }
});

describe('L4 and ST: the payload contract and the option states', () => {
  // task-138 (MF-141 C2, dated 2026-12-20; plan 3.3 RULING 1, RR-1228, the same cause as plan section 5 row 49; route ruling Sonnet-Route-138-C2): a renovation option with no stored row of its own size field is hidden (no reason), so the not_evaluated lists are the non-renovation options and
  // the hidden lists carry the six; the lists are built from the table.
  const RENO_IDS = pageOptions().filter((o) => RENO_TYPES.includes(o.building_type)).map((o) => o.id);
  const NEW_BUILD = pageOptions().filter((o) => !RENO_TYPES.includes(o.building_type)).map((o) => o.id);
  it('task-138: the renovation options of the table are o7 and o9 to o13', () => {
    expect(RENO_IDS).toEqual(['o7', 'o9', 'o10', 'o11', 'o12', 'o13']);
  });
  const k = KEY[0] as Json;
  const base = (): StoredRow[] => storedRowsOf(k);
  const run = (rows: StoredRow[] | null, stamp: LotStamp | null = STAMP) => projectStoredPage({ lot: lotOf(k), stamp, rows, current: CURRENT_SEED_SHAS });
  const withPermitted = (bt: string, status: string): StoredRow[] => base().map((r) => (r.building_type === bt && r.field_id === 'permitted' ? { ...r, status } : r));
  const optionKeys = (o: string, values: Record<string, string>): string[] => Object.keys(values).filter((x) => x.startsWith(`${o}.`));

  it('never sends synthetic; only page keys; only the page response keys; buildPage passes', () => {
    for (const rows of [base(), [], null]) {
      const { response } = run(rows);
      // task-557 (MF-145 C2, dated 2026-12-23; PLAN-557-v2 section 12 row 36): + counts, the chip counts projectStoredPage always sends.
      // Prior pin: ['flags', 'hidden', 'not_evaluated', 'page', 'values'] (task-484: + the Most space flags).
      expect(Object.keys(response).sort()).toEqual(['counts', 'flags', 'hidden', 'not_evaluated', 'page', 'values']);
      // task-556 (MF-144, dated 2026-12-21; PLAN-556-v5 section 5 TC2): the admin preview passes no house input, so both house flags are false and no house key is sent.
      expect([response.flags.house_details_open, response.flags.house_details_entered]).toEqual([false, false]);
      expect('synthetic' in response).toBe(false);
      for (const key of Object.keys(response.values)) expect(PAGE_KEYS.has(key), key).toBe(true);
      expect(() => buildPage(response, reportCtx)).not.toThrow();
    }
  });
  it('the table absent: every option not evaluated, only the lot size sent, verdict not stored', () => {
    const { response, lineage } = run(null);
    // task-138 (MF-141 C2, dated 2026-12-20; plan 3.3 RULING 1, RR-1228, the same cause as plan section 5 row 49; route ruling Sonnet-Route-138-C2): prior pins not_evaluated = every pageOptions() id, hidden [].
    expect(response.not_evaluated).toEqual(NEW_BUILD);
    expect(response.hidden).toEqual([...RENO_IDS, 'o5', 'o6', 'o8']); // task-560 (MF-148 C3, dated 2026-12-22; RR-1270 item 4, RR-1301): o5, o6 and o8 are outside ready and hidden at every read; prior pin RENO_IDS
    // named re-pin (MB-94 (c), Spec 126 11a.3 dated note 2026-11-12 R-2): was ['lot.size', 'sheet.record']; each option now also sends its reason sentence (See details), "Not yet evaluated"
    // task-132 (MF-119 C2, dated 2026-12-19; regression#8, re-pinned by name): Option 4 now carries its size sheet notes, so it sends its reason sentence too; prior: o1 to o3.
    expect(Object.keys(response.values).sort()).toEqual(['lot.size', 'o1.panel.reason', 'o2.panel.reason', 'o3.panel.reason', 'o4.panel.reason', 'sheet.record']);
    expect(lineage.freshness).toMatchObject({ verdict: 'not_stored', not_stored_reason: 'table_absent' });
  });
  // MB-94 (c) RED FIRST, Spec 126 11a.3 dated note 2026-11-12 (R-2 literal): the reason is the state of EVERY option on a lot that has no stored Layer 3 rows,
  // whatever its stamp or gate (the staged tree also required a stamp and no gate: recut, task-121); a lot WITH rows is unchanged.
  describe('R-2 not_in_engine_population on every no-row lot', () => {
    const SENTENCE = 'Not yet evaluated';
    // task-132 (MF-119 C2, dated 2026-12-19): + o4.panel.reason (Option 4 carries the size sheet notes); prior: o1 to o3.
    const reasonKeys = ['o1.panel.reason', 'o2.panel.reason', 'o3.panel.reason', 'o4.panel.reason'];
    const noRowLots: Array<[string, StoredRow[] | null, LotStamp | null]> = [
      ['table absent', null, STAMP],
      ['no rows', [], STAMP],
      ['unstamped lot, table absent', null, null],
      ['unstamped lot, no rows', [], null],
      ['gated lot, no rows', [], { ...STAMP, lot_gate: 'G-TEST' } as LotStamp],
      ['gated lot, table absent', null, { ...STAMP, lot_gate: 'G-TEST' } as LotStamp],
    ];
    it.each(noRowLots)('%s: every option carries the reason and its sentence; no number is sent', (_n, rows, stamp) => {
      const { response, lineage } = run(rows, stamp);
      // task-138 (MF-141 C2, dated 2026-12-20; plan 3.3 RULING 1, RR-1228, the same cause as plan section 5 row 49; route ruling Sonnet-Route-138-C2): prior pins not_evaluated = every pageOptions() id, each with the reason; the six are hidden with no reason.
      expect(response.not_evaluated).toEqual(NEW_BUILD);
      for (const o of NEW_BUILD) expect(lineage.options[o]).toMatchObject({ shown_as: 'not_evaluated', reason: 'not_in_engine_population' });
      for (const o of RENO_IDS) expect(lineage.options[o]).toMatchObject({ shown_as: 'hidden', reason: null });
      for (const key of reasonKeys) expect(response.values[key]).toBe(SENTENCE);
      expect(Object.keys(response.values).filter((x) => !reasonKeys.includes(x)).sort()).toEqual(['lot.size', 'sheet.record']);
      expect(() => buildPage(response, reportCtx)).not.toThrow();
    });
    it('a gated no-row lot keeps its gate verdict; the reason refines it, never replaces it', () => {
      expect(run([], { ...STAMP, lot_gate: 'G-TEST' } as LotStamp).lineage.freshness).toMatchObject({ verdict: 'gated', gate: 'G-TEST' });
      expect(run(null, null).lineage.freshness).toMatchObject({ verdict: 'not_stored', not_stored_reason: 'no_layer2_stamp' });
    });
    it('a lot with rows is never labelled by the producer: a stored not_evaluated option has reason null here (its own reason stays in fields)', () => {
      const { response, lineage } = run(withPermitted('detached_house', 'not_evaluated'));
      for (const o of pageOptions()) expect(lineage.options[o.id]?.reason).toBeNull();
      for (const key of reasonKeys) expect(response.values[key]).not.toBe(SENTENCE);
    });
    // task-554 (MF-142 C2, dated 2026-12-20; PLAN-554-v4 section 3.11, TA10 twin of the case above): the No Back fits arm is the one place a stored row's own word
    // enters options.reason, and only for a renovation option the existing lines show; a no-Back word stored on a new-build option's row leaves its reason null.
    it('task-554: a stored back_below_min_depth word on a new-build row leaves every new-build reason null (the arm is renovation only)', () => {
      const rows = base().map((r) => (r.building_type === 'detached_house' && r.field_id === 'height_fit_pitched_m' ? { ...r, status: 'not_applicable', value: null, reason: 'back_below_min_depth' } : r));
      const { lineage } = run(rows);
      for (const o of NEW_BUILD) expect([o, lineage.options[o]?.reason]).toEqual([o, null]);
    });
    it('a lot with rows keeps its values: the reason keys are absent for the permitted options', () => {
      const { response } = run(base());
      for (const key of reasonKeys) expect(response.values[key]).toBeUndefined();
    });
  });
  it('no rows for the lot, or no Layer 2 stamp: not stored', () => {
    expect(run([]).lineage.freshness).toMatchObject({ verdict: 'not_stored', not_stored_reason: 'no_rows' });
    expect(run(base(), null).lineage.freshness).toMatchObject({ verdict: 'not_stored', not_stored_reason: 'no_layer2_stamp' });
    expect(run(null, null).lineage.freshness).toMatchObject({ verdict: 'not_stored', not_stored_reason: 'no_layer2_stamp' });
  });
  it('a hidden status hides the card and sends none of its numbers', () => {
    for (const status of ['not_permitted', 'not_applicable', 'not_buildable']) {
      const { response } = run(withPermitted('detached_houseplex', status));
      expect(response.hidden).toEqual(['o3', ...RENO_IDS, 'o5', 'o6', 'o8']); // task-560 (MF-148 C3, dated 2026-12-22; RR-1270 item 4, RR-1301): o5, o6 and o8 are outside ready and hidden at every read; prior pin ['o3', ...RENO_IDS].  task-138 (MF-141 C2, dated 2026-12-20; plan 3.3 RULING 1, RR-1228, the same cause as plan section 5 row 49; route ruling Sonnet-Route-138-C2): prior pin ['o3']
      expect(optionKeys('o3', response.values)).toEqual([]);
      expect(() => buildPage(response, reportCtx)).not.toThrow();
    }
  });
  it('not_evaluated, not_modelled (D-4 a) and an unknown status show the card as not evaluated, with no numbers', () => {
    for (const status of ['not_evaluated', 'not_modelled', 'zzz_unknown']) {
      const { response, lineage } = run(withPermitted('detached_house', status));
      expect(response.not_evaluated).toEqual(['o1', 'o2']);
      expect(optionKeys('o1', response.values)).toEqual([]);
      expect(lineage.options.o1).toMatchObject({ stored_status: status, shown_as: 'not_evaluated' });
    }
  });
  it('a gated lot: every option not evaluated, the gate printed, the lot size still sent', () => {
    const { response, lineage } = run(base(), { ...STAMP, lot_gate: 'exception_not_authored' });
    expect(response.not_evaluated).toEqual(['o1', 'o2', 'o3', 'o4']); // task-484: + o4 (house_with_secondary_suite has no stored row here)
    expect(Object.keys(response.values).sort()).toEqual(['lot.size', 'sheet.record']);
    expect(lineage.freshness).toMatchObject({ verdict: 'gated', gate: 'exception_not_authored' });
  });
  // task-491 (MF-108; RR-0663), dated 2026-12-03, prior form: storeys_max made unlimited and key o1.row.storeys; Option 2 Storeys reads storeys_fit now.
  it('a non-computed value or an unparsable number is left out (the null dash), its true status kept in the lineage', () => {
    const rows = base().map((r) => (r.building_type === 'detached_house' && r.field_id === 'storeys_fit' ? { ...r, status: 'unlimited', value: null } : r.building_type === 'detached_house' && r.field_id === 'units_max' ? { ...r, value: 'abc' } : r));
    const { response, lineage } = run(rows);
    expect(response.values['o2.row.storeys']).toBeUndefined();
    expect(response.values['o1.row.homes']).toBeUndefined();
    expect(lineage.fields.find((f) => f.building_type === 'detached_house' && f.field_id === 'storeys_fit')?.status).toBe('unlimited');
  });
  it('freshness: Layer 2 moved, catalogue or switchboard changed -> out of date, naming each and what is lost', () => {
    const { lineage } = projectStoredPage({ lot: lotOf(k), stamp: { ...STAMP, table_version: 'newer' }, rows: base(), current: { catalogue_sha: 'x', switchboard_sha: CURRENT_SEED_SHAS.switchboard_sha } });
    expect(lineage.freshness.verdict).toBe('out_of_date');
    expect(lineage.freshness.moved).toEqual(['layer2', 'catalogue']);
    expect(lineage.freshness.lost.join(' ')).toMatch(/increment 4, the disclosure words and the suite rows/);
  });
  it('a type the v21 page has no card for (the suite, D-5 a) is listed, not shown', () => {
    const suite = base().filter((r) => r.building_type === 'detached_house').map((r) => ({ ...r, building_type: 'garden_suite' })); // task-484: Option 4 now draws house_with_secondary_suite
    const { response, lineage } = run([...base(), ...suite]);
    expect(lineage.unbound_types).toEqual(['garden_suite']);
    expect(lineage.fields.some((f) => f.building_type === 'garden_suite')).toBe(true);
    expect(() => buildPage(response, reportCtx)).not.toThrow();
  });
  it('the implausible lot-size flag (under 50 or over 5,000 m², D-7 a)', () => {
    const at = (m: number) => projectStoredPage({ lot: { ...lotOf(k), columns: { lot_size_sqm: String(m) } }, stamp: STAMP, rows: null, current: CURRENT_SEED_SHAS }).lineage.lot_size_implausible;
    expect([at(49.9), at(50), at(395.6), at(5000), at(5000.1)]).toEqual([true, false, false, false, true]);
  });
});

// ---- the DB side, on a scripted fake handle (no database) ----
type Call = { sql: string; values?: unknown[] | undefined };
const fakeDb = (answers: Array<(c: Call) => unknown>) => {
  const calls: Call[] = [];
  const db: Queryable = {
    query: (async (sql: string, values?: unknown[]) => {
      const c = { sql, values };
      calls.push(c);
      const a = answers[calls.length - 1];
      if (!a) throw new Error(`unexpected query ${calls.length}: ${sql}`);
      const out = a(c);
      if (out instanceof Error) throw out;
      return { rows: out as unknown[] };
    }) as Queryable['query'],
  };
  return { db, calls };
};
const ON = () => [{ variable_value: '1' }];
const k0 = KEY[0] as Json;
const P0 = PARCELS.find((x) => Number(x.id) === Number(k0.parcel_id)) as Json;

describe('L3 and L6: the switch and the id gate read no lot data when they refuse', () => {
  beforeEach(() => vi.clearAllMocks());
  it('an invalid id reads nothing at all', async () => {
    for (const bad of [undefined, '', '   ', 'x'.repeat(33), 42, ['1']]) {
      const { db, calls } = fakeDb([]);
      expect(await storedPageResponse(db, bad)).toEqual({ outcome: 'invalid_id' });
      expect(calls).toEqual([]);
    }
  });
  it('the switch is on only for the exact value 1; off, missing, garbage or an error read no lot data', async () => {
    const offs: Array<() => unknown> = [() => [{ variable_value: '0' }], () => [], () => [{ variable_value: null }], () => [{ variable_value: '2' }], () => [{ variable_value: '0.999' }], () => new Error('db down')];
    for (const answer of offs) {
      const { db, calls } = fakeDb([answer]);
      expect(await storedPageResponse(db, '5253282')).toEqual({ outcome: 'off' });
      expect(calls).toHaveLength(1);
      expect(calls[0]?.sql).toMatch(/FROM logic_variables WHERE variable_key = \$1/);
      expect(calls[0]?.values).toEqual([PREVIEW_SWITCH_KEY]);
    }
    expect(vi.mocked(logError)).toHaveBeenCalledTimes(1);
    expect(await readPreviewSwitch(fakeDb([() => [{ variable_value: 1 }]]).db)).toBe(true);
  });
  it('switch on: resolves parcel_id -> parcels.id once, reads stamp and rows by the integer id; the table absent refuses cleanly', async () => {
    const { db, calls } = fakeDb([
      ON,
      () => [{ id: P0.id, parcel_id: P0.parcel_id, zoning_zn_string: P0.zoning_zn_string, address: '1 Test St', lot_size_sqm: String(P0.lot_size_sqm) }],
      () => [{ lot_gate: null, table_version: 'v', evaluator_version: 'e' }],
      () => [{ present: false }],
      () => [{ today: '2026-12-04', centroid_lat: 43.7, centroid_lng: -79.4, settings: [] }],
      () => [],
    ]);
    const out = await storedPageResponse(db, ` ${P0.parcel_id} `, { uid: 'u1' });
    expect(out.outcome).toBe('ok');
    // task-506 (MF-110 stage 2), dated 2026-12-04, prior pin: expect(calls).toHaveLength(4). The preview then reads the neighbours on the same handle
    // (REACH_SQL by the integer id; no settings stored, so no NEIGHBOURS_SQL) and the lineage names why the answer is Not yet available.
    // task-520 (MF-125 C1), dated 2026-12-11, prior pin: expect(calls).toHaveLength(5). The preview then reads the lot's stored by-law results on the same
    // handle (BYLAW_RESULTS_SQL by the integer id; none stored here, so Sides shows the dash).
    expect(calls).toHaveLength(6);
    expect(calls[5]?.sql).toMatch(/FROM bylaw_resolution_results/);
    expect(calls[5]?.values?.[0]).toEqual(Number(P0.id));
    expect(calls[4]?.sql).toMatch(/AS centroid_lat/);
    expect(calls[4]?.values?.[0]).toEqual(Number(P0.id));
    if (out.outcome === 'ok') expect(out.lineage.neighbours.status).toBe('bad');
    if (out.outcome === 'ok') expect(out.lineage.neighbours.bad).toContain('nearby_coa_reach_m_detached:missing');
    expect(calls[1]?.values).toEqual([String(P0.parcel_id)]);
    expect(calls[1]?.sql).toMatch(/FROM parcels WHERE parcel_id = \$1/);
    expect(calls[2]?.values).toEqual([Number(P0.id)]);
    expect(calls[2]?.sql).toMatch(/FROM bylaw_resolution_lot_stamps WHERE parcel_id = \$1/);
    expect(calls[3]?.sql).toMatch(/to_regclass\('public\.parcel_maxbld_scenarios'\)/);
    if (out.outcome !== 'ok') throw new Error('not ok');
    expect(out.lineage.freshness.verdict).toBe('not_stored');
    expect(out.response.not_evaluated).toEqual(['o1', 'o2', 'o3', 'o4']); // task-484: + o4 (house_with_secondary_suite has no stored row here)
    expect(vi.mocked(logInfo)).toHaveBeenCalledWith('[admin/report-preview]', 'maxbld_internal_preview_view', expect.objectContaining({ uid: 'u1', outcome: 'ok', parcelId: String(P0.parcel_id) }));
  });
  it('switch on with stored rows: the rows are read by parcels.id and projected', async () => {
    const rows = storedRowsOf(k0);
    const { db, calls } = fakeDb([
      ON,
      () => [{ id: P0.id, parcel_id: P0.parcel_id, zoning_zn_string: P0.zoning_zn_string, address: null, lot_size_sqm: String(P0.lot_size_sqm) }],
      () => [STAMP],
      () => [{ present: true }],
      () => rows,
    ]);
    const out = await storedPageResponse(db, String(P0.parcel_id));
    expect(calls[4]?.values).toEqual([Number(P0.id)]);
    expect(calls[4]?.sql).toMatch(/FROM parcel_maxbld_scenarios WHERE parcel_id = \$1/);
    if (out.outcome !== 'ok') throw new Error('not ok');
    expect(out.lineage.freshness.verdict).toBe('current');
    // task-491 (MF-108; RR-0663), dated 2026-12-03, prior: o1.row.storeys equal to the key's storeys_max; Option 2 Storeys reads the stored storeys_fit row.
    const fit = rows.find((r) => r.building_type === 'detached_house' && r.field_id === 'storeys_fit');
    expect(fit?.status).toBe('computed');
    expect(out.response.values['o2.row.storeys']).toBe(fmt('int', Number(fit?.value)));
  });
  it('task-506: a thrown neighbours read is logged (report-neighbours, the parcel id only), the lineage says unavailable, and the preview still serves', async () => {
    const { db } = fakeDb([
      ON,
      () => [{ id: P0.id, parcel_id: P0.parcel_id, zoning_zn_string: P0.zoning_zn_string, address: null, lot_size_sqm: String(P0.lot_size_sqm) }],
      () => [STAMP],
      () => [{ present: false }],
      () => new Error('canceling statement due to statement timeout'),
    ]);
    const out = await storedPageResponse(db, String(P0.parcel_id));
    expect(out.outcome).toBe('ok');
    if (out.outcome !== 'ok') throw new Error('not ok');
    expect(out.lineage.neighbours).toEqual({ status: 'unavailable', bad: [] });
    expect(out.response.flags).toMatchObject({ nbr_read_o1: false, nbr_unread_o1: true, nbr_read_o7: false, nbr_unread_o7: true });
    expect(vi.mocked(logError)).toHaveBeenCalledWith('report-neighbours', expect.any(Error), { parcelId: String(P0.parcel_id) });
  });
  it('task-506: a read with settings and rows: the lineage says read and the family options carry the answer', async () => {
    const settings = Object.entries({ nearby_coa_reach_m_detached: 400, nearby_coa_reach_m_secondary_suite: 400, nearby_coa_reach_m_rear_suite: 750, nearby_coa_reach_m_houseplex: 1000, nearby_coa_reach_m_renovation_expand: 400, nearby_coa_since_date: 0, nearby_coa_cards_max: 10 }).map(([variable_key, variable_value]) => ({ variable_key, variable_value }));
    const coa = { application_number: 'A1', address: null, description: null, decision: 'Approved', decision_date: '2024-01-01', hearing_date: null, structure_type: 'SFD - Detached', scope_tags: [], project_type: null, coa_type_class: 'residential', zoning_dominant_parcel_id: null, distance_m: 50, variances: [], permits: [] };
    const { db } = fakeDb([
      ON,
      () => [{ id: P0.id, parcel_id: P0.parcel_id, zoning_zn_string: P0.zoning_zn_string, address: null, lot_size_sqm: String(P0.lot_size_sqm) }],
      () => [STAMP],
      () => [{ present: false }],
      () => [{ today: '2026-12-04', centroid_lat: 43.7, centroid_lng: -79.4, settings }],
      () => [coa],
    ]);
    const out = await storedPageResponse(db, String(P0.parcel_id));
    if (out.outcome !== 'ok') throw new Error('not ok');
    expect(out.lineage.neighbours).toEqual({ status: 'read', bad: [] });
    expect(out.response.values['o1.nbr.answer']).toBe('At least 1 nearby applications to build bigger were approved within 1,312.3 ft (400.00 m), some with conditions. 0 were refused.');
  });
  it('an unknown parcel is not_found; a read error is logged and rethrown', async () => {
    expect(await storedPageResponse(fakeDb([ON, () => []]).db, '999')).toEqual({ outcome: 'not_found', parcelId: '999' });
    await expect(storedPageResponse(fakeDb([ON, () => new Error('boom')]).db, '999')).rejects.toThrow('boom');
    expect(vi.mocked(logError)).toHaveBeenCalledWith('[admin/report-preview]', expect.any(Error), expect.objectContaining({ stage: 'stored-page-read' }));
  });
  it('every SQL text is static and parameterised (no lot value is spliced into the text)', async () => {
    const { db, calls } = fakeDb([ON, () => [{ id: 7, parcel_id: "1'; DROP", zoning_zn_string: null, address: null, lot_size_sqm: null }], () => [], () => [{ present: true }], () => []]);
    await storedPageResponse(db, "1'; DROP");
    for (const c of calls) expect(c.sql).not.toContain('DROP');
  });
});

describe('L1: the import fence (the producer stays admin-only and unmetered)', () => {
  const walk = (d: string): string[] => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (e.name === 'node_modules' ? [] : walk(path.join(d, e.name))) : /\.(ts|tsx|js|mjs)$/.test(e.name) ? [path.join(d, e.name)] : [])) : []);
  const IMPORTS_PRODUCER = /report-preview-live/;
  it('no customer route, consumer API route or mobile source imports the producer', () => {
    const files = [...walk('src/app/(maxbld)'), ...walk('src/app/api/parcels'), ...walk('mobile/src'), ...walk('mobile/app')];
    expect(files.length).toBeGreaterThan(5);
    expect(files.filter((f) => IMPORTS_PRODUCER.test(fs.readFileSync(f, 'utf8')))).toEqual([]);
    // security OUTPUT seat F1: every app file outside the admin area (src/app/admin, src/app/api/admin) is fenced, not an allowlist of folders
    const app = walk('src/app').filter((f) => !f.startsWith(path.join('src/app/admin') + path.sep) && !f.startsWith(path.join('src/app/api/admin') + path.sep));
    expect(app.length).toBeGreaterThan(50);
    expect(app.filter((f) => IMPORTS_PRODUCER.test(fs.readFileSync(f, 'utf8')))).toEqual([]);
  });
  it('the producer imports no meter, entitlement, usage or consumer lookup module, and writes nothing', () => {
    for (const f of [...walk(DIR), ...walk(PROJ)]) {
      const src = fs.readFileSync(f, 'utf8');
      const imports = [...src.matchAll(/from '([^']+)'/g)].map((m) => m[1] as string);
      for (const i of imports) expect(i, `${f} imports ${i}`).not.toMatch(/entitlement|usage|openReport|consumer-lookup|api\/parcels\/lookup|parcel-tool/);
      expect(src, f).not.toMatch(/\b(INSERT|UPDATE|DELETE|TRUNCATE)\s/);
    }
  });
  it('the fence is not vacuous: a planted import is caught', () => {
    expect(IMPORTS_PRODUCER.test("import { storedPageResponse } from '@/lib/admin/report-preview-live/stored-page';")).toBe(true);
  });
});

// D-46 (orchestrator pre-approved 2026-11-11, option a; MB-93 restack onto MF-19): MF-19 declared the first page field with a `user_input:` source
// (lot_size_entry <- user_input:lot_area, the Add lot size entry, switch off). The preview reads no user input: such a field is accepted and
// projected as not evaluated (never a value; the lineage names it), and any OTHER unknown source kind is still refused. Red evidence
// docs/reports/red-evidence/MB-93/user-input-red.txt (before the fix the module threw on load).
describe('D-46: a user_input source is projected as not evaluated; any other unknown source kind is refused', () => {
  const k = KEY[0] as Json;
  const userInputs = pageBindings().filter((b) => b.source.kind === 'user_input');
  it('the real page table binds the two MF-19 entry fields to user_input sources', () => {
    expect(userInputs.map((b) => [b.field, b.key, b.source.kind])).toEqual([['lot_size_entry', 'entered.value', 'user_input'], ['lot_size_entered_at', 'entered.date', 'user_input']]);
    expect(userInputs[0]?.source).toEqual({ kind: 'user_input', member: 'lot_area' });
  });
  it('no value is ever sent for a user_input field, even when a parcels column of that name exists; the lineage names it not evaluated', () => {
    const lot = lotOf(k);
    const { response, lineage } = projectStoredPage({ lot: { ...lot, columns: { ...lot.columns, lot_area: 500 } }, stamp: STAMP, rows: storedRowsOf(k), current: CURRENT_SEED_SHAS });
    expect([response.values['entered.value'], response.values['entered.date']]).toEqual([undefined, undefined]);
    expect(lineage.user_inputs_not_evaluated).toEqual(['lot_size_entered_at', 'lot_size_entry']);
    expect(() => buildPage(response, reportCtx)).not.toThrow();
  });
  it('RED: an unknown source kind still throws (fail closed), and a user_input source with no member throws', () => {
    const page = { sections: [{ id: 'x', kind: 'lot_size_entered', parts: [{ role: 'value', field: 'f', rule: 'area_sqft_m2_dot', key: 'x.value' }] }] };
    const fields = (source: string) => [{ name: 'f', source, path: 'x' }];
    expect(() => pageBindings(page, fields('mystery:lot_area'))).toThrow('MB-93: page field f has a source the preview cannot read: mystery:lot_area');
    expect(() => pageBindings(page, fields('user_input:'))).toThrow('MB-93: page field f has a source the preview cannot read: user_input:');
    expect(pageBindings(page, fields('user_input:lot_area')).map((b) => b.source)).toEqual([{ kind: 'user_input', member: 'lot_area' }]);
  });
});
