// SPEC LINK: docs/specs/01-pipeline/69a_mcbylaw_register.md M-206, M-211(2), M-158, 10.5.20.40(6); docs/specs/01-pipeline/78_optimal_lot_configuration.md P5.6
// MB-27 increment 6: the six renovation rows (RA, RE, RI, RB, RF, UB), pure arithmetic over the owner entry, the stored envelope and the settings.
// Arm L (Spec 133): this file holds no word and no number besides 0, 1, 2; the words, the rounding and the ids come from the `renovation` block of
// building-types.json, the law from `settings` (Layer 2 cells and logic_variables). The semi seam (UB-7) is read here only, through envelopeTypeFor.
const seed = require('../../../seeds/bylaw/building-types.json');

const R = seed.renovation;
const W = R.words;
const P = R.params;
const isNum = (x) => typeof x === typeof 0 && Number.isFinite(x);
const r4 = (x) => (isNum(x) ? Math.round(x * P.scale_4dp) / P.scale_4dp : x);
const r9 = (x) => Math.round(x * P.scale_9dp) / P.scale_9dp;
const NE = (reason, extra) => ({ status: W.status.not_evaluated, reason, ...extra });
const NA = (reason) => ({ status: W.status.not_applicable, reason });

/** ST-4: no owner entry, no renovation row. A non-renovation type always applies. */
function renovationApplies(source, buildingType) {
  if (!R.ids.includes(buildingType)) return true;
  return Boolean(source) && source.owner_input !== null && source.owner_input !== undefined;
}

/** The ONE reader of the semi seam (building-types.json renovation.envelope_by_half_lot). */
function envelopeTypeFor(halfLot) {
  return R.envelope_by_half_lot[String(Boolean(halfLot))];
}

/** The missing owner fields, in the key's order. */
function missingFields(owner) {
  const o = owner || {};
  const out = [];
  if (!isNum(o.footprint_m2) || !(o.footprint_m2 > 0)) out.push(W.field.existing_footprint);
  if (o.storeys === null || o.storeys === undefined) out.push(W.field.existing_storeys);
  if (o.basement === null || o.basement === undefined) out.push(W.field.existing_basement);
  return out;
}

const allRows = (make) => Object.fromEntries(R.rows.map((k) => [k, make()]));

/** 10.5.40.71(3) (M-192, M-176): relief holds on a known frontage at or under the setting unless the owner answered lawfully_existing_status no. The ONE relief reading. */
function reliefOf(owner, lot, settings) {
  const fr = (lot || {}).frontage_m;
  const max = (settings || {}).compute_maxbld_scenarios_relief_frontage_max_m;
  return isNum(fr) && isNum(max) && fr <= max && (owner || {}).lawfully_existing_status !== W.lawful.no;
}

function refused(reason, flag, disclosures) {
  return { ...allRows(() => NE(reason, { value: null, flags: [flag] })), disclosures };
}

/**
 * task-191 (MB-121; RR-1001 item 4, RR-1022 Q2 to Q4, RR-1025, rulings O-16 to O-24): the Option 7 best fit on a computed RA, the arithmetic
 * of the catalogue rows reno_ex_depth_m to reno_up_fit_gfa_m2 and the 6b revision of reno_back_gfa_m2. The fit inputs are the detached_house
 * rows of renovation.fit_rows; a missing one reads missing_input:<its fact>, a divisor at or below 0 reads fit_inputs_missing. Back is capped
 * by both rooms; a capped Back above 0 whose fitted depth is under the plate minimum setting is no Back (A). binds keeps the uncapped sum.
 * Pure; the words come from renovation.words, the numbers from the settings (arm L).
 */
function bestFit(RA, { fp, exG, fsiRoom, gRoom, fit, lotDepth, settings }) {
  const S = settings || {};
  const f = fit || {};
  const N = R.facts;
  const miss = (k) => (isNum(f[k]) ? null : NE(W.reason.missing_input_prefix + N[k]));
  const first = (...ks) => ks.map(miss).find((m) => m !== null) || null;
  // the fit input names, read from renovation.fit_rows (arm L: no word in this file)
  const K = Object.fromEntries(Object.keys(R.fit_rows).map((k) => [k, k]));
  const nb = RA.back_storeys;
  const wall = f.wall_width_m;
  const div = isNum(wall) && !(wall > 0 && nb > 0) ? NE(W.reason.fit_inputs_missing) : null;
  const fitNE = first(K.wall_width_m) || div;
  const exD = fitNE ? null : fp / wall;
  const capped = r4(Math.min(RA.back_gfa, fsiRoom, gRoom));
  let back = capped;
  let below = false;
  let floorNE = null;
  if (capped !== 0) {
    if (fitNE) floorNE = fitNE;
    else if (capped / nb / wall < S.compute_maxbld_scenarios_plate_min_dimension_m) {
      below = true;
      back = 0;
    }
  }
  const dfit = fitNE ? null : back / nb / wall;
  if (floorNE) {
    RA.back_gfa = { ...floorNE };
    RA.addition_gfa = { ...floorNE };
    RA.total_after = { ...floorNE };
  } else {
    RA.back_gfa = back;
    const add = Math.min(RA.up_gfa + back, fsiRoom, gRoom);
    RA.addition_gfa = r4(add);
    RA.total_after = r4(exG + add);
  }
  const lotNE = isNum(lotDepth) ? null : NE(W.reason.missing_input_prefix + W.field.lot_depth);
  const rear = lotNE || first(K.front_setback_m) || fitNE ? null : lotDepth - f.front_setback_m - exD - dfit;
  const beyond = isNum(rear) && r9(rear) < 0;
  const beyondNE = () => NE(W.reason.existing_depth_beyond_lot, { flags: [W.flag.existing_depth_assumed] });
  RA.ex_depth = fitNE || (beyond ? beyondNE() : r4(exD));
  RA.back_distance_max = first(K.depth_m, K.wall_width_m) || div || r4(Math.max(0, f.depth_m - exD));
  RA.back_depth_fit = fitNE || r4(dfit);
  RA.back_width = first(K.wall_width_m) || r4(wall);
  RA.back_footprint_fit = fitNE || r4(dfit * wall);
  RA.back_rear_yard = lotNE || first(K.front_setback_m, K.wall_width_m) || div || (beyond ? beyondNE() : r4(rear));
  const noBack = !floorNE && back === 0;
  const noBackWord = NA(below ? W.reason.back_below_min_depth : W.reason.no_back_room);
  const step = S.s1_ceiling_min_m + S.s1_floor_assembly_m;
  const h = r9(S.s2_first_floor_above_grade_m + nb * step + S.s1_floor_assembly_m + S.s1_parapet_m);
  const heightNE = isNum(f.height_max_m) ? null : NE(W.reason.missing_input_prefix + W.field.height_cell);
  RA.back_height = floorNE ? { ...floorNE } : noBack ? noBackWord : heightNE || (h > f.height_max_m ? NE(W.reason.fitted_height_above_max) : r4(h));
  const mw = isNum(f.wall_storeys) ? r9(S.s2_first_floor_above_grade_m + Math.min(nb, f.wall_storeys) * step + S.s1_floor_assembly_m) : null;
  RA.back_main_wall = floorNE ? { ...floorNE } : noBack ? { ...noBackWord } : first(K.wall_storeys) || (isNum(f.main_wall_max_m) && mw > f.main_wall_max_m ? NE(W.reason.fitted_main_wall_above_max) : r4(mw));
  RA.up_fit_gfa = floorNE ? { ...floorNE } : r4(Math.max(0, RA.addition_gfa - back));
  const flags = {};
  const assumed = { ex_depth: RA.ex_depth, back_distance_max: RA.back_distance_max, back_depth_fit: RA.back_depth_fit, back_footprint_fit: RA.back_footprint_fit, back_rear_yard: RA.back_rear_yard };
  for (const [k, v] of Object.entries(assumed)) if (isNum(v)) flags[k] = [W.flag.existing_depth_assumed];
  RA.row_flags = flags;
}

function renovationResults(input, settings) {
  const inp = input || {};
  const S = settings || {};
  const owner = inp.owner || {};
  const env = inp.envelope || {};
  const lot = inp.lot || {};
  const half = inp.half_lot === true;
  const D = [];
  if (half) D.push(W.disclosure.envelope_semi_detached_used);
  if (half && inp.lot_form && inp.lot_form.unsure === true) D.push(W.disclosure.unsure_half_assumed);
  if (!half && inp.sixplex_overlay === true) D.push(W.disclosure.ri_five_six_units_not_modelled);
  if (!half && (inp.sixplex_overlay === null || inp.sixplex_overlay === undefined)) D.push(W.disclosure.sixplex_overlay_not_evaluated);

  if (owner.empty_lot === true) return { ...allRows(() => NA(W.reason.vacant_lot)), disclosures: D };
  const missing = missingFields(owner);
  if (missing.length) return refused(W.reason.needs_user_input_prefix + missing.join(W.reason.list_separator), W.flag.needs_user_input, D);
  const fp = owner.footprint_m2;
  const st = owner.storeys;
  const bs = owner.basement;
  const stepOk = isNum(st) && st > 0 && Math.abs(st * 2 - Math.round(st * 2)) < P.epsilon;
  if (!stepOk) return refused(W.reason.invalid_owner_input_prefix + W.field.storeys, W.flag.needs_user_input, D);
  if (!Object.values(W.basement).includes(bs)) return refused(W.reason.invalid_owner_input_prefix + W.field.basement, W.flag.needs_user_input, D);
  // task-191 (RR-1022 Q5): the house-row refusal holds on the envelope-gated types only (renovation.envelope_gated: RA and RE); Gut job and
  // the basement rows read no envelope number and are computed without it
  const envOk = env.status === W.status.computed;
  const envRefusal = envOk ? null : NE(W.reason.house_row_prefix + (env.reason || env.status), { value: null, flags: [W.flag.envelope] });

  const F = env.F_m2;
  const G = env.G_m2;
  const Smax = env.S_storeys;
  const cap = isNum(env.fsi_cap_m2) ? env.fsi_cap_m2 : Infinity;
  const fr = lot.frontage_m;
  const zc = lot.zone_class;
  const reqF = lot.required_frontage_m;
  const circ = S.houseplex_circulation_share;
  const unitMin = S.houseplex_unit_min_net_m2;
  const share = S.compute_maxbld_scenarios_reno_basement_livable_share;
  const suiteGfaShare = S.compute_maxbld_scenarios_suite_interior_gfa_share;
  const exG = r9(fp * st);

  let RA = envRefusal;
  let RE = envRefusal && { ...envRefusal };
  if (envOk) {
  const relief = reliefOf(owner, lot, S);
  const plate = relief ? fp : Math.min(fp, F);
  const reliefApplied = relief && fp > F;
  if (reliefApplied) D.push(W.disclosure.relief_applied);
  if (reliefApplied && owner.lawfully_existing_status !== W.lawful.yes) D.push(W.disclosure.relief_71_1_precondition_taken_as_holding);

  const backFootprint = r4(Math.max(0, F - fp));
  const backStoreys = zc === W.zone.r ? Math.min(Smax, Math.ceil(st)) : Smax;
  const backGfa = r4(backFootprint * backStoreys);
  const upGfa = r4(plate * Math.max(0, Smax - st));
  const fsiRoom = Number.isFinite(cap) ? Math.max(0, cap - exG) : Infinity;
  const gRoom = Math.max(0, G - exG);
  const raw = upGfa + backGfa;
  const add = Math.min(raw, fsiRoom, gRoom);
  const fsiOpen = !Number.isFinite(fsiRoom);
  let binds = W.binds.fits;
  if (r4(add) < r4(raw)) binds = !fsiOpen && r4(fsiRoom) <= r4(gRoom) ? W.binds.fsi_room : W.binds.envelope_room;
  else if (r4(add) === r4(gRoom) && fsiOpen) binds = W.binds.envelope_room;
  const excess = fp > F || exG > G || (!fsiOpen && exG > cap);

  const win = S.extension_window || {};
  const inBand = (band, lowOnly) => Array.isArray(band) && reqF > band[0] && (lowOnly || band[1] <= band[0] || reqF <= band[1]);
  const extWin = isNum(reqF) && ((zc === W.zone.rd && inBand(win.rd, false)) || ((zc === W.zone.rs || zc === W.zone.rm) && inBand(win.rsrm, false)));
  if (extWin) D.push(W.disclosure.one_storey_extension);

  RA = {
    status: W.status.computed,
    back_footprint: backFootprint,
    back_storeys: backStoreys,
    back_gfa: backGfa,
    up_plate: plate,
    relief_applied: reliefApplied,
    up_gfa: upGfa,
    fsi_room: fsiOpen ? W.text.no_fsi_cap : r4(fsiRoom),
    envelope_room: r4(gRoom),
    addition_gfa: r4(add),
    binds,
    total_after: r4(exG + add),
    lawfully_existing_caveat: excess,
    one_storey_extension: extWin ? W.text.extension_disclosed : W.text.extension_not_disclosed,
    trace: [{ footprint: fp, storeys: st, F, G, S: Smax, cap: fsiOpen ? null : cap, frontage: isNum(fr) ? fr : null }],
  };
  bestFit(RA, { fp, exG, fsiRoom, gRoom, fit: inp.fit, lotDepth: lot.depth_m, settings: S });
  RE = { status: W.status.computed, envelope_gfa: G, existing_gfa: exG, gain: r4(gRoom), lawfully_existing_caveat: excess, trace: [{ G, existing: exG }] };
  }

  const umaxRaw = isNum(inp.units_max) ? inp.units_max : null;
  const umax = umaxRaw === null ? null : half ? Math.min(umaxRaw, P.half_units_cap) : umaxRaw;
  const per = (a) => Math.floor(r9(((1 - circ) * a) / unitMin));
  const whole = Math.floor(st);
  const frac = r9(st - whole);
  const above = whole * per(fp) + (frac > 0 ? per(frac * fp) : 0);
  const bsLevel = bs !== W.basement.none ? per(fp * share) : 0;
  const uRaw = above + bsLevel;
  const units = umax === null ? NE(W.reason.units_max_not_stored) : Math.max(1, Math.min(umax, uRaw));
  let suite;
  if (!isNum(S.suite_share_of_interior) || !isNum(suiteGfaShare)) suite = NE(W.reason.law_value_missing);
  else if (half && !(isNum(units) && units <= P.converted_semi_suite_units_floor)) suite = NA(W.reason.converted_semi_suite);
  else suite = r4(S.suite_share_of_interior * suiteGfaShare * exG);
  const RI = {
    status: W.status.computed,
    floors_above_grade_count: above,
    basement_level_count: bsLevel,
    units_raw: uRaw,
    units,
    attic: NE(W.reason.attic),
    suite_max_interior: suite,
    trace: [{ footprint: fp, storeys: st, circulation: circ, unit_min: unitMin, units_max: umaxRaw }],
  };
  if (isNum(units)) {
    RI.units_gain = units - 1;
    if (uRaw < 1) RI.note = W.text.ri_small_note;
  }

  const gain = r4(fp * share);
  const rbUnits = (g) => (umax === null ? NE(W.reason.units_max_not_stored) : Math.max(1, Math.min(umax, above + per(g))));
  const wbs = st === 1 ? W.text.whole_basement_yes : W.text.whole_basement_no;
  const trace = [{ footprint: fp, basement_share: share, area: gain }];
  const RB = bs === W.basement.none ? { status: W.status.computed, basement_livable_gain: gain, in_gfa: false, new_basement: true, units: rbUnits(gain), whole_basement_suite: wbs, trace } : NA(W.reason.basement_exists);
  const RF = bs === W.basement.unfinished ? { status: W.status.computed, basement_finish_livable_area: gain, in_gfa: false, units: rbUnits(gain), whole_basement_suite: wbs, note: W.text.rf_note, trace } : NA(W.reason.basement_not_unfinished);
  const UB = bs === W.basement.none ? NA(W.reason.no_basement) : { status: W.status.computed, basement_livable_area: gain, in_gfa: false, gfa_after: exG, fsi_room_change: 0, storeys_after: st, basement_stays_basement: W.text.ub_basement_stays, units: rbUnits(gain), whole_basement_suite: wbs, trace };
  if (bs === W.basement.finished && UB.status === W.status.computed) UB.finished_note = W.text.ub_finished_note;
  return { RA, RE, RI, RB, RF, UB, disclosures: D };
}

/**
 * task-97 (MB-42, INC-6c; PLAN-97-v4 section 2.4): the catalogue facts of each renovation type for the one-lot run, read from the SAME input shape
 * as renovationResults. A type whose key row is not computed is a refusal (status, reason, flags) the step writes on every row of that type; a
 * computed type gets the facts, named by building-types.json renovation.facts. A cap that is not a number is the not_evaluated form the
 * evaluator reads (evaluate-l3.mjs readName). Pure; no literal besides 0 and 1 (arm L).
 */
function renovationInputs(input, settings) {
  const inp = input || {};
  const owner = inp.owner || {};
  const env = inp.envelope || {};
  const out = renovationResults(inp, settings);
  const N = R.facts;
  const facts = {
    [N.footprint]: owner.footprint_m2,
    [N.storeys]: owner.storeys,
    [N.has_basement]: owner.basement === W.basement.none ? 0 : 1,
    [N.basement_unfinished]: owner.basement === W.basement.unfinished ? 1 : 0,
    [N.zone_r]: (inp.lot || {}).zone_class === W.zone.r ? 1 : 0,
    [N.relief]: reliefOf(owner, inp.lot, settings) ? 1 : 0,
    [N.F_m2]: env.F_m2,
    [N.G_m2]: env.G_m2,
    [N.S_storeys]: env.S_storeys,
    [N.units_max]: isNum(inp.units_max) ? inp.units_max : { not_evaluated: W.reason.units_max_not_stored },
  };
  // task-191 (RR-1022 Q2): the four fit facts from the detached_house rows of renovation.fit_rows; a value that is not a number is the
  // not_evaluated form the evaluator reads, with the evaluator's own missing_input word
  const fit = inp.fit || {};
  for (const k of Object.keys(R.fit_rows)) facts[N[k]] = isNum(fit[k]) ? fit[k] : { not_evaluated: W.reason.missing_input_prefix + N[k] };
  const per = {};
  R.ids.forEach((id, i) => {
    const row = out[R.rows[i]] || {};
    per[id] = row.status === W.status.computed ? { facts } : { refusal: { status: row.status, reason: row.reason, flags: row.flags || [] } };
  });
  return per;
}

/**
 * task-97 (PLAN-97-v4 section 2.4, the refusal override): a refused renovation type writes the key's status, reason and flags on each of its rows,
 * value null, keeping the row id, unit, switches and clauses. A result read with a switch off is kept as rows.js wrote it (rows.js switched_off,
 * and the later-increment drop that matches it).
 */
function refusedResult(result, refusal) {
  if (!refusal) return result;
  if ((result.switches || []).some((s) => s && s.state === W.switch_state.off)) return result;
  return { ...result, status: refusal.status, reason: refusal.reason, value: null, flags: refusal.flags || [], trace: [] };
}

/**
 * task-191 (MB-121; ruling Sonnet-Rule-D191, route A; Spec 132 core.7): a catalogue row refused with a word that building-types.json
 * renovation.words.not_applicable_reasons declares (rows h and i: no_back_room, back_below_min_depth) is not_applicable with that word:
 * the evaluator's refuse() gives not_evaluated (evaluate-l3.mjs), and a Back that does not exist is not a missing answer. The status is
 * restated from that declared list only, the word kept; every other row, and a row read with a switch off, is returned as it is.
 */
function notApplicableResult(result) {
  if (!result || result.status !== W.status.not_evaluated || !W.not_applicable_reasons.includes(result.reason)) return result;
  if ((result.switches || []).some((s) => s && s.state === W.switch_state.off)) return result;
  return { ...result, status: W.status.not_applicable };
}

/**
 * task-97 (oracle ruling O97D): the cross-class cell reads a type declares, [target, {class, structure}] pairs from the renovation block
 * of building-types.json (renovation.cell_reads); a type outside renovation.ids declares none. Pure; the block is passed in.
 */
function cellReadsOf(block, typeId) {
  const b = block || {};
  if (!Array.isArray(b.ids) || !b.ids.includes(typeId)) return [];
  return Object.entries(b.cell_reads || {});
}

/**
 * task-97 (oracle ruling O97D): the decoded Layer 2 cells of one type with its declared cross-class reads applied. Each declared target's
 * cell is replaced by the cell `decodeOf(class, structure)` decodes for the declared class; a cell absent there is dropped, so the row
 * reads a missing input (not_evaluated), never a number. The declared class's malformed count is not added here: its own type counts it.
 */
function withCellReads(cells, reads, decodeOf) {
  const out = { ...cells };
  for (const [target, decl] of reads) {
    const from = decodeOf(decl.class, decl.structure) || {};
    if (Object.prototype.hasOwnProperty.call(from, target)) out[target] = from[target];
    else delete out[target];
  }
  return out;
}

module.exports = { cellReadsOf, withCellReads, notApplicableResult, refusedResult, renovationResults, renovationInputs, renovationApplies, envelopeTypeFor, missingFields, reliefOf };
