// SPEC LINK: docs/specs/01-pipeline/78_optimal_lot_configuration.md §P5.11 (the five scenario counters), §6.6 rule 8; docs/specs/00_engineering_standards.md §12.12 (property tests)
//
// MB-119 (task-507; RR-0786 a, RR-0844 a) · RED FIRST. For any mixed set of permission and envelope statuses on the six declared new-build types:
// computed = permitted + not_permitted + P_ne; permitted >= not_buildable + H_ne; not_evaluated = P_ne + H_ne (P_ne: the computed scenarios whose
// permission row is absent or outside permitted / not_permitted; H_ne: the permitted scenarios whose principal envelope row is absent or not_evaluated);
// and the per-key sum over any split of the lots into batches equals the sum over the whole (the runner adds each batch's matched per key).
import { beforeAll, describe, expect, it } from 'vitest';
import fc from 'fast-check';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped CommonJS module surface
const ROOT = process.cwd();
const req = createRequire(path.join(ROOT, 'package.json'));
const DECL = (JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/seeds/bylaw/building-types.json'), 'utf8')).scenario_census || { types: [] }) as Json;
const TYPES: Json[] = [
  { type: 'detached_house', permission_of: 'detached_house', principal_row: 'gfa_max_m2' },
  { type: 'detached_houseplex', permission_of: 'detached_houseplex', principal_row: 'gfa_max_m2' },
  { type: 'house_with_secondary_suite', permission_of: 'house_with_secondary_suite', principal_row: 'gfa_max_m2' },
  { type: 'detached_house_garden_suite', permission_of: 'detached_house', principal_row: 'addon_main_gfa_m2' },
  { type: 'detached_houseplex_garden_suite', permission_of: 'detached_houseplex', principal_row: 'addon_main_gfa_m2' },
  { type: 'house_with_secondary_suite_garden_suite', permission_of: 'house_with_secondary_suite', principal_row: 'addon_main_gfa_m2' },
];
const COUNTERS = ['scenarios_computed', 'scenarios_permitted', 'scenarios_not_permitted', 'scenarios_not_buildable', 'scenarios_not_evaluated'];
const TALLIES = ['not_permitted_by_clause', 'not_evaluated_by_reason'];
const P_STATUS = ['permitted', 'not_permitted', 'not_evaluated', 'not_applicable', 'absent'];
const H_STATUS = ['computed', 'not_buildable', 'not_evaluated', 'absent'];

let C: Json;
beforeAll(() => {
  C = req(path.join(ROOT, 'scripts/lib/compute/compute-maxbld-scenarios.js')) as Json;
});

/** One lot: per type, emitted or not, its permission status (principal types) and its principal row status, with a reason from a small set. */
const lotArb = fc.array(fc.record({ emitted: fc.boolean(), p: fc.constantFrom(...P_STATUS), h: fc.constantFrom(...H_STATUS), why: fc.constantFrom('a', 'b', 'c') }), { minLength: TYPES.length, maxLength: TYPES.length });
const rowsOf = (lot: Json[]): Json[] => {
  const out: Json[] = [];
  TYPES.forEach((t, i) => {
    const g = lot[i] as Json;
    if (!g.emitted) return;
    out.push({ building_type: t.type, field_id: 'storeys_max', status: 'computed', reason: null });
    if (t.type === t.permission_of && g.p !== 'absent') out.push({ building_type: t.type, field_id: 'permitted', status: g.p, reason: g.p === 'permitted' ? null : g.why });
    if (g.h !== 'absent') out.push({ building_type: t.type, field_id: t.principal_row, status: g.h, reason: g.h === 'not_evaluated' ? g.why : null });
  });
  return out;
};
const oracle = (rows: Json[]): Json => {
  let computed = 0; let pNe = 0; let hNe = 0;
  for (const t of TYPES) {
    if (!rows.some((r) => r.building_type === t.type)) continue;
    computed += 1;
    const p = rows.find((r) => r.building_type === t.permission_of && r.field_id === 'permitted');
    if (!p || !['permitted', 'not_permitted'].includes(p.status)) { pNe += 1; continue; }
    if (p.status !== 'permitted') continue;
    const h = rows.find((r) => r.building_type === t.type && r.field_id === t.principal_row);
    if (!h || h.status === 'not_evaluated') hNe += 1;
  }
  return { computed, pNe, hNe };
};
const census = (rows: Json[]): Json => (typeof C.scenarioCensusOf === 'function' ? C.scenarioCensusOf(rows, C.censusDeclaration()) : {});
const sum = (list: Json[]): Json => {
  const out: Json = {};
  for (const k of COUNTERS) out[k] = 0;
  for (const k of TALLIES) out[k] = {};
  for (const c of list) {
    for (const k of COUNTERS) out[k] += c[k] ?? 0;
    for (const k of TALLIES) for (const [kk, v] of Object.entries((c[k] || {}) as Json)) out[k][kk] = (out[k][kk] || 0) + (v as number);
  }
  return out;
};

describe('scenario census: the identities and the batch sum (property)', () => {
  it('the declaration this test mirrors is the committed one', () => {
    expect(DECL.types).toEqual(TYPES);
  });
  it('for any mixed set of statuses the three identities hold against the oracle', () => {
    fc.assert(fc.property(lotArb, (lot) => {
      const rows = rowsOf(lot);
      const c = census(rows);
      const o = oracle(rows);
      expect(c.scenarios_computed).toBe(o.computed);
      expect(c.scenarios_computed).toBe(c.scenarios_permitted + c.scenarios_not_permitted + o.pNe);
      expect(c.scenarios_permitted).toBeGreaterThanOrEqual(c.scenarios_not_buildable + o.hNe);
      expect(c.scenarios_not_evaluated).toBe(o.pNe + o.hNe);
      expect(Object.values(c.not_permitted_by_clause || {}).reduce((a: number, b) => a + (b as number), 0)).toBe(c.scenarios_not_permitted);
      expect(Object.values(c.not_evaluated_by_reason || {}).reduce((a: number, b) => a + (b as number), 0)).toBe(c.scenarios_not_evaluated);
    }), { numRuns: 300 });
  });
  it('the per-key sum over any split of the lots into batches equals the sum over the whole', () => {
    fc.assert(fc.property(fc.array(lotArb, { minLength: 1, maxLength: 6 }), fc.nat(), (lots, cut) => {
      const each = lots.map((l) => census(rowsOf(l)));
      const at = cut % (lots.length + 1);
      const whole = sum(each);
      expect(sum([sum(each.slice(0, at)), sum(each.slice(at))])).toEqual(whole);
      expect(whole.scenarios_computed).toBe(lots.reduce((a, l) => a + oracle(rowsOf(l)).computed, 0));
    }), { numRuns: 200 });
  });
});
