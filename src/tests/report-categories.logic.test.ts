// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-75 (the three category chips' data: the categories list, the category and
//            roof-form count of every option section, the counts the server makes and the Renovate lock), FE-05 (single source, the client counts
//            nothing), FE-31 (the chip words are page-text keys), FE-34 (the one page tree contract gains category), FE-74 (the house details lock);
//            docs/specs/02-web-admin/mcadopt-standard.md (dated note 2026-12-23: a section key and the categories list, not a 13th standard element).
//
// MF-145 (task-557, PLAN-557-v2 section 12) · the register lock of the chip data. The rulings it rests on, verbatim:
//   RR-1247 "Rental Build like in the MOCK" · RR-1312 "1. count roof forms" · RR-1326 "they can build either in all cases" and "we assume if its not a
//   vacant lot that an existing house has 6 removation options" · RR-1254 "6 with a lock like the mock" · RR-1201 "yes, 6,6,4 is correct - this should be
//   calculated by the server and subject to change depending on the lot" · RR-1327 "1 yes 2 yes 3 yes" (a not yet evaluated card counts; a lot marked
//   vacant reads Renovate 0, locked).
// C1: T12 the table membership, roof forms, order and chip words; T13 the bubble titles; T18 the server section type; T41 the record shape.
import { describe, expect, it } from 'vitest';
import reportPage from '../../scripts/surfaces/_schema/report-page.json';
import presentation from '../../scripts/surfaces/_schema/report-presentation.json';
import { RECORD_FIELDS, RECORD_SHAPE_SHA, RECORD_TYPES } from '@/lib/report-projection/project';
import { canonicalSha } from '@/lib/report-projection/settings-sha';
import { ReportPageViewSchema } from '@/app/api/parcels/lookup/types';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- the page table read as plain JSON
const TABLE = reportPage as unknown as Json;
const PAGE_TEXT = (presentation as unknown as { page: Record<string, string> }).page;
const OPTIONS: Json[] = (TABLE.sections as Json[]).filter((s) => s.kind === 'option');
const idsOf = (cat: string): string[] => OPTIONS.filter((s) => s.category === cat).map((s) => String(s.id));

describe('T12 the categories list and every option section (the mock rows, RR-1247, RR-1312)', () => {
  it('membership from the table equals the mock rows: nb o1, o2, o4, o5, o6; ren o7, o9 to o13; rent o3, o8', () => {
    expect(idsOf('nb')).toEqual(['o1', 'o2', 'o4', 'o5', 'o6']);
    expect(idsOf('ren')).toEqual(['o7', 'o9', 'o10', 'o11', 'o12', 'o13']);
    expect(idsOf('rent')).toEqual(['o3', 'o8']);
    expect(OPTIONS).toHaveLength(13);
  });
  it('roof_forms is 2 on o3, o4 and o8 and 1 elsewhere; o8 has no roof flag behind its 2 (the mock rows option-8 and option-8P)', () => {
    expect(Object.fromEntries(OPTIONS.map((s) => [s.id, s.roof_forms]))).toEqual({ o1: 1, o2: 1, o3: 2, o4: 2, o5: 1, o6: 1, o7: 1, o9: 1, o10: 1, o11: 1, o12: 1, o13: 1, o8: 2 });
    expect((TABLE.flags as string[]).filter((f) => /^roof_[a-z]+_o8$/.test(f))).toEqual([]);
  });
  it('the categories order is nb, ren, rent; only ren carries an unlock flag (house_details_entered)', () => {
    expect((TABLE.categories as Json[]).map((c) => c.id)).toEqual(['nb', 'ren', 'rent']);
    expect((TABLE.categories as Json[]).map((c) => c.unlock_flag ?? null)).toEqual([null, 'house_details_entered', null]);
    expect(TABLE.flags as string[]).toContain('house_details_entered');
  });
  it('the text keys and their page texts are New Build, Renovate Existing and Rental Build (RR-1247)', () => {
    const cats = TABLE.categories as Json[];
    expect(cats.map((c) => c.text)).toEqual(['report.new_build', 'report.renovate_existing', 'report.rental_build']);
    expect(cats.map((c) => PAGE_TEXT[c.text])).toEqual(['New Build', 'Renovate Existing', 'Rental Build']);
  });
});

describe('T13 the short titles for the top bubble', () => {
  it('every option section has a title part whose content key has a non-empty page text', () => {
    const missing = OPTIONS.filter((s) => !(s.parts as Json[]).some((p) => p.role === 'title' && typeof p.content === 'string' && typeof PAGE_TEXT[p.content] === 'string' && PAGE_TEXT[p.content] !== ''));
    expect(missing.map((s) => s.id)).toEqual([]);
  });
});

describe('T18 the server page view type (types.ts, strict)', () => {
  const VIEW = { target: 'mobile', layout: { columns: 1, details: 'collapsed', details_view: 'sheet', meta: 'x', page_break: 'x' } };
  it('a section with category parses; a stray section key is refused', () => {
    expect(ReportPageViewSchema.safeParse({ ...VIEW, sections: [{ kind: 'option', id: 'o1', category: 'nb', parts: [] }] }).success).toBe(true);
    expect(ReportPageViewSchema.safeParse({ ...VIEW, sections: [{ kind: 'option', id: 'o1', category: 'nb', roof_forms: 1, parts: [] }] }).success).toBe(false);
  });
});

describe('T41 the record shape does not move (a survive lock)', () => {
  // task-557 (MF-145 C1, dated 2026-12-23): the chip data is page-table data and a response key, never a stored field, so the record shape sha is the value it
  // read at 23f9e6f48 (prior value, unchanged): 93578a3137c2517a8dd8c65bce317bc2192de07f420c607a9809413def430640.
  it('RECORD_SHAPE_SHA equals its value at 23f9e6f48; a planted category field in RECORD_FIELDS moves it', () => {
    expect(RECORD_SHAPE_SHA).toBe('93578a3137c2517a8dd8c65bce317bc2192de07f420c607a9809413def430640');
    expect(canonicalSha({ types: RECORD_TYPES, fields: [...RECORD_FIELDS, 'category'].sort() })).not.toBe(RECORD_SHAPE_SHA);
  });
});
