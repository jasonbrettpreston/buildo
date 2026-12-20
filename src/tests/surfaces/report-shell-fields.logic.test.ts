// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (every number from the server), FE-06 (honest display), FE-34 (the page
//            contract; dated note 2026-12-01: the pending text "Not yet available"), FE-41 (the summary, eight items);
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7 (the report sub-note, dated 2026-12-01).
//
// task-484 (MF-106) · the field-table check of the report shell (RR-0646, operator: "the report should be a schema and match to the existing database
// fields"; RR-0661 A2 "Not yet available"). Every part of the shell (the address, the summary, About this lot, the footer and the frame of each of the
// eight option cards) is ONE of: a value bound to a field declared once whose source is a stored table (catalogue:<field> or parcels:<column>), a
// content text, a summary ref, or the pending text `available` whose `why` names the owner task. No content or pending text of the shell carries a
// digit (never a sample number), except the fixed position label "Option N" and a fixed title. Planted tables prove each refusal (red first).
// The frame parts of Options 1 to 3 that stay "not yet estimated" (the cost badge, sub-line and rate) are inside the option cards (task-486), not checked here.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { buildPage } from '../../lib/surfaces/report/core';
import { reportCtx } from '../../lib/surfaces/report/data';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON under test
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));
const SHELL_SECTIONS = ['address', 'summary', 'lot', 'footer'];
/** The option card frame (the shell part of each option card); the inside of each card is its own option card (task-486 and later). */
const FRAME_ROLES = ['label', 'title', 'tag', 'size.badge', 'size.label', 'size.value', 'size.unit', 'size.m2', 'cost.label', 'cost.value'];
// task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 21): the thirteen option sections of the table in page order; prior list o1 to o8.
const OPTION_IDS = ['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13', 'o8'];
/** task-138 (MF-141 C2, dated 2026-12-20): the six renovation options carry no label and no number part (acceptance 4). */
const RENO_IDS = ['o7', 'o9', 'o10', 'o11', 'o12', 'o13'];
const OWNER = /\b(task-\d+|MF-\d+|MB-\d+)\b/;
// task-484 the footer date commit (dated 2026-12-01; RR-0661 Q2, RR-0664): + bylaw_resolution_lots, the lot's by-law results row (the footer date); prior: catalogue|parcels.
// task-518 (MF-121 commit 1b, dated 2026-12-07; RR-0866): + neighbourhoods, the lot's stored neighbourhood name (F16); prior: catalogue|parcels|bylaw_resolution_lots.
const STORED_SOURCE = /^(catalogue|parcels|bylaw_resolution_lots|neighbourhoods):[a-z0-9_]+$/;
const fieldsOf = (decl: Json): Json[] => (decl.sections as Json[]).flatMap((s) => s.fields as Json[]);

/** The field-table check: every problem of the shell parts of a page table, one line each. */
function shellProblems(page: Json, decl: Json, texts: Record<string, string>): string[] {
  const out: string[] = [];
  const fields = fieldsOf(decl);
  const pendingKey = (page.pending_texts as Record<string, string>)?.available;
  for (const s of page.sections as Json[]) {
    const isOption = s.kind === 'option';
    if (!isOption && !SHELL_SECTIONS.includes(s.id)) continue;
    for (const p of s.parts as Json[]) {
      if (isOption && !FRAME_ROLES.includes(p.role)) continue;
      const at = `${String(s.id)}.${String(p.role)}#${String(p.brief)}`;
      if (p.field !== undefined) {
        const hits = fields.filter((f) => f.name === p.field);
        if (hits.length !== 1) out.push(`${at}: field ${String(p.field)} is not declared exactly once`);
        else if (!STORED_SOURCE.test(String(hits[0]!.source))) out.push(`${at}: field ${String(p.field)} has no stored source (${String(hits[0]!.source)})`);
      } else if (p.content !== undefined) {
        const t = texts[p.content];
        if (typeof t !== 'string' || t === '') out.push(`${at}: no page text ${String(p.content)}`);
        // task-132 (MF-119 C3, dated 2026-12-19; plan section 9 point A; RR-1018): the footer repeats the ruled legal sentence (legal.line, "not 100% accurate"; MF-62 D-45), a part of role legal; its number is ruled text.
        // task-132 review#1 (MF-119, dated 2026-12-19): the exemption is the one ruled sentence by its key (legal.line), not every part of role legal; prior form:
        // ... && p.role !== 'legal') out.push(...).
        else if (/\d/.test(t) && p.role !== 'label' && p.role !== 'title' && p.content !== 'legal.line') out.push(`${at}: content text carries a number: ${t}`);
      } else if (p.ref !== undefined) {
        if (s.kind !== 'summary') out.push(`${at}: a ref outside the summary`);
      } else if (p.pending !== undefined) {
        if (p.pending !== 'available') out.push(`${at}: pending ${String(p.pending)} is not the shell's "available"`);
        if (!OWNER.test(String(p.why ?? ''))) out.push(`${at}: pending part names no owner task in why`);
      } else out.push(`${at}: no binding`);
    }
  }
  if (typeof pendingKey !== 'string' || /\d/.test(String(texts[pendingKey] ?? '1'))) out.push('page: the pending text "available" is missing or carries a number');
  return out;
}

const T = (): Json => clone(reportCtx.page as Json);
const TEXTS = (): Record<string, string> => reportCtx.content.page as Record<string, string>;
const RESPONSE = (): Json => JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/tests/fixtures/report-page/v21.web.json'), 'utf8')).response_fixture as Json;

describe('S1 the field-table check on the committed shell', () => {
  it('every shell part is a stored field, a content text, a summary ref or a pending text with its owner task', () => {
    expect(shellProblems(T(), reportCtx.decl as Json, TEXTS())).toEqual([]);
  });
  // task-552 (MF-139; RR-1198), dated 2026-12-19: prior title 'the pending text "available" reads "Not yet available" (RR-0661 A2)', prior pin 'Not yet available'.
  it('the pending text "available" reads "Not yet evaluated" (RR-1198; prior "Not yet available", RR-0661 A2)', () => {
    expect(TEXTS()[(T().pending_texts as Json).available]).toBe('Not yet evaluated');
  });
  // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 42): the label on o1 to o6 and o8 reads Option and its own number; the six renovation options carry none. Prior title 'eight option
  // sections in the fixed order, each with its position label and a title (RR-0661 Q4: fixed numbers)'; prior pin `Option ${i + 1}` by place.
  it('thirteen option sections in the fixed order; each but the six renovation options has its position label by its own number; each has a title (RR-0661 Q4)', () => {
    const opts = (T().sections as Json[]).filter((s) => s.kind === 'option');
    expect(opts.map((s) => s.id)).toEqual(OPTION_IDS);
    opts.forEach((s) => {
      const label = (s.parts as Json[]).find((p) => p.role === 'label');
      if (RENO_IDS.includes(String(s.id))) { expect(label, s.id).toBeUndefined(); expect(typeof (s.parts as Json[]).find((p) => p.role === 'title')?.content, s.id).toBe('string'); return; }
      expect(TEXTS()[label!.content], s.id).toBe(`Option ${String(s.id).slice(1)}`);
      expect(typeof (s.parts as Json[]).find((p) => p.role === 'title')?.content, s.id).toBe('string');
    });
  });
  // Dated 2026-12-01 (task-484; RR-0674 "Option 8 name: Houseplex (6 Units)", RR-0676): Option 8's title is the ruled name; Option 3 stays "Houseplex".
  // Dated 2026-12-18 (task-551, MF-138; light path; RR-1181 "I like the Mock wording for the examples above", RR-1189): Option 8 reads the mock wording
  // "Houseplex · 6 Units"; Option 3 stays "Houseplex" (its name goes to task-132). Prior pin: "Houseplex (6 Units)".
  // Dated 2026-12-18 (task-132, MF-119 C1b; RR-1181, RR-1107 "Option3 Houseplex (2-4 Units)", RR-1192 item 1): Option 3's plain title (its first title part,
  // the one shown with no roof word) reads the mock wording "Houseplex · 2–4 Units" from the frozen v19 labels file. Prior pin: "Houseplex".
  it('the titles of Options 3 and 8 read "Houseplex · 2–4 Units" and "Houseplex · 6 Units" (RR-0674, RR-0676, RR-1181, RR-1107)', () => {
    const title = (id: string): string | undefined => TEXTS()[(T().sections as Json[]).find((s) => s.id === id)!.parts.find((p: Json) => p.role === 'title').content];
    expect([title('o3'), title('o8')]).toEqual(['Houseplex · 2–4 Units', 'Houseplex · 6 Units']);
  });
  // task-552 (MF-139; RR-1198), dated 2026-12-19: prior title and pin "Not yet available"; the referenced size.value part keeps the pending key available.
  // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 21): the v21 state hides the six renovation options, so the summary lists seven; prior title 'the summary lists all eight options;
  // Options 5 to 8 read "Not yet evaluated" ...', prior pins OPTION_IDS (eight) and o5 to o8.
  it('the summary lists the seven drawn options (the six renovation options hidden); Options 5, 6 and 8 read "Not yet evaluated" (no stored total, RR-0655; no rows)', () => {
    const tree = buildPage(RESPONSE(), reportCtx);
    const sum = (tree.sections as Json[]).find((s) => s.kind === 'summary')!;
    expect([...new Set((sum.parts as Json[]).filter((p) => p.option).map((p) => p.option))]).toEqual(OPTION_IDS.filter((o) => !RENO_IDS.includes(o)));
    for (const o of ['o5', 'o6', 'o8']) {
      expect((sum.parts as Json[]).filter((p) => p.option === o && p.role === 'item.value').map((p) => p.text), o).toEqual(['Not yet evaluated']);
      const opt = (tree.sections as Json[]).find((x) => x.id === o)!;
      expect((opt.parts as Json[]).filter((p) => p.role === 'size.value').map((p) => p.pending), o).toEqual(['available']);
    }
  });
  it('every cost tile reads the pending text available until the cost run (RR-0656 item 2)', () => {
    for (const s of (T().sections as Json[]).filter((x) => x.kind === 'option')) {
      expect((s.parts as Json[]).find((p) => p.role === 'cost.value')!.pending, s.id).toBe('available');
    }
  });
  it('the address, frontage, depth and zone bind their parcels columns; the laneway row reads the pending text available (RR-0661 Q3)', () => {
    const t = T();
    const sec = (id: string): Json[] => (t.sections as Json[]).find((s) => s.id === id)!.parts as Json[];
    expect(sec('address').filter((p) => p.field).map((p) => p.field)).toEqual(['address_number', 'linear_name_full']);
    expect(sec('lot').filter((p) => p.field).map((p) => p.field)).toEqual(['lot_size_sqm', 'frontage_m', 'depth_m', 'zone_label', 'is_heritage_designated', 'is_in_ravine_protection_area', 'is_corner_lot',
      // task-489 (MF-106; RR-0738 "yes to both", RR-0742 item 1 "1 y"), dated 2026-12-04, prior pin: the list up to is_corner_lot. task-128's rows F9 to F15.
      'is_through_lot', 'is_irregular', 'in_sixplex_area', 'zoning_holding', 'exception_number', 'zoning_is_ambiguous', 'on_policy_road',
      // task-518 (MF-121 commit 1b; RR-0866), dated 2026-12-07, prior pin: the list up to on_policy_road. F16 binds the stored neighbourhood name.
      'neighbourhood_name']);
    expect(sec('lot').filter((p) => p.brief === 'F8' && p.role === 'row.value').map((p) => p.pending)).toEqual(['available']);
    // task-491 (MF-108; RR-0706, operator verbatim "They all get the same treatment even the About the Lot"; MCBYLAWS-QUEUE.md:107), dated 2026-12-03, prior pin
    // ['len2', 'len2'] (RR-0661 Q7): frontage and depth take the one length rule of the report, feet first with metres in brackets; len2 is retired.
    expect(sec('lot').filter((p) => p.field === 'frontage_m' || p.field === 'depth_m').map((p) => p.rule)).toEqual(['len_ft_m_paren', 'len_ft_m_paren']);
  });
});

// task-489 (MF-106; fe.06 honest display; RR-0742 item 1 and RR-0746 for on_policy_road): the parcels read of the About this lot rows. A yes/no column written
// false when its lot was never checked is read through its lineage column (null: the dash); the exception number is read as text (plain digits).
const READ_STORED = fs.readFileSync(path.join(process.cwd(), 'src/lib/report-projection/read-stored.ts'), 'utf8');
const PARCEL_SQL = (/const PARCEL_SQL = `([^`]*)`/.exec(READ_STORED) ?? [])[1] ?? '';
// task-522 (MF-127 commit 1, dated 2026-12-07; the Corner lot lineage guard of card Scope 2): corner lot joins the guarded reads (the through-lot form), ending
// the deferral of task-484 and task-489, so a never-enriched lot reads the dash on F7 and on the o1 and o2 size-sheet Corner lot rows. Prior list: four reads.
const GUARDED_READS = [
  'CASE WHEN centreline_dataset_version_when_enriched IS NULL THEN NULL ELSE is_corner_lot END AS is_corner_lot',
  'CASE WHEN centreline_dataset_version_when_enriched IS NULL THEN NULL ELSE is_through_lot END AS is_through_lot',
  'CASE WHEN frontage_m IS NULL THEN NULL ELSE is_irregular END AS is_irregular',
  'CASE WHEN zoning_base_source_id IS NULL THEN NULL ELSE zoning_is_ambiguous END AS zoning_is_ambiguous',
  'exception_number::text AS exception_number',
];
const BARE_READS = ['in_sixplex_area', 'zoning_holding', 'on_policy_road'];
function lotReadProblems(sql: string): string[] {
  const one = sql.replace(/\s+/g, ' ');
  return [...GUARDED_READS.filter((r) => !one.includes(r)).map((r) => `missing read: ${r}`), ...BARE_READS.filter((c) => !new RegExp(`\\b${c}\\b`).test(one)).map((c) => `missing column: ${c}`)];
}
describe('task-489 the parcels read of the About this lot rows', () => {
  it('PARCEL_SQL reads the three lineage CASE reads, the exception number as text, and sixplex, holding and on_policy_road bare', () => {
    expect(PARCEL_SQL).not.toBe('');
    expect(lotReadProblems(PARCEL_SQL)).toEqual([]);
  });
  // task-518 (MF-121 commit 1a, dated 2026-12-07; RR-0866): the same one static statement also reads the lot's neighbourhood name, on the serial key
  // neighbourhoods.id (migration 013:5) = parcels.neighbourhood_id (196:8); at most one row (a primary key).
  it('PARCEL_SQL also holds the neighbourhood name subselect, keyed on neighbourhoods.id', () => {
    expect(PARCEL_SQL.replace(/\s+/g, ' ')).toContain('(SELECT n.name FROM neighbourhoods n WHERE n.id = parcels.neighbourhood_id) AS neighbourhood_name');
  });
  it('RED (planted): a bare read of a guarded column, or a bare exception_number, fails the same check', () => {
    // task-522 (dated 2026-12-07): paired by name, not by index (the corner read is first in GUARDED_READS now).
    const byName = (col: string): string => GUARDED_READS.find((g) => g.endsWith(` AS ${col}`)) as string;
    for (const col of ['is_corner_lot', 'is_through_lot', 'is_irregular', 'zoning_is_ambiguous', 'exception_number']) {
      const r = byName(col);
      const planted = PARCEL_SQL.replace(/\s+/g, ' ').replace(r, col);
      expect(lotReadProblems(planted), col).toEqual([`missing read: ${r}`]);
    }
  });
  // task-518 (MF-121 commit 1b, dated 2026-12-07; RR-0866): F16 is bound to the stored neighbourhood name (rule text), so F8 (the laneway row, RR-0661 Q3)
  // is the one pending lot part; prior pin: F8 and F16 pending, F16's why naming RR-0742 item 2.
  it('F13, F15 and F16 are field parts (text; yes_no; text); F8 alone is pending available', () => {
    const lot = (T().sections as Json[]).find((s) => s.id === 'lot')!.parts as Json[];
    const v = (b: string): Json => lot.find((p) => p.brief === b && p.role === 'row.value')!;
    expect([v('F13').field, v('F13').rule]).toEqual(['exception_number', 'text']);
    expect([v('F15').field, v('F15').rule, v('F15').key]).toEqual(['on_policy_road', 'yes_no', 'lot.major_street.value']);
    expect([v('F16').field, v('F16').rule, v('F16').key]).toEqual(['neighbourhood_name', 'text', 'lot.neighbourhood.value']);
    expect(lot.filter((p) => p.pending !== undefined).map((p) => p.brief)).toEqual(['F8']);
  });
});

describe('S2 RED (planted): the check refuses each defect', () => {
  it('a shell part bound to an undeclared field', () => {
    const t = T();
    (t.sections as Json[]).find((s) => s.id === 'lot')!.parts.push({ role: 'row.value', brief: 'F2', field: 'no_such_field', rule: 'int', key: 'lot.planted' });
    expect(shellProblems(t, reportCtx.decl as Json, TEXTS()).some((p) => p.includes('no_such_field is not declared exactly once'))).toBe(true);
  });
  it('a pending part whose why names no task', () => {
    const t = T();
    (t.sections as Json[]).find((s) => s.id === 'footer')!.parts.push({ role: 'sources', brief: 'G2', pending: 'available', why: 'later' });
    expect(shellProblems(t, reportCtx.decl as Json, TEXTS()).some((p) => p.includes('names no owner task'))).toBe(true);
  });
  it('a frame part on the old "not yet estimated" text, and a content text with a sample number', () => {
    const t = T();
    (t.sections as Json[]).find((s) => s.id === 'o5')!.parts.find((p: Json) => p.role === 'cost.value').pending = 'estimated';
    (t.sections as Json[]).find((s) => s.id === 'lot')!.parts.push({ role: 'row.label', brief: 'F2', content: 'planted.n' });
    const ps = shellProblems(t, reportCtx.decl as Json, { ...TEXTS(), 'planted.n': '1,650 sq ft' });
    expect(ps.some((p) => p.startsWith('o5.cost.value') && p.includes('pending estimated'))).toBe(true);
    expect(ps.some((p) => p.includes('content text carries a number'))).toBe(true);
  });
  // task-132 review#1 (MF-119, dated 2026-12-19): both ways: the footer legal.line part passes (its 100% is ruled text), a planted legal-role part with a digit
  // under another key fails.
  it('the digit exemption is the key legal.line only: a planted legal-role part with a number under another key fails', () => {
    expect(shellProblems(T(), reportCtx.decl as Json, TEXTS()).filter((p) => p.includes('footer.legal'))).toEqual([]);
    const t = T();
    (t.sections as Json[]).find((s) => s.id === 'footer')!.parts.push({ role: 'legal', brief: 'G1', content: 'planted.legal' });
    const ps = shellProblems(t, reportCtx.decl as Json, { ...TEXTS(), 'planted.legal': 'Accurate to 95% only.' });
    expect(ps).toContain('footer.legal#G1: content text carries a number: Accurate to 95% only.');
  });
  it('a field whose source is not a stored table', () => {
    const decl = clone(reportCtx.decl as Json);
    fieldsOf(decl).find((x) => x.name === 'frontage_m')!.source = 'user_input:frontage';
    expect(shellProblems(T(), decl, TEXTS()).some((p) => p.includes('frontage_m has no stored source'))).toBe(true);
  });
});
