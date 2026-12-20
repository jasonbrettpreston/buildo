// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-34 (dated note 2026-12-01: the per-option page flags most_space_oN),
//            FE-05 (the server decides; never computed on screen); docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7.
//
// task-484 (MF-106) · the "Most space" tag (task-129, every option; a tie goes to the lowest option number; RR-0661 Q5: decided by the producer at read
// time from the stored sizes of the shown options). The producer compares the DISPLAYED size (whole square feet, the size tile's own rule), so two
// sizes that read the same are a tie (a planted 12th-decimal difference must not move the tag). No tag on a gated lot, an implausible lot, or a lot
// with no shown size. Options with no stored size (Options 5 to 8 today) take no part.
import { describe, expect, it } from 'vitest';
import { mostSpaceOption, pageBindings, projectStoredPage, RECORD_FIELDS, RECORD_TYPES, type LotStamp, type StoredRow } from '@/lib/report-projection/project';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { buildPage } from '@/lib/surfaces/report/core';
import { reportCtx } from '@/lib/surfaces/report/data';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON under test
const STAMP: LotStamp = { lot_gate: null, table_version: 'T484', evaluator_version: 'T484' };
const row = (building_type: string, field_id: string, status: string, value: string | null): StoredRow => ({
  building_type, field_id, increment: 1, status, value, unit: null, reason: null, flags: null,
  content_sha: null, catalogue_sha: CURRENT_SEED_SHAS.catalogue_sha, switchboard_sha: CURRENT_SEED_SHAS.switchboard_sha, settings_sha: null, layer2_table_version: 'T484',
});
/** The size field each sized option binds (its size.value part), from the page table. */
const SIZE_FIELD: Record<string, { bt: string; field: string }> = Object.fromEntries(
  pageBindings().filter((b) => b.key.endsWith('.size.value') && b.source.kind === 'catalogue').map((b) => [b.section, { bt: String(b.building_type), field: (b.source as { field_id: string }).field_id }]),
);
/** Stored rows: every type permitted; each sized option's size field at the given m² (other fields at 100). */
const rowsWith = (sizes: Record<string, number | string>, status: Record<string, string> = {}): StoredRow[] => {
  const rows = RECORD_TYPES.flatMap((bt) => RECORD_FIELDS.map((f) => (f === 'permitted' ? row(bt, f, status[bt] ?? 'permitted', null) : row(bt, f, 'computed', '100'))));
  for (const [o, v] of Object.entries(sizes)) {
    const s = SIZE_FIELD[o]!;
    const r = rows.find((x) => x.building_type === s.bt && x.field_id === s.field)!;
    r.value = String(v);
  }
  return rows;
};
const lot = (m = 300) => ({ id: 484, parcel_id: 'T484-LOT', address: null, zoning: null, columns: { lot_size_sqm: String(m) } });
// task-506 (MF-110 stage 2), dated 2026-12-04, prior pin: every flag of the response (then only the most_space_<o> flags). The response also carries the
// neighbours flag pairs (nbr_read_<o>, nbr_unread_<o>), so these tests read the most_space_ flags only, by prefix.
const flagsOf = (rows: StoredRow[], stamp: LotStamp | null = STAMP, m = 300): Record<string, boolean> =>
  Object.fromEntries(Object.entries((projectStoredPage({ lot: lot(m), stamp, rows, current: CURRENT_SEED_SHAS }).response as unknown as { flags: Record<string, boolean> }).flags).filter(([k]) => k.startsWith('most_space_')));
const winners = (f: Record<string, boolean>): string[] => Object.entries(f).filter(([, v]) => v).map(([k]) => k);
// Lot 173273 (FILL-REPORT.md): Options 1 and 2 at 153.25 m², Options 3 and 4 at 384.29 m².
const LOT_173273 = { o1: 153.25, o2: 153.25, o3: 384.29, o4: 384.29 };

describe('M1 the producer sends one most_space flag per option section', () => {
  // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 22): the six renovation options bind their own size fields (shown only from a stored row); prior title 'the sized options are
  // Options 1 to 4 (Options 5 to 8 have no stored size yet)', prior pin o1 to o4.
  it('the sized options are Options 1 to 4 and the six renovation options (Options 5, 6 and 8 have no stored size yet)', () => {
    expect(Object.keys(SIZE_FIELD)).toEqual(['o1', 'o2', 'o3', 'o4', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13']);
  });
  it('lot 173273: Options 3 and 4 tie, the lower option (3) is tagged; every option section has a flag', () => {
    const f = flagsOf(rowsWith(LOT_173273));
    // task-138 (MF-141 C2, dated 2026-12-20; row 22): one flag per option section, thirteen; prior pin the eight ids o1 to o8.
    expect(Object.keys(f)).toEqual(['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13', 'o8'].map((o) => `most_space_${o}`));
    expect(winners(f)).toEqual(['most_space_o3']);
  });
  it('RED (planted): a 12th-decimal difference that reads the same size is a tie, so the lower option keeps the tag', () => {
    expect(winners(flagsOf(rowsWith({ ...LOT_173273, o4: 384.290000000001 })))).toEqual(['most_space_o3']);
  });
  it('a larger Option 4 takes the tag', () => {
    expect(winners(flagsOf(rowsWith({ ...LOT_173273, o4: 400 })))).toEqual(['most_space_o4']);
  });
  it('a hidden option takes no part', () => {
    const f = flagsOf(rowsWith(LOT_173273, { detached_houseplex: 'not_permitted' }));
    expect(winners(f)).toEqual(['most_space_o4']);
  });
  it('no tag on a gated lot, an implausible lot, or a lot with no stored rows', () => {
    expect(winners(flagsOf(rowsWith(LOT_173273), { ...STAMP, lot_gate: 'G-TEST' }))).toEqual([]);
    expect(winners(flagsOf(rowsWith(LOT_173273), STAMP, 22820))).toEqual([]);
    expect(winners(flagsOf([]))).toEqual([]);
  });
});

describe('M2 mostSpaceOption (pure)', () => {
  it('largest displayed size wins; a tie keeps the first; a missing size takes no part; none when no size', () => {
    expect(mostSpaceOption([{ id: 'a', size: 10 }, { id: 'b', size: 12 }])).toBe('b');
    expect(mostSpaceOption([{ id: 'a', size: 12 }, { id: 'b', size: 12 }])).toBe('a');
    expect(mostSpaceOption([{ id: 'a', size: null }, { id: 'b', size: 1 }])).toBe('b');
    expect(mostSpaceOption([{ id: 'a', size: null }])).toBeNull();
    expect(mostSpaceOption([])).toBeNull();
  });
});

describe('M3 the page draws the tag on the flagged option only, with the content text', () => {
  it('lot 173273: "Most space" on Option 3 and on no other option', () => {
    const { response } = projectStoredPage({ lot: lot(), stamp: STAMP, rows: rowsWith(LOT_173273), current: CURRENT_SEED_SHAS });
    const tree = buildPage(response as unknown as Json, reportCtx);
    const tagged = (tree.sections as Json[]).filter((s) => s.kind === 'option' && (s.parts as Json[]).some((p) => p.role === 'tag')).map((s) => [s.id, (s.parts as Json[]).find((p) => p.role === 'tag')!.text]);
    expect(tagged).toEqual([['o3', 'Most space']]);
  });
});
