// SPEC LINK: docs/specs/01-pipeline/78_optimal_lot_configuration.md P5 (:1226 FD, :1230 M-520, dated note 2026-12-03); docs/specs/01-pipeline/69a_mcbylaw_register.md M-61, M-520; MB-115
//
// MB-115 (task-494, card A; RR-0708 item 4, RR-0716) · the fitted family as data and its lock. RED FIRST on the parent (no fitted_family).
//   F1 the family is declared (seven rows, at least one copy, the two totals).
//   F2 every copy equals its base row after its declared substitutions ONLY (whole tokens: row ids and lv(name)), with the base form, unit,
//      envelope, clauses, input_flags and reading, the declared design option and types, rules = base rules plus rules_add, its own formula
//      switch on; the totals carry no design option and the totals reading. C6 and C7 for copies.
//   F3 both ways: a changed token, an extra substitution and an undeclared copy each go red.
//   R1 to R4 the report-line locks (RR-0708 "a double check on which report line is reading it. As per the error"; RR-0716 item 7).
import { describe, expect, it } from 'vitest';
import { readJson, type Json } from './golden25-harness';

const CAT = (): Json => readJson('scripts/seeds/bylaw/layer3-catalogue.json');
const SW = (): Json => readJson('scripts/seeds/bylaw/switchboard.json');
const BT = (): Json => readJson('scripts/seeds/bylaw/building-types.json');
const PAGE = (): Json => readJson('scripts/surfaces/_schema/report-page.json');
const TOKEN = /lv\([A-Za-z0-9_]+\)|[A-Za-z_][A-Za-z0-9_]*/g;
const subst = (expr: string, map: Record<string, string>): string => expr.replace(TOKEN, (t) => (Object.prototype.hasOwnProperty.call(map, t) ? (map[t] as string) : t));
const UNITS_ROWS = ['units_flat', 'unit_count', 'units_pitched_a', 'units_pitched_b', 'unit_area_m2'];
const TOTALS_READING = 'reading:option5_total_is_house_plus_suite';

/** Every way the catalogue breaks the declared family (an empty list: the family holds). */
function familyViolations(cat: Json, sw: Json): string[] {
  const out: string[] = [];
  const fam = cat.fitted_family as Json;
  const rows = cat.rows as Json[];
  const byId = (id: string): Json[] => rows.filter((r) => r.id === id);
  const switchOn = (id: string): boolean => (sw.rows as Json[]).some((s) => s.id === id && s.kind === 'formula' && s.state === 'on');
  const declared = new Set<string>([...fam.rows, ...fam.outside]);
  for (const copy of fam.copies as Json[]) {
    const map: Record<string, string> = { ...copy.ids, ...copy.inputs };
    for (const b of fam.rows as string[]) {
      const id = copy.ids[b] as string;
      declared.add(id);
      const base = byId(b)[0];
      const found = byId(id);
      if (!base) { out.push(`${b}: no base row`); continue; }
      if (found.length !== 1) { out.push(`${id}: ${found.length} rows`); continue; }
      const c = found[0] as Json;
      if (c.expression !== subst(base.expression, map)) out.push(`${id}: expression is not ${b} after the declared substitutions`);
      for (const k of ['form', 'unit', 'envelope', 'clauses', 'input_flags', 'reading']) if (JSON.stringify(c[k]) !== JSON.stringify(base[k])) out.push(`${id}: ${k} differs from ${b}`);
      if (JSON.stringify(c.design_option) !== JSON.stringify(copy.design_option)) out.push(`${id}: design_option is not the declared one`);
      if (JSON.stringify(c.building_type) !== JSON.stringify(copy.building_type)) out.push(`${id}: building_type is not the declared list`);
      const rules = [...base.rules, ...(copy.rules_add as string[]).filter((x) => !base.rules.includes(x))];
      if (JSON.stringify(c.rules) !== JSON.stringify(rules)) out.push(`${id}: rules are not the base rules plus rules_add`);
      if (c.switch !== `formula:${id}` || !switchOn(c.switch)) out.push(`${id}: switch formula:${id} is not an on formula switch`);
      // C7 for copies (RR-0716 item 1): a copy reads the main with the suite, never the flat or best-of GFA directly
      const toks = new Set(String(c.expression).match(TOKEN));
      if (toks.has('gfa_flat_m2') || toks.has('gfa_max_m2')) out.push(`${id}: reads gfa_flat_m2 or gfa_max_m2 directly`);
      if (new Set(String(base.expression).match(TOKEN)).has('gfa_flat_m2') && !toks.has(copy.inputs.gfa_flat_m2)) out.push(`${id}: does not read ${copy.inputs.gfa_flat_m2}`);
    }
  }
  for (const t of fam.totals as string[]) {
    declared.add(t);
    const found = byId(t);
    if (found.length !== 1) { out.push(`${t}: ${found.length} rows`); continue; }
    const r = found[0] as Json;
    if (r.design_option !== undefined) out.push(`${t}: a total carries no design_option`);
    if (r.reading !== TOTALS_READING) out.push(`${t}: reading is not ${TOTALS_READING}`);
    if (r.switch !== `formula:${t}` || !switchOn(r.switch)) out.push(`${t}: switch is not an on formula switch`);
  }
  // C6 for copies: no fitted copy feeds a units row
  const copyIds = new Set((fam.copies as Json[]).flatMap((c) => Object.values(c.ids) as string[]));
  for (const u of UNITS_ROWS) for (const r of byId(u)) for (const t of String(r.expression || '').match(TOKEN) || []) if (copyIds.has(t)) out.push(`${u}: reads the copy ${t}`);
  // an undeclared copy: every fitted row (an id carrying _fit) is a base row, an outside row or a declared copy
  for (const r of rows) if (/_fit(_|$)/.test(r.id) && !declared.has(r.id)) out.push(`${r.id}: a fitted row the family does not declare`);
  return out;
}

/** Every field a part binds, per option section. */
const boundIn = (s: Json): Json[] => (s.parts as Json[] || []).filter((p) => typeof p.field === 'string');
const allFields = (x: unknown, acc: string[] = []): string[] => {
  if (Array.isArray(x)) for (const v of x) allFields(v, acc);
  else if (x && typeof x === 'object') for (const [k, v] of Object.entries(x as Json)) { if (k === 'field' && typeof v === 'string') acc.push(v); else allFields(v, acc); }
  return acc;
};
const UNITS_FLAT_ALLOW = { section: 'o3', key: 'o3.row.units_flat' }; // B9.9, RR-0697 10 a, report-page.json:1819; the section AND the key (grounder out-code-review-p2#1)

/** The report-line locks R1 to R4 (an empty list: every line reads its own option and roof). */
function lineViolations(page: Json, cat: Json, bt: Json): string[] {
  const out: string[] = [];
  const fam = cat.fitted_family as Json;
  const copyIds = new Set<string>((fam.copies as Json[]).flatMap((c) => Object.values(c.ids) as string[]));
  const totals = new Set<string>(fam.totals);
  const familyIds = new Set<string>([...fam.rows, ...fam.outside]);
  const rowsById = new Map((cat.rows as Json[]).map((r) => [r.id, r]));
  // R1: no page part binds a catalogue copy or a total (their stored values are the type's full-depth figures)
  for (const f of allFields(page)) if (copyIds.has(f) || totals.has(f)) out.push(`R1: a part binds ${f}`);
  const o = bt.split.outputs as Json;
  const allowNoScenario = new Set<string>([...(o.at_choice as Json[]).map((a) => a.id), ...(o.emit as string[]).map((k) => o[k].id)]);
  for (const s of (page.sections as Json[]).filter((x) => x.kind === 'option')) {
    const scenario = typeof s.scenario === 'string' ? s.scenario : null;
    for (const p of boundIn(s)) {
      const f = p.field as string;
      if (scenario === null) {
        // R4: an option section with no scenario (o5 to o8) binds only a split output
        if (!allowNoScenario.has(f)) out.push(`R4: ${s.id} binds ${f}, not a split output`);
      } else if (!scenario.includes('/')) {
        // R2b: a best-of section (o3, o4) binds no family row, no copy and no units_flat (one named allow-list entry)
        if (familyIds.has(f) || copyIds.has(f) || (f === 'units_flat' && !(s.id === UNITS_FLAT_ALLOW.section && p.key === UNITS_FLAT_ALLOW.key))) out.push(`R2b: ${s.id} binds ${f} under a best-of headline`);
      } else if (familyIds.has(f) || copyIds.has(f)) {
        // R2: a roof-tagged section binds a family row only of its own design option
        const opt = scenario.split('/')[1];
        const row = rowsById.get(f) as Json | undefined;
        const tag = row && row.design_option ? Object.values(row.design_option)[0] : null;
        if (tag !== opt) out.push(`R2: ${s.id} (${opt}) binds ${f} of ${String(tag)}`);
      }
    }
  }
  // R3: every at_choice entry names a copy row or a path's total row, with that row's unit
  for (const a of o.at_choice as Json[]) {
    const ids: string[] = a.row !== undefined ? [a.row] : (bt.split.paths as Json[]).map((p) => p[a.path_row]);
    for (const id of ids) {
      if (!copyIds.has(id) && !totals.has(id)) out.push(`R3: ${a.id} reads ${String(id)}, not a copy or a total`);
      const row = rowsById.get(id) as Json | undefined;
      if (!row || row.unit !== a.unit) out.push(`R3: ${a.id} unit ${a.unit} is not the unit of ${String(id)}`);
    }
  }
  return out;
}

/** A page copy with one more part bound to `field` in section `sid`. */
function planted(sid: string, field: string, key = `${sid}.row.planted`): Json {
  const page = PAGE();
  const s = (page.sections as Json[]).find((x) => x.id === sid) as Json;
  s.parts.push({ role: 'size.row.value', brief: 'B9.2', field, key });
  return page;
}

describe('F: the fitted family is declared as data', () => {
  it('F1 fitted_family declares the seven rows, at least one copy and the two totals', () => {
    const fam = CAT().fitted_family as Json | undefined;
    expect(fam?.rows).toEqual(['storeys_fit', 'footprint_fit_m2', 'depth_fit_m', 'height_fit_m', 'rear_yard_fit_m', 'wall_storeys_fit', 'main_wall_height_fit_m']);
    expect((fam?.copies as Json[]).length).toBeGreaterThanOrEqual(1);
    expect(fam?.totals).toEqual(['addon_total_gfa_a_m2', 'addon_total_gfa_b_m2']);
  });

  it('F2 every copy is its base row after the declared substitutions only; the totals; C6 and C7 for copies', () => {
    expect(familyViolations(CAT(), SW())).toEqual([]);
  });

  it('F3 a changed token, an extra substitution and an undeclared copy each go red', () => {
    const changed = CAT();
    const a = (changed.rows as Json[]).find((r) => r.id === 'addon_wall_storeys_fit') as Json;
    a.expression = a.expression.replace('wall_storeys', 'storeys_max');
    expect(familyViolations(changed, SW())).toContain('addon_wall_storeys_fit: expression is not wall_storeys_fit after the declared substitutions');
    const extra = CAT();
    const b = (extra.rows as Json[]).find((r) => r.id === 'addon_storeys_fit') as Json;
    b.expression = subst(b.expression, { setback_plate_m2: 'addon_suite_region_m2' });
    expect(familyViolations(extra, SW())).toContain('addon_storeys_fit: expression is not storeys_fit after the declared substitutions');
    const undeclared = CAT();
    const base = (undeclared.rows as Json[]).find((r) => r.id === 'upper_storey_depth_fit_m') as Json;
    (undeclared.rows as Json[]).push({ ...base, id: 'addon_upper_storey_depth_fit_m' });
    expect(familyViolations(undeclared, SW())).toContain('addon_upper_storey_depth_fit_m: a fitted row the family does not declare');
  });
});

describe('R: the report-line locks (RR-0708, RR-0716 item 7)', () => {
  it('R1 to R4 are green on today\'s page and declarations', () => {
    expect(lineViolations(PAGE(), CAT(), BT())).toEqual([]);
  });

  it('each planted line goes red at its own rule', () => {
    const cat = CAT();
    const bt = BT();
    expect(lineViolations(planted('o2', 'addon_total_gfa_b_m2'), cat, bt)).toContain('R1: a part binds addon_total_gfa_b_m2');
    expect(lineViolations(planted('o1', 'storeys_fit'), cat, bt)).toContain('R2: o1 (pitched) binds storeys_fit of flat_or_shallow_roof');
    expect(lineViolations(planted('o3', 'storeys_fit'), cat, bt)).toContain('R2b: o3 binds storeys_fit under a best-of headline');
    expect(lineViolations(planted('o4', 'units_flat'), cat, bt)).toContain('R2b: o4 binds units_flat under a best-of headline');
    // MB-115 round 1 fix (grounder out-code-review-p2#1, fold F2): the allow-list is the section AND the key; a units_flat part in o4 that carries the o3 key still goes red
    expect(lineViolations(planted('o4', 'units_flat', 'o3.row.units_flat'), cat, bt)).toContain('R2b: o4 binds units_flat under a best-of headline');
    expect(lineViolations(planted('o5', 'storeys_fit'), cat, bt)).toContain('R4: o5 binds storeys_fit, not a split output');
    expect(lineViolations(planted('o5', 'addon_footprint_fit_m2'), cat, bt)).toContain('R4: o5 binds addon_footprint_fit_m2, not a split output');
    expect(lineViolations(planted('o5', 'main_footprint_fit_with_suite_sqm'), cat, bt)).toEqual([]);
    const renamed = BT();
    renamed.split.outputs.at_choice[0].row = 'storeys_fit';
    expect(lineViolations(PAGE(), cat, renamed)).toContain('R3: main_storeys_fit_with_suite reads storeys_fit, not a copy or a total');
  });
});
