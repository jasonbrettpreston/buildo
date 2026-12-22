// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.3 (closed status list; the not_evaluated reasons and their sentences);
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-06 (honest display), FE-41 (a not-evaluated option, no size).
//
// task-74 (1.1, MF-104) · the customer rule for implausible lot sizes. ONE-13 a (RR-0167, decision-37, MORNING-DECISIONS.md:738): lots under 50 m2 or
// over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number; RR-0612 (MORNING-DECISIONS.md:3140) 2a: the lot's own size is
// hidden too; 2b: the lot-size reason always wins. Plan PLAN-74-v1 section 3 (tests first, red through the real hooks), carried defaults i to v:
//   L1  the registry sentence of the reason is the bare words "Not yet evaluated" (default ii; no digit, fe.05).
//   L2  an out-of-window lot with permitted, computed rows: every option not_evaluated with reason lot_size_implausible, no option number; the admin
//       lineage keeps the stored rows and the flag (the same call is the admin preview's).
//   L3  the same lots send no lot.size and no sheet.record (RR-0612 2a).
//   L4  guard: at 50, 5000, 395.6 and null size the response is today's (default v); a property over sizes inside the window.
//   L5  the lot-size reason wins over a no-row, gated or stored reason (RR-0612 2b); inside the window each keeps its own.
//   L6  hidden statuses stay hidden on an out-of-window lot (default i): gated, then hidden, then the lot-size reason.
//   L7  buildPage then pageViewOf for every target, and the phone path (mobilePageView), carry the sentence and only the dash for the lot size.
//   L8  the exported reason word, and the registry key built from it.
//   L9  the Tracked Lots row of an out-of-window lot picks no option and no number.
//   L10 the lookup response withholds lot_size_sqm and lot_size_sqft for an out-of-window lot (default iv).
//   L11 the loading-screen Lot line is not sent for an out-of-window lot (default iii).
//   L12 the owner-entered size: owed by the card that turns the entry on (plan section 10).
import { describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import fc from 'fast-check';

vi.mock('@/lib/logger', () => ({ logError: vi.fn(), logWarn: vi.fn(), logInfo: vi.fn() }));
vi.mock('@/lib/db/client', () => ({ pool: { query: vi.fn() }, withTransaction: vi.fn() }));

import * as P from '@/lib/report-projection/project';
import { pageBindings, pageOptions, projectStoredPage, RECORD_FIELDS, RECORD_TYPES, SQFT_PER_M2, type LotStamp, type StoredRow } from '@/lib/report-projection/project';
import { formatPageRule } from '@/lib/report-projection/format';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { buildPage, pageViewOf } from '@/lib/surfaces/report/core';
import { reportCtx } from '@/lib/surfaces/report/data';
import { mobilePageView } from '@/lib/parcels/report-page';
import { pickRowOption } from '@/lib/parcels/tracked';
import { assembleConsumerPayload } from '@/lib/parcels/consumer-lookup';
import { lotLines } from '@/lib/parcels/what-we-checked';
import type { ParcelRow } from '@/lib/admin/parcel-lookup';
import { TARGETS } from '../../scripts/surfaces/report-checks.mjs';

type Json = Record<string, unknown>;
const PR = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'scripts/surfaces/_schema/report-presentation.json'), 'utf8')) as {
  status_text: Record<string, string>;
  states: { hidden: string[]; null_value: string };
};
const SENTENCE = 'Not yet evaluated';
const REASON = 'lot_size_implausible';
const OUT = [49.9, 5000.1, 0.4, 22820];
const EDGE_IN = [50, 5000, 395.6];

const BINDINGS = pageBindings();
const OPTION_IDS = pageOptions().map((o) => o.id);
const REASON_KEYS = BINDINGS.filter((b) => b.rule === 'reason_text').map((b) => b.key);
const SIZE_BINDINGS = BINDINGS.filter((b) => b.source.kind === 'parcels' && b.source.column === 'lot_size_sqm');
const SIZE_KEYS = SIZE_BINDINGS.map((b) => b.key);
const DASH = PR.states.null_value;

/** One local helper (the host test's pattern): permitted, computed rows for every option type the page draws, typed with the projector's own StoredRow. */
const row = (building_type: string, field_id: string, status: string, value: string | null, reason: string | null = null): StoredRow => ({
  building_type, field_id, increment: 1, status, value, unit: null, reason, flags: null,
  content_sha: null, catalogue_sha: CURRENT_SEED_SHAS.catalogue_sha, switchboard_sha: CURRENT_SEED_SHAS.switchboard_sha, settings_sha: null, layer2_table_version: 'T74',
});
// task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 49, plan 3.3 RULING 1, RR-1228; T7 note): fullRows takes the engine's real shape: a renovation type stores only its own size rows, never a permitted row (layer3-catalogue.json);
// prior form: every type got permitted and every record field.
const RENO_TYPES: ReadonlySet<string> = new Set((JSON.parse(fs.readFileSync(path.join(process.cwd(), 'scripts/seeds/bylaw/building-types.json'), 'utf8')) as { renovation: { ids: string[] } }).renovation.ids);
const RENO_IDS = pageOptions().filter((o) => RENO_TYPES.has(o.building_type)).map((o) => o.id);
const NEW_BUILD = pageOptions().filter((o) => !RENO_TYPES.has(o.building_type)).map((o) => o.id);
const ownFields = (bt: string): string[] => [...new Set(BINDINGS.flatMap((b) => (b.building_type === bt && b.source.kind === 'catalogue' && b.source.field_id !== 'permitted' ? [b.source.field_id] : [])))];
const fullRows = (): StoredRow[] =>
  RECORD_TYPES.flatMap((bt) => (RENO_TYPES.has(bt) ? ownFields(bt).map((f) => row(bt, f, 'computed', '100')) : RECORD_FIELDS.map((f) => (f === 'permitted' ? row(bt, f, 'permitted', null) : row(bt, f, 'computed', '100')))));
const STAMP: LotStamp = { lot_gate: null, table_version: 'T74', evaluator_version: 'T74' };
const GATED: LotStamp = { ...STAMP, lot_gate: 'G-TEST' };
const lotAt = (m: number | null) => ({ id: 74, parcel_id: 'T74-LOT', address: null, zoning: null, columns: { lot_size_sqm: m === null ? null : String(m) } });
const run = (m: number | null, rows: StoredRow[] | null = fullRows(), stamp: LotStamp | null = STAMP) =>
  projectStoredPage({ lot: lotAt(m), stamp, rows, current: CURRENT_SEED_SHAS });
const sizeTexts = (m: number): string[] => SIZE_BINDINGS.map((b) => formatPageRule(b.rule, m, SQFT_PER_M2)?.value).filter((t): t is string => typeof t === 'string');
const withoutSize = (values: Record<string, string>): Record<string, string> => Object.fromEntries(Object.entries(values).filter(([k]) => !SIZE_KEYS.includes(k)));

describe('L1: the reason sentence in the display text registry', () => {
  it('status_text["not_evaluated:lot_size_implausible"] is exactly "Not yet evaluated", with no digit', () => {
    const s = PR.status_text['not_evaluated:lot_size_implausible'];
    expect(s).toBe(SENTENCE);
    expect(s).not.toMatch(/\d/);
  });
});

describe('L2: an out-of-window lot shows every option as Not yet evaluated with the one closed reason', () => {
  it('the fixture is not vacuous: inside the window every option is shown and option numbers are sent', () => {
    const { response } = run(395.6);
    expect(response.not_evaluated).toEqual([]);
    expect(Object.keys(response.values).some((k) => OPTION_IDS.some((o) => k.startsWith(`${o}.`)) && !REASON_KEYS.includes(k))).toBe(true);
  });
  it.each(OUT)('%s m2: not_evaluated is every option, hidden is only the options outside ready (task-560), only the reason sentences are sent', (m) => {
    const { response, lineage } = run(m);
    expect(response.not_evaluated).toEqual(OPTION_IDS);
    expect(response.hidden).toEqual(['o5', 'o6', 'o8']); // task-560 (MF-148 C3, dated 2026-12-22; RR-1270 item 4, RR-1301): o5, o6 and o8 are outside ready and hidden at every read; prior pin []
    expect(Object.keys(response.values).sort()).toEqual([...REASON_KEYS].sort());
    for (const k of REASON_KEYS) expect(response.values[k]).toBe(SENTENCE);
    for (const o of OPTION_IDS) expect(lineage.options[o]).toMatchObject({ shown_as: 'not_evaluated', reason: REASON });
    expect(lineage.lot_size_implausible).toBe(true);
    expect(lineage.fields.filter((f) => f.status === 'computed').length).toBeGreaterThan(0); // the admin preview still reads the stored numbers
  });
  it('property: any size below the minimum or above the maximum gives every option the reason and no number', () => {
    const outside = fc.oneof(fc.double({ min: 0, max: 49.999, noNaN: true }), fc.double({ min: 5000.001, max: 1e6, noNaN: true }));
    fc.assert(fc.property(outside, (m) => {
      const { response, lineage } = run(m);
      expect(response.not_evaluated).toEqual(OPTION_IDS);
      expect(Object.keys(response.values).sort()).toEqual([...REASON_KEYS].sort());
      for (const o of OPTION_IDS) expect(lineage.options[o]?.reason).toBe(REASON);
    }), { numRuns: 200 });
  });
});

describe('L3: no number, the lot\'s own size included (RR-0612 2a)', () => {
  it.each(OUT)('%s m2: no lot.size and no sheet.record, and no formatted lot size anywhere in the response', (m) => {
    expect(SIZE_KEYS.sort()).toEqual(['lot.size', 'sheet.record']);
    const { response } = run(m);
    for (const k of SIZE_KEYS) expect(response.values[k]).toBeUndefined();
    const flat = JSON.stringify(response);
    for (const t of sizeTexts(m)) expect(flat).not.toContain(t);
  });
});

describe('L4: the window is inclusive and nothing else moves (guard; default v)', () => {
  const ref = run(395.6).response;
  it.each(EDGE_IN)('%s m2: options shown, numbers and the lot size sent, as today', (m) => {
    const { response, lineage } = run(m);
    expect(response.not_evaluated).toEqual([]);
    expect(response.hidden).toEqual(['o5', 'o6', 'o8']); // task-560 (MF-148 C3, dated 2026-12-22; RR-1270 item 4, RR-1301): o5, o6 and o8 are outside ready and hidden at every read; prior pin []
    expect(withoutSize(response.values)).toEqual(withoutSize(ref.values));
    for (const k of SIZE_KEYS) expect(response.values[k]).toBeDefined();
    for (const o of OPTION_IDS) expect(lineage.options[o]?.reason).toBeNull();
  });
  it('a lot with no recorded size stays as today: options shown, numbers sent, no lot size', () => {
    const { response, lineage } = run(null);
    expect(response.not_evaluated).toEqual([]);
    expect(withoutSize(response.values)).toEqual(withoutSize(ref.values));
    for (const k of SIZE_KEYS) expect(response.values[k]).toBeUndefined();
    expect(lineage.lot_size_implausible).toBe(false);
  });
  it('property: any size inside the window gives today\'s response', () => {
    fc.assert(fc.property(fc.double({ min: 50, max: 5000, noNaN: true }), (m) => {
      const { response } = run(m);
      expect(response.not_evaluated).toEqual([]);
      expect(withoutSize(response.values)).toEqual(withoutSize(ref.values));
    }), { numRuns: 200 });
  });
});

describe('L5: the lot-size reason always wins (RR-0612 2b)', () => {
  const partStored = (): StoredRow[] => fullRows().map((r) => (r.field_id === 'permitted' && r.building_type === RECORD_TYPES[0] ? row(r.building_type, 'permitted', 'not_evaluated', null, 'no_existing_house') : r));
  const lots: Array<[string, StoredRow[] | null, LotStamp | null]> = [
    ['no rows', [], STAMP],
    ['table absent', null, STAMP],
    ['gated, with rows', fullRows(), GATED],
    ['part-stored (no_existing_house)', partStored(), STAMP],
    ['part-stored (needs_user_input:semi_lot)', fullRows().map((r) => (r.field_id === 'permitted' ? row(r.building_type, 'permitted', 'not_evaluated', null, 'needs_user_input:semi_lot') : r)), STAMP],
  ];
  // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 49, plan 3.3 RULING 1, RR-1228): with no stored row the six renovation options are hidden (reason null, no sentence); with rows they are not evaluated by the lot-size rule like the
  // rest. Prior title '%s, out of window: every option carries lot_size_implausible and the sentence'; prior pins OPTION_IDS and every reason key.
  it.each(lots)('%s, out of window: every shown option carries lot_size_implausible and the sentence; with no row the six renovation options are hidden', (_n, rows, stamp) => {
    const noRows = rows === null || rows.length === 0;
    const ne = noRows ? NEW_BUILD : OPTION_IDS;
    const keys = REASON_KEYS.filter((k) => ne.includes(k.split('.')[0] as string));
    for (const m of OUT) {
      const { response, lineage } = run(m, rows, stamp);
      expect(response.not_evaluated).toEqual(ne);
      expect(response.hidden).toEqual(noRows ? [...RENO_IDS, 'o5', 'o6', 'o8'] : ['o5', 'o6', 'o8']); // task-560 (MF-148 C3, dated 2026-12-22; RR-1270 item 4, RR-1301): o5, o6 and o8 are outside ready and hidden at every read; prior pin noRows ? RENO_IDS : []
      for (const o of ne) expect(lineage.options[o]?.reason).toBe(REASON);
      for (const o of noRows ? RENO_IDS : []) expect(lineage.options[o]).toMatchObject({ shown_as: 'hidden', reason: null });
      for (const k of keys) expect(response.values[k]).toBe(SENTENCE);
      for (const k of SIZE_KEYS) expect(response.values[k]).toBeUndefined();
    }
  });
  it('inside the window each lot keeps its own reason', () => {
    // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 49, plan 3.3 RULING 1, RR-1228): the six renovation options are hidden with no row (reason null); prior pin: every OPTION_IDS with not_in_engine_population.
    for (const o of NEW_BUILD) expect(run(395.6, [], STAMP).lineage.options[o]?.reason).toBe('not_in_engine_population');
    for (const o of RENO_IDS) expect(run(395.6, [], STAMP).lineage.options[o]).toMatchObject({ shown_as: 'hidden', reason: null });
    for (const o of OPTION_IDS) expect(run(395.6, fullRows(), GATED).lineage.options[o]?.reason).toBeNull();
    const ps = run(395.6, partStored(), STAMP).response.values;
    const first = pageOptions().filter((o) => o.building_type === RECORD_TYPES[0]).map((o) => `${o.id}.panel.reason`);
    expect(first.length).toBeGreaterThan(0);
    for (const k of first) expect(ps[k]).toBe(PR.status_text['not_evaluated:no_existing_house']);
  });
});

describe('L6: options hidden today stay hidden (default i)', () => {
  it.each(PR.states.hidden)('stored %s on one type, out of window: its options are hidden, the rest carry the reason', (status) => {
    const bt = RECORD_TYPES[0] as string;
    const rows = fullRows().map((r) => (r.field_id === 'permitted' && r.building_type === bt ? row(bt, 'permitted', status, null) : r));
    const hiddenIds = pageOptions().filter((o) => o.building_type === bt).map((o) => o.id);
    const { response, lineage } = run(22820, rows);
    expect(response.hidden).toEqual([...hiddenIds, 'o5', 'o6', 'o8']); // task-560 (MF-148 C3, dated 2026-12-22; RR-1270 item 4, RR-1301): o5, o6 and o8 are outside ready and hidden at every read; prior pin hiddenIds
    expect(response.not_evaluated).toEqual(OPTION_IDS.filter((o) => !hiddenIds.includes(o)));
    for (const o of hiddenIds) expect(lineage.options[o]).toMatchObject({ shown_as: 'hidden', reason: null });
    for (const o of hiddenIds) expect(response.values[`${o}.panel.reason`]).toBeUndefined();
    for (const o of response.not_evaluated) expect(lineage.options[o]?.reason).toBe(REASON);
  });
  it('a gated lot hides no option by its rows, only the options outside ready (task-560; gated first, then hidden, then the lot-size reason)', () => {
    const rows = fullRows().map((r) => (r.field_id === 'permitted' && r.building_type === RECORD_TYPES[0] ? row(r.building_type, 'permitted', 'not_permitted', null) : r));
    const { response, lineage } = run(22820, rows, GATED);
    expect(response.hidden).toEqual(['o5', 'o6', 'o8']); // task-560 (MF-148 C3, dated 2026-12-22; RR-1270 item 4, RR-1301): o5, o6 and o8 are outside ready and hidden at every read; prior pin []
    for (const o of OPTION_IDS) expect(lineage.options[o]?.reason).toBe(REASON);
  });
});

/** Every part with a key in a page view, wherever the target draws it. */
const partsByKey = (node: unknown, out: Map<string, string[]> = new Map()): Map<string, string[]> => {
  if (Array.isArray(node)) node.forEach((n) => partsByKey(n, out));
  else if (node !== null && typeof node === 'object') {
    const n = node as Json;
    if (n.kind === 'value' && typeof n.key === 'string') out.set(n.key, [...(out.get(n.key) ?? []), String(n.text)]);
    Object.values(n).forEach((v) => partsByKey(v, out));
  }
  return out;
};

describe('L7: every target and the phone path show the sentence and no lot size number', () => {
  it.each(OUT)('%s m2: the four targets', (m) => {
    const { response } = run(m);
    const tree = buildPage(response, reportCtx);
    const drawn = new Set<string>();
    for (const target of TARGETS as string[]) {
      const parts = partsByKey(pageViewOf(tree, { target }, reportCtx));
      for (const k of REASON_KEYS) for (const t of parts.get(k) ?? []) { expect(t).toBe(SENTENCE); drawn.add(k); }
      for (const k of SIZE_KEYS) for (const t of parts.get(k) ?? []) { expect(t).toBe(DASH); drawn.add(k); }
    }
    for (const k of [...REASON_KEYS, 'lot.size']) expect(drawn.has(k)).toBe(true);
  });
  it.each(OUT)('%s m2: the phone path (mobilePageView, the call at lookup-flow.ts:140)', (m) => {
    const { response } = run(m);
    let view: unknown;
    expect(() => { view = mobilePageView(response as unknown as Json); }).not.toThrow();
    const flat = JSON.stringify(view);
    expect(flat).toContain(SENTENCE);
    for (const t of sizeTexts(m)) expect(flat).not.toContain(t);
  });
});

describe('L8: the reason word is exported and the registry key is built from it', () => {
  it('LOT_SIZE_IMPLAUSIBLE is "lot_size_implausible" and has the ruled sentence', () => {
    const word = (P as unknown as Record<string, unknown>).LOT_SIZE_IMPLAUSIBLE;
    expect(word).toBe(REASON);
    expect(PR.status_text[`not_evaluated:${String(word)}`]).toBe(SENTENCE);
  });
});

describe('L9: Tracked Lots cannot leak a number', () => {
  it('an in-window lot picks an option (not vacuous)', () => {
    expect(pickRowOption(run(395.6).lineage, 'T74-LOT').maxBuild).not.toBeNull();
  });
  // task-531 C1 (dated 2026-12-09; RR-0967 "A lot with no favorite is option 1"; prior title "no option and no size", prior pin all three null)
  it.each(OUT)('%s m2: Option 1 with no size, so the row reads Option 1 and Not yet evaluated', (m) => {
    expect(pickRowOption(run(m).lineage, 'T74-LOT')).toEqual({ optionId: 'o1', optionUnits: null, maxBuild: null });
  });
});

describe('L10: the lookup response withholds the lot size outside the window (default iv)', () => {
  const at = (sqm: number | null, sqft: number | null) => assembleConsumerPayload({ parcel_id: 'T74-LOT', lot_size_sqm: sqm, lot_size_sqft: sqft } as unknown as ParcelRow, []).payload.areas;
  it.each([[49.9, 537], [22820, 245632]])('%s m2: lot_size_sqm and lot_size_sqft are null', (sqm, sqft) => {
    const a = at(sqm, sqft);
    expect(a.lot_size_sqm).toBeNull();
    expect(a.lot_size_sqft).toBeNull();
  });
  it.each([[50, 538], [400, 4305], [5000, 53820]])('%s m2: sent as today', (sqm, sqft) => {
    const a = at(sqm, sqft);
    expect(a.lot_size_sqm).toBe(sqm);
    expect(a.lot_size_sqft).toBe(sqft);
  });
});

describe('L11: the loading-screen Lot line is not sent outside the window (default iii)', () => {
  const lot = (sqm: string | null): Parameters<typeof lotLines>[0] => ({
    lot_size_sqm: sqm, neighbourhood_id: null, is_in_ravine_protection_area: null, ravine_dataset_version_when_enriched: null,
    is_heritage_designated: null, heritage_dataset_version_when_enriched: null, has_resolution: false, lot_gate: null, resolved_at: null,
    limits_evaluated: null, types_evaluated: null, address_number: null, linear_name_full: null,
  });
  it.each(['49.9', '5000.1', '22820'])('%s m2: no area line', (sqm) => {
    expect(lotLines(lot(sqm), null).some((l) => l.key === 'area')).toBe(false);
  });
  it.each(['50', '395.6', '5000'])('%s m2: the area line as today', (sqm) => {
    expect(lotLines(lot(sqm), null).some((l) => l.key === 'area')).toBe(true);
  });
});

describe('L12: the owner-entered size', () => {
  it.todo('the card that turns the owner lot-size entry on decides which size this rule reads (parcels.lot_size_sqm today; entry window 46.45 to 4,645.15 m2)');
});
