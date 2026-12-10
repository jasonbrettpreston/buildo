// SPEC LINK: docs/specs/01-pipeline/78_optimal_lot_configuration.md P5.10a (:1198-1205, :1244-1251), INV-23 (:1257, :1502);
//            docs/specs/01-pipeline/131_lot_configuration_policy.md LC-60 (:90), Q-4 (:78); docs/specs/01-pipeline/69a_mcbylaw_register.md M-65, M-341; MB-120
//
// MB-120 (task-188, joined task-189 and task-190) · the CoA answer rows per option, not evaluated until the CoA factor is fitted.
// RED FIRST on the parent (no CoA rows, no facts, no per-type map line in rows.js, no text-row list, no vocab list).
// Rulings: RR-0696 item 7 "build the CoA answer rows now, each option Not yet evaluated until the CoA factor is fitted";
// RR-0697 "8. a 10 a" (the size row is coa_gfa_max_m2); LC-60 (131:90); Q-4 (131:78, keep the rear-suite CoA).
// Hand key: src/tests/fixtures/layer3/increment-6/coa-rows.json (never an engine run).
//   K1 the hand key per type and row; the planted gfa_max_m2 cases; never borrowed.  K2 the real catalogue over golden-25.
//   L1 no non-CoA row reads a CoA row or fact (INV-23, first half).  L2 the size row is gfa_max_m2 x u; the suite size rows read the fact only.
//   L3 the unfitted state: every map value an object, no lv(u_*), no size row ever computed.  R1 reachability, the map over a caller
//   entry, an unmapped type fails closed.  V1 the vocab list.  T1 the word rows typed text.  P the stub product ratio x m2 = m2.
import { beforeAll, describe, expect, it } from 'vitest';
import path from 'node:path';
import { goldenLots, parcelInput, seeds, META, req, ROOT, readJson, type Json } from './golden25-harness';

const LONG = 600_000;
const K = readJson('src/tests/fixtures/layer3/increment-6/coa-rows.json');
const P = K.principal_types as string[];
const G = K.garden_types as string[];
const PR = K.principal_rows as string[];
const GR = K.garden_rows as string[];
const SIZE = K.size_rows as string[];
const ALL_ROWS = [...PR, ...GR];
const FACT_IDS = Object.keys(K.facts);
const unfitted = (t: string): string => `${K.unfitted}${K.forms[t]}`;
const clone = (x: unknown): Json => JSON.parse(JSON.stringify(x));

let S: Json;
let R: Json;
let LOTS: Map<string, Json>;
const btOf = (s: Json, t: string): Json => (s.buildingTypes.rows as Json[]).find((b) => b.id === t) as Json;
const full = (input: Json, s: Json): Json => Object.fromEntries((S.buildParcelRows(input, s, META) as Json[]).map((r) => [r.field_id, r])) as Json;
const inputOf = (lot: string, t: string, s: Json): Json => parcelInput(LOTS.get(lot) as Json, btOf(s, t));
const runOne = (id: string, input: Json, s: Json, extra: Json = {}): Json => R.runRow(id, { ...input, seeds: s, ...extra }) as Json;

/** K1/K2: every way the stored rows of one type differ from the hand key (an empty list: they match). */
function keyBreaches(t: string, r: Json): string[] {
  const out: string[] = [];
  const rows = P.includes(t) ? PR : GR;
  const gfa = r.gfa_max_m2;
  for (const id of rows) {
    const got = r[id];
    if (!got) { out.push(`${t} ${id} not stored`); continue; }
    if (got.value !== null) out.push(`${t} ${id} value ${got.value}`);
    const carries = SIZE.includes(id) && gfa && gfa.status !== 'computed';
    const want = carries ? { status: gfa.status, reason: gfa.reason ?? null } : { status: 'not_evaluated', reason: unfitted(t) };
    if (got.status !== want.status || (got.reason ?? null) !== want.reason) out.push(`${t} ${id} ${got.status}:${got.reason} wanted ${want.status}:${want.reason}`);
  }
  return out;
}
/** Every identifier an expression reads (row ids, facts, lv/l2 names). */
const refs = (expr: unknown): string[] => (typeof expr === 'string' ? expr.match(/[A-Za-z_][A-Za-z0-9_]*/g) ?? [] : []);
const isCoa = (id: string): boolean => /^(suite_)?coa_/.test(id) || FACT_IDS.includes(id);
/** L1: every non-CoA row (or revision) that reads a CoA row or fact. */
function inv23Breaches(cat: Json): string[] {
  const out: string[] = [];
  for (const row of cat.rows as Json[]) {
    if (isCoa(row.id)) continue;
    for (const e of [row.expression, ...((row.revisions ?? []) as Json[]).map((v) => v.expression)]) for (const id of refs(e)) if (isCoa(id)) out.push(`${row.id} reads ${id}`);
  }
  return out;
}
/** L2: the CoA expressions differ from the key (the size row exactly gfa_max_m2 x u; the suite size rows the fact only). */
function shapeBreaches(cat: Json): string[] {
  const out: string[] = [];
  for (const id of ALL_ROWS) {
    const row = (cat.rows as Json[]).find((x) => x.id === id);
    if (!row) { out.push(`${id} absent`); continue; }
    if (row.expression !== K.expressions[id]) out.push(`${id} expression ${row.expression}`);
    if ((row.revisions ?? []).length) out.push(`${id} has a revision`);
  }
  return out;
}
/** L3: the unfitted state is the only state: every per-type value an object with a not_evaluated reason, no lv(u_*) anywhere. */
function unfittedBreaches(cat: Json): string[] {
  const out: string[] = [];
  for (const fid of FACT_IDS) {
    const f = (cat.facts as Json[]).find((x) => x.id === fid);
    if (!f) { out.push(`fact ${fid} absent`); continue; }
    if (f.unit !== K.facts[fid]) out.push(`fact ${fid} unit ${f.unit}`);
    for (const t of [...P, ...G]) {
      const v = f.by_type?.[t];
      if (!(v && typeof v === 'object' && v.not_evaluated === unfitted(t))) out.push(`fact ${fid} ${t} ${JSON.stringify(v)}`);
    }
  }
  for (const row of cat.rows as Json[]) for (const e of [row.expression, ...((row.revisions ?? []) as Json[]).map((v) => v.expression)]) if (/lv\(u_/.test(String(e))) out.push(`${row.id} reads lv(u_*)`);
  for (const id of [...K.word_rows, ...GR]) {
    const row = (cat.rows as Json[]).find((x) => x.id === id);
    if (row && refs(row.expression).some((x) => !FACT_IDS.includes(x))) out.push(`${id} reads more than the facts`);
  }
  return out;
}
/** R1: the CoA ids a lock checks that the engine does not materialise for each type the row lists. */
function unreached(cat: Json, s: Json): string[] {
  const out: string[] = [];
  for (const id of ALL_ROWS) {
    const row = (cat.rows as Json[]).find((x) => x.id === id);
    const types = (row?.building_type ?? (PR.includes(id) ? P : G)) as string[];
    for (const t of types) if (!(id in full(inputOf('A0175', t, s), s))) out.push(`${id} on ${t}`);
  }
  return out;
}

beforeAll(() => {
  S = req(path.join(ROOT, 'scripts/lib/compute/compute-max' + 'bld-scenarios.js')) as Json;
  R = req(path.join(ROOT, 'scripts/lib/compute/maxbld/rows.js')) as Json;
  LOTS = goldenLots();
});

describe('K1: the hand key (coa-rows.json)', () => {
  it('A0175 on each of the six new-build types: every CoA row not_evaluated with its own form, value NULL', () => {
    const s = seeds();
    for (const t of [...P, ...G]) expect([t, keyBreaches(t, full(inputOf('A0175', t, s), s))]).toEqual([t, []]);
  });
  it('never borrowed: a planted multiplex word on house_with_secondary_suite is red', () => {
    const s = seeds();
    for (const f of s.catalogue.facts as Json[]) if (f.by_type?.house_with_secondary_suite) f.by_type.house_with_secondary_suite = { not_evaluated: unfitted('detached_houseplex') };
    expect(keyBreaches('house_with_secondary_suite', full(inputOf('A0175', 'house_with_secondary_suite', s), s)).length).toBeGreaterThan(0);
  });
  it.each((K.k1_planted_gfa as Json[]).map((c) => [c.case, c] as [string, Json]))('%s:the size and increment rows on a planted gfa_max_m2, value NULL, never 0; coa_status stays unfitted', (_n, c: Json) => {
    const s = seeds();
    for (const t of P) {
      const input = inputOf('A0175', t, s);
      for (const id of SIZE) {
        const r = runOne(id, input, s, { rows: { gfa_max_m2: c.gfa } });
        const reason = c.reason === 'unfitted' ? unfitted(t) : c.reason;
        expect([t, id, r.status, r.value, r.reason]).toEqual([t, id, c.status, null, reason]);
      }
      const st = runOne('coa_status', input, s, { rows: { gfa_max_m2: c.gfa } });
      expect([t, st.status, st.reason, st.value]).toEqual([t, 'not_evaluated', unfitted(t), null]);
    }
  });
});

describe('K2: the real catalogue over golden-25', () => {
  it('every lot and the six new-build types: the word rows unfitted; the size rows unfitted where gfa_max_m2 is computed, else its status', () => {
    const s = seeds();
    const sizeStatus = new Map<string, number>();
    for (const lot of [...LOTS.keys()].sort()) {
      for (const t of [...P, ...G]) {
        const r = full(inputOf(lot, t, s), s);
        expect([lot, t, keyBreaches(t, r)]).toEqual([lot, t, []]);
        if (P.includes(t)) { const k = `${t} ${r.coa_gfa_max_m2.status}:${r.coa_gfa_max_m2.reason}`; sizeStatus.set(k, (sizeStatus.get(k) ?? 0) + 1); }
        else expect([lot, t, r.suite_coa_status.reason]).toEqual([lot, t, `${K.unfitted}suite`]);
      }
    }
    // the size-row status per type: 24 lots computed gfa (unfitted), A0166 carries its not_evaluated reason
    expect(Object.fromEntries([...sizeStatus].sort())).toEqual(Object.fromEntries(P.flatMap((t) => [[`${t} not_evaluated:${unfitted(t)}`, 24], [`${t} not_evaluated:unlimited_in_arithmetic`, 1]]).sort()));
    for (const t of P) expect([t, full(inputOf(K.k2.lot_not_evaluated, t, s), s).gfa_max_m2.status]).toEqual([t, 'not_evaluated']);
  }, LONG);
  it('the not_buildable line: A0175 with a 3 m frontage gives gfa_max_m2 not_buildable, the size rows not_buildable, the word rows unfitted', () => {
    const s = seeds();
    for (const t of P) {
      const input = inputOf(K.k2.not_buildable_plant.lot, t, s);
      const r = full({ ...input, geometry: { ...input.geometry, lot_frontage_m: K.k2.not_buildable_plant.lot_frontage_m } }, s);
      expect([t, r.gfa_max_m2.status]).toEqual([t, 'not_buildable']);
      for (const id of SIZE) expect([t, id, r[id].status, r[id].value]).toEqual([t, id, 'not_buildable', null]);
      expect([t, keyBreaches(t, r)]).toEqual([t, []]);
    }
  });
});

describe('L1, L2: INV-23 (Spec 78:1257, :1502)', () => {
  it('L1: no non-CoA row or revision reads a CoA row or fact; a planted gfa_max_m2 reading coa_increment_sqm is red', () => {
    const cat = readJson('scripts/seeds/bylaw/layer3-catalogue.json');
    expect((cat.rows as Json[]).filter((r) => !isCoa(r.id)).length).toBeGreaterThan(150);
    expect(inv23Breaches(cat)).toEqual([]);
    const bad = clone(cat);
    const g = (bad.rows as Json[]).find((r) => r.id === 'gfa_max_m2') as Json;
    g.expression = `${g.expression} + coa_increment_sqm`;
    expect(inv23Breaches(bad)).toEqual(['gfa_max_m2 reads coa_increment_sqm']);
  });
  it('L2: coa_gfa_max_m2 is exactly gfa_max_m2 x coa_factor_u; the suite size rows read coa_unfitted_m2 only (a shape lock: no suite AOR yet)', () => {
    const cat = readJson('scripts/seeds/bylaw/layer3-catalogue.json');
    expect(shapeBreaches(cat)).toEqual([]);
    for (const plant of ['addon_main_gfa_m2 × coa_factor_u', 'gfa_max_m2 × 1.2']) {
      const bad = clone(cat);
      ((bad.rows as Json[]).find((r) => r.id === 'coa_gfa_max_m2') as Json).expression = plant;
      expect(shapeBreaches(bad)).toEqual([`coa_gfa_max_m2 expression ${plant}`]);
    }
    const bad = clone(cat);
    ((bad.rows as Json[]).find((r) => r.id === 'suite_coa_gfa_sqm') as Json).expression = 'coa_unfitted_m2 + suite_gfa_m2';
    expect(shapeBreaches(bad).length).toBe(1);
  });
});

describe('L3: the unfitted state ("applies" and any number unreachable while u is unfitted)', () => {
  it('every per-type value of both facts is a {not_evaluated} object with its form; no lv(u_*); the word and suite rows read the facts only', () => {
    expect(unfittedBreaches(readJson('scripts/seeds/bylaw/layer3-catalogue.json'))).toEqual([]);
  });
  it('planted: a number for one type\'s coa_factor_u is red; fed through the caller with the map removed, the size row computes (so the lock is what stops it)', () => {
    const cat = readJson('scripts/seeds/bylaw/layer3-catalogue.json');
    const bad = clone(cat);
    ((bad.facts as Json[]).find((f) => f.id === 'coa_factor_u') as Json).by_type.detached_house = K.stub.fact_ratio;
    expect(unfittedBreaches(bad)).toEqual([`fact coa_factor_u detached_house ${K.stub.fact_ratio}`]);
    const s = seeds();
    delete ((s.catalogue.facts as Json[]).find((f) => f.id === 'coa_factor_u') as Json).by_type;
    const r = runOne('coa_gfa_max_m2', inputOf('A0175', 'detached_house', s), s, { facts: { coa_factor_u: K.stub.fact_ratio }, rows: { gfa_max_m2: { status: 'computed', value: K.stub.gfa_m2, unit: 'm2' } } });
    expect([r.status, r.unit, Math.abs(r.value - K.stub.product_m2) < 1e-9]).toEqual(['computed', 'm2', true]);
  });
});

describe('R1: reachability, the map over a caller entry, an unmapped type', () => {
  it('every CoA row the locks check is materialised by the step for each type it lists; a deleted row is red', () => {
    const s = seeds();
    expect(unreached(s.catalogue, s)).toEqual([]);
    const bad = seeds();
    bad.catalogue.rows = (bad.catalogue.rows as Json[]).filter((r) => r.id !== 'coa_status');
    expect(unreached(bad.catalogue, bad)).toEqual(P.map((t) => `coa_status on ${t}`));
  });
  it('a caller-supplied coa_factor_u is ignored (the map wins); an unmapped type reads missing_input and is red against the key', () => {
    const s = seeds();
    const input = inputOf('A0175', 'detached_house', s);
    const r = runOne('coa_status', input, s, { facts: { coa_factor_u: K.stub.fact_ratio } });
    expect([r.status, r.reason, r.value]).toEqual(['not_evaluated', unfitted('detached_house'), null]);
    const bad = seeds();
    for (const f of bad.catalogue.facts as Json[]) if (f.by_type) delete f.by_type.detached_house;
    const rb = full(input, bad);
    expect([rb.coa_status.status, rb.coa_status.reason]).toEqual(['not_evaluated', 'missing_input:coa_factor_u']);
    expect(keyBreaches('detached_house', rb).length).toBeGreaterThan(0);
  });
});

describe('V1, T1: the vocab list (data only) and the word rows typed text', () => {
  it('V1: vocab layer3.not_applicable_reason is exactly [no_coa_form, no_suite]', () => {
    expect(readJson('scripts/seeds/bylaw/vocab.json').layer3.not_applicable_reason).toEqual(K.not_applicable_reason);
  });
  it('T1: in the generated catalogue fields coa_form, coa_status and suite_coa_status are text; the size rows are numbers in m2', () => {
    const fields = readJson('scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json').fields as Json[];
    const typeOf = (id: string) => fields.find((f) => f.name === id)?.type;
    for (const id of K.text_rows as string[]) expect([id, typeOf(id)]).toEqual([id, 'text']);
    for (const id of ['coa_gfa_max_m2', 'coa_increment_sqm', 'suite_coa_gfa_sqm', 'suite_coa_increment_sqm']) expect([id, typeOf(id), fields.find((f) => f.name === id)?.unit]).toEqual([id, 'number', 'm²']);
  });
});

describe('the catalogue checks accept the new key and rows', () => {
  it('validateCatalogue = [] with the two facts (by_type) and the eight rows, each behind an on formula switch at increment 6', () => {
    const s = seeds();
    const C = req(path.join(ROOT, 'scripts/lib/compute/maxbld/catalogue.js')) as Json;
    expect(C.validateCatalogue(s, ['1', '2', '3', '4', '5', '6', '6b'])).toEqual([]); // MB-121 (task-191, named re-pin, the 6b revision of reno_back_gfa_m2, ruling Sonnet-Rule-D191): was ['1', '2', '3', '4', '5', '6']
    for (const id of ALL_ROWS) {
      const r = (s.catalogue.rows as Json[]).find((x) => x.id === id) as Json;
      expect([id, r.increment, r.form, r.envelope, r.building_type, r.switch, (s.switchboard.rows as Json[]).find((x) => x.id === `formula:${id}`)?.state]).toEqual([id, '6', 'expr', false, PR.includes(id) ? P : G, `formula:${id}`, 'on']);
    }
  });
});
