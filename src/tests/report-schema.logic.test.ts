// SPEC LINK: docs/specs/01-pipeline/124_step_standard_policy.md §5 R-HM (drafted as R-RS: one field declaration per report
//            surface; this file is its lock, and runs report-schema.mjs --check and seed-report-v2.mjs --check);
//            docs/specs/02-web-admin/128_surface_standard_policy.md R-21 (one descriptor set, three renderers),
//            R-27 (one home; tables generated from it), R-17 + R-34 (a SLOT declares a FAIL, blocking disclosure);
//            docs/specs/01-pipeline/78_optimal_lot_configuration.md P5.12 (closed disclosure codes) + §6.6 (display rules);
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.1 and scripts/surfaces/_schema/binding-sources.json (the closed
//            binding set every field binds to; MF-10, operator D-6 a and D-6+ a name the changed gates and tests here);
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md 5.0 (one source, everything else emitted from it) and
//            scripts/surfaces/_schema/report-page.json (task-345, MF-120: the Report gaps by section table is printed from the page table);
//            docs/specs/02-web-admin/mcadopt-standard.md (MF-148, task-560: the standard element set, ready, accepted, RS-13 and RS-15;
//            MF-149, task-561: RS-14 the mock manifest, scripts/surfaces/_schema/report-mock-manifest.json;
//            MF-145, task-557: RS-16 the category gate, the categories list and the category and roof_forms of every option section;
//            MF-165, task-578: RS-17 the rail list, the category presses and the option rail targets).
//
// Logic locks for scripts/analysis/report-schema.mjs — the generator that checks the v2 lot report's field names so the
// prototype, the API and the app cannot drift. Every gate is proven red on a mutated copy of the real inputs, and
// green on the committed tree. No DB, no network.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { createMockKeyExtract, createMockManifest, createMockManifestRow, createMockPagePart } from './factories'; // MF-149 (task-561): the planted RS-14 inputs

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped .mjs module surface
const ROOT = process.cwd();
const GEN = 'scripts/analysis/report-schema.mjs';
const RS: Json = await import(pathToFileURL(path.join(ROOT, GEN)).href).catch((err: unknown) => ({ importError: String(err) }));

const fresh = (): Json => structuredClone(RS.loadInputs(ROOT));
const gate = (inputs: Json, id: string): Json => {
  const g = RS.evaluate(inputs).gates.find((x: Json) => x.id === id);
  if (!g) throw new Error(`no gate ${id}`);
  return g;
};
const allFields = (inputs: Json): Json[] => inputs.decl.sections.flatMap((s: Json) => s.fields);
const field = (inputs: Json, p: string): Json => {
  const f = allFields(inputs).find((x) => x.path === p);
  if (!f) throw new Error(`no field ${p}`);
  return f;
};

describe('report-schema generator: module surface', () => {
  it('loads and exports loadInputs / evaluate / run', () => {
    expect(RS.importError).toBeUndefined();
    expect(typeof RS.loadInputs).toBe('function');
    expect(typeof RS.evaluate).toBe('function');
    expect(typeof RS.run).toBe('function');
  });
});

describe('report-schema generator: the committed tree is green', () => {
  it('no gate FAILs; no pending row remains (RS-5 PASS)', () => {
    const ev = RS.evaluate(fresh());
    expect(ev.gates.filter((g: Json) => g.state === 'FAIL').map((g: Json) => `${g.id}: ${g.failing.join('; ')}`)).toEqual([]);
    expect(ev.gates.find((g: Json) => g.id === 'RS-5').state).toBe('PASS');
  });
  it('--check finds no drift in the generated outputs', async () => {
    const r = await RS.run({ root: ROOT, mode: 'check' });
    expect(r.drift).toEqual([]);
  });
});

describe('RS-1 closed binding set and members', () => {
  it('FAILs on a misspelled catalogue row id', () => {
    const inp = fresh();
    field(inp, 'scenarios.cards[].gfa_flat_m2').source = 'catalogue:gfa_flat_m22';
    const g = gate(inp, 'RS-1');
    expect(g.state).toBe('FAIL');
    expect(g.failing.join('\n')).toContain('gfa_flat_m22');
  });
  it('FAILs when the declared unit disagrees with the catalogue row (gfa_flat_m2 is m2)', () => {
    const inp = fresh();
    field(inp, 'scenarios.cards[].gfa_flat_m2').unit = 'm';
    expect(gate(inp, 'RS-1').failing.join('\n')).toContain('gfa_flat_m2');
  });
  // task-188 (MB-120; Spec 78:1198, :1202): the one text-row list (report-v2-seed/text-rows.json) lets a listed row with a unit be typed text;
  // every other row with a unit must still be typed number, and the unit check is unchanged.
  it('accepts the listed text row coa_form typed text (unit ratio), and FAILs it once it is off the text-row list', () => {
    const inp = fresh();
    expect(inp.text_rows).toEqual(['coa_form', 'coa_status', 'suite_coa_status']);
    expect(field(inp, 'scenarios.cards[].coa_form').type).toBe('text');
    expect(gate(inp, 'RS-1').failing.join('\n')).not.toContain('coa_form');
    inp.text_rows = inp.text_rows.filter((id: string) => id !== 'coa_form');
    const g = gate(inp, 'RS-1');
    expect(g.state).toBe('FAIL');
    expect(g.failing.join('\n')).toContain('scenarios.cards[].coa_form: type text ≠ number (row coa_form has unit ratio)');
  });
  it('FAILs an unlisted row with a unit typed text (gfa_flat_m2 as text)', () => {
    const inp = fresh();
    field(inp, 'scenarios.cards[].gfa_flat_m2').type = 'text';
    const g = gate(inp, 'RS-1');
    expect(g.state).toBe('FAIL');
    expect(g.failing.join('\n')).toContain('scenarios.cards[].gfa_flat_m2: type text ≠ number (row gfa_flat_m2 has unit m2)');
  });
  // task-500 (MF-110 commit 3; RR-0667 "ASK 1 approved."): the coa_neighbours source resolves its members in its contract file.
  it('accepts coa_neighbours:answer and FAILs two planted members the coa_neighbours contract does not list', () => {
    const plant = (member: string): Json => {
      const inp = fresh();
      const f = allFields(inp).find((x) => String(x.source).startsWith('content:'));
      if (!f) throw new Error('no content field');
      f.source = `coa_neighbours:${member}`;
      delete f.via;
      return gate(inp, 'RS-1');
    };
    expect(plant('answer').failing).toEqual([]);
    for (const m of ['answer_count', 'cards']) {
      const g = plant(m);
      expect(g.state).toBe('FAIL');
      expect(g.failing.join('\n')).toContain(`coa_neighbours:${m} is not a member of the coa_neighbours contract`);
    }
  });
  it('FAILs when the payload key renames the catalogue row id', () => {
    const inp = fresh();
    const f = field(inp, 'scenarios.cards[].gfa_flat_m2');
    f.path = 'scenarios.cards[].gfa_flat_sqm';
    f.name = 'gfa_flat_sqm';
    expect(gate(inp, 'RS-1').state).toBe('FAIL');
  });
});

describe('RS-4 presentation keys both ways', () => {
  it('FAILs on an unknown presentation key', () => {
    const inp = fresh();
    field(inp, 'scenarios.cards[].trust_label').source = 'content:trust_labels';
    const g = gate(inp, 'RS-4');
    expect(g.state).toBe('FAIL');
    expect(g.failing.join('\n')).toContain('trust_labels');
  });
  it('FAILs on a registry key nothing references', () => {
    const inp = fresh();
    inp.presentation.orphan_key = { note: 'unused' };
    expect(gate(inp, 'RS-4').failing.join('\n')).toContain('orphan_key');
  });
});

describe('RS-5 no pending source', () => {
  it('FAILs a field that carries a pending source (a field with no source is left out, never pended)', () => {
    const inp = fresh();
    field(inp, 'scenarios.cards[].trust_label').source = 'pending:spec_owed:N11';
    const g = gate(inp, 'RS-5');
    expect(g.state).toBe('FAIL');
    expect(g.failing.join('\n')).toContain('scenarios.cards[].trust_label');
  });
  it('FAILs a card that carries a pending source', () => {
    const inp = fresh();
    inp.decl.cards.push({ code: 'X', scenario: 'x', kind: 'new_build', title: 'x', status: 'new', source: 'pending:row_owed:scenario:X' });
    expect(gate(inp, 'RS-5').failing.join('\n')).toContain('card X');
  });
  it('FAILs a proposed disclosure that names an unknown ruling', () => {
    const inp = fresh();
    inp.decl.proposed_disclosures.push({ code: 'x_code', ruling: 'Q-99', text: 'x' });
    expect(gate(inp, 'RS-5').failing.join('\n')).toContain('Q-99');
  });
  it('FAILs an operator_confirm form of pending as well', () => {
    const inp = fresh();
    field(inp, 'parcel.areas.lot_size_sqm').source = 'pending:operator_confirm:Q-7-scope';
    expect(gate(inp, 'RS-5').failing.join('\n')).toContain('parcel.areas.lot_size_sqm');
  });
});

describe('RS-6 disclosure codes', () => {
  it('FAILs on a disclosure code that is not in Spec 78 P5.12', () => {
    const inp = fresh();
    field(inp, 'scenarios.cards[].disclosure_texts[].code').disclosures = ['no_such_disclosure'];
    const g = gate(inp, 'RS-6');
    expect(g.state).toBe('FAIL');
    expect(g.failing.join('\n')).toContain('no_such_disclosure');
  });
  it('parses the P5.12 templates with slots, importance and mandatory', () => {
    const t = RS.disclosureTemplates(fresh().spec78);
    expect(t.get('front_yard_needs_survey')).toMatchObject({ mandatory: true, importance: 'high', slots: ['X'] });
    expect(t.get('holding_zone').slots).toEqual([]);
  });
});

describe('RS-7 display rules in the sample', () => {
  it('FAILs a sample value whose key is not a declared path', () => {
    const inp = fresh();
    inp.decl.samples[0].values['scenarios.not_declared'] = 1;
    const g = gate(inp, 'RS-7');
    expect(g.state).toBe('FAIL');
    expect(g.failing.join('\n')).toContain('scenarios.not_declared');
  });
  it('FAILs a sample with neither a headline nor a closed reason once the headline field is declared (§6.6 rule 5)', () => {
    const inp = fresh();
    expect(gate(inp, 'RS-7').state).toBe('PASS');
    const f = structuredClone(field(inp, 'scenarios.cards[].trust_label'));
    f.path = 'scenarios.headline.scenario';
    f.name = 'scenario';
    inp.decl.sections[0].fields.push(f);
    expect(gate(inp, 'RS-7').failing.join('\n')).toContain('headline');
  });
});

describe('RS-8 sponsored slots', () => {
  it('FAILs a placement without a FAIL+blocking disclosure (R-17, R-34)', () => {
    const inp = fresh();
    delete inp.presentation.ad_placements.placements[0].disclosure;
    expect(gate(inp, 'RS-8').state).toBe('FAIL');
  });
});

describe('RS-9 catalogue totality', () => {
  it('FAILs when a catalogue row is neither declared nor listed not_in_report', () => {
    const inp = fresh();
    for (const sec of inp.decl.sections) sec.fields = sec.fields.filter((x: Json) => x.source !== 'catalogue:front_setback_used_m'); // MF-13: the row is declared, so drop its field
    expect(gate(inp, 'RS-9').failing.join('\n')).toContain('front_setback_used_m');
  });
});

describe('RS-11 decided rulings pin the semi_half rules (Q-1/Q-2/Q-3)', () => {
  it('FAILs when the semi_half rules show new-build cards again (verify-13 N1)', () => {
    const inp = fresh();
    inp.presentation.lot_form_rules.semi_half.show_card_kinds = ['new_build', 'renovation'];
    const g = gate(inp, 'RS-11');
    expect(g.state).toBe('FAIL');
    expect(g.failing.join('\n')).toContain('Q-1');
  });
  it('FAILs when the suite add-on or the estimates come back (Q-3, Q-2)', () => {
    const inp = fresh();
    inp.presentation.lot_form_rules.semi_half.suite_add_on = true;
    inp.presentation.lot_form_rules.semi_half.existing_estimates = 'shown';
    const t = gate(inp, 'RS-11').failing.join('\n');
    expect(t).toContain('Q-3');
    expect(t).toContain('Q-2');
  });
});

describe('Q-7 scope', () => {
  it('no pending row remains: the Q-7 rows are left out until their parcels column and whitelist entry land, and the bound parcel facts read parcels columns', () => {
    const inp = fresh();
    expect(JSON.stringify(inp.decl)).not.toContain('pending:');
    // K2 (operator 2026-11-13): heritage, ravine and corner now have their parcels column and whitelist entry; the other Q-7 rows stay left out
    // Dated 2026-12-01 (task-484 commit 2, MF-106; RR-0646 "the report should be a schema and match to the existing database fields"): frontage,
    // depth and the zone string join the bound lot facts (whitelist entry plus parcels column). Prior list: the three K2 facts only.
    expect(allFields(inp).filter((f) => f.path.startsWith('parcel.lot.')).map((f) => `${f.path} ${f.source}`).sort()).toEqual(['parcel.lot.depth_m parcels:depth_m', 'parcel.lot.exception_number parcels:exception_number', 'parcel.lot.frontage_m parcels:frontage_m', 'parcel.lot.in_sixplex_area parcels:in_sixplex_area', 'parcel.lot.is_corner_lot parcels:is_corner_lot', 'parcel.lot.is_heritage_designated parcels:is_heritage_designated', 'parcel.lot.is_in_ravine_protection_area parcels:is_in_ravine_protection_area', 'parcel.lot.is_irregular parcels:is_irregular', 'parcel.lot.is_through_lot parcels:is_through_lot', 'parcel.lot.on_policy_road parcels:on_policy_road', 'parcel.lot.zone_label parcels:zoning_zn_string', 'parcel.lot.zoning_holding parcels:zoning_holding', 'parcel.lot.zoning_is_ambiguous parcels:zoning_is_ambiguous']); // task-489 (MF-106; RR-0738, RR-0742 item 1), dated 2026-12-04: + task-128's seven lot fields; prior list: the six above
    expect(field(inp, 'parcel.areas.lot_size_sqm').source).toBe('parcels:lot_size_sqm');
  });
  it('task-484 commit 2: the address parts and the three lot facts are declared live, typed, and on the S-001 whitelist (RS-2, RS-3 pass)', () => {
    const inp = fresh();
    const got = ['parcel.address.address_number', 'parcel.address.linear_name_full', 'parcel.lot.frontage_m', 'parcel.lot.depth_m', 'parcel.lot.zone_label'].map((p) => {
      const f = field(inp, p);
      return `${p} ${f.source} ${f.type}${f.unit ? ` ${f.unit}` : ''} ${f.status}`;
    });
    expect(got).toEqual([
      'parcel.address.address_number parcels:address_number text live',
      'parcel.address.linear_name_full parcels:linear_name_full text live',
      'parcel.lot.frontage_m parcels:frontage_m number m live',
      'parcel.lot.depth_m parcels:depth_m number m live',
      'parcel.lot.zone_label parcels:zoning_zn_string text live',
    ]);
    // task-489 (MF-106; RR-0738, RR-0742 item 1), dated 2026-12-04: task-128's seven lot fields are declared live, typed, and on the whitelist
    expect(["is_through_lot","is_irregular","in_sixplex_area","zoning_holding","exception_number","zoning_is_ambiguous","on_policy_road"].map((c) => { const f = field(inp, `parcel.lot.${c}`); return `${c} ${f.source} ${f.type} ${f.status}`; })).toEqual(["is_through_lot parcels:is_through_lot boolean live","is_irregular parcels:is_irregular boolean live","in_sixplex_area parcels:in_sixplex_area boolean live","zoning_holding parcels:zoning_holding text live","exception_number parcels:exception_number text live","zoning_is_ambiguous parcels:zoning_is_ambiguous boolean live","on_policy_road parcels:on_policy_road boolean live"]);
    expect([gate(inp, 'RS-2').state, gate(inp, 'RS-3').state]).toEqual(['PASS', 'PASS']);
  });
  it('RED: a parcels-bound field off the S-001 whitelist FAILs RS-2, and a column not in the migrations FAILs RS-3', () => {
    const inp = fresh();
    inp.consumer.whitelist = inp.consumer.whitelist.filter((p: string) => p !== 'parcel.lot.frontage_m');
    expect(gate(inp, 'RS-2').failing.join('\n')).toContain('parcel.lot.frontage_m: not in the S-001 field_whitelist');
    const inp2 = fresh();
    field(inp2, 'parcel.lot.depth_m').source = 'parcels:depth_mm';
    expect(gate(inp2, 'RS-3').failing.join('\n')).toContain('parcels.depth_mm is not a migration column');
  });
  it('FAILs a pending form once more (the same form the Q-7 rows used)', () => {
    const inp = fresh();
    field(inp, 'parcel.areas.lot_size_sqm').source = 'pending:spec100_amendment:Q-7';
    expect(gate(inp, 'RS-5').failing.join('\n')).toContain('parcel.areas.lot_size_sqm');
  });
});

describe('seed-report-v2 (provenance reproducible from the repo)', () => {
  it('--check: the committed decl / presentation / rulings reproduce from report-v2-seed/', () => {
    const r = spawnSync('node', ['scripts/surfaces/_schema/seed-report-v2.mjs', '--check'], { cwd: ROOT, encoding: 'utf8' });
    expect(r.stderr).toBe('');
    expect(r.status).toBe(0);
  });
  it('exits 2 without an explicit mode flag', () => {
    expect(spawnSync('node', ['scripts/surfaces/_schema/seed-report-v2.mjs'], { cwd: ROOT }).status).toBe(2);
  });
});

// task-345 (MF-120; RR-0866, RR-0868): the schema page prints every gap of the report page table with its task (E-GAP).
describe('E-GAP the Report gaps by section table', () => {
  const page = (): string => RS.render(fresh(), RS.evaluate(fresh()))['docs/reference/maxbld-report-v2-schema.md'] as string;
  const gapRows = (text: string): string[] => {
    const lines = text.split('\n');
    const at = lines.indexOf('## Report gaps by section');
    const head = lines.indexOf('| Section | Element | Waiting on | Task |', at);
    const out: string[] = [];
    for (const line of lines.slice(head + 2)) { if (!line.startsWith('|')) break; out.push(line); }
    return out;
  };
  // task-518 (MF-121 commit 1b, dated 2026-12-07): F16, F2.1 and G4 are closed and the other task-518 tags retagged; prior pin: 142 gaps, 93 with a task,
  // 49 NO TASK, 6 retirements, 23 not a gap over 171 rows, and the Neighbourhood row read task-518.
  // task-522 (MF-127 commit 1, dated 2026-12-07): the o1 and o2 owed entries R+15, B9.21 and B9.14.1 and the size.panel.ver and cost.sub tags are closed (10 rows);
  // prior pin: 139 gaps, 90 with a task, 49 NO TASK, 6 retirements, 23 not a gap over 168 rows.
  // task-522 (MF-127 commit 2, dated 2026-12-07): the o1 and o2 size.count and notes_h tags are closed and the two five-notes owed entries rewritten to note 1,
  // NO TASK (4 rows); prior pin: 129 gaps, 80 with a task, 49 NO TASK, 6 retirements, 23 not a gap over 158 rows.
  // task-519 (MF-122 C1, dated 2026-12-08): the six task-519 rows are closed (o1 Swipe and projects, the o2 pointer B16, the o2, o3 and o4 Project strip owed
  // entries); prior pin: 125 gaps, 74 with a task, 51 NO TASK, 6 retirements, 23 not a gap over 154 rows.
  // task-521 (MF-126 C1, dated 2026-12-08): the summary owed entries RR.2 (This lot box) and OS.1 (Phone options sheet) are closed (2 rows); prior pin: 119 gaps,
  // 68 with a task, 51 NO TASK, 6 retirements, 23 not a gap over 148 rows.
  // task-535 (MF-132, dated 2026-12-09; RR-0997, RR-1000 items 3 and 4, RR-1001 items 1 to 6, RR-1005, RR-1007): tags only, 103 tags retagged to open owners or
  // NO TASK with the ruling; prior pin: 117 gaps, 66 with a task, 51 NO TASK, 6 retirements, 23 not a gap over 146 rows. The o1 and o2 Size sheet notes rows moved
  // under RR-1007 item 1 to task-132 (prior: NO TASK (no stored field holds the floor-area limit sentence)). No Task cell names a dead, finished or merged-away card.
  // task-520 (MF-125 C1, dated 2026-12-11; RR-1068): the o1 and o2 face Sides parts are bound (bylaw_results), so the two Sides rows leave the table; prior pin:
  // 116 gaps, 92 with a task over 144 rows, and the face Sides rows read task-520.
  it('the schema page holds the section, its count line and its rows; no face Sides row is left, no row reads task-518, task-519 or task-521, and no Task cell names a dead, finished or merged-away card', () => {
    const text = page();
    expect(text).toContain('## Report gaps by section');
    // task-485 (MF-130 page table, dated 2026-12-10; plan section 4 E-GAP, re-pinned once from the regenerated table): A4 and B4 leave owed (frames): prior
    // 118 gaps, 94 with a task over 146 rows.
    // task-520 (MF-125 C2, dated 2026-12-11): the o1 and o2 By-laws that apply owed entries are closed; prior pin: 114 gaps, 90 with a task over 142 rows.
    // task-525 (MF-135 C2, dated 2026-12-11; plan section 8): the 11 GAL and BP owed entries of o1 to o5 and o8 are closed (the gallery parts) and the five VIEW-S
    // rows move from NO TASK to task-525; prior pin: 112 gaps, 88 with a task, 24 NO TASK over 140 rows.
    // task-525 (MF-135 C7, dated 2026-12-11; plan section 8 C7): the five VIEW-S owed entries of o1 to o5 are closed (the From the side picture parts), so the
    // sentence moves by 5 more; prior pin: 101 gaps, 82 with a task, 19 NO TASK over 129 rows.
    // task-132 (MF-119, dated 2026-12-18; orchestrator decision 2026-12-18 "task-132 Files line, one more count pin"): C1a removed the six o1 and o2 cost
    // retire rows (RR-0997, RR-1016) and this pin was not moved there (the table read "96 gaps, 77 with a task, 19 NO TASK, 6 task-132 retirements and 16 not
    // a gap, over 118 rows." at C1a, b372fd220, red on this test until C1b). C1b: the o3 body is built (its gap rows close, B9.6 to B9.10 and B10.5 go to owed,
    // the o1, o2 and o3 Building bigger rows move to task-553, the six o3 retire rows go, the twelve roof_none parts are not a gap). Prior pin: '96 gaps, 77 with
    // a task, 19 NO TASK, 12 task-132 retirements and 16 not a gap, over 124 rows.', 124 rows.
    // task-132 C2 (dated 2026-12-19): the o4 body is built (its eight gap rows close: From above and From the side, the spec label, the size and cost tile
    // wording, both sheets, the Suite Size box, the By-laws that apply list; ROOF moves to task-277 and B13 to task-553), and its roof_none parts are not a
    // gap, re-pinned from the regenerated table. Prior pin (C1b): '87 gaps, 64 with a task, 23 NO TASK, 0 task-132 retirements and 29 not a gap, over 116
    // rows.', 116 rows.
    // task-132 C3 (dated 2026-12-19): the footer G2 owed entry closes (the Sources line is built, RR-1001 item 6), re-pinned from the regenerated table.
    // Prior pin (C2): '86 gaps, 63 with a task, 23 NO TASK, 0 task-132 retirements and 43 not a gap, over 129 rows.', 129 rows.
    // task-553 (MF-140 C2, dated 2026-12-20; RR-1192 item 3, RR-1195, RR-1198 item 2): the four B13 rows, the two Size sheet notes rows and the four pending
    // How? steps rows close (the Building bigger sheet and the best-fit note are built), re-pinned from the regenerated table. Prior pin (task-132 C3):
    // '85 gaps, 63 with a task, 22 NO TASK, 0 task-132 retirements and 43 not a gap, over 128 rows.', 128 rows.
    // task-138 (MF-141, dated 2026-12-20; station run on f8e3855d0; ruling Sonnet-Route-138-C4; plan pin row 29): the six renovation sections' owed entries are in (63 rows added, 8 o7 rows closed or re-tagged); NO TASK stays 22; the six added not-a-gap rows are the Not included notes. Prior pin (task-553 C2): '75 gaps, 53 with a task, 22 NO TASK, 0 task-132 retirements and 43 not a gap, over 118 rows.', 118 rows.
    // task-554 (MF-142 C2, dated 2026-12-20; plan section 5 pin 12; RR-1018, RR-1198): the 35 waiting face rows of o9 to o13 (task-276) and the six VIEW-S owed
    // entries (task-126) join; the six B17 entries are re-tagged task-288 (no count move); NO TASK stays 22 (derived 124 + 35 + 6; the run confirms). Prior pin
    // (task-138): '124 gaps, 102 with a task, 22 NO TASK, 0 task-132 retirements and 49 not a gap, over 173 rows.', 173 rows.
    // task-556 (MF-144 C2 second follow-up, dated 2026-12-21; station run on 15c5a3324; precedent 490e1f3e8): the Option 7 Add house details row closes
    // (this card builds the form), re-pinned from the regenerated table. Prior pin (task-554): '165 gaps, 143 with a task, 22 NO TASK, 0 task-132 retirements and 49 not a gap, over 214 rows.', 214 rows.
    // task-564 (MF-152 C1, dated 2026-12-23; PLAN-564-v2 section 7): the six VIEW-S owed entries (task-126) close, re-pinned from the regenerated table.
    // Prior pin (task-556): '164 gaps, 142 with a task, 22 NO TASK, 0 task-132 retirements and 49 not a gap, over 213 rows.', 213 rows.
    expect(text).toContain('158 gaps, 136 with a task, 22 NO TASK, 0 task-132 retirements and 49 not a gap, over 207 rows.');
    const rows = gapRows(text);
    // pin 12 twin: the table with one waiting row deleted is one row short
    expect(rows.slice(1)).not.toHaveLength(207); // task-564 C1: prior pin 213; task-556: prior pin 214
    expect(rows).toHaveLength(207); // task-564 C1: prior pin 213; task-556: prior pin 214; task-554: prior pin 173; // task-138: prior pin 118; task-553 C2: prior pin 128; task-132 C3: prior pin 129; task-132 C2: prior pin 116; task-132 C1b: prior pin 124 (C1a stood at 118); task-525 C7: prior pin 129
    expect(rows.filter((r) => /\| task-520 \|$/.test(r))).toEqual([]);
    expect(rows.filter((r) => r.includes('task-521') || r.includes('| This lot box |') || r.includes('| Phone options sheet |'))).toEqual([]);
    expect(rows.filter((r) => r.includes('task-519'))).toEqual([]);
    expect(rows.filter((r) => /^\| o[12] \| Sides \|/.test(r))).toEqual([]);
    expect(rows.filter((r) => r.includes('| Neighbourhood |') || r.includes('| City lot record |') || r.includes('| G4 copyright |'))).toEqual([]);
    expect(rows.filter((r) => r.includes('task-518'))).toEqual([]);
    // task-132 (MF-119 C1b, dated 2026-12-18; RR-1192 item 3): the o1 and o2 Size sheet notes rows move to the later card task-553; prior: both read task-132.
    // task-553 (MF-140 C2, dated 2026-12-20): both rows close (the best-fit note is built, the floor-area sentence is built nowhere); prior pin: two rows reading task-553.
    expect(rows.filter((r) => /^\| o[12] \| Size sheet notes \|/.test(r))).toEqual([]);
    expect(rows.filter((r) => r.includes('task-553'))).toEqual([]);
    const taskCell = (r: string): string => /\| ([^|]*) \|$/.exec(r)?.[1] ?? '';
    expect(rows.map(taskCell).filter((c) => c === '')).toEqual([]);
    expect(rows.map(taskCell).filter((c) => /\btask-(187|216|502|78|137|289|188)\b/.test(c) || c.includes('data: task-214'))).toEqual([]);
    expect(rows.filter((r) => r.includes('task-522'))).toEqual([]);
    // task-525 (MF-135 C2): no Concept gallery or See blueprint row is left. C7 (dated 2026-12-11): no row reads task-525 (AC 7); prior pin: 5 (the Side picture rows).
    expect(rows.filter((r) => r.includes('| Concept gallery |') || r.includes('| See blueprint |'))).toEqual([]);
    expect(rows.filter((r) => r.includes('task-525')).length).toBe(0);
  });
  // task-553 (MF-140 C2, dated 2026-12-20): planted twin of the task-553 row pins: a Size sheet notes owed row re-added renders a task-553 row.
  it('RED (planted): a Size sheet notes owed row tagged task-553 re-added shows in the rows', () => {
    const inp = fresh();
    (inp.page.owed as Json[]).push({ brief: 'B9', section: 'o1', task: 'task-553', why: 'Size sheet notes: planted' });
    const rows = gapRows(RS.render(inp, RS.evaluate(inp))['docs/reference/maxbld-report-v2-schema.md'] as string);
    expect(rows.filter((r) => r.includes('task-553'))).toHaveLength(1);
  });
  it('an untagged waiting part makes render throw a named error', () => {
    const inp = fresh();
    const part = inp.page.sections.flatMap((x: Json) => x.parts).find((p: Json) => p.pending !== undefined);
    delete part.task;
    expect(() => RS.render(inp, RS.evaluate(inp))).toThrow(RS.ReportSchemaError);
    expect(() => RS.render(inp, RS.evaluate(inp))).toThrow(/report-page\.json.*no task/);
  });
  it('a broken page table gives the named error, not a SyntaxError', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rs-page-'));
    try {
      fs.mkdirSync(path.join(dir, 'scripts/surfaces/_schema'), { recursive: true });
      fs.writeFileSync(path.join(dir, 'scripts/surfaces/_schema/report-page.json'), '{ "sections": [');
      let err: unknown;
      try { RS.readPage(dir); } catch (e) { err = e; }
      expect(err).toBeInstanceOf(RS.ReportSchemaError);
      expect(String((err as Error).message)).toMatch(/scripts\/surfaces\/_schema\/report-page\.json/);
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  });
});

// MF-148 · task-560 C2 (plan PLAN-560-v2 sections 3.1 to 3.3; RR-1260 "standard for everyone.", RR-1262, RR-1270 item 4, RR-1301): the standard block,
// ready and accepted in the page table, and the gates RS-13 (the strict standard check: FAIL for an accepted option, WARN for a ready one) and RS-15
// (the comparison evidence of every accepted option: missing, stub, stale, red or green). Each lock is red on a planted copy.
const STANDARD = ['concepts', 'title', 'bylaw_specs', 'size', 'cost', 'above', 'side', 'variances', 'bigger', 'ad', 'lot_size', 'lot_details'];
const READY = ['o1', 'o2', 'o3', 'o4', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13'];
describe('RS-13 the standard element set (MF-148 C2)', () => {
  it('the committed tree: accepted is empty, ready leaves out o5, o6 and o8, the 12 elements are declared, and RS-13 only warns', () => {
    const inp = fresh();
    expect(inp.page.accepted).toEqual([]);
    expect(inp.page.ready).toEqual(READY);
    expect(Object.keys(inp.page.standard.elements)).toEqual(STANDARD);
    expect(inp.page.standard.elements.ad.positions).toEqual(inp.adContract.caller_resolved_slots);
    const g = gate(inp, 'RS-13');
    expect(g.failing).toEqual([]);
    expect(g.state).toBe('WARN');
    expect(g.warnings.join('\n')).not.toMatch(/\bo[568]\b/);
  });
  it('FAILs on an accepted option with an empty standard element cell (o5 planted into ready and accepted)', () => {
    const inp = fresh();
    inp.page.ready.push('o5');
    inp.page.accepted = ['o5'];
    const g = gate(inp, 'RS-13');
    expect(g.state).toBe('FAIL');
    expect(g.failing).toContain('o5: empty cell bylaw_specs');
    expect(g.failing).toContain('o5: empty cell side');
  });
  it('FAILs on an accepted id not in ready, a duplicate in ready, a ready id that is no option section, and a missing element name', () => {
    const inp = fresh();
    inp.page.accepted = ['o6'];
    expect(gate(inp, 'RS-13').failing).toContain('accepted o6 is not in ready');
    const inp2 = fresh();
    inp2.page.ready.push('o1');
    expect(gate(inp2, 'RS-13').failing).toContain('ready holds o1 twice');
    const inp3 = fresh();
    inp3.page.ready.push('lot');
    expect(gate(inp3, 'RS-13').failing).toContain('ready lot is not an option section');
    const inp4 = fresh();
    delete inp4.page.standard.elements.bigger;
    expect(gate(inp4, 'RS-13').failing).toContain('standard.elements must name exactly the 12 elements (missing bigger)');
  });
  it('FAILs on an ad positions list that differs from the ad contract caller_resolved_slots (one home)', () => {
    const inp = fresh();
    inp.page.standard.elements.ad.positions.pop();
    expect(gate(inp, 'RS-13').failing.join('\n')).toContain('standard.elements.ad.positions must equal the ad contract caller_resolved_slots');
  });
  it('a role cell is filled by a part with no why (a label counts), a waiting value is listed apart, and a page cell by its section', () => {
    const inp = fresh();
    const cells = RS.standardCells(inp.page, inp.adContract.caller_resolved_slots);
    const o7 = cells.find((c: Json) => c.id === 'o7');
    expect(o7.empty).toEqual(expect.arrayContaining(['bylaw_specs', 'bigger']));
    expect(o7.waiting).toContain('cost.value');
    const o6 = cells.find((c: Json) => c.id === 'o6');
    expect(o6.empty).toEqual(expect.arrayContaining(['concepts', 'bylaw_specs', 'above', 'side']));
    const inp2 = fresh();
    inp2.page.sections = inp2.page.sections.filter((s: Json) => s.id !== 'lot');
    expect(RS.standardCells(inp2.page, inp2.adContract.caller_resolved_slots).find((c: Json) => c.id === 'o1').empty).toContain('lot_details');
  });
});

describe('RS-15 the comparison evidence of every accepted option (MF-148 C2)', () => {
  const ev = (inp: Json, option: string, over: Json = {}, suffix = 1): Json => ({
    file: `docs/reports/lanes/2026-12-22/x/compare-${option}-subset-task-560-aaaaaaaa${suffix > 1 ? `-r${suffix}` : ''}.json`, option, suffix,
    header: { startedAt: 5, drawnSha: RS.drawnSha(JSON.stringify(inp.page)), shaExcludes: ['ready', 'accepted', 'standard'], verdict: 'green: open 0', ...over },
  });
  const accept = (option: string): Json => { const inp = fresh(); inp.evidence = []; if (!inp.page.ready.includes(option)) inp.page.ready.push(option); inp.page.accepted = [option]; return inp; };
  it('the committed tree passes (accepted is empty)', () => {
    expect(gate(fresh(), 'RS-15').state).toBe('PASS');
  });
  it('FAILs an accepted option with no evidence, a stale drawnSha, a different exclude list, a red verdict, or a stub table; PASSes a green one', () => {
    const cases: [Json, string][] = [
      [{}, 'o1: evidence missing'],
      [{ drawnSha: '0'.repeat(64) }, 'o1: evidence stale'],
      [{ shaExcludes: ['ready'] }, 'o1: evidence stale'],
      [{ verdict: 'open 3' }, 'o1: evidence red'],
    ];
    for (const [over, msg] of cases) {
      const inp = accept('o1');
      if (msg !== 'o1: evidence missing') inp.evidence = [ev(inp, 'o1', over)];
      const g = gate(inp, 'RS-15');
      expect(g.state).toBe('FAIL');
      expect(g.failing.join('\n')).toContain(msg);
    }
    const stub = accept('o5');
    stub.evidence = [ev(stub, 'o5', { stub: true, verdict: undefined })];
    expect(gate(stub, 'RS-15').failing.join('\n')).toContain('o5: evidence stub');
    const green = accept('o1');
    green.evidence = [ev(green, 'o1')];
    expect(gate(green, 'RS-15').state).toBe('PASS');
  });
  it('the newest table wins by startedAt, ties by the higher -rN; equal startedAt with different verdicts is refused', () => {
    const inp = accept('o1');
    inp.evidence = [ev(inp, 'o1', { startedAt: 4, verdict: 'open 2' }), ev(inp, 'o1', { startedAt: 9 }, 2)];
    expect(gate(inp, 'RS-15').state).toBe('PASS');
    inp.evidence = [ev(inp, 'o1', { startedAt: 9, verdict: 'open 2' }), ev(inp, 'o1', { startedAt: 9 }, 2)];
    expect(gate(inp, 'RS-15').failing.join('\n')).toContain('o1: evidence conflict');
    inp.evidence = [ev(inp, 'o1', { startedAt: 9 }), ev(inp, 'o1', { startedAt: 9, drawnSha: 'f'.repeat(64) }, 2)];
    expect(gate(inp, 'RS-15').failing.join('\n')).toContain('o1: evidence stale');
  });
  it('the inlined drawnSha and its exclude list equal the comparison tool on the committed page text and on a planted text', async () => {
    const RC: Json = await import(pathToFileURL(path.join(ROOT, 'scripts/analysis/report-compare.mjs')).href);
    const text = fs.readFileSync(path.join(ROOT, RS.PAGE_PATH), 'utf8');
    expect(RS.drawnSha(text)).toBe(RC.drawnSha(text));
    const planted = JSON.stringify({ ...JSON.parse(text), ready: ['o9'], layout: { planted: true } });
    expect(RS.drawnSha(planted)).toBe(RC.drawnSha(planted));
    expect([...RS.DEFAULT_SHA_EXCLUDES]).toEqual([...RC.DEFAULT_SHA_EXCLUDES]);
  });
  it('readEvidence: an absent lanes folder reads as no evidence; a table is read by option and suffix; an unparsable table is the named error', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rs-evidence-'));
    try {
      expect(RS.readEvidence(dir)).toEqual([]);
      const lane = path.join(dir, 'docs/reports/lanes/2026-12-22/x');
      fs.mkdirSync(lane, { recursive: true });
      fs.writeFileSync(path.join(lane, 'compare-o10-subset-task-560-aaaaaaaa-r2.json'), JSON.stringify({ header: { startedAt: 1, verdict: 'green: open 0' }, rows: [{ a: 1 }] }));
      fs.writeFileSync(path.join(lane, 'compare-o1-baseline-task-559-aaaaaaaa.json'), '{}');
      const got = RS.readEvidence(dir);
      expect(got.map((e: Json) => [e.option, e.suffix])).toEqual([['o10', 2]]);
      expect(got[0].rows).toBeUndefined();
      fs.writeFileSync(path.join(lane, 'compare-o2-subset-task-560-aaaaaaaa.json'), '{ "header": ');
      expect(() => RS.readEvidence(dir)).toThrow(RS.ReportSchemaError);
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  });
  it('--dry-report prints one line per option (13) with the ready and accepted flags, the empty cells, the waiting values and the RS-15 state', () => {
    const r = spawnSync('node', [GEN, '--dry-report'], { cwd: ROOT, encoding: 'utf8' });
    expect(r.status).toBe(0);
    const lines = r.stdout.split('\n').filter((l) => /^o\d+ /.test(l));
    expect(lines).toHaveLength(13);
    expect(lines.find((l) => l.startsWith('o5 '))).toMatch(/ready no · accepted no/);
    expect(lines.find((l) => l.startsWith('o1 '))).toMatch(/ready yes · accepted no/);
    expect(lines.find((l) => l.startsWith('o6 '))).toMatch(/RS-15 (missing|stub)/);
  });
});

describe('RS-14 the mock manifest (MF-149 C1)', () => {
  // task-561 (PLAN-561-v3 section 5.3; GROUNDER-PLAN-3 D3, D7, D9): every planted input is structuredClone(loadInputs(ROOT)) with one named patch.
  const MAN = 'scripts/surfaces/_schema/report-mock-manifest.json';
  const o1 = (inp: Json): Json => inp.page.sections.find((s: Json) => s.id === 'o1');
  const rowOf = (inp: Json, element: string, key: string): Json => inp.manifest.rows.find((r: Json) => r.element === element && r.key === key);
  const failing = (inp: Json): string[] => gate(inp, 'RS-14').failing;

  it('T1 the committed tree: RS-14 PASS with nothing failing', () => {
    const g = gate(fresh(), 'RS-14');
    expect(g.failing).toEqual([]);
    expect(g.state).toBe('PASS');
  });
  it('T2 a planted o1 content binding with no manifest row FAILs, naming the manifest path', () => {
    const inp = fresh();
    o1(inp).parts.push(createMockPagePart({ role: 'size.label', content: 'zz.planted' }));
    expect(failing(inp)).toContain(`o1: size content binding zz.planted has no manifest row (${MAN})`);
  });
  it('T3 a planted o1 field binding with no manifest row FAILs', () => {
    const inp = fresh();
    o1(inp).parts.push(createMockPagePart({ role: 'size.label', field: 'zz_field' }));
    expect(failing(inp)).toContain(`o1: size field binding zz_field has no manifest row (${MAN})`);
  });
  it('T4 a manifest table pin that differs from the extract recorded table sha256 FAILs', () => {
    const inp = fresh();
    inp.manifest.field_table.sha256 = '0'.repeat(64);
    expect(failing(inp).join('\n')).toContain("differs from the extract's recorded table sha256");
  });
  it('T5 an extract whose sha256 differs from the manifest pin FAILs', () => {
    const inp = fresh();
    inp.manifest.field_table.extract_sha256 = 'f'.repeat(64);
    expect(failing(inp).join('\n')).toContain('differs from the manifest pin field_table.extract_sha256');
  });
  it('T6 a binding to a mock_only row FAILs', () => {
    const inp = fresh();
    expect(rowOf(inp, 'concepts', 'v32.build').status).toBe('mock_only');
    o1(inp).parts.push(createMockPagePart({ role: 'gal.build', content: 'v32.build' }));
    expect(failing(inp)).toContain('o1: concepts binding v32.build names a mock_only row');
  });
  it('T7 shape: a stale legacy row, legacy over legacy_max, owner rules, an unknown status or kind and an extra row field each FAIL', () => {
    const stale = fresh();
    stale.manifest.rows.push(createMockManifestRow({ key: 'zz.stale' }));
    stale.manifest.legacy_max += 1;
    expect(failing(stale)).toContain('legacy row size/zz.stale is bound by no page part');
    const over = fresh();
    over.manifest.legacy_max -= 1;
    expect(failing(over).join('\n')).toMatch(/legacy rows \d+ exceed legacy_max \d+/);
    const ownerless = fresh();
    ownerless.manifest.rows.find((r: Json) => r.status === 'legacy').owner = null;
    expect(failing(ownerless).join('\n')).toMatch(/legacy row \S+ owner null is not one of task-564 to task-568/);
    const moNull = fresh();
    rowOf(moNull, 'concepts', 'v32.build').owner = null;
    expect(failing(moNull)).toContain('mock_only row concepts/v32.build owner null is not one of task-564 to task-568');
    const moOut = fresh();
    rowOf(moOut, 'concepts', 'v32.build').owner = 'task-999';
    expect(failing(moOut)).toContain('mock_only row concepts/v32.build owner task-999 is not one of task-564 to task-568');
    const tableOwned = fresh();
    rowOf(tableOwned, 'ad', 'ad_position_1').owner = 'task-566';
    expect(failing(tableOwned)).toContain("table row ad/ad_position_1 has owner task-566; a table row's owner is null");
    const status = fresh();
    rowOf(status, 'ad', 'ad_position_2').status = 'draft';
    expect(failing(status)).toContain('manifest row ad/ad_position_2 status draft is not one of table, legacy, mock_only');
    const kind = fresh();
    rowOf(kind, 'ad', 'ad_position_2').kind = 'slot';
    expect(failing(kind)).toContain('manifest row ad/ad_position_2 kind slot is not one of content, field, position');
    const extra = fresh();
    rowOf(extra, 'ad', 'ad_position_2').option = 'o1';
    expect(failing(extra)).toContain('manifest row ad/ad_position_2 must have exactly the fields element, key, kind, status, source, owner');
    const element = fresh();
    element.manifest.rows.push(createMockManifestRow({ element: 'gallery', key: 'zz.el', status: 'table', source: 'x', owner: null }));
    expect(failing(element)).toContain('manifest row gallery/zz.el element gallery is not a standard element');
    const dup = fresh();
    dup.manifest.rows.push({ ...rowOf(dup, 'ad', 'ad_position_2') });
    expect(failing(dup)).toContain('manifest row ad/ad_position_2 is listed twice');
    const top = fresh();
    top.manifest.extra = 1;
    expect(failing(top).join('\n')).toContain('manifest top keys must be exactly');
  });
  it('T8 a key bound as both content and field under one element FAILs, and a content binding does not satisfy a field row', () => {
    const inp = fresh();
    o1(inp).parts.push(createMockPagePart({ content: 'zz.both' }), createMockPagePart({ field: 'zz.both' }));
    inp.manifest.rows.push(createMockManifestRow({ key: 'zz.both', kind: 'field', source: 'decl:zz.both' }));
    inp.manifest.legacy_max += 1;
    const f = failing(inp);
    expect(f).toContain('size: zz.both is bound as both content and field');
    expect(f).toContain(`o1: size content binding zz.both has no manifest row (${MAN})`);
  });
  it('T9 adoption of a mock_only key (D3): a flip to table passes; left mock_only, unlisted, owned or over legacy_max it FAILs', () => {
    const flip = (inp: Json): void => {
      o1(inp).parts.push(createMockPagePart({ role: 'gal.build', content: 'v32.build' }));
      Object.assign(rowOf(inp, 'concepts', 'v32.build'), { status: 'table', source: 'FIELD-TABLE-v34.md option-1 · concepts', owner: null });
    };
    const green = fresh(); flip(green);
    expect(gate(green, 'RS-14').state).toBe('PASS');
    const left = fresh();
    o1(left).parts.push(createMockPagePart({ role: 'gal.build', content: 'v32.build' }));
    expect(failing(left)).toContain('o1: concepts binding v32.build names a mock_only row');
    const unlisted = fresh();
    o1(unlisted).parts.push(createMockPagePart({ role: 'gal.build', content: 'zz.unlisted' }));
    expect(failing(unlisted)).toContain(`o1: concepts content binding zz.unlisted has no manifest row (${MAN})`);
    const owned = fresh(); flip(owned);
    rowOf(owned, 'concepts', 'v32.build').owner = 'task-567';
    expect(failing(owned)).toContain("table row concepts/v32.build has owner task-567; a table row's owner is null");
    const grown = fresh(); flip(grown);
    grown.manifest.rows.push(createMockManifestRow({ key: 'zz.grown' }));
    o1(grown).parts.push(createMockPagePart({ content: 'zz.grown' }));
    expect(failing(grown).join('\n')).toMatch(/legacy rows \d+ exceed legacy_max \d+/);
    // review#1 (MF-149 output review round 1; GROUNDER-PLAN-3 D3): a flipped row whose key the extract does not print under its element fails closure
    const unprinted = fresh();
    o1(unprinted).parts.push(createMockPagePart({ role: 'gal.build', content: 'zz.unprinted' }));
    unprinted.manifest.rows.push(createMockManifestRow({ element: 'concepts', key: 'zz.unprinted', status: 'table', source: 'FIELD-TABLE-v34.md option-1 · concepts', owner: null }));
    expect(failing(unprinted)).toContain('table row concepts/zz.unprinted has no extract entry of kind content under a group mapped to concepts');
    const wrongKind = fresh();
    rowOf(wrongKind, 'lot_size', 'ls.title').kind = 'field';
    expect(failing(wrongKind)).toContain('table row lot_size/ls.title has no extract entry of kind field under a group mapped to lot_size');
  });
  it('T11 review#2: a legacy row whose key the extract prints under that element, or lists as mock-only, FAILs (the D3 route is the only route)', () => {
    const printed = fresh();
    Object.assign(rowOf(printed, 'lot_size', 'ls.title'), { status: 'legacy', source: 'page-text:ls.title', owner: 'task-566' });
    printed.manifest.legacy_max += 1;
    expect(failing(printed)).toContain('legacy row lot_size/ls.title names a key the extract prints under lot_size or lists as mock-only');
    const mockOnly = fresh();
    o1(mockOnly).parts.push(createMockPagePart({ role: 'gal.build', content: 'v32.build' }));
    Object.assign(rowOf(mockOnly, 'concepts', 'v32.build'), { status: 'legacy', source: 'page-text:v32.build', owner: 'task-567' });
    mockOnly.manifest.legacy_max += 1;
    expect(failing(mockOnly)).toContain('legacy row concepts/v32.build names a key the extract prints under concepts or lists as mock-only');
  });
  it('T12 review#6: the part attribute region is read as a content binding; the committed nbr.region rows are legacy; a planted region with no row FAILs', () => {
    const inp = fresh();
    const b = RS.elementBindings(inp.page, inp.page.standard.elements);
    expect(b).toContainEqual({ element: 'variances', kind: 'content', key: 'nbr.region', section: 'o1' });
    expect(rowOf(inp, 'variances', 'nbr.region')).toEqual({ element: 'variances', key: 'nbr.region', kind: 'content', status: 'legacy', source: 'page-text:nbr.region', owner: 'task-566' });
    o1(inp).parts.push({ role: 'nbr.projects', brief: 'ZZ', region: 'zz.region', field: 'nbr_projects' });
    expect(failing(inp)).toContain(`o1: variances content binding zz.region has no manifest row (${MAN})`);
  });
  it('T10 sentinels: a missing or unparsable manifest or extract is one named FAIL line, never a throw', () => {
    const a = fresh(); a.manifest = { absent: true };
    expect(failing(a).join('\n')).toContain('manifest missing');
    const b = fresh(); b.manifest = { unparsable: true };
    expect(failing(b).join('\n')).toContain('manifest unparsable');
    const c = fresh(); c.keyExtract = { absent: true };
    expect(failing(c).join('\n')).toContain('extract missing');
    const d = fresh(); d.keyExtract = { unparsable: true };
    expect(failing(d).join('\n')).toContain('extract unparsable');
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rs14-'));
    try {
      expect(RS.readManifest(dir)).toEqual({ absent: true });
      expect(RS.readKeyExtract(dir)).toEqual({ absent: true });
      fs.mkdirSync(path.join(dir, path.dirname(MAN)), { recursive: true });
      fs.writeFileSync(path.join(dir, MAN), '{ "rows": ');
      fs.writeFileSync(path.join(dir, RS.KEY_EXTRACT_PATH), '{');
      expect(RS.readManifest(dir)).toEqual({ unparsable: true });
      expect(RS.readKeyExtract(dir)).toEqual({ unparsable: true });
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
    expect(RS.MANIFEST_PATH).toBe(MAN);
  });
  it('review#5: the planted manifest and key extract factories fail closed: each pin line is named, and every binding has no row', () => {
    const inp = fresh();
    inp.manifest = createMockManifest();
    const f = failing(inp).join('\n');
    expect(f).toContain(`manifest field_table.sha256 ${'0'.repeat(64)} differs from the extract's recorded table sha256 ${inp.keyExtract.data.table.sha256}`);
    expect(f).toContain(`extract sha256 ${inp.keyExtract.sha256} differs from the manifest pin field_table.extract_sha256 ${'0'.repeat(64)}`);
    expect(f).toContain('has no manifest row');
    const ext = fresh();
    ext.keyExtract = { data: createMockKeyExtract(), sha256: ext.manifest.field_table.extract_sha256 };
    expect(failing(ext)).toContain(`manifest field_table.sha256 ${ext.manifest.field_table.sha256} differs from the extract's recorded table sha256 ${'0'.repeat(64)}`);
  });
});

// task-557 (MF-145 C1; PLAN-557-v2 sections 2.1, 2.7 and 12 rows 1 to 11 and 40; RR-1247, RR-1312, RR-1326): the category gate. Every option section of
// the page table carries exactly one category from the closed categories list and a roof-form count; the gate reads only the page table and
// presentation.page. Every planted input is structuredClone(loadInputs(ROOT)) with one named patch.
describe('RS-16 the category gate (MF-145 C1)', () => {
  const sec = (inp: Json, id: string): Json => inp.page.sections.find((s: Json) => s.id === id);
  const failing = (inp: Json): string[] => gate(inp, 'RS-16').failing;
  it('T1 the committed tree: RS-16 PASS with nothing failing', () => {
    const g = gate(fresh(), 'RS-16');
    expect(g.failing).toEqual([]);
    expect(g.state).toBe('PASS');
  });
  it('T2 a planted option section with no category FAILs', () => {
    const inp = fresh();
    delete sec(inp, 'o2').category;
    expect(failing(inp)).toContain('o2: category must be exactly one id of the categories list (got undefined)');
  });
  it('T3 the planted twin category ["nb", "rent"] (a list of two) FAILs', () => {
    const inp = fresh();
    sec(inp, 'o3').category = ['nb', 'rent'];
    expect(failing(inp)).toContain('o3: category must be exactly one id of the categories list (got ["nb","rent"])');
  });
  it('T4 the planted twin: an id twice in categories FAILs', () => {
    const inp = fresh();
    inp.page.categories.push({ ...inp.page.categories[0] });
    expect(failing(inp)).toContain('categories holds nb twice');
  });
  it('T5 a category id that is not in the list FAILs', () => {
    const inp = fresh();
    sec(inp, 'o1').category = 'garden';
    expect(failing(inp)).toContain('o1: category must be exactly one id of the categories list (got "garden")');
  });
  it('T7 roof_forms missing, 0 or 1.5 FAILs', () => {
    for (const bad of [undefined, 0, 1.5]) {
      const inp = fresh();
      if (bad === undefined) delete sec(inp, 'o7').roof_forms;
      else sec(inp, 'o7').roof_forms = bad;
      expect(failing(inp), String(bad)).toContain(`o7: roof_forms must be a whole number of 1 or more (got ${JSON.stringify(bad)})`);
    }
  });
  it('T8 a roof option (two roof_<fit>_ flags besides roof_none_) planted with roof_forms 1 FAILs', () => {
    const inp = fresh();
    expect(inp.page.flags).toEqual(expect.arrayContaining(['roof_flat_o3', 'roof_pitched_o3', 'roof_none_o3']));
    sec(inp, 'o3').roof_forms = 1;
    expect(failing(inp)).toContain('o3: roof_forms 1 differs from its 2 roof form flags');
  });
  it('T9 a non-option section carrying category or roof_forms FAILs, and a category no option section has FAILs', () => {
    const inp = fresh();
    sec(inp, 'summary').category = 'nb';
    sec(inp, 'lot').roof_forms = 1;
    expect(failing(inp)).toEqual(expect.arrayContaining(['summary: a summary section carries category or roof_forms', 'lot: a lot_facts section carries category or roof_forms']));
    const empty = fresh();
    empty.page.categories.push({ id: 'zz', text: 'report.new_build' });
    expect(failing(empty)).toContain('categories zz: no option section has it');
  });
  it('the shape lines: categories not a list, an empty id, a text with no page text and an unlock_flag not in flags each FAIL', () => {
    const notList = fresh();
    notList.page.categories = { nb: 'report.new_build' };
    expect(failing(notList)).toContain('categories must be a list of { id, text, unlock_flag? } entries');
    const inp = fresh();
    inp.page.categories[0].id = '';
    inp.page.categories[1].text = 'zz.no_text';
    inp.page.categories[2].unlock_flag = 'zz_flag';
    expect(failing(inp)).toEqual(expect.arrayContaining(['categories entry 0: id must be a non-empty string', 'categories ren: text zz.no_text has no page text', 'categories rent: unlock_flag zz_flag is not a flag of the page table']));
  });
  it('T10 the gate table row RS-16 is on the schema page after --write', () => {
    const md = RS.render(fresh(), RS.evaluate(fresh()))['docs/reference/maxbld-report-v2-schema.md'] as string;
    expect(md).toMatch(/^\| RS-16 \| PASS \| /m);
    expect(fs.readFileSync(path.join(ROOT, 'docs/reference/maxbld-report-v2-schema.md'), 'utf8')).toMatch(/^\| RS-16 \| PASS \| /m);
  });
  it('T11 and T40 --dry-report: 13 option lines; after the table change the ten ready options read RS-15 stale and o5, o6 and o8 stub', () => {
    // task-557 (MF-145 C1, dated 2026-12-23; PLAN-557-v2 section 2.8): the categories list and the two section keys are outside DEFAULT_SHA_EXCLUDES, so the
    // drawn sha moved and every task-560 subset table reads stale (deliberate; accepted is empty, so RS-15 stays PASS; the switch-on cards re-run the compare).
    // Prior states, measured at 23f9e6f48: green for o1, o2, o3, o4, o7, o9, o10, o11, o12 and o13; stub for o5, o6 and o8.
    const r = spawnSync('node', [GEN, '--dry-report'], { cwd: ROOT, encoding: 'utf8' });
    expect(r.status).toBe(0);
    const lines = r.stdout.split('\n').filter((l) => /^o\d+ /.test(l));
    expect(lines).toHaveLength(13);
    const stateOf = (id: string): string | undefined => /RS-15 (\w+)$/.exec(lines.find((l) => l.startsWith(`${id} `)) ?? '')?.[1];
    for (const id of ['o1', 'o2', 'o3', 'o4', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13']) expect(stateOf(id), id).toBe('stale');
    for (const id of ['o5', 'o6', 'o8']) expect(stateOf(id), id).toBe('stub');
  });
});

describe('RS-17 the rail list (MF-165 P1, task-578)', () => {
  // task-578 (MF-165 P1; RR-1350, RR-1382; the mock's railModel and REN_GROUPS, M:6763-6783, and chipOpen, M:6260): the page table's rail list.
  // A target names an existing option section of the row's category, with a roof form only when the section has two (one of the scene_facts forms);
  // the converse: every option section not hidden by the ready list is the target of exactly one rail state or one-of chip, per roof form.
  const failing = (inp: Json): string[] => gate(inp, 'RS-17').failing;
  const row = (inp: Json, cat: string): Json => inp.page.rail.rows.find((r: Json) => r.category === cat);
  it('T1 the committed tree: RS-17 PASS with nothing failing', () => {
    const g = gate(fresh(), 'RS-17');
    expect(g.failing).toEqual([]);
    expect(g.state).toBe('PASS');
  });
  it('T2 a target that names no option section FAILs, and so does a target in another category', () => {
    const inp = fresh();
    row(inp, 'nb').states[0].to.flat = { option: 'zz' };
    row(inp, 'ren').groups[0].chips[0] = { option: 'o3', text: 'report.back_up' };
    expect(failing(inp)).toEqual(expect.arrayContaining(['rail nb state o1 flat: zz is not an option section', 'rail ren chip o3: o3 is not an option section of ren']));
  });
  it('T3 a roof form outside the section roof_forms FAILs: a roof on a one-form section, none or an unknown word on a two-form section', () => {
    const inp = fresh();
    row(inp, 'nb').states[0].to.flat = { option: 'o2', roof: 'flat_or_shallow_roof' };
    row(inp, 'rent').states[0].to.flat = { option: 'o3' };
    row(inp, 'rent').states[1].to.flat = { option: 'o3', roof: 'mansard' };
    expect(failing(inp)).toEqual(expect.arrayContaining([
      'rail nb state o1 flat: o2 has one roof form, so the target names none',
      'rail rent state o3/pitched flat: o3 has two roof forms, so the target names one of pitched, flat_or_shallow_roof',
      'rail rent state o3/flat_or_shallow_roof flat: o3 has two roof forms, so the target names one of pitched, flat_or_shallow_roof']));
  });
  it('T4 a category outside categories FAILs, in a press and in a row', () => {
    const inp = fresh();
    inp.page.rail.open[0].category = 'zz';
    row(inp, 'rent').category = 'yy';
    expect(failing(inp)).toEqual(expect.arrayContaining(['rail open zz: not a category of the categories list', 'rail row yy: not a category of the categories list']));
  });
  it('T5 the converse: a ready option with no state FAILs, one with two FAILs; a hidden option (o5) needs none', () => {
    const inp = fresh();
    row(inp, 'nb').states = row(inp, 'nb').states.filter((s: Json) => s.at.option !== 'o2' && s.at.option !== 'o5');
    row(inp, 'ren').groups[1].chips.push({ option: 'o11', text: 'report.gut_job' });
    expect([...failing(inp)].sort()).toEqual(['o11: the target of 2 rail states or chips, not exactly one', 'o2: the target of 0 rail states or chips, not exactly one']);
  });
  it('T6 a toggle state whose to does not name exactly the row chips, or whose on names a chip the row lacks, FAILs; a press per category', () => {
    const inp = fresh();
    delete row(inp, 'rent').states[0].to.six;
    row(inp, 'rent').states[1].on = ['flat', 'zz'];
    inp.page.rail.open.pop();
    expect(failing(inp)).toEqual(expect.arrayContaining([
      'rail rent state o3/pitched: to must name exactly the chips six, flat',
      'rail rent state o3/flat_or_shallow_roof: on names zz, not a chip of the row',
      'rail open: exactly one press per category (rent has 0)']));
  });
  it('T7 the press question names a section that exists', () => {
    const inp = fresh();
    expect(inp.page.rail.open.find((o: Json) => o.category === 'ren').question).toBe('house_details');
    inp.page.rail.open.find((o: Json) => o.category === 'ren').question = 'zz';
    expect(failing(inp)).toContain('rail open ren: question zz is not a section');
  });
  it('T8 the gate table row RS-17 is on the schema page after --write', () => {
    const md = RS.render(fresh(), RS.evaluate(fresh()))['docs/reference/maxbld-report-v2-schema.md'] as string;
    expect(md).toMatch(/^\| RS-17 \| PASS \| /m);
    expect(fs.readFileSync(path.join(ROOT, 'docs/reference/maxbld-report-v2-schema.md'), 'utf8')).toMatch(/^\| RS-17 \| PASS \| /m);
  });
});

describe('CLI', () => {
  it('exits 2 on an unknown flag and on no mode flag', () => {
    expect(spawnSync('node', [GEN, '--chek'], { cwd: ROOT }).status).toBe(2);
    expect(spawnSync('node', [GEN], { cwd: ROOT }).status).toBe(2);
  });
});
