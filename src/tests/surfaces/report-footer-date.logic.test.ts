// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (the footer data date row: the report footer's "Data as of" reads the lot's by-law
//            results date, bylaw_resolution_lots.resolved_at, through one new source kind of the closed binding set), FE-18 and FE-27 (the closed binding
//            set; a parcels column), FE-05 (the server formats every shown value), FE-34 (the page contract).
//
// MF-106 (task-484, the footer date commit; RR-0661 Q2 "2. Yes approve it", RR-0664 "approved") · the lock of the footer date row:
// (a) the closed binding set names the new kind once, with its register row, the migration-column resolver and the table it reads;
// (b) the declaration binds the footer date to bylaw_resolution_lots:resolved_at and RS-1 resolves it against that table's migration columns, while a
//     member that is not a column of that table, or the same member under the parcels kind, fails RS-1 (red on a planted declaration);
// (c) the page table's footer G2 part is a value bound to that field with the data_date rule (no longer pending), and the words are a page text;
// (d) the producer formats the stored date to "Data as of <date>" (the en-CA date in Toronto, the loading screen's "By-law results dated" form) and sends
//     no value for a lot with no by-law results row (the page then shows the ruled dash), never a sample date;
//     dated note 2026-12-01 (task-484 round 1 fix, grounder G8-2; prior text kept above): the date reads the report's own D Mon YYYY form, "30 Nov 2026",
//     as the approved report B.html line 962 draws it ("Data as of 11 Nov 2026"), through formatDateDmyFixed (lot-size-entry.ts), still the Toronto day;
// (e) the stored read takes the date from the lot's own bylaw_resolution_lots row (keyed by parcels.id) inside the one static parcels statement.
// No DB, no network.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { pageBindings, projectStoredPage, type LotStamp } from '@/lib/report-projection/project';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { formatDataDate, versionLine } from '@/lib/report-projection/format';
import fc from 'fast-check';
import { formatDateDmyFixed } from '@/lib/parcels/lot-size-entry';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON and an untyped .mjs module under test
const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const readJson = (rel: string): Json => JSON.parse(read(rel));
const RS: Json = await import(pathToFileURL(path.join(ROOT, 'scripts/analysis/report-schema.mjs')).href);
const KIND = 'bylaw_resolution_lots';
const FIELD = 'resolved_at';
const fresh = (): Json => structuredClone(RS.loadInputs(ROOT));
const rs1 = (inputs: Json): Json => RS.evaluate(inputs).gates.find((g: Json) => g.id === 'RS-1');
const dateField = (inputs: Json): Json => inputs.decl.sections.flatMap((s: Json) => s.fields).find((f: Json) => f.name === FIELD);
const STAMP: LotStamp = { lot_gate: null, table_version: 'T484', evaluator_version: 'T484' };
const lot = (resolved: unknown) => ({ id: 484, parcel_id: 'T484-LOT', address: null, zoning: null, columns: { lot_size_sqm: '300', [FIELD]: resolved } });
const footerKey = (): string => {
  const b = pageBindings().find((x) => x.field === FIELD);
  if (!b) throw new Error('no footer date binding');
  return b.key;
};

describe('(a) the closed binding set names the footer date source', () => {
  it('one new kind: its register row, the migration-column resolver and its own table', () => {
    const src = readJson('scripts/surfaces/_schema/binding-sources.json').sources[KIND];
    expect(src).toBeDefined();
    expect([src.register, src.resolver, src.table, src.file]).toEqual(['FE-64', 'migration_column', KIND, 'migrations']);
  });
});

describe('(b) the declaration binds the footer date and RS-1 resolves it against its own table', () => {
  it('the committed declaration: one field, bylaw_resolution_lots:resolved_at, and RS-1 is green', () => {
    const inp = fresh();
    const hits = inp.decl.sections.flatMap((s: Json) => s.fields).filter((f: Json) => f.name === FIELD);
    expect(hits.map((f: Json) => f.source)).toEqual([`${KIND}:${FIELD}`]);
    expect(rs1(inp).failing).toEqual([]);
  });
  it('RED: a member that is not a column of bylaw_resolution_lots fails RS-1', () => {
    const inp = fresh();
    dateField(inp).source = `${KIND}:not_a_column`;
    const g = rs1(inp);
    expect(g.state).toBe('FAIL');
    expect(g.failing.join('\n')).toContain('not_a_column');
  });
  it('RED: the same member under the parcels kind fails RS-1 (resolved_at is not a parcels column)', () => {
    const inp = fresh();
    dateField(inp).source = `parcels:${FIELD}`;
    expect(rs1(inp).failing.join('\n')).toContain(`parcels:${FIELD}`);
  });
});

describe('(c) the footer G2 part is a bound value, its words a page text', () => {
  it('the footer sources part binds the field with the data_date rule and is not pending', () => {
    const footer = (readJson('scripts/surfaces/_schema/report-page.json').sections as Json[]).find((s) => s.id === 'footer') as Json;
    const g2 = (footer.parts as Json[]).find((p) => p.brief === 'G2') as Json;
    expect([g2.role, g2.field, g2.rule, g2.pending]).toEqual(['sources', FIELD, 'data_date', undefined]);
    const t = readJson('scripts/surfaces/_schema/report-presentation.json').page['footer.data_as_of'];
    expect(t).toBe('Data as of {date}');
  });
});

describe('(d) the producer formats the stored date; no row, no value', () => {
  it('a stored timestamp shows as "Data as of" and the Toronto date in the report form D Mon YYYY', () => {
    const { response } = projectStoredPage({ lot: lot(new Date('2026-11-30T15:00:00Z')), stamp: STAMP, rows: [], current: CURRENT_SEED_SHAS });
    expect(response.values[footerKey()]).toBe('Data as of 30 Nov 2026');
  });
  it('the Toronto day, not the UTC day, on both sides of Toronto midnight (UTC-5 in winter)', () => {
    expect(formatDataDate('2026-12-01T03:30:00Z', formatDateDmyFixed)).toBe('30 Nov 2026'); // 22:30 on 30 Nov in Toronto
    expect(formatDataDate('2026-12-01T04:59:00Z', formatDateDmyFixed)).toBe('30 Nov 2026'); // 23:59 on 30 Nov in Toronto
    expect(formatDataDate('2026-12-01T05:00:00Z', formatDateDmyFixed)).toBe('1 Dec 2026'); // 00:00 on 1 Dec in Toronto
    expect(formatDataDate(new Date('2026-09-05T03:59:00Z'), formatDateDmyFixed)).toBe('4 Sep 2026'); // UTC-4 in summer; Sep, not Sept
  });
  it('a lot with no by-law results row (null), or a value that is not a date, sends no value', () => {
    for (const v of [null, undefined, 'not a date', 42]) {
      const { response } = projectStoredPage({ lot: lot(v), stamp: STAMP, rows: [], current: CURRENT_SEED_SHAS });
      expect(Object.hasOwn(response.values, footerKey()), String(v)).toBe(false);
    }
  });
});

describe("(e) the stored read takes the date from the lot's own by-law results row", () => {
  it('one static parcels statement reads bylaw_resolution_lots.resolved_at by parcels.id', () => {
    const src = read('src/lib/report-projection/read-stored.ts');
    const sql = /const PARCEL_SQL = `([\s\S]*?)`;/.exec(src)?.[1] ?? '';
    expect(sql).toMatch(/\(SELECT l\.resolved_at FROM bylaw_resolution_lots l WHERE l\.parcel_id = parcels\.id\) AS resolved_at/);
    expect(sql).not.toMatch(/\$\{/);
  });
});

// task-522 (MF-127), dated 2026-12-07: the FE-64 source kind gains its second member, table_version, bound by bylaw_version with the rule version_line (the
// size sheet line "Calculated <date> · by-law data version <8 hex>", draft v3 B-current.html:1812; RR-0867 item 3 and RR-0794 as a Reading). The guard is
// dispatched on rule: data_date binds resolved_at only, version_line binds table_version only, and the source binds no other rule.
describe('(f) task-522: the version line, the second member of the by-law results source', () => {
  const declOf = (): Json[] => (readJson('scripts/surfaces/_schema/report-v2.decl.json').sections as Json[]).flatMap((s) => s.fields as Json[]);
  const pageWith = (part: Json): Json => ({ sections: [{ kind: 'option', id: 'o1', scenario: 'detached_house/pitched', parts: [part] }] });
  const fields = (src: string): Json[] => [{ name: 'f1', source: src, path: 'parcel.bylaw_results.f1' }];
  it('the exact list of bylaw_resolution_lots field names in the declaration', () => {
    expect(declOf().filter((f) => String(f.source).startsWith(`${KIND}:`)).map((f) => f.name).sort()).toEqual(['bylaw_version', 'resolved_at']);
    expect(declOf().find((f) => f.name === 'bylaw_version')?.source).toBe(`${KIND}:table_version`);
  });
  // task-132 (MF-119 C1b, dated 2026-12-18; orchestrator decision 2026-12-18 "task-132 Files line, two more exact pins"): Option 3's size sheet binds the
  // version line (plan 2.4, size.panel.ver binds bylaw_version); Option 4 joins at C2. Prior form: 'the committed o1 and o2 size.panel.ver parts ...', exactly
  // [['o1', 'version_line', 'o1.size.ver'], ['o2', 'version_line', 'o2.size.ver']].
  // task-132 (MF-119 C2, dated 2026-12-19): Option 4's size sheet binds the version line too; prior form (C1b): 'the committed o1 to o3 size.panel.ver parts ...',
  // exactly the o1 to o3 rows.
  // task-138 (MF-141 C2, dated 2026-12-20; plan 3.1 item 5): o7, o9 to o13 bind it too; prior title 'the committed o1 to o4 size.panel.ver parts bind bylaw_version with the version_line rule', prior list o1 to o4.
  it('the committed o1 to o4 and the six renovation size.panel.ver parts bind bylaw_version with the version_line rule', () => {
    const vs = pageBindings().filter((b) => b.field === 'bylaw_version');
    expect(vs.map((b) => [b.section, b.rule, b.key])).toEqual([['o1', 'version_line', 'o1.size.ver'], ['o2', 'version_line', 'o2.size.ver'], ['o3', 'version_line', 'o3.size.ver'], ['o4', 'version_line', 'o4.size.ver'], ['o7', 'version_line', 'o7.size.ver'], ['o9', 'version_line', 'o9.size.ver'], ['o10', 'version_line', 'o10.size.ver'], ['o11', 'version_line', 'o11.size.ver'], ['o12', 'version_line', 'o12.size.ver'], ['o13', 'version_line', 'o13.size.ver']]);
  });
  it('RED: the guard refuses data_date on table_version, version_line on resolved_at, version_line on parcels and a text rule on the source', () => {
    expect(() => pageBindings(pageWith({ role: 'size.panel.ver', field: 'f1', rule: 'data_date', key: 'k' }), fields(`${KIND}:table_version`))).toThrow(/data_date rule binds the column resolved_at only/);
    expect(() => pageBindings(pageWith({ role: 'size.panel.ver', field: 'f1', rule: 'version_line', key: 'k' }), fields(`${KIND}:resolved_at`))).toThrow(/version_line rule binds the column table_version only/);
    expect(() => pageBindings(pageWith({ role: 'size.panel.ver', field: 'f1', rule: 'version_line', key: 'k' }), fields('parcels:is_corner_lot'))).toThrow(/bind the bylaw_resolution_lots source only/);
    expect(() => pageBindings(pageWith({ role: 'size.panel.ver', field: 'f1', rule: 'text', key: 'k' }), fields(`${KIND}:table_version`))).toThrow(/bind the bylaw_resolution_lots source only/);
  });
  const HEX = '4e7ea5d17e90a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a';
  const lotV = (resolved: unknown, hex: unknown) => ({ id: 522, parcel_id: 'T522-LOT', address: null, zoning: null, columns: { lot_size_sqm: '300', resolved_at: resolved, table_version: hex } });
  it('versionLine: the v3 line from the date and the first 8 hex; a 04:30 UTC row reads the Toronto day', () => {
    const text = readJson('scripts/surfaces/_schema/report-presentation.json').page['panel.size.ver'];
    expect(text).toBe('Calculated {date} · by-law data version {version}');
    expect(versionLine('2026-11-11T15:00:00Z', HEX, text, formatDateDmyFixed)).toBe('Calculated 11 Nov 2026 · by-law data version 4e7ea5d1');
    expect(versionLine('2026-11-12T04:30:00Z', HEX, text, formatDateDmyFixed)).toBe('Calculated 11 Nov 2026 · by-law data version 4e7ea5d1');
    for (const [d, h] of [[null, HEX], ['2026-11-11T15:00:00Z', null], [null, null], ['not a date', HEX], ['2026-11-11T15:00:00Z', 'zz']] as const) expect(versionLine(d, h, text, formatDateDmyFixed)).toBeNull();
  });
  it('versionLine property: for any 64-hex input the version is its first 8 characters; a null date or hex gives null', () => {
    fc.assert(fc.property(fc.stringMatching(/^[0-9a-f]{64}$/), (h) => {
      expect(versionLine('2026-11-11T15:00:00Z', h, '{version}', formatDateDmyFixed)).toBe(h.slice(0, 8));
      expect(versionLine(null, h, '{version}', formatDateDmyFixed)).toBeNull();
      expect(versionLine('2026-11-11T15:00:00Z', null, '{version}', formatDateDmyFixed)).toBeNull();
    }));
  });
  it('the producer fills o1.size.ver and o2.size.ver from the lot row; no by-law results row sends no value', () => {
    const { response } = projectStoredPage({ lot: lotV(new Date('2026-11-11T15:00:00Z'), HEX), stamp: STAMP, rows: [], current: CURRENT_SEED_SHAS });
    expect([response.values['o1.size.ver'], response.values['o2.size.ver']]).toEqual(['Calculated 11 Nov 2026 · by-law data version 4e7ea5d1', 'Calculated 11 Nov 2026 · by-law data version 4e7ea5d1']);
    const none = projectStoredPage({ lot: lotV(null, null), stamp: STAMP, rows: [], current: CURRENT_SEED_SHAS }).response;
    expect(['o1.size.ver', 'o2.size.ver'].some((k) => Object.hasOwn(none.values, k))).toBe(false);
  });
  it('one static parcels statement reads the table_version of the same row as hex', () => {
    const sql = /const PARCEL_SQL = `([\s\S]*?)`;/.exec(read('src/lib/report-projection/read-stored.ts'))?.[1] ?? '';
    expect(sql).toMatch(/\(SELECT encode\(l\.table_version, 'hex'\) FROM bylaw_resolution_lots l WHERE l\.parcel_id = parcels\.id\) AS table_version/);
  });
});
