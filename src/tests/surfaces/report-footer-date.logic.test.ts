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
import { formatDataDate } from '@/lib/report-projection/format';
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
