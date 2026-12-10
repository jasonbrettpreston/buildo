// SPEC LINK: docs/specs/01-pipeline/78_optimal_lot_configuration.md P5.10 (dated note 2026-12-04, the suite size per roof form), :1148-1149, INV-13 (:1488);
//            docs/specs/01-pipeline/69a_mcbylaw_register.md M-199 (dated note 2026-12-04); MB-117
//
// MB-117 (task-130, joined task-77) · the basement suite size on the house with a secondary suite, one pair of rows per roof form.
// RED FIRST on the parent (no suite rows). Rulings: operator 2026-11-18 (MORNING-DECISIONS.md:685, :687, :689) "It's the basement
// calculation ...", "we esnure it's not more than 45% of the build", "you use the fitted house footprint.."; RR-0708 (one copy per roof
// form, "which report line is reading it"); RR-0804 (the roof pairing table stored as catalogue data).
// Oracle: src/tests/fixtures/layer3/increment-6/suite-size.json, hand-derived from the approved keys (never an engine run):
//   suite = s x min(F; p x (G + F)), host = s x (G + F), s = 0.85 (the setting), p = 45 % (the share cell, planted).
//   S1 the hand-derived lines per roof form and the 45 % arm; S2 the identities; S3 the same roof; S4 refused or missing inputs give a
//   named field status, never a number or 0 m2; S5 tags, types, switches and validateCatalogue.
import { beforeAll, describe, expect, it } from 'vitest';
import path from 'node:path';
import { goldenLots, parcelInput, seeds, META, req, ROOT, readJson, type Json } from './golden25-harness';

const FIX = readJson('src/tests/fixtures/layer3/increment-6/suite-size.json');
const TYPE = 'house_with_secondary_suite';
const CELL = 'suite_interior_share_pct';
const SETTING = 'compute_maxbld_scenarios_suite_interior_gfa_share';
const TOL = FIX.tolerance_m2 as number;
const FLAT = { suite: 'suite_interior_sqm', host: 'host_interior_sqm', G: 'gfa_flat_m2', F: 'footprint_fit_m2' };
const PITCHED = { suite: 'suite_interior_pitched_sqm', host: 'host_interior_pitched_sqm', G: 'gfa_pitched_m2', F: 'footprint_fit_pitched_m2' };
const FOUR = [FLAT.suite, FLAT.host, PITCHED.suite, PITCHED.host];
type Pair = typeof FLAT;

let S: Json;
let R: Json;
let LOTS: Map<string, Json>;
const bt = (s: Json): Json => (s.buildingTypes.rows as Json[]).find((b) => b.id === TYPE) as Json;
const num = (r: Json | undefined): number | null => (r && r.status === 'computed' && typeof r.value === 'number' ? r.value : null);
const shareCell = (value: number): Json => ({ s: 'applies', kind: 'number', value, clause: FIX.share_cell.clause, reason: null });

/** The lot's suite-house input with the share cell planted (or removed, for undefined) in the base cells and every option overlay. */
function planted(lot: string, cell: Json | undefined, s: Json = seeds()): Json {
  const input = parcelInput(LOTS.get(lot) as Json, bt(s));
  const put = (cells: Json | undefined): Json => {
    const out: Json = { ...(cells ?? {}) };
    if (cell === undefined) delete out[CELL];
    else out[CELL] = cell;
    return out;
  };
  const runs = Object.fromEntries(Object.entries((input.l2Options?.runs ?? {}) as Record<string, Json>).map(([k, c]) => [k, c && CELL in c ? put(c) : c]));
  const shared = input.l2Options?.shared && CELL in input.l2Options.shared ? put(input.l2Options.shared) : input.l2Options?.shared;
  return { ...input, l2: put(input.l2), l2Options: { ...input.l2Options, runs, ...(shared === undefined ? {} : { shared }) } };
}
/** One suite row with the fitted set injected (the M-415 seam). */
function runOne(id: string, input: Json, rows: Json, s: Json = seeds(), settings?: Json): Json {
  return R.runRow(id, { ...input, seeds: s, rows, ...(settings ? { settings } : {}) }) as Json;
}
/** The whole step on one lot (every row, by field id). */
function full(input: Json, s: Json = seeds()): Json {
  return Object.fromEntries((S.buildParcelRows(input, s, META) as Json[]).map((r) => [r.field_id, r])) as Json;
}
/** S2: every identity a suite and host pair breaks (an empty list: they hold). */
function identityBreaches(suite: number, host: number, F: number, pct: number): string[] {
  const out: string[] = [];
  if (suite > (pct / 100) * host + 1e-9) out.push(`suite ${suite} > ${pct} % of host ${host}`);
  if (suite > FIX.share_setting.value * F + 1e-9) out.push(`suite ${suite} > s x F ${F}`);
  if (!(host - suite > 0)) out.push(`host ${host} - suite ${suite} is not above 0`);
  return out;
}
/** S3: the copy the headline word picks reads the fitted set of that roof (an empty list: it does). */
function sameRoofBreaches(r: Json, cat: Json): string[] {
  const word = ((r.gfa_max_m2?.flags ?? []) as string[]).find((f) => f.startsWith('headline:'));
  if (num(r.gfa_max_m2) === null || !word) return [];
  const cand = (cat.fitted_family?.headline_pairing?.candidates ?? {})[word.slice('headline:'.length)] as Json | undefined;
  if (!cand) return [`no pairing for ${word}`];
  if (cand.fitted === null) {
    return [PITCHED.suite, PITCHED.host].filter((f) => !(r[f]?.status === 'not_evaluated' && r[f]?.reason === cand.reason && r[f]?.value === null)).map((f) => `${f} is not refused ${cand.reason} under ${word}`);
  }
  const set: Pair = cand.fitted === 'base' ? FLAT : PITCHED;
  const G = num(r[set.G]); const F = num(r[set.F]); const host = num(r[set.host]);
  if (G === null || F === null || host === null) return [`${set.host} has no number under ${word}`];
  const want = FIX.share_setting.value * (G + F);
  return Math.abs(host - want) <= TOL ? [] : [`${set.host} ${host.toFixed(3)} is not s x (${set.G} + ${set.F}) ${want.toFixed(3)} under ${word}`];
}

beforeAll(() => {
  S = req(path.join(ROOT, 'scripts/lib/compute/compute-maxbld-scenarios.js')) as Json;
  R = req(path.join(ROOT, 'scripts/lib/compute/maxbld/rows.js')) as Json;
  LOTS = goldenLots();
});

describe('S1: the hand-derived lines, per roof form (suite-size.json)', () => {
  it('the key holds 24 flat lines and 2 pitched lines; every one is basement-bound; the 45 % arm is cap-bound', () => {
    expect([(FIX.flat as Json[]).length, (FIX.pitched as Json[]).length]).toEqual([24, 2]);
    expect([...FIX.flat, ...FIX.pitched].every((l: Json) => l.binds === 'basement')).toBe(true);
    expect([FIX.cap_arm.suite, FIX.cap_arm.host, FIX.cap_arm.binds]).toEqual([76.5, 170, 'cap']);
  });
  const lines: [string, Json, Pair][] = [
    ...(FIX.flat as Json[]).map((l) => [`flat ${l.lot}`, l, FLAT] as [string, Json, Pair]),
    ...(FIX.pitched as Json[]).map((l) => [`pitched ${l.lot}`, l, PITCHED] as [string, Json, Pair]),
  ];
  it.each(lines)('%s: suite and host within 0.001 m2 of the hand line', (_name, l, pair) => {
    const s = seeds();
    const input = planted(l.lot, shareCell(FIX.share_cell.value), s);
    const rows = { [pair.G]: { value: l.G }, [pair.F]: { value: l.F } };
    const suite = runOne(pair.suite, input, rows, s);
    const host = runOne(pair.host, input, rows, s);
    expect([l.lot, pair.suite, suite.status, Math.abs((num(suite) ?? NaN) - l.suite) <= TOL]).toEqual([l.lot, pair.suite, 'computed', true]);
    expect([l.lot, pair.host, host.status, Math.abs((num(host) ?? NaN) - l.host) <= TOL]).toEqual([l.lot, pair.host, 'computed', true]);
  });
  it.each(['flat', 'pitched'])('the 45 %% arm (planted G = F = 100), %s copy: suite 76.5, host 170', (name) => {
    const pair = name === 'flat' ? FLAT : PITCHED;
    const s = seeds();
    const input = planted('A0175', shareCell(FIX.share_cell.value), s);
    const rows = { [pair.G]: { value: FIX.cap_arm.G }, [pair.F]: { value: FIX.cap_arm.F } };
    expect(Math.abs(num(runOne(pair.suite, input, rows, s))! - FIX.cap_arm.suite) <= TOL).toBe(true);
    expect(Math.abs(num(runOne(pair.host, input, rows, s))! - FIX.cap_arm.host) <= TOL).toBe(true);
  });
});

describe('S2: the identities (INV-13, Spec 78:1488)', () => {
  it('on every S1 line and the 45 % arm: suite <= 45 % of host, suite <= s x F, host - suite > 0', () => {
    const s = seeds();
    for (const [l, pair] of [...(FIX.flat as Json[]).map((x) => [x, FLAT]), ...(FIX.pitched as Json[]).map((x) => [x, PITCHED]), [{ lot: 'A0175', ...FIX.cap_arm }, FLAT]] as [Json, Pair][]) {
      const input = planted(l.lot, shareCell(FIX.share_cell.value), s);
      const rows = { [pair.G]: { value: l.G }, [pair.F]: { value: l.F } };
      expect([l.lot, pair.suite, identityBreaches(num(runOne(pair.suite, input, rows, s))!, num(runOne(pair.host, input, rows, s))!, l.F, FIX.share_cell.value)]).toEqual([l.lot, pair.suite, []]);
    }
  });
  it('planted: an engine fed a 55 % cell and checked against 45 % is red', () => {
    const s = seeds();
    const input = planted('A0175', shareCell(55), s);
    const rows = { gfa_flat_m2: { value: FIX.cap_arm.G }, footprint_fit_m2: { value: FIX.cap_arm.F } };
    const breaches = identityBreaches(num(runOne(FLAT.suite, input, rows, s))!, num(runOne(FLAT.host, input, rows, s))!, FIX.cap_arm.F, FIX.share_cell.value);
    expect(breaches.some((b) => b.startsWith('suite 85 > 45 % of host 170'))).toBe(true);
  });
});

describe('S3: the copy the headline word picks reads the same roof (RR-0708)', () => {
  it('on the golden 25 suite houses with the share cell planted, the paired copy is s x (G + F) of its own roof', () => {
    const s = seeds();
    const cat = readJson('scripts/seeds/bylaw/layer3-catalogue.json');
    for (const lot of [...LOTS.keys()].sort()) {
      expect([lot, sameRoofBreaches(full(planted(lot, shareCell(FIX.share_cell.value), s), s), cat)]).toEqual([lot, []]);
    }
  });
  it('planted: a pitched copy fed the flat floor area on A0561 (232.764 against 235.469) is red', () => {
    const s = seeds();
    const r0 = full(planted(FIX.s3.lot, shareCell(FIX.share_cell.value), s), s);
    expect([Math.abs(num(r0.gfa_flat_m2)! - FIX.s3.gfa_flat_m2) <= TOL, Math.abs(num(r0.gfa_pitched_m2)! - FIX.s3.gfa_pitched_m2) <= TOL]).toEqual([true, true]);
    expect(((r0.gfa_max_m2?.flags ?? []) as string[]).includes('headline:gfa_pitched_a_m2')).toBe(true);
    const bad = seeds();
    for (const row of bad.catalogue.rows as Json[]) if (row.id === PITCHED.host || row.id === PITCHED.suite) row.expression = String(row.expression).replace(/\bgfa_pitched_m2\b/g, 'gfa_flat_m2');
    const r = full(planted(FIX.s3.lot, shareCell(FIX.share_cell.value), bad), bad);
    expect(sameRoofBreaches(r, readJson('scripts/seeds/bylaw/layer3-catalogue.json')).some((b) => b.startsWith(`${PITCHED.host} `))).toBe(true);
  });
});

describe('S4: refused or missing inputs give a named field status, never a number or 0 m2 (vocab.json field words)', () => {
  const shut = (r: Json, f: string) => [f, r[f]?.status, r[f]?.reason, r[f]?.value];
  it('(i) A0553, flat computed with pitched refused: the pitched copies are not_evaluated fitted_ridge_runs_other_way, value null', () => {
    const s = seeds();
    const r = full(planted('A0553', shareCell(FIX.share_cell.value), s), s);
    for (const f of [FLAT.suite, FLAT.host]) expect([f, r[f]?.status, num(r[f]) !== null && num(r[f])! > 0]).toEqual([f, 'computed', true]);
    for (const f of [PITCHED.suite, PITCHED.host]) expect(shut(r, f)).toEqual([f, 'not_evaluated', 'fitted_ridge_runs_other_way', null]);
  });
  it('(ii) A0166: all four not_evaluated with the reason footprint_max_m2 carries', () => {
    const s = seeds();
    const r = full(planted('A0166', shareCell(FIX.share_cell.value), s), s);
    const reason = r.footprint_max_m2?.reason as string;
    expect([r.footprint_max_m2?.status, typeof reason === 'string' && reason !== '']).toEqual(['not_evaluated', true]);
    for (const f of FOUR) expect(shut(r, f)).toEqual([f, 'not_evaluated', reason, null]);
  });
  const BOTH: Json = ({ gfa_flat_m2: { value: 378.812 }, footprint_fit_m2: { value: 98.77 }, gfa_pitched_m2: { value: 235.469 }, footprint_fit_pitched_m2: { value: 60.69 } });
  it('(iii) a refused share cell: the suite copies carry its Layer 2 reason, value null (not 0 m2); the host copies are computed', () => {
    const s = seeds();
    const refused = { s: 'not_evaluated', kind: null, value: null, clause: null, reason: 'planted_layer2_refusal' };
    const input = planted('A0175', refused, s);
    for (const f of [FLAT.suite, PITCHED.suite]) expect(shut({ [f]: runOne(f, input, BOTH, s) }, f)).toEqual([f, 'not_evaluated', 'planted_layer2_refusal', null]);
    for (const f of [FLAT.host, PITCHED.host]) expect([f, runOne(f, input, BOTH, s).status]).toEqual([f, 'computed']);
  });
  it('(iv) an absent share cell: the suite copies are not_evaluated missing_input:absent_target', () => {
    const s = seeds();
    const input = planted('A0175', undefined, s);
    for (const f of [FLAT.suite, PITCHED.suite]) expect(shut({ [f]: runOne(f, input, BOTH, s) }, f)).toEqual([f, 'not_evaluated', 'missing_input:absent_target', null]);
  });
  it('(v) an unset share setting: all four not_evaluated missing_input:lv(<setting>), never the declared default', () => {
    const s = seeds();
    const input = planted('A0175', shareCell(FIX.share_cell.value), s);
    for (const f of FOUR) expect(shut({ [f]: runOne(f, input, BOTH, s, { [SETTING]: { value: null } }) }, f)).toEqual([f, 'not_evaluated', `missing_input:lv(${SETTING})`, null]);
  });
  it('(vi) gfa_flat_m2 planted not_buildable: the flat copies are not_buildable, value null (hidden, never a 0 m2 suite)', () => {
    const s = seeds();
    const input = planted('A0175', shareCell(FIX.share_cell.value), s);
    const rows = { gfa_flat_m2: { status: 'not_buildable', value: null, clauses: ['10.20.40.40(1)'] }, footprint_fit_m2: { value: 98.77 } };
    for (const f of [FLAT.suite, FLAT.host]) {
      const r = runOne(f, input, rows, s);
      expect([f, r.status, r.value]).toEqual([f, 'not_buildable', null]);
    }
  });
});

describe('S5: tags, types, switches and the catalogue checks', () => {
  it('the four rows: house_with_secondary_suite only, increment 6, m2 expressions off the envelope, their roof tags, clause 150.10.40.40(1), an on formula switch each; validateCatalogue = []', () => {
    const cat = readJson('scripts/seeds/bylaw/layer3-catalogue.json');
    const sw = readJson('scripts/seeds/bylaw/switchboard.json');
    const roof: Record<string, string> = { [FLAT.suite]: 'flat_or_shallow_roof', [FLAT.host]: 'flat_or_shallow_roof', [PITCHED.suite]: 'pitched', [PITCHED.host]: 'pitched' };
    for (const id of FOUR) {
      const r = (cat.rows as Json[]).find((x) => x.id === id) as Json | undefined;
      expect([id, r?.building_type, r?.increment, r?.form, r?.unit, r?.envelope, r?.design_option?.roof_form, r?.clauses, r?.rules]).toEqual([id, [TYPE], '6', 'expr', 'm2', false, roof[id], ['150.10.40.40(1)'], ['M-199', 'INV-13']]);
      expect([id, r?.switch, (sw.rows as Json[]).find((x) => x.id === `formula:${id}`)?.state]).toEqual([id, `formula:${id}`, 'on']);
    }
    const C = req(path.join(ROOT, 'scripts/lib/compute/maxbld/catalogue.js')) as Json;
    expect(C.validateCatalogue(seeds(), ['1', '2', '3', '4', '5', '6', '6b'])).toEqual([]); // MB-121 (task-191, named re-pin, the 6b revision of reno_back_gfa_m2, ruling Sonnet-Rule-D191): was ['1', '2', '3', '4', '5', '6']
  });
  // Measured at commit D (deviation from plan section 4, recorded in the card notes): the in-memory golden run materializes the share cell
  // from the repo's Layer 2 input (migration 329's target), so the golden suite rows compute; on a database the cell exists only after the night.
  it('in the golden run the Layer 2 share cell is materialized at 45 and the flat copies are s x the hand formula of the engine\'s own fitted rows; the other types carry no suite row', () => {
    const s = seeds();
    const input = parcelInput(LOTS.get('A0175') as Json, bt(s));
    expect([input.l2?.[CELL]?.s, input.l2?.[CELL]?.kind, input.l2?.[CELL]?.value]).toEqual(['applies', 'number', FIX.share_cell.value]);
    const r = full(input, s);
    const G = num(r.gfa_flat_m2)!; const F = num(r.footprint_fit_m2)!;
    const sh = FIX.share_setting.value;
    expect([FLAT.suite, Math.abs(num(r[FLAT.suite])! - sh * Math.min(F, 0.45 * (G + F))) <= TOL]).toEqual([FLAT.suite, true]);
    expect([FLAT.host, Math.abs(num(r[FLAT.host])! - sh * (G + F)) <= TOL]).toEqual([FLAT.host, true]);
    const house = full(parcelInput(LOTS.get('A0175') as Json, (s.buildingTypes.rows as Json[]).find((b) => b.id === 'detached_houseplex') as Json), s);
    for (const f of FOUR) expect([f, f in house]).toEqual([f, false]);
  });
});
