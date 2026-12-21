// SPEC LINK: docs/specs/01-pipeline/78_optimal_lot_configuration.md P5 (:1226 FD, :1230 M-520, dated notes 2026-12-03 and 2026-12-04); docs/specs/01-pipeline/69a_mcbylaw_register.md M-61, M-520; MB-115, MB-116
//
// MB-115 (task-494, card A; RR-0708 item 4, RR-0716) · the fitted family as data and its lock. RED FIRST on the parent (no fitted_family).
//   F1 the family is declared (seven rows, at least one copy, the two totals).
//   F2 every copy equals its base row after its declared substitutions ONLY (whole tokens: row ids and lv(name)), with the base form, unit,
//      envelope, clauses, input_flags and reading, the declared design option and types, rules = base rules plus rules_add, its own formula
//      switch on; the totals carry no design option and the totals reading. C6 and C7 for copies.
//   F3 both ways: a changed token, an extra substitution and an undeclared copy each go red.
//   R1 to R4 the report-line locks (RR-0708 "a double check on which report line is reading it. As per the error"; RR-0716 item 7).
// MB-116 (task-495, card B; RR-0708 rulings 1 to 3, RR-0741 (a), RR-0746 item 2) · RED FIRST at F4 on the parent (no fitted_family.pitched).
//   F4 the pitched block: one member per family row; copied members equal the base after inputs and members; own members listed with
//      reasons; extra and inputs_rows exist; the units isolation and the no-direct-read guard extended to the pitched members.
//   R1 also covers the pitched inputs rows; R2 reads roof_form by name; R5 the same roof for Options 3 and 4 (the roof pairing read from
//      fitted_family.headline_pairing, MB-117 (task-130; RR-0746, RR-0799, RR-0804); it was held as test constants on task-495), with the
//      refusal set exact and the ridge rule; P1 locks the key against the live revision of gfa_max_m2 and the roof tags of its rows.
import { beforeAll, describe, expect, it } from 'vitest';
import path from 'node:path';
import { goldenLots, parcelInput, seeds, META, req, ROOT, readJson, type Json } from './golden25-harness';
import { NEIGHBOURS_RULE } from '@/lib/report-projection/format';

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
  const declared = new Set<string>([...fam.rows, ...(fam.outside ?? [])]); // MB-116 (carried r1 p2#3): a family with no outside list reads as empty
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
      const rules = [...base.rules, ...((copy.rules_add ?? []) as string[]).filter((x) => !base.rules.includes(x))];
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
  out.push(...pitchedViolations(fam, rows, switchOn, declared));
  // C6 for copies and, MB-116 (F4), the pitched members: no fitted copy or pitched member feeds a units row
  const copyIds = new Set([...(fam.copies as Json[]).flatMap((c) => Object.values(c.ids) as string[]), ...pitchedIds(fam)]);
  for (const u of UNITS_ROWS) for (const r of byId(u)) for (const t of String(r.expression || '').match(TOKEN) || []) if (copyIds.has(t)) out.push(`${u}: reads the copy ${t}`);
  // an undeclared copy: every fitted row (an id carrying _fit) is a base row, an outside row or a declared copy
  for (const r of rows) if (/_fit(_|$)/.test(r.id) && !declared.has(r.id)) out.push(`${r.id}: a fitted row the family does not declare`);
  return out;
}

/** MB-116: every id of the pitched block (its seven members, the extra row and the two per-run inputs). */
function pitchedIds(fam: Json): string[] {
  const p = fam.pitched as Json | undefined;
  return p ? [...(Object.values(p.members ?? {}) as string[]), ...((p.extra ?? []) as string[]), ...((p.inputs_rows ?? []) as string[])] : [];
}

/** F4 (MB-116): every way the catalogue breaks the pitched block (an empty list: it holds). Adds every pitched id to `declared`. */
function pitchedViolations(fam: Json, rows: Json[], switchOn: (id: string) => boolean, declared: Set<string>): string[] {
  const out: string[] = [];
  const p = fam.pitched as Json | undefined;
  if (!p) return ['pitched: fitted_family declares no pitched block'];
  const byId = (id: string): Json[] => rows.filter((r) => r.id === id);
  const map: Record<string, string> = { ...p.inputs, ...p.members };
  const tagged = (id: string, r: Json): void => {
    if (JSON.stringify(r.design_option) !== JSON.stringify(p.design_option)) out.push(`${id}: design_option is not the pitched one`);
    if (JSON.stringify(r.building_type) !== JSON.stringify(p.building_type)) out.push(`${id}: building_type is not the declared list`);
    if (r.switch !== `formula:${id}` || !switchOn(r.switch)) out.push(`${id}: switch formula:${id} is not an on formula switch`);
    // the no-direct-read guard (C7 for the pitched members): a pitched row never reads the flat or the best-of floor area
    const toks = new Set(String(r.expression).match(TOKEN));
    if (toks.has('gfa_flat_m2') || toks.has('gfa_max_m2')) out.push(`${id}: reads gfa_flat_m2 or gfa_max_m2 directly`);
  };
  for (const b of fam.rows as string[]) {
    const id = (p.members ?? {})[b] as string | undefined;
    if (!id) { out.push(`pitched: ${b} has no member`); continue; }
    declared.add(id);
    const isCopied = ((p.copied ?? []) as string[]).includes(b);
    const isOwn = typeof (p.own ?? {})[b] === 'string' && (p.own[b] as string).length > 0;
    if (isCopied === isOwn) out.push(`${id}: ${b} is not exactly one of copied or own (with a reason)`);
    const base = byId(b)[0];
    const found = byId(id);
    if (!base || found.length !== 1) { out.push(`${id}: ${found.length} rows`); continue; }
    const c = found[0] as Json;
    tagged(id, c);
    if (isCopied) {
      if (c.expression !== subst(base.expression, map)) out.push(`${id}: expression is not ${b} after the declared inputs and members`);
      for (const k of ['form', 'unit', 'envelope']) if (JSON.stringify(c[k]) !== JSON.stringify(base[k])) out.push(`${id}: ${k} differs from ${b}`);
    }
  }
  for (const id of [...((p.extra ?? []) as string[]), ...((p.inputs_rows ?? []) as string[])]) {
    declared.add(id);
    const found = byId(id);
    if (found.length !== 1) { out.push(`${id}: ${found.length} rows`); continue; }
    tagged(id, found[0] as Json);
  }
  for (const to of Object.values(p.inputs ?? {}) as string[]) if (byId(to).length !== 1) out.push(`pitched input ${to}: not a catalogue row`);
  return out;
}

/** Every field a part binds, per option section. */
const boundIn = (s: Json): Json[] => (s.parts as Json[] || []).filter((p) => typeof p.field === 'string');
const allFields = (x: unknown, acc: string[] = []): string[] => {
  if (Array.isArray(x)) for (const v of x) allFields(v, acc);
  else if (x && typeof x === 'object') for (const [k, v] of Object.entries(x as Json)) { if (k === 'field' && typeof v === 'string') acc.push(v); else allFields(v, acc); }
  return acc;
};
// task-132 (MF-119 C1b, dated 2026-12-18; RR-0697 10 a): the units_flat allow-list entry is gone: C1b removes o3.row.units_flat (B9.9 held out, payload_only), so
// units_flat is red on every best-of section. Prior form: const UNITS_FLAT_ALLOW = { section: 'o3', key: 'o3.row.units_flat' } (B9.9; the section AND the key).

/** The report-line locks R1 to R4 (an empty list: every line reads its own option and roof). */
function lineViolations(page: Json, cat: Json, bt: Json): string[] {
  const out: string[] = [];
  const fam = cat.fitted_family as Json;
  const copyIds = new Set<string>((fam.copies as Json[]).flatMap((c) => Object.values(c.ids) as string[]));
  const totals = new Set<string>(fam.totals);
  const inputsRows = new Set<string>(fam.pitched?.inputs_rows ?? []); // MB-116: the pitched per-run inputs are never shown
  const familyIds = new Set<string>([...fam.rows, ...(fam.outside ?? []), ...pitchedIds(fam).filter((id) => !inputsRows.has(id))]);
  const rowsById = new Map((cat.rows as Json[]).map((r) => [r.id, r]));
  // task-132 (R2b narrowed): the base row of each pitched member and back, the page's own flags, and the arms bound per section.
  const base2pitched = (fam.pitched?.members ?? {}) as Record<string, string>;
  const pitched2base: Record<string, string> = Object.fromEntries(Object.entries(base2pitched).map(([b, p]) => [p, b]));
  const pageFlags = (page.flags ?? []) as string[];
  // task-554 (C3): the best-of building types, read from the catalogue pairing key (o3 and o4 today).
  const bestOf = new Set<string>((fam.headline_pairing?.building_type ?? []) as string[]);
  const outsideIds = new Set<string>((fam.outside ?? []) as string[]);
  const armFlat: string[] = [];
  const armPitched: string[] = [];
  // R1: no page part binds a catalogue copy or a total (their stored values are the type's full-depth figures), nor a pitched input (MB-116)
  for (const f of allFields(page)) if (copyIds.has(f) || totals.has(f) || inputsRows.has(f)) out.push(`R1: a part binds ${f}`);
  const o = bt.split.outputs as Json;
  const allowNoScenario = new Set<string>([...(o.at_choice as Json[]).map((a) => a.id), ...(o.emit as string[]).map((k) => o[k].id)]);
  for (const s of (page.sections as Json[]).filter((x) => x.kind === 'option')) {
    const scenario = typeof s.scenario === 'string' ? s.scenario : null;
    for (const p of boundIn(s)) {
      const f = p.field as string;
      if (scenario === null) {
        // R4: an option section with no scenario (o5 to o8) binds only a split output. task-506 (MF-110 stage 2), dated 2026-12-04, prior rule: every
        // bound part judged. The neighbours answer (rule neighbours_answer, the coa_neighbours source, never a stored engine row) is not a split output and is left to its own lock.
        if (p.rule !== NEIGHBOURS_RULE && !allowNoScenario.has(f)) out.push(`R4: ${s.id} binds ${f}, not a split output`);
      } else if (!scenario.includes('/')) {
        // R2b: a best-of section (o3, o4) binds no copy and no units_flat; a family row only in the roof arm the catalogue pairing key drives.
        // task-132 (MF-119 C1b, dated 2026-12-18; RR-0746 "the pairing stays a check in the tests on task-495; it is stored later, when the houseplex pages are
        // built", RR-0799, RR-0804; orchestrator decision 2026-12-18 "task-132 Files line, two lock tests", grounder ruling section B): narrowed, not removed.
        // A base family row is allowed only when the part's when is roof_flat_<section>, a pitched member only when it is roof_pitched_<section>; every other
        // family row (the outside rows) is red; each when names a page flag; both arms are bound together per section (checked below the loop).
        // Prior form: if (familyIds.has(f) || copyIds.has(f) || (f === 'units_flat' && !(allow-list o3.row.units_flat))) out.push('R2b: ... under a best-of headline').
        // task-554 (MF-142 C3, dated 2026-12-20; RR-1224, RR-1225; route ruling Sonnet-Route-554-C3): R2b's best-of test is narrowed from 'the scenario has no slash' to 'the scenario is a fitted_family.headline_pairing.building_type' (o3, o4). Prior form: `else if (!scenario.includes('/'))` treated every no-slash section as best-of; that was true while only o3 and o4 were such sections. A renovation section (o7) binds reno_back_depth_fit_m and reno_back_footprint_fit_m2, which are outside rows of renovation_addition with no roof arm (renovation.js computes one Back). On a non-best-of no-slash section a family row is allowed only if it is in fitted_family.outside and its building_type includes the section's scenario (R2c); copies and units_flat stay red on every no-slash section. o3 and o4 are held exactly as before. Dated note 2026-12-20 (task-554 output review round 1, review#4 of Sonnet-Review-554; prior text kept): R2c is keyed on the section's scenario, as the route ruling wrote it, so it allows any outside row of the section's own building type (today reno_back_depth_fit_m, reno_back_footprint_fit_m2 and reno_up_fit_gfa_m2 on renovation_addition: o7 and o9), not only the two Back figures o7 binds; its message says so (prior message '..., a family row that is not a Back figure of <scenario>').
        if (copyIds.has(f) || f === 'units_flat') out.push(`R2b: ${s.id} binds ${f} under a best-of headline`);
        else if (familyIds.has(f) && !bestOf.has(scenario)) {
          const types = (rowsById.get(f) as Json | undefined)?.building_type;
          if (!outsideIds.has(f) || !(Array.isArray(types) ? types : [types]).includes(scenario)) out.push(`R2c: ${s.id} binds ${f}, a family row that is not an outside row of its own building type ${scenario}`);
        } else if (familyIds.has(f)) {
          const isBase = Object.prototype.hasOwnProperty.call(base2pitched, f);
          const isPitched = Object.prototype.hasOwnProperty.call(pitched2base, f);
          const want = isBase ? `roof_flat_${s.id}` : isPitched ? `roof_pitched_${s.id}` : null;
          if (want === null || p.when !== want || !pageFlags.includes(want)) out.push(`R2b: ${s.id} binds ${f} without the roof arm the pairing key drives`);
          else (isBase ? armFlat : armPitched).push(`${s.id}:${isBase ? f : pitched2base[f]}`);
        }
      } else if (familyIds.has(f) || copyIds.has(f)) {
        // R2: a roof-tagged section binds a family row only of its own design option
        const opt = scenario.split('/')[1];
        const row = rowsById.get(f) as Json | undefined;
        const tag = row?.design_option?.roof_form ?? null; // MB-116 (carried r1 p2#4): the roof form read by name
        if (tag !== opt) out.push(`R2: ${s.id} (${opt}) binds ${f} of ${String(tag)}`);
      }
    }
  }
  // R2b (task-132): both arms together: each base row bound on the flat arm of a section has its pitched member on the pitched arm of the same section, and back.
  for (const x of new Set([...armFlat, ...armPitched])) {
    const [sid, b] = x.split(':') as [string, string];
    if (!armFlat.includes(x)) out.push(`R2b: ${sid} binds ${base2pitched[b]} on the pitched arm with no ${b} on the flat arm`);
    if (!armPitched.includes(x)) out.push(`R2b: ${sid} binds ${b} on the flat arm with no ${base2pitched[b]} on the pitched arm`);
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
  const s = (page.sections as Json[]).find((x) => x.id === sid) as Json | undefined;
  if (!s) throw new Error(`planted: no section ${sid} in report-page.json`); // MB-116 (carried r2 p2#5): a named failure, not a bare TypeError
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
    // task-132 (MF-119 C1b, dated 2026-12-18): a flat row on o3 with no when is red (the planted red of the narrowed R2b); prior message 'R2b: o3 binds storeys_fit under a best-of headline'.
    expect(lineViolations(planted('o3', 'storeys_fit'), cat, bt)).toContain('R2b: o3 binds storeys_fit without the roof arm the pairing key drives');
    expect(lineViolations(planted('o4', 'units_flat'), cat, bt)).toContain('R2b: o4 binds units_flat under a best-of headline');
    // task-132 C1b: no allow-list is left, so a units_flat part on o3 with the old key is red too (prior: the o4 copy of the o3 key went red, the o3 key itself was allowed)
    expect(lineViolations(planted('o3', 'units_flat', 'o3.row.units_flat'), cat, bt)).toContain('R2b: o3 binds units_flat under a best-of headline');
    expect(lineViolations(planted('o3', 'addon_storeys_fit'), cat, bt)).toContain('R1: a part binds addon_storeys_fit');
    // task-132 C1b: a flat row with the pitched flag, an outside row, and a flat arm with no pitched pair are red
    const wrongArm = PAGE();
    ((wrongArm.sections as Json[]).find((x) => x.id === 'o3')!.parts as Json[]).push({ role: 'size.row.value', brief: 'B9.2', field: 'storeys_fit', key: 'o3.row.planted', when: 'roof_pitched_o3' });
    expect(lineViolations(wrongArm, cat, bt)).toContain('R2b: o3 binds storeys_fit without the roof arm the pairing key drives');
    expect(lineViolations(planted('o3', 'upper_storey_depth_fit_m'), cat, bt)).toContain('R2b: o3 binds upper_storey_depth_fit_m without the roof arm the pairing key drives');
    const lone = PAGE();
    const o3 = (lone.sections as Json[]).find((x) => x.id === 'o3') as Json;
    o3.parts = (o3.parts as Json[]).filter((p) => p.field !== 'height_fit_pitched_m');
    expect(lineViolations(lone, cat, bt)).toContain('R2b: o3 binds height_fit_m on the flat arm with no height_fit_pitched_m on the pitched arm');
    expect(lineViolations(planted('o5', 'storeys_fit'), cat, bt)).toContain('R4: o5 binds storeys_fit, not a split output');
    expect(lineViolations(planted('o5', 'addon_footprint_fit_m2'), cat, bt)).toContain('R4: o5 binds addon_footprint_fit_m2, not a split output');
    expect(lineViolations(planted('o5', 'main_footprint_fit_with_suite_sqm'), cat, bt)).toEqual([]);
    const renamed = BT();
    renamed.split.outputs.at_choice[0].row = 'storeys_fit';
    expect(lineViolations(PAGE(), cat, renamed)).toContain('R3: main_storeys_fit_with_suite reads storeys_fit, not a copy or a total');
  });
  // task-554 (MF-142 C3, dated 2026-12-20; RR-1224, RR-1225; route ruling Sonnet-Route-554-C3): the best-of sections are the headline-pairing types (o3, o4), held
  // exactly as before; a renovation section may bind only an outside row of its own building type, else R2c.
  // Dated note 2026-12-20 (output review round 1, review#3 and review#4 of Sonnet-Review-554; prior text kept): the R2c twins are split into their own cases so
  // each is reached on its own (a case stops at its first failed expect), and the message names an outside row of the section's own building type; prior form:
  // one case holding every twin, message '..., a family row that is not a Back figure of <scenario>'.
  it('task-554: R2b holds o3 and o4 (an outside row with no roof arm is red there); o7 binds its two Back figures green; units_flat on o7 stays red', () => {
    const cat = CAT();
    const bt = BT();
    expect([...(cat.fitted_family.headline_pairing.building_type as string[])].sort()).toEqual(['detached_houseplex', 'house_with_secondary_suite']);
    expect(lineViolations(planted('o3', 'reno_back_depth_fit_m'), cat, bt)).toContain('R2b: o3 binds reno_back_depth_fit_m without the roof arm the pairing key drives');
    expect(lineViolations(planted('o7', 'reno_back_depth_fit_m'), cat, bt)).toEqual([]);
    expect(lineViolations(planted('o7', 'reno_back_footprint_fit_m2'), cat, bt)).toEqual([]);
    expect(lineViolations(planted('o7', 'units_flat'), cat, bt)).toContain('R2b: o7 binds units_flat under a best-of headline');
  });
  for (const [sid, f, type] of [['o7', 'storeys_fit', 'renovation_addition'], ['o7', 'upper_storey_depth_fit_m', 'renovation_addition'], ['o7', 'units_fit', 'renovation_addition'], ['o10', 'reno_back_depth_fit_m', 'renovation_expand']] as const) {
    it(`task-554 R2c: ${sid} binding ${f} is red (not an outside row of ${type})`, () => {
      expect(lineViolations(planted(sid, f), CAT(), BT())).toEqual([`R2c: ${sid} binds ${f}, a family row that is not an outside row of its own building type ${type}`]);
    });
  }
});

describe('F4: the pitched block (MB-116, RR-0708 rulings 1 to 3)', () => {
  it('F4 one member per family row; five own members with reasons, two copied; the extra row and the two inputs rows exist', () => {
    const p = CAT().fitted_family?.pitched as Json | undefined;
    expect(p?.design_option).toEqual({ roof_form: 'pitched' });
    expect(Object.keys(p?.members ?? {}).sort()).toEqual([...CAT().fitted_family.rows].sort());
    expect(p?.copied).toEqual(['depth_fit_m', 'rear_yard_fit_m']);
    expect(Object.keys(p?.own ?? {}).sort()).toEqual(['footprint_fit_m2', 'height_fit_m', 'main_wall_height_fit_m', 'storeys_fit', 'wall_storeys_fit']);
    expect([p?.extra, p?.inputs_rows]).toEqual([['floor_above_walls_fit_m2'], ['attic_plate_m2', 'roof_allowance_pitched_m']]);
    expect(p?.inputs).toEqual({ gfa_flat_m2: 'gfa_pitched_m2', setback_plate_m2: 'attic_plate_m2', 'lv(s1_parapet_m)': 'roof_allowance_pitched_m' });
    expect(familyViolations(CAT(), SW())).toEqual([]);
  });
  it('F4 plants: a changed token on a copied member, an undeclared pitched fitted row and a member dropped from copied each go red', () => {
    const changed = CAT();
    const d = (changed.rows as Json[]).find((r) => r.id === 'depth_fit_pitched_m') as Json;
    d.expression = d.expression.replace('front_rear_wall_width_m', 'buildable_width_m');
    expect(familyViolations(changed, SW())).toContain('depth_fit_pitched_m: expression is not depth_fit_m after the declared inputs and members');
    const undeclared = CAT();
    const u = (undeclared.rows as Json[]).find((r) => r.id === 'depth_fit_pitched_m') as Json;
    (undeclared.rows as Json[]).push({ ...u, id: 'upper_storey_depth_fit_pitched_m' });
    expect(familyViolations(undeclared, SW())).toContain('upper_storey_depth_fit_pitched_m: a fitted row the family does not declare');
    const dropped = CAT();
    dropped.fitted_family.pitched.copied = ['rear_yard_fit_m'];
    expect(familyViolations(dropped, SW())).toContain('depth_fit_pitched_m: depth_fit_m is not exactly one of copied or own (with a reason)');
  });
  it('F4 the units isolation and the no-direct-read guard cover the pitched members (planted reds)', () => {
    const units = CAT();
    const ua = (units.rows as Json[]).find((r) => r.id === 'units_pitched_a') as Json;
    ua.expression = `${ua.expression} + storeys_fit_pitched`;
    expect(familyViolations(units, SW())).toContain('units_pitched_a: reads the copy storeys_fit_pitched');
    const flat = CAT();
    const fp = (flat.rows as Json[]).find((r) => r.id === 'footprint_fit_pitched_m2') as Json;
    fp.expression = fp.expression.replace('gfa_pitched_m2 ÷', 'gfa_flat_m2 ÷');
    expect(familyViolations(flat, SW())).toContain('footprint_fit_pitched_m2: reads gfa_flat_m2 or gfa_max_m2 directly');
    const best = CAT();
    const hp = (best.rows as Json[]).find((r) => r.id === 'height_fit_pitched_m') as Json;
    hp.expression = hp.expression.replace('height_max_m', 'gfa_max_m2');
    expect(familyViolations(best, SW())).toContain('height_fit_pitched_m: reads gfa_flat_m2 or gfa_max_m2 directly');
  });
  it('R1, R2 and R2b on the pitched members (planted lines)', () => {
    const cat = CAT();
    const bt = BT();
    expect(lineViolations(planted('o1', 'attic_plate_m2'), cat, bt)).toContain('R1: a part binds attic_plate_m2');
    expect(lineViolations(planted('o1', 'storeys_fit_pitched'), cat, bt)).toEqual([]);
    expect(lineViolations(planted('o2', 'storeys_fit_pitched'), cat, bt)).toContain('R2: o2 (flat_or_shallow_roof) binds storeys_fit_pitched of pitched');
    expect(lineViolations(planted('o3', 'storeys_fit_pitched'), cat, bt)).toContain('R2b: o3 binds storeys_fit_pitched without the roof arm the pairing key drives'); // task-132 C1b: prior message '... under a best-of headline'
  });
});

// R5 (MB-116; RR-0708 "which report line is reading it"; RR-0746 item 2 "reco approved": the pairing stays a check in the tests on
// task-495 and is stored when the houseplex pages are built, task-132). Options 3 and 4 show gfa_max_m2, the best of three roofs; the
// fitted set a page card binds must come from the roof the headline word names. The pairing, as test constants:
// Dated note 2026-12-06 (MB-117, task-130; prior text kept above): the pairing is now stored as data, fitted_family.headline_pairing
// (RR-0746 "when the houseplex pages are built", RR-0799 ladder step 3, RR-0804 "yes"); the test constant ROOF_PAIRING is gone and R5
// reads the key through pairingOf, which prefixes headline: to each bare candidate id (the word evaluate-l3.mjs:188 stores).
const RIDGE = 'fitted_ridge_runs_other_way';
const KIND: Record<string, 'flat' | 'pitched'> = { base: 'flat', pitched: 'pitched' };
/** The catalogue pairing as R5 reads it: headline:<candidate> -> flat (base), pitched (pitched) or refuse (null). Throws a named error, never a default. */
function pairingOf(cat: Json): Record<string, string> {
  const hp = cat.fitted_family?.headline_pairing as Json | undefined;
  if (!hp || typeof hp !== 'object') throw new Error('pairingOf: fitted_family.headline_pairing is absent');
  const cands = hp.candidates as Json | undefined;
  if (!cands || typeof cands !== 'object' || Object.keys(cands).length === 0) throw new Error('pairingOf: fitted_family.headline_pairing.candidates is absent or empty');
  return Object.fromEntries(Object.entries(cands).map(([id, c]) => {
    const fitted = (c as Json).fitted;
    const kind = fitted === null ? 'refuse' : KIND[String(fitted)];
    if (!kind) throw new Error(`pairingOf: candidate ${id} names an unknown fitted set ${String(fitted)}`);
    return [`headline:${id}`, kind];
  }));
}
/** The best_of candidates of the live revision of a row: the latest revision whose switch is on (rows.js activeFormula), the best_of with a ceiling: argument. */
function liveCandidates(cat: Json, sw: Json, rowId: string): string[] | null {
  const row = (cat.rows as Json[]).find((r) => r.id === rowId) as Json | undefined;
  if (!row) return null;
  const on = (id: string) => (sw.rows as Json[]).some((s) => s.id === id && s.state === 'on');
  const revs = ((row.revisions ?? []) as Json[]).slice().sort((a, b) => String(b.increment).localeCompare(String(a.increment), 'en', { numeric: true }));
  const expr = String((revs.find((r) => on(r.switch)) ?? row).expression);
  for (let at = expr.indexOf('best_of('); at >= 0; at = expr.indexOf('best_of(', at + 1)) {
    const args: string[] = [];
    let depth = 0; let start = at + 'best_of('.length; let i = start;
    for (; i < expr.length; i++) {
      const ch = expr[i];
      if (ch === '(') depth++;
      else if (ch === ')') { if (depth === 0) break; depth--; }
      else if (ch === ';' && depth === 0) { args.push(expr.slice(start, i).trim()); start = i + 1; }
    }
    args.push(expr.slice(start, i).trim());
    const ceil = args.findIndex((a) => a.startsWith('ceiling:'));
    if (ceil >= 0) return args.slice(0, ceil);
  }
  return null;
}
/** P1: every way the stored pairing breaks the live headline row and the roof tags (an empty list: it holds). */
function pairingViolations(cat: Json, sw: Json): string[] {
  const out: string[] = [];
  const hp = cat.fitted_family?.headline_pairing as Json | undefined;
  if (!hp) return ['P1: fitted_family.headline_pairing is absent'];
  const cands = (hp.candidates ?? {}) as Json;
  const live = liveCandidates(cat, sw, hp.row);
  if (hp.row !== 'gfa_max_m2') out.push(`P1: row is ${String(hp.row)}, not gfa_max_m2`);
  if (JSON.stringify(Object.keys(cands)) !== JSON.stringify(live)) out.push(`P1: candidates ${Object.keys(cands).join(', ')} are not the live best_of candidates ${String(live)}`);
  if (JSON.stringify(hp.building_type) !== JSON.stringify(R5_TYPES)) out.push(`P1: building_type ${JSON.stringify(hp.building_type)} is not ${JSON.stringify(R5_TYPES)}`);
  for (const [id, c] of Object.entries(cands) as [string, Json][]) {
    if (!(c.fitted === 'base' || c.fitted === 'pitched' || (c.fitted === null && (cat.refuse_reasons as string[]).includes(c.reason)))) out.push(`P1: ${id} fitted ${String(c.fitted)} is not base, pitched or null with a declared refuse reason`);
    const tag = ((cat.rows as Json[]).find((r) => r.id === id) as Json | undefined)?.design_option?.roof_form;
    if (c.roof_form !== tag) out.push(`P1: ${id} roof_form ${String(c.roof_form)} is not the roof_form of its row ${String(tag)}`);
    if (c.fitted === 'base' && c.roof_form !== 'flat_or_shallow_roof') out.push(`P1: ${id} fitted base goes with ${String(c.roof_form)}`);
    if ((c.fitted === 'pitched' || c.fitted === null) && c.roof_form !== 'pitched') out.push(`P1: ${id} fitted ${String(c.fitted)} goes with ${String(c.roof_form)}`);
  }
  return out;
}
const R5_TYPES = ['detached_houseplex', 'house_with_secondary_suite'];
const R5_REFUSED = ['A0166|detached_houseplex', 'A0166|house_with_secondary_suite', 'A0553|detached_houseplex', 'A0553|house_with_secondary_suite'];
const val = (r: Json | undefined): number | null => (r && r.status === 'computed' && typeof r.value === 'number' ? r.value : null);

/** R5: every Option 3 and 4 case reads its fitted set from the roof its headline names; the refusal set is exactly R5_REFUSED. */
function roofViolations(res: Map<string, Json>, pairing: Record<string, string>): string[] {
  const out: string[] = [];
  const refused: string[] = [];
  for (const [k, r] of res) {
    const head = val(r.gfa_max_m2);
    const word = ((r.gfa_max_m2?.flags ?? []) as string[]).find((f) => f.startsWith('headline:'));
    const kind = word ? pairing[word] : undefined;
    if (head === null || kind === undefined) { refused.push(k); continue; }
    if (kind === 'refuse') {
      if (val(r.footprint_fit_pitched_m2) !== null || r.footprint_fit_pitched_m2?.reason !== RIDGE) out.push(`R5: ${k} shows a pitched set under ${word}`);
      refused.push(k);
      continue;
    }
    // MB-117 (task-130): the ridge rule, the key tested against the engine's own rows: a pitched pairing never meets a ridge-refused set
    if (kind === 'pitched' && r.footprint_fit_pitched_m2?.status === 'not_evaluated' && r.footprint_fit_pitched_m2?.reason === RIDGE) {
      out.push(`R5: ${k} pitched set refused ${RIDGE} under ${word}`);
      refused.push(k);
      continue;
    }
    const area = kind === 'flat' ? val(r.gfa_flat_m2)
      : val(r.footprint_fit_pitched_m2) === null ? null : val(r.wall_storeys_fit_pitched)! * val(r.footprint_fit_pitched_m2)! + val(r.floor_above_walls_fit_m2)!;
    if (area === null) { refused.push(k); continue; }
    if (Math.abs(area - head) > 1e-6 * Math.max(1, head)) out.push(`R5: ${k} ${kind} set ${area.toFixed(3)} is not the headline ${head.toFixed(3)} (${word})`);
  }
  if (JSON.stringify(refused.sort()) !== JSON.stringify(R5_REFUSED)) out.push(`R5: refused ${refused.join(', ')}`);
  return out;
}

describe('P1: the stored roof pairing fitted_family.headline_pairing (MB-117, task-130; RR-0799, RR-0804)', () => {
  it('P1 holds: the candidates are the live best_of candidates of gfa_max_m2, the two Option 3 and 4 types, each fitted set and roof form matches its row', () => {
    expect(liveCandidates(CAT(), SW(), 'gfa_max_m2')).toEqual(['gfa_flat_m2', 'gfa_pitched_a_m2', 'gfa_pitched_b_m2']);
    expect(pairingViolations(CAT(), SW())).toEqual([]);
    expect(pairingOf(CAT())).toEqual({ 'headline:gfa_flat_m2': 'flat', 'headline:gfa_pitched_a_m2': 'pitched', 'headline:gfa_pitched_b_m2': 'refuse' });
  });
  it('P1 plants: a dropped candidate and gfa_flat_m2 tagged pitched are red; an absent key and empty candidates make pairingOf throw its named error', () => {
    const dropped = CAT();
    delete dropped.fitted_family.headline_pairing.candidates.gfa_pitched_b_m2;
    expect(pairingViolations(dropped, SW()).some((v) => v.startsWith('P1: candidates gfa_flat_m2, gfa_pitched_a_m2 are not the live best_of candidates'))).toBe(true);
    const tagged = CAT();
    tagged.fitted_family.headline_pairing.candidates.gfa_flat_m2.roof_form = 'pitched';
    expect(pairingViolations(tagged, SW())).toContain('P1: gfa_flat_m2 roof_form pitched is not the roof_form of its row flat_or_shallow_roof');
    const absent = CAT();
    delete absent.fitted_family.headline_pairing;
    expect(() => pairingOf(absent)).toThrow('pairingOf: fitted_family.headline_pairing is absent');
    const empty = CAT();
    empty.fitted_family.headline_pairing.candidates = {};
    expect(() => pairingOf(empty)).toThrow('pairingOf: fitted_family.headline_pairing.candidates is absent or empty');
  });
});

describe('R5: Options 3 and 4 read their fitted set from the roof that won (the pairing read from fitted_family.headline_pairing)', () => {
  let RES: Map<string, Json>;
  beforeAll(() => {
    const S = req(path.join(ROOT, 'scripts/lib/compute/compute-maxbld-scenarios.js')) as Json;
    const lots = goldenLots();
    const s = seeds();
    RES = new Map();
    for (const lot of [...lots.keys()].sort()) for (const type of R5_TYPES) {
      const input = parcelInput(lots.get(lot) as Json, (s.buildingTypes.rows as Json[]).find((b) => b.id === type) as Json);
      RES.set(`${lot}|${type}`, Object.fromEntries((S.buildParcelRows(input, s, META) as Json[]).map((r) => [r.field_id, r])));
    }
  });
  it('R5 holds on the golden 25 x 2, read from the stored pairing: the area of the paired set is the headline; refused exactly A0166 and A0553 on both types', () => {
    expect(RES.size).toBe(50);
    expect(roofViolations(RES, pairingOf(CAT()))).toEqual([]);
  });
  it('R5 plants: the flat set under a ridge-a headline, a flat fallback where ridge b leads and an extra refusal each go red', () => {
    expect(roofViolations(RES, { ...pairingOf(CAT()), 'headline:gfa_pitched_a_m2': 'flat' })).toContain('R5: A0175|detached_houseplex flat set 378.812 is not the headline 384.294 (headline:gfa_pitched_a_m2)');
    const fallback = roofViolations(RES, { ...pairingOf(CAT()), 'headline:gfa_pitched_b_m2': 'flat' });
    expect(fallback.some((v) => v.startsWith('R5: A0553|detached_houseplex flat set'))).toBe(true);
    const extra = new Map(RES);
    extra.set('A0175|detached_houseplex', { ...RES.get('A0175|detached_houseplex'), footprint_fit_pitched_m2: { status: 'not_evaluated', reason: 'planted', value: null } });
    expect(roofViolations(extra, pairingOf(CAT())).some((v) => v.startsWith('R5: refused A0166|detached_houseplex, A0166|house_with_secondary_suite, A0175|detached_houseplex'))).toBe(true);
  });
  it('R5 ridge plant: fitted pitched on gfa_pitched_b_m2 in the stored key is red at the ridge rule on A0553|detached_houseplex', () => {
    const cat = CAT();
    cat.fitted_family.headline_pairing.candidates.gfa_pitched_b_m2 = { roof_form: 'pitched', fitted: 'pitched' };
    expect(roofViolations(RES, pairingOf(cat))).toContain('R5: A0553|detached_houseplex pitched set refused fitted_ridge_runs_other_way under headline:gfa_pitched_b_m2');
  });
});
