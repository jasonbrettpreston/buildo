// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-68 (the bylaw_results source; FE-18 the closed binding set, FE-65 and FE-67
//            the new-kind and part precedents); docs/specs/02-web-admin/126_maxbld_surface_standard.md 5.0 and 11a.1; scripts/surfaces/_schema/binding-sources.json
//            (bylaw_results) and scripts/surfaces/_schema/bylaw-results-contract.json; migrations/329_resolve_bylaws_reno_targets.sql (the two views).
//
// MF-125 (task-520 C1; RR-1068, operator, verbatim: "TASK 520 - yes, ... ensure the most recent addition of the mock report is followed",
// ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5712). The lock of the bylaw_results source: the source names the contract file; RS-1 refuses a
// bylaw_results member the contract does not hold, a contract target that is no pair of its view and a contract column its view lacks (both ways); the views
// are read from the newest migration that creates them; Sides on Options 1 and 2 reads the class of the option (detached_house) and the target
// principal.side_setback_m with the length rule; a thrown read is logged and gives zero rows on both readers, and the Tracked Lots read asks for none.
// Every check is proven red on a planted copy of the live files (changed in memory) and green on the committed tree. No DB, no network.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const clientQuery = vi.fn();
vi.mock('@/lib/db/client', () => ({ pool: { query: vi.fn(), connect: async () => ({ query: (...a: unknown[]) => clientQuery(...a), release: () => undefined }) } }));
const logError = vi.fn();
vi.mock('@/lib/logger', () => ({ logInfo: vi.fn(), logWarn: vi.fn(), logError: (...a: unknown[]) => logError(...a) }));

import { bylawRowOf, pageBindings, projectStoredPage, type BylawResultRow } from '@/lib/report-projection/project';
import { bylawResultsOrNone, readBylawResults, readStoredPage, readStoredRecord, type Queryable } from '@/lib/report-projection/read-stored';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { makeLotStamp, makeStoredParcelRow, makeStoredScenarioRow } from '../factories';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped JSON and .mjs module surface
const ROOT = process.cwd();
const RS: Json = await import(pathToFileURL(path.join(ROOT, 'scripts/analysis/report-schema.mjs')).href);
const fresh = (): Json => structuredClone(RS.loadInputs(ROOT));
const rs1 = (inputs: Json): Json => RS.evaluate(inputs).gates.find((x: Json) => x.id === 'RS-1');

const row = (o: Partial<BylawResultRow> = {}): BylawResultRow => ({ class: 'detached_house', structure: 'principal', target: 'side_setback_m', option: null, status: 'applies', value_kind: 'number', value: 0.9, evidence_ref: '10.10.40.70(3)', lot_gate: null, ...o });
const LOT = { id: 7, parcel_id: 'P-123', address: '1 Test St', zoning: 'R', columns: {} };
const project = (bylaws: BylawResultRow[] | undefined, gate: string | null = null): Record<string, string> => projectStoredPage({
  lot: LOT, stamp: makeLotStamp({ lot_gate: gate }), current: CURRENT_SEED_SHAS, rows: [makeStoredScenarioRow({ building_type: 'detached_house', field_id: 'permitted', status: 'permitted' })],
  ...(bylaws !== undefined ? { bylaws } : {}),
}).response.values;

describe('FE-68 the bylaw_results source (task-520 C1)', () => {
  it('is in the closed set: register FE-68, resolver contract_id, the contract file', () => {
    expect(fresh().bindingSources.sources.bylaw_results).toMatchObject({ register: 'FE-68', resolver: 'contract_id', file: 'scripts/surfaces/_schema/bylaw-results-contract.json' });
  });
  it('RS-1 passes on the committed tree and refuses a field member the contract does not hold (RED planted)', () => {
    expect(rs1(fresh()).failing).toEqual([]);
    const a = fresh();
    const f = a.decl.sections.flatMap((s: Json) => s.fields).find((x: Json) => x.name === 'bylaw_side_setback_m');
    expect(f.source).toBe('bylaw_results:principal.side_setback_m');
    f.source = 'bylaw_results:principal.no_such_target';
    expect(rs1(a).failing.some((x: string) => x.includes('principal.no_such_target is not a target of the bylaw_results contract'))).toBe(true);
  });
  it('RS-1 both ways (RED planted): a target that is no pair of its view, a target in the wrong view, a column its view lacks', () => {
    const a = fresh();
    a.bylawResultsContract.targets['principal.no_such_target'] = { view: 'class' };
    expect(rs1(a).failing.some((x: string) => x.includes('principal.no_such_target is not a (structure, target) pair of bylaw_resolution_results'))).toBe(true);
    const b = fresh();
    b.bylawResultsContract.targets['principal.side_setback_m'] = { view: 'option' };
    expect(rs1(b).failing.some((x: string) => x.includes('principal.side_setback_m is not a (structure, target) pair of bylaw_resolution_option_results'))).toBe(true);
    const c = fresh();
    c.bylawResultsContract.columns.class.push('no_such_column');
    expect(rs1(c).failing.some((x: string) => x.includes('column no_such_column is not a column of bylaw_resolution_results'))).toBe(true);
  });
  // task-520 round 1 (grounder Sonnet-Out-G520R1, out-code-review-p2#5; dated 2026-12-11): the roof-form check of bylawContractProblems is proven to fire.
  it('RS-1 (RED planted): an option-view target with no row for a roof form a page option names is refused, naming the target and the roof', () => {
    const a = fresh();
    a.view_defs.bylaw_resolution_option_results.options = a.view_defs.bylaw_resolution_option_results.options.filter((x: string) => x !== 'principal.height_m.pitched');
    expect(rs1(a).failing).toContain('bylaw_results: target principal.height_m has no pitched row in bylaw_resolution_option_results');
    expect(rs1(fresh()).failing).toEqual([]);
  });
  // task-520 round 1 (grounder Sonnet-Out-G520R1, out-code-review-p3#2; dated 2026-12-11): the contract's value words are exactly the six the producer needs,
  // each resolving to a non-empty page text (project.ts throws at load on an empty one; a missing key would leave bylawValueText without its word).
  it('the contract values are exactly the six value words, each a non-empty page text', () => {
    const c = fresh().bylawResultsContract;
    expect(Object.keys(c.values).sort()).toEqual(['each', 'no_limit', 'not_applicable', 'not_evaluated', 'slope', 'times_lot_area']);
    const page = fresh().presentation.page as Record<string, string>;
    for (const [k, key] of Object.entries(c.values as Record<string, string>)) expect(page[key], k).toEqual(expect.stringMatching(/\S/));
  });
  it('the views are read from the newest migration that creates them (329): every contract column, the side yard pair and the two roof rows', () => {
    const v = RS.viewDefs(ROOT);
    expect(v.bylaw_resolution_results.migration).toMatch(/^329_/);
    expect(v.bylaw_resolution_option_results.migration).toMatch(/^329_/);
    const c = fresh().bylawResultsContract;
    for (const col of c.columns.class) expect(v.bylaw_resolution_results.columns).toContain(col);
    for (const col of c.columns.option) expect(v.bylaw_resolution_option_results.columns).toContain(col);
    expect(v.bylaw_resolution_results.pairs).toContain('principal.side_setback_m');
    expect(v.bylaw_resolution_option_results.options).toEqual(expect.arrayContaining(['principal.height_m.pitched', 'principal.height_m.flat_or_shallow_roof']));
  });
  // task-132 (MF-119 C1b, dated 2026-12-18; orchestrator decision 2026-12-18 "task-132 Files line, two lock tests"): Option 3 binds Sides on its From above face
  // (o3.above.sides), read by the class its section scenario names (detached_houseplex); Option 4 joins at C2. Prior form: "Sides on Options 1 and 2 ... read by
  // the class detached_house", exactly the o1 and o2 rows.
  it('Sides on Options 1 to 4 binds principal.side_setback_m with len_ft_m_paren, read by the class of each option section', () => {
    // task-520 C2 (dated 2026-12-11): the list part binds the list member too; prior form: every bylaw_results binding (the two Sides only).
    const b = pageBindings().filter((x) => x.source.kind === 'bylaw_results' && x.source.member !== 'list');
    expect(b.map((x) => [x.section, x.key, x.rule, x.building_type, x.source.kind === 'bylaw_results' ? x.source.member : ''])).toEqual([
      ['o1', 'o1.above.sides', 'len_ft_m_paren', 'detached_house', 'principal.side_setback_m'],
      ['o2', 'o2.above.sides', 'len_ft_m_paren', 'detached_house', 'principal.side_setback_m'],
      ['o3', 'o3.above.sides', 'len_ft_m_paren', 'detached_houseplex', 'principal.side_setback_m'],
      // task-132 (MF-119 C2, dated 2026-12-19): the o4 row joins, read by the class house_with_secondary_suite; prior form: the o1 to o3 rows.
      ['o4', 'o4.above.sides', 'len_ft_m_paren', 'house_with_secondary_suite', 'principal.side_setback_m'],
    ]);
  });
  it('the join by class: 0.9 m of detached_house reads 3.0 ft (0.90 m); a row of another class or of the option view gives the dash (RED wrong class)', () => {
    expect([project([row()])['o1.above.sides'], project([row()])['o2.above.sides']]).toEqual(['3.0 ft (0.90 m)', '3.0 ft (0.90 m)']);
    expect(project([row({ class: 'detached_houseplex' })])['o1.above.sides']).toBeUndefined();
    expect(project([row({ option: 'pitched' })])['o1.above.sides']).toBeUndefined();
    expect(bylawRowOf([row({ class: 'detached_houseplex' })], 'detached_house', 'principal.side_setback_m', 'pitched')).toBeUndefined();
  });
  it('no row, no read, a gated lot, a row that does not apply or has no number: Sides sends no value (the dash)', () => {
    expect(project([])['o1.above.sides']).toBeUndefined();
    expect(project(undefined)['o1.above.sides']).toBeUndefined();
    expect(project([row({ lot_gate: 'G1' })], 'G1')['o1.above.sides']).toBeUndefined();
    expect(project([row({ status: 'not_applicable', value_kind: null, value: null })])['o1.above.sides']).toBeUndefined();
    expect(project([row({ value_kind: 'unlimited', value: null })])['o1.above.sides']).toBeUndefined();
    expect(project([row({ value: null })])['o1.above.sides']).toBeUndefined();
  });
});

describe('FE-68 the by-law results read: a failure is caught and gives zero rows on both readers (FE-54)', () => {
  beforeEach(() => { clientQuery.mockReset(); logError.mockReset(); });
  it('bylawResultsOrNone: a thrown read is logged with the parcel id only and gives zero rows', async () => {
    await expect(bylawResultsOrNone(async () => { throw new Error('statement timeout'); }, 'P-123')).resolves.toEqual([]);
    expect(logError).toHaveBeenCalledTimes(1);
    expect(logError.mock.calls[0]?.[0]).toBe('report-bylaws');
    expect(logError.mock.calls[0]?.[2]).toEqual({ parcelId: 'P-123' });
  });
  it('readBylawResults runs on its own transaction under the neighbours time limit and reads both views by parcels.id and class', async () => {
    const seen: string[] = [];
    const tx = async <T,>(fn: (c: Queryable) => Promise<T>): Promise<T> => fn({ query: (async (text: string, params?: unknown[]) => {
      seen.push(text);
      if (/FROM logic_variables WHERE variable_key = \$1/.test(text)) return { rows: [{ variable_value: '5000' }] };
      if (/set_config\('lock_timeout'/.test(text)) return { rows: [{}] };
      if (/FROM bylaw_resolution_results/.test(text)) { expect(params?.[0]).toBe(7); expect(params?.[1]).toContain('detached_house'); expect(params?.[2]).toContain('principal.side_setback_m'); return { rows: [row()] }; }
      throw new Error(`unexpected query: ${text}`);
    }) as unknown as Queryable['query'] });
    await expect(readBylawResults(LOT, tx)).resolves.toEqual([row()]);
    expect(seen.some((t) => /UNION ALL/.test(t) && /FROM bylaw_resolution_option_results/.test(t))).toBe(true);
    expect(seen.some((t) => /SELECT \*/.test(t))).toBe(false);
  });
  const fakeDb = (bylaw: 'rows' | 'throws'): Queryable & { texts: string[] } => {
    const texts: string[] = [];
    return { texts, query: (async (text: string) => {
      texts.push(text);
      if (/FROM parcels WHERE parcel_id = \$1/.test(text)) return { rows: [makeStoredParcelRow()] };
      if (/FROM bylaw_resolution_lot_stamps/.test(text)) return { rows: [makeLotStamp()] };
      if (/to_regclass/.test(text)) return { rows: [{ present: true }] };
      if (/FROM parcel_maxbld_scenarios/.test(text)) return { rows: [makeStoredScenarioRow()] };
      if (/AS read_at/.test(text)) return { rows: [{ read_at: '2026-12-11T00:00:00Z', input_stamp: null, lot_area_sqm: null, owner_input: null }] };
      if (/FROM parcel_report_records/.test(text)) return { rows: [] };
      if (/FROM bylaw_resolution_results/.test(text)) { if (bylaw === 'throws') throw new Error('relation does not exist'); return { rows: [row()] }; }
      if (/AS centroid_lat/.test(text)) throw new Error('neighbours not under test');
      throw new Error(`unexpected query: ${text}`);
    }) as unknown as Queryable['query'] };
  };
  it('the admin preview (readStoredPage): a throwing by-law read still serves the page, Sides has no value; with rows Sides is sent', async () => {
    const bad = await readStoredPage(fakeDb('throws'), 'P-123');
    expect(bad?.response.values['o1.above.sides']).toBeUndefined();
    expect(logError.mock.calls.map((c) => c[0])).toContain('report-bylaws');
    const good = await readStoredPage(fakeDb('rows'), 'P-123');
    expect(good?.response.values['o1.above.sides']).toBe('3.0 ft (0.90 m)');
  });
  it('the customer read (readStoredRecord): with bylaws: true a throwing read on its own client still serves; without it (the Tracked Lots list) no by-law statement runs', async () => {
    clientQuery.mockImplementation(async (text: string) => {
      if (/^(BEGIN|COMMIT|ROLLBACK)$/.test(text)) return { rows: [] };
      if (/FROM logic_variables WHERE variable_key = \$1/.test(text)) return { rows: [{ variable_value: '5000' }] };
      if (/set_config\('lock_timeout'/.test(text)) return { rows: [{}] };
      if (/FROM bylaw_resolution_results/.test(text)) throw new Error('canceling statement due to statement timeout');
      throw new Error(`unexpected client query: ${text}`);
    });
    const plain = fakeDb('rows');
    await expect(readStoredRecord(plain, 'P-123', 'S1')).resolves.not.toBeNull();
    expect(plain.texts.some((t) => /bylaw_resolution_results/.test(t))).toBe(false);
    expect(clientQuery).not.toHaveBeenCalled();
    const asked = await readStoredRecord(fakeDb('rows'), 'P-123', 'S1', undefined, { bylaws: true });
    expect(asked).not.toBeNull();
    expect(clientQuery.mock.calls.some((c) => /FROM bylaw_resolution_results/.test(String(c[0])))).toBe(true);
    expect(logError.mock.calls.map((c) => [c[0], c[2]])).toContainEqual(['report-bylaws', { parcelId: 'P-123' }]);
  });
});
