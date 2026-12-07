// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (the neighbourhoods source row: the About this lot Neighbourhood row reads the
//            lot's stored neighbourhood name, neighbourhoods.name through parcels.neighbourhood_id, through one new source kind of the closed binding set),
//            FE-18 and FE-27 (the closed binding set; a parcels column), FE-64 (the precedent: a stored source kind with its own table), FE-05 (the server
//            formats every shown value), FE-34 (the page contract).
//
// MF-121 (task-518 commit 1a; RR-0866 "We have a nieghborhood table - every lot has an neighborhood id. For me this is the only gap."; RR-0867 item 1;
// RR-0664 the binding-sources.json sign-off form) · the lock of the neighbourhoods source row:
// (a) the closed binding set names the new kind once, with its register row, the migration-column resolver and the table it reads;
// (b) the declaration binds neighbourhood_name to neighbourhoods:name and RS-1 resolves it against that table's migration columns, while a member that is
//     not a column of that table, or the same member under the parcels kind, fails RS-1 (red on a planted declaration);
// (c) the stored read takes the name inside the one static parcels statement, joined on the serial key neighbourhoods.id (migration 013:5) =
//     parcels.neighbourhood_id (migration 196:8), never on the City id neighbourhoods.neighbourhood_id (013:6);
// (d) the producer's binding check: the neighbourhoods kind binds the text rule only and the name column only;
// commit 1b (task-518, the lot section):
// (e) the page table's F16 value part is bound to neighbourhood_name with the text rule (no longer pending), and a lot with no name shows the dash;
// (f) the stored read and the producer send the name as stored ("Annex (95)" keeps its "(95)"); a null neighbourhood_id (the subselect gives null), an
//     empty and a whitespace name each send no value.
// No DB, no network.
import { describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { pageBindings, projectStoredPage, type LotStamp } from '@/lib/report-projection/project';
import { readLotFacts } from '@/lib/report-projection/read-stored';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { buildPage } from '@/lib/surfaces/report/core';
import { reportCtx } from '@/lib/surfaces/report/data';
import { makeStoredParcelRow } from '../factories';

// The stored read is called with its own scripted query below; the shared pool is never used (no DB).
vi.mock('@/lib/db/client', () => ({ pool: {} }));

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON and an untyped .mjs module under test
const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const readJson = (rel: string): Json => JSON.parse(read(rel));
const RS: Json = await import(pathToFileURL(path.join(ROOT, 'scripts/analysis/report-schema.mjs')).href);
const KIND = 'neighbourhoods';
const FIELD = 'neighbourhood_name';
const fresh = (): Json => structuredClone(RS.loadInputs(ROOT));
const rs1 = (inputs: Json): Json => {
  const gate = RS.evaluate(inputs).gates.find((g: Json) => g.id === 'RS-1');
  expect(gate, 'the RS-1 gate of report-schema.mjs').toBeDefined();
  return gate;
};
const declFields = (): Json[] => (readJson('scripts/surfaces/_schema/report-v2.decl.json').sections as Json[]).flatMap((s) => s.fields as Json[]);
const nameField = (inputs: Json): Json => inputs.decl.sections.flatMap((s: Json) => s.fields).find((f: Json) => f.name === FIELD);
/** The parcels statement of the stored read, whitespace squashed. */
const parcelSql = (): string => (/const PARCEL_SQL = `([\s\S]*?)`;/.exec(read('src/lib/report-projection/read-stored.ts'))?.[1] ?? '').replace(/\s+/g, ' ');
const JOIN = /\(SELECT n\.name FROM neighbourhoods n WHERE n\.id = parcels\.neighbourhood_id\) AS neighbourhood_name/;
/** The committed page table with the lot section's F16 value part bound to the neighbourhood name with the given rule. */
const pageWithF16 = (rule: string): Json => {
  const page = structuredClone(readJson('scripts/surfaces/_schema/report-page.json'));
  const lot = (page.sections as Json[]).find((s) => s.id === 'lot') as Json;
  const i = (lot.parts as Json[]).findIndex((p) => p.brief === 'F16' && p.role === 'row.value');
  lot.parts[i] = { role: 'row.value', brief: 'F16', field: FIELD, key: 'lot.neighbourhood.value', rule };
  return page;
};
/** The committed declaration's fields with neighbourhood_name's source replaced. */
const fieldsWithSource = (source: string): Json[] => declFields().map((f) => (f.name === FIELD ? { ...f, source } : f));

describe('(a) the closed binding set names the neighbourhoods source', () => {
  it('one new kind: its register row, the migration-column resolver and its own table', () => {
    const src = readJson('scripts/surfaces/_schema/binding-sources.json').sources[KIND];
    expect(src).toBeDefined();
    expect([src.register, src.resolver, src.table, src.file]).toEqual(['FE-66', 'migration_column', KIND, 'migrations']);
    expect(String(src.member)).toMatch(/neighbourhoods row whose id is parcels\.neighbourhood_id/);
  });
});

describe('(b) the declaration binds the neighbourhood name and RS-1 resolves it against its own table', () => {
  it('the committed declaration: one field, neighbourhoods:name at parcel.neighbourhood.neighbourhood_name (RS-0: the name is the path leaf), and RS-1 is green', () => {
    const inp = fresh();
    const hits = inp.decl.sections.flatMap((s: Json) => s.fields).filter((f: Json) => f.name === FIELD);
    expect(hits.map((f: Json) => [f.source, f.path])).toEqual([[`${KIND}:name`, 'parcel.neighbourhood.neighbourhood_name']]);
    expect(rs1(inp).failing).toEqual([]);
  });
  it('RED: a member that is not a column of neighbourhoods fails RS-1', () => {
    const inp = fresh();
    nameField(inp).source = `${KIND}:not_a_column`;
    const g = rs1(inp);
    expect(g.state).toBe('FAIL');
    expect(g.failing.join('\n')).toContain('not_a_column');
  });
  it('RED: the same member under the parcels kind fails RS-1 (name is not a parcels column)', () => {
    const inp = fresh();
    nameField(inp).source = 'parcels:name';
    expect(rs1(inp).failing.join('\n')).toContain('parcels:name');
  });
});

describe("(c) the stored read takes the name inside the one static parcels statement, on the serial key", () => {
  it('the parcels statement joins neighbourhoods.id = parcels.neighbourhood_id, with no interpolated text', () => {
    const sql = parcelSql();
    expect(sql).toMatch(JOIN);
    expect(sql).not.toMatch(/\$\{/);
  });
  it('RED: a planted statement joining the City id n.neighbourhood_id (migration 013:6) fails the check', () => {
    const planted = parcelSql().replace('WHERE n.id = parcels.neighbourhood_id', 'WHERE n.neighbourhood_id = parcels.neighbourhood_id');
    expect(planted).not.toBe(parcelSql());
    expect(planted).not.toMatch(JOIN);
  });
});

describe('(d) the neighbourhoods kind binds the text rule and the name column only', () => {
  it('F16 bound to neighbourhoods:name with the text rule is accepted', () => {
    const b = pageBindings(pageWithF16('text'), declFields()).filter((x) => x.source.kind === KIND);
    expect(b.map((x) => [x.key, x.rule, x.source.kind === KIND ? x.source.column : ''])).toEqual([['lot.neighbourhood.value', 'text', 'name']]);
  });
  it('RED: the neighbourhoods kind with a rule other than text is refused', () => {
    expect(() => pageBindings(pageWithF16('yes_no'), declFields())).toThrow(/neighbourhoods source binds the text rule and the name column only/);
  });
  it('RED: the neighbourhoods kind with a column other than name is refused', () => {
    expect(() => pageBindings(pageWithF16('text'), fieldsWithSource(`${KIND}:neighbourhood_id`))).toThrow(/neighbourhoods source binds the text rule and the name column only/);
  });
});

describe('(e) the F16 value part is bound, and a lot with no name shows the dash', () => {
  const lotParts = (): Json[] => ((readJson('scripts/surfaces/_schema/report-page.json').sections as Json[]).find((s) => s.id === 'lot') as Json).parts as Json[];
  it('F16 binds neighbourhood_name with the text rule under lot.neighbourhood.value, is not pending and carries no task tag', () => {
    const v = lotParts().find((p) => p.brief === 'F16' && p.role === 'row.value') as Json;
    expect([v.field, v.rule, v.key, v.pending, v.task]).toEqual([FIELD, 'text', 'lot.neighbourhood.value', undefined, undefined]);
  });
  it('RED: F16 with no neighbourhood value is built as the ruled dash (states.null_value), never a sample', () => {
    const response = structuredClone(JSON.parse(read('src/tests/fixtures/report-page/v21.web.json')).response_fixture) as Json;
    delete response.values['lot.neighbourhood.value'];
    const lot = (buildPage(response, reportCtx).sections as Json[]).find((s) => s.kind === 'lot_facts') as Json;
    const f16 = (lot.parts as Json[]).find((p) => p.brief === 'F16' && p.role === 'row.value') as Json;
    const dash = readJson('scripts/surfaces/_schema/report-presentation.json').states.null_value;
    expect(dash).toBe('—');
    expect([f16.kind, f16.text]).toEqual(['value', dash]);
  });
});

describe('(f) the stored read and the producer send the name as stored; no name, no value', () => {
  const STAMP: LotStamp = { lot_gate: null, table_version: 'T518', evaluator_version: 'T518' };
  const key = (): string => {
    const binding = pageBindings().find((b) => b.field === FIELD);
    expect(binding, `the page binding of ${FIELD}`).toBeDefined();
    return (binding as { key: string }).key;
  };
  // The scripted query answers the parcels statement only; any other statement the read sends fails the case by name.
  const facts = async (row: Json) => readLotFacts({
    query: (async (sql: string) => {
      expect(sql.replace(/\s+/g, ' '), 'readLotFacts sent a statement other than the parcels read').toMatch(JOIN);
      return { rows: [row] };
    }) as never,
  }, 'T518-LOT');
  const project = (name: unknown) => projectStoredPage({ lot: { id: 518, parcel_id: 'T518-LOT', address: null, zoning: null, columns: { lot_size_sqm: '300', 'neighbourhoods.name': name } }, stamp: STAMP, rows: [], current: CURRENT_SEED_SHAS }).response.values;
  it('a planted parcels row with neighbourhood_name reaches the lot facts as neighbourhoods.name, and the page as stored', async () => {
    const lot = await facts(makeStoredParcelRow({ parcel_id: 'T518-LOT', neighbourhood_name: 'Annex (95)' }));
    expect(lot?.columns['neighbourhoods.name']).toBe('Annex (95)');
    expect(key()).toBe('lot.neighbourhood.value');
    expect(project('Annex (95)')[key()]).toBe('Annex (95)');
  });
  it('RED: a null neighbourhood_id (the subselect gives null), an empty name and a whitespace name each send no value', async () => {
    const lot = await facts(makeStoredParcelRow({ parcel_id: 'T518-LOT', neighbourhood_name: null }));
    expect(lot?.columns['neighbourhoods.name']).toBeNull();
    for (const v of [null, '', '   ']) expect(Object.hasOwn(project(v), key()), JSON.stringify(v)).toBe(false);
  });
});
