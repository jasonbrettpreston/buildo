// SPEC LINK: docs/specs/01-pipeline/69a_mcbylaw_register.md M-72, M-377 (MB-31 Layer 3 step; plan sections 2, 7, 18, 19.7, 20.2)
//
// MB-31 · E31-01 oracle-only brief B0c. RED FIRST: the seeds
// (`scripts/seeds/bylaw/layer3-catalogue.json`, `switchboard.json`, `building-types.json`) and the modules
// (`scripts/lib/compute/maxbld/catalogue.js`, `scripts/analysis/bylaw/dsl.mjs` l3 mode) do not exist yet.
// The tests pin the catalogue invariants: ten rows, one switch each, disjoint name spaces, only 0/1/2 literals,
// a valid `validateCatalogue`, a topological row order, stable seed hashes, and the FS-SB2a / L31-14 / B8 seams.
import { describe, expect, it, beforeAll } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped module surface
const ROOT = process.cwd();
const req = createRequire(path.join(ROOT, 'package.json'));
const mod = async (rel: string): Promise<Json> => import(pathToFileURL(path.join(ROOT, rel)).href) as Promise<Json>;
const readJson = (rel: string): Json => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const clone = (x: unknown): Json => JSON.parse(JSON.stringify(x));

const SEED_FILES = {
  // re-pinned 2026-11-09 (MB-27 inc3 RM fix, operator "RM fix if grounded go with the recommendation", E1C-S, hash fields only): three increment-3 revisions on wall_storeys, storeys_above_wall and setback_plate_m2
  // re-pinned 2026-11-09 (MB-27 inc3 E8 rows, E1C-S, hash fields only): the eight houseplex rows and two settings entries (catalogue); their eight formula switches (switchboard)
  catalogue: 'scripts/seeds/bylaw/layer3-catalogue.json',
  switchboard: 'scripts/seeds/bylaw/switchboard.json',
  buildingTypes: 'scripts/seeds/bylaw/building-types.json',
  logicVariables: 'scripts/seeds/logic_variables.json',
  vocab: 'scripts/seeds/bylaw/vocab.json',
  layer2Scope: 'scripts/seeds/bylaw/layer2-scope.json',
};
const PINNED_SHA: Record<string, string> = {
  // re-pinned 2026-11-02 (MB-31, operator D2 option 1): the catalogue gained the `lexicon` key (the Layer 3 words that arm L, R-LA, moves out of the code).
  // re-pinned 2026-11-03 (MB-27 sqrt, operator RP-5 'Rp- 5 and RP-6 approved'): the lexicon gained root, sqrt and expression_error_sqrt_negative (M-466).
  // re-pinned 2026-11-04 (MB-27 Layer 3 forms, operator RP-10 'RP-10 approved, switchboard pin approved, shape low yes'): the lexicon gained refuse, best_of, ceiling, headline_, headline_lower_bound_, dropped_, unknown_reason, semi, syntax and three best_of syntax phrases, and the catalogue gained the declared lists refuse_reasons, drop_reasons, flag_words and flag_params (M-480, with its Q-K5 a dated note).
  // re-pinned 2026-11-04 (MB-27 increment-2 rows + R1, operator RP-K "pre approved ..." (inc2/open-questions.md:543), version and hash fields only): 37 increment-2 rows (M-457..M-487), the revisions of buildable_width_m (M-458) and gfa_max_m2 (M-476), the R1 design_option tags, 8 rafter settings (M-462), the flag word attic_outside_gfa and the refuse word no_permitted_gfa_base (M-480, Q-MECH0).
  // re-pinned 2026-11-08 (MB-27 inc3 E8, DL-21 a, E1C-S, hash fields only): every row's building_type becomes a list (Q2 a); was catalogue: '
  // re-pinned 2026-11-11 (MB-27 increment 4 (D-8 a named move, E1C-S, hash fields only; Spec 69a M-379 dated note 2026-11-11)): house_with_secondary_suite joins the 47 increment-1/2 rows, the bt_units_floor fact and the units_max increment-4 revision (E7); was catalogue: '42f5329578224c4753da0aa19e7e82bb2585095998b782aef1892cadad7eab09'
  // re-pinned 2026-11-12 (MB-27 increment 5, lane B5B-1, hash fields only; FIT-a, FD-1..FD-6 a, AR-7 b): the six fitted rows, two refuse words, the fitted_shape_chosen flag word and the audit_counts declaration; was catalogue: 'd4d0e8f904e99951ae25960c9425ae38f0fb789d4dab97cbc18ea4647a5cfe9b'
  // re-pinned 2026-11-13 (MB-27 increment 5, lane B5B-1b, hash fields only; operator Q3 b, AR-7 b): the units_fit row counts units on the fitted storeys (storeys_fit), not storeys_max; was catalogue: '80907cbca12ed30202860f1f370666640db02d261f28cd28e6fdfca667de1915'
  // re-pinned 2026-11-13 (MB-27 increment 5, lane B5B-2b, hash fields only): the 11 addon_ suite rows (piece 2), the four 316 settings and two refuse words
  // re-pinned 2026-11-13 (MB-27 increment 5, lane B5B-3, hash fields only; operator 'Q1 a, Q2 a, Q3 a' and 'Q5 a, Q6a', D-65): the split pass rows (candidate depths, crossing levels, footprint allocations) on the three add-on types, the path (B) footprint fixed to the principal figure, the 3 split-output / refuse / flag words
  // re-pinned 2026-12-01 (task-486 E1 (MB-113, RR-0654 item 1, hash fields only)): the three fitted rows rear_yard_fit_m, wall_storeys_fit, main_wall_height_fit_m, the refuse word fitted_main_wall_above_max and its audit count; was catalogue: '49930b66b732901cc820eaa3c4fc77976c51ecc14521f67049ddf0f95be5eb3d'
  // re-pinned 2026-12-03 (MB-115 (task-494, RR-0708, RR-0716, named re-pin), hash fields only): the fitted_family declaration, the seven Option 5 fitted copies and the two house-plus-suite totals on the three garden-suite types, four audit_counts entries; was catalogue: 'ef62907d415d9c811934b173efd93b2d4f24b6e1a0eef220795ecef86d0369c6'
  // re-pinned 2026-12-04 (MB-116 (task-495, RR-0708, named re-pin), hash fields only): the ten pitched rows of fitted_family.pitched on the three principal types, two refuse words, seven audit_counts entries, the Option 5 audit text re-pointed; was catalogue: '16544a661ead73f747839d43ff5e53942b4a940b9558b46c00cd815925fead33'
  // re-pinned 2026-12-04 (MB-118 (task-508, RR-0758, named re-pin), hash fields only): the increment 3 floor revision of gfa_max_m2 and the houseplex_min_units setting; was catalogue: 'a22ca41e65a1fbb28d79dff30be3a936bfc98adb32ebb71ec99ea3805f4c73f3'
  // re-pinned 2026-12-06 (MB-117 (task-130, RR-0708, named re-pin), hash fields only): the four increment-6 suite rows on house_with_secondary_suite, the key fitted_family.headline_pairing (RR-0799, RR-0804) and the updated fitted_family.pitched.$comment sentence; was catalogue: 'c4d8cd8a9e04c28325108349c6b5443e800f41dd4505c73194c14a6369192159'
  // re-pinned 2026-12-07 (MB-120 (task-188, RR-0696, RR-0697, named re-pin), hash fields only): the two CoA facts coa_factor_u and coa_unfitted_m2 with their per-type map (by_type) and the eight increment-6 CoA rows (five on the three principal types, three on the three garden-suite types); was catalogue: '6eecc98e2be8946c1d90e06d9663555bb47c3de7ea50dd9d6ef244d73e8c1d76'
  // re-pinned 2026-12-09 (MB-42 (task-97, PLAN-97-v4 sections 2.5 and 4, named re-pin; oracle ruling O97C), hash fields only): reno_fsi_room_m2 reads l2(fsi) x lot_area_m2, the fact env_fsi_cap_m2 removed, the env_units_max source text names the detached_houseplex row; was catalogue: '8e9734ee6ebe4d47ed4d82b82d1a6c35f6829ec15f4835a90dd6b7580a480b86'
  // re-pinned 2026-12-09 (MB-121 (task-191, RR-1022, RR-1025, named re-pin), hash fields only): the nine best-fit rows, the 6b revision of reno_back_gfa_m2, four env facts, four refuse words, one flag word and two audit entries; was catalogue: '6c7cd5952882e7afa7fe4cf42c51861454f42a8843af90b721025be81740d1eb'
  // re-pinned 2026-12-09 again (MB-121, task-191, ruling Sonnet-Rule-D191 O3, hash fields only): the three best-fit rows reno_back_depth_fit_m, reno_back_footprint_fit_m2 and reno_up_fit_gfa_m2 join fitted_family.outside; was catalogue: '8045b8038de3063786bb06f0f7db45a6fc72cb2e3a7c5109aa0bb6766df7bad1'
  catalogue: '5bdd02b62d18653c2462cd18ed4e2fede3aa4ffd3b40d1ed212a35133b43dc7e', // re-pinned 2026-12-23 (MB-122, task-570, RR-1340, named re-pin, hash fields only): roof_allowance_pitched_m and main_wall_height_fit_pitched_m gain the reading (b) branch and its reading, rules and clauses, two pitched own texts and two audit why texts; was dfd2295045c2ef89cac799bd51221270b5ee8ed6b666f4d5a64a1c68ad92b9e8 // re-pinned 2026-11-16 (MB-27 increment 6, hash fields only): 21 renovation rows, 11 facts, 3 settings entries (the relief setting citation corrected, PANEL-71-3-4); // re-pinned 2026-11-13 (MB-27 increment 5 Part B, lane B5B-6, hash fields only; D-65, Q6 a): the refined pitched-B ceiling crossing, four rafter-span candidate rows, the pitched-B house-first row and its allocation (catalogue, switchboard, building-types split); was 8d8bd376…
  // re-pinned 2026-11-04 (MB-27 switchboard confidence, operator Q-CONF a 'Q CONF a' and 'RP-10 approved, switchboard pin approved, shape low yes'): schema switchboard-v2; every reading row gained confidence and evidence; the seven increment-2 register readings C1-C7 joined as reading rows (M-481).
  // re-pinned 2026-11-04 (MB-27 increment-2 rows, operator RP-K "pre approved ..." (inc2/open-questions.md:543), version and hash fields only): 39 formula switches (37 rows, 2 revisions; M-378, M-476), four off by "Q-default a".
  // re-pinned 2026-11-06 (MB-27 the switch-on, operator RP-SW "all recommended" (D-9) and RP-SW2 "a", version and hash fields only): the four Q-DEFAULT switches off -> on, their reason text; was 4aa44e44
  // re-pinned 2026-11-08 (MB-27 inc3 E8, DL-21 a, E1C-S, hash fields only): the detached_houseplex switch and the six confidence readings; was switchboard:
  // re-pinned 2026-11-11 (MB-27 increment 4 (D-8 a named move, E1C-S, hash fields only; Spec 69a M-379 dated note 2026-11-11)): the suite type switch, reading:suite_fsi_release_848 (D-1 b) and formula:units_max:increment_4 (E7); was switchboard: '3b812c786ab9b4cc93392097e629059ea458dc4492df4e6dc1dbc20caa131cfa'
  // re-pinned 2026-11-12 (MB-27 increment 5, lane B5B-1, hash fields only; FIT-a, FD-1..FD-6 a, AR-7 b): reading:fitted_house_storey_rule and six formula switches; was switchboard: 'd94a9268c73cdc96596ba99dffb75f3e6a491edc917973a97e977021a48ea371'
  // re-pinned 2026-11-13 (MB-27 increment 5, lane B5B-2, hash fields only; operator "848 a", D-82 and the three add-on type switches, item 11 (b)): the suite_fsi_release_848 reason and evidence widened to the houseplex, and building_type:<class>_garden_suite x3; was switchboard: 'cb1920acc8bb962569104927e81fcddcf70e32154d9d685e6c1a4289e5cd1f45'
  // re-pinned 2026-11-13 (MB-27 increment 5, lane B5B-2b, hash fields only): the 11 formula switches of the addon_ suite rows
  // re-pinned 2026-11-13 (MB-27 increment 5, lane B5B-3, hash fields only): the formula switches of the split pass rows
  // re-pinned 2026-12-01 (task-486 E1 (MB-113, RR-0654 item 1, hash fields only)): three formula switches of the fitted rows; was switchboard: '69945419ee933c6383aee16fd6d190e86e6a55465f95e4be74d66889daa98e5c'
  // re-pinned 2026-12-03 (MB-115 (task-494, RR-0708, RR-0716, named re-pin), hash fields only): nine formula switches of the Option 5 rows and reading:option5_total_is_house_plus_suite (medium, RR-0716 item 5); was switchboard: '3b533a9a2cd28e497604298818fe49130cee3121392e69a26749a3b3705c6a57'
  // re-pinned 2026-12-04 (MB-116 (task-495, RR-0708, named re-pin), hash fields only): ten formula switches of the pitched rows and the two readings reading:pitched_fit_kept_slope (medium) and reading:pitched_fit_attic_recount (medium-low); was switchboard: 'dc890dce6d091b1732ea63e31d42054fac1a03260c37e8ccfb021b0a847d2eba'
  // re-pinned 2026-12-04 (MB-118 (task-508, RR-0758, named re-pin), hash fields only): the formula switch formula:unit_count:increment_3; was switchboard: '24f76eae13c08d99c60ee7ba0d9617fc8291db80d5fb4fb490573c5e80f72ba8'
  // re-pinned 2026-12-06 (MB-117 (task-130, RR-0708, named re-pin), hash fields only): the four formula switches of the suite rows; was switchboard: 'fcb7adb67745e796bced535448fee5cf4f61c375076ddd502db3ffea11d7ba5c'
  // re-pinned 2026-12-07 (MB-120 (task-188, RR-0696, RR-0697, named re-pin), hash fields only): the eight formula switches of the CoA rows; was switchboard: '54143d2bef56e2ee43390e5cbad326f4d1519c230e992bee94fe1447aa3d80c6'
  // re-pinned 2026-12-09 (MB-121 (task-191, RR-1022, RR-1025, named re-pin), hash fields only): ten formula switches (the nine rows and the 6b revision) and the formula:reno_back_gfa_m2 ruling text; was switchboard: '1e06507da81c7a516fc4b02bc35563a394d458fa472f5143799504648f48c51e'
  switchboard: 'cd2a5aba28a858c6501e781ac0e76b793f26fc82a71e4a2d9d9b0f75bdcaf85c', // re-pinned 2026-12-23 (MB-122, task-570, RR-1340, named re-pin, hash fields only): + reading:pitched_peak_at_overall_height_limit at index 218; was b331474209c6bff6844697596ca63d25cde0a16122b5779f88f8dc0ef157f305 // re-pinned 2026-11-16 (MB-27 increment 6 Part B, hash fields only): 6 renovation building_type switches, 21 formula switches, 10 reading rows (reading:reno_relief_71_4_not_applied_inc6 added, PANEL-71-3-4); was 341ed1c0…; // re-pinned 2026-11-13 (MB-27 increment 5 Part B, lane B5B-6, hash fields only; D-65, Q6 a): the refined pitched-B ceiling crossing, four rafter-span candidate rows, the pitched-B house-first row and its allocation (catalogue, switchboard, building-types split); was 19b54942…
  // re-pinned 2026-11-08 (MB-27 inc3 E8, DL-21 a, E1C-S, hash fields only): the detached_houseplex type; was buildingType
  // re-pinned 2026-11-11 (MB-27 increment 4 (D-8 a named move, E1C-S, hash fields only; Spec 69a M-379 dated note 2026-11-11)): the house_with_secondary_suite type, units_floor per type and the units_floor_census declaration (E7) and the gain declaration (D-2 a); was buildingTypes: '05398a754244b841d7a49a4b6516e3e8bb0766ee71150946f63a6bcd29f9a936'
  // re-pinned 2026-11-13 (MB-27 increment 5, lane B5B-2, hash fields only; BUILD-PLAN C2 two-structure read, item 11 (b)): the three add-on types (addon_of) and the suite_read declaration; was buildingTypes: 'cf6a21410bfac5044a5e842cfbb4cd57f0f55e386f088bdc52433e11a7568c19'
  // re-pinned 2026-11-13 (MB-27 increment 5, lane B5B-3, hash fields only; operator 'Q2 a', 'Q6a', D-65, FD-3 a): the `split` declaration (candidate kinds, arms, paths, allocations, outputs)
  // re-pinned 2026-11-13 (MB-27 increment 5 Part B, lane B5B-4, hash fields only; operator P1 b, item 6 reading 2, M-198(2)): the corner branch of addon_suite_width_m reads max(the stored floor; (front + the house street-side yard) / 2; the house street-side yard), and the refuse word suite_corner_street_side_open (no longer used) leaves, and the buildable_width_m increment 5 revision (narrow lot, own switch) is added; was catalogue: 'ed1280f973cfe0c349931c39965e4af1fd03457e74594ffc70acae284035c100'
  // re-pinned 2026-12-03 (MB-115 (task-494, RR-0708, RR-0716, named re-pin), hash fields only): split.outputs.emit and split.outputs.at_choice (the eight outputs read at the chosen candidate), total_row on each path; was buildingTypes: '1e7434329847f89e8c4e6cb7d96fb0fbf885d9a9fbddec8819ba619b2e2b091a'
  // re-pinned 2026-12-06 (MB-119 (task-507, RR-0844, named re-pin), hash fields only): the scenario_census declaration (the five counters, the two tallies, the check id, the cap setting, the outcome words, the six types); was buildingTypes: 'dc491b0d2cc9f7b66fa44d6c63b91f2c35f653a2e430b76c061706e0da153b83'
  // re-pinned 2026-12-09 (MB-42 (task-97, PLAN-97-v4 sections 2.4 and 2.6, named re-pin; oracle rulings O97C and O97D), hash fields only): the renovation block gains envelope_rows, units_row, cell_reads, facts and words.switch_state; was buildingTypes: 'd25cb4d6d9988cc2c89e71919a00d278f4d17d94eb8d0ed73d74a1612caf5044'
  // re-pinned 2026-12-09 (MB-121 (task-191, RR-1022, RR-1025, named re-pin), hash fields only): renovation.fit_rows, envelope_gated, four facts, the best-fit words and the not_applicable word list; was buildingTypes: '8bcfdbd4364b79296eb9a7e23767c7337e4277556941972c002b6a2aba84f82a'
  buildingTypes: '3fcce500b118cb471a2f0a1649431814265b5af211a3fb25f8062f7c97bb15d1', // re-pinned 2026-11-16 (MB-27 increment 6 Part B, hash fields only): six renovation types, the renovation block, the split declaration kinds/path_a/crossing/binding_ids keys (MB-67 exception closed); was f0656a71…; // re-pinned 2026-11-16 (MB-27 increment 6, Layer 2 part, hash fields only): the gain.reasons entry 150.10.40.40(1) (suite_share_not_read); // re-pinned 2026-11-13 (MB-27 increment 5 Part B, lane B5B-6, hash fields only; D-65, Q6 a): the refined pitched-B ceiling crossing, four rafter-span candidate rows, the pitched-B house-first row and its allocation (catalogue, switchboard, building-types split); was 81f9715f…
};
const ROW_IDS = [
  'permitted',
  'front_setback_used_m',
  'depth_room_m',
  'buildable_width_m',
  'buildable_depth_m',
  'footprint_max_m2',
  'height_max_m',
  'storeys_max',
  'gfa_max_m2',
  'units_max',
];

function loadSeeds(): Json {
  return {
    catalogue: readJson(SEED_FILES.catalogue),
    switchboard: readJson(SEED_FILES.switchboard),
    buildingTypes: readJson(SEED_FILES.buildingTypes),
    logicVariables: readJson(SEED_FILES.logicVariables),
    vocab: readJson(SEED_FILES.vocab),
    layer2Classes: readJson(SEED_FILES.layer2Scope).classes,
  };
}
const exprRows = (cat: Json): Json[] => cat.rows.filter((r: Json) => r.form === 'expr' && r.id !== 'front_setback_used_m');
const rowOf = (cat: Json, id: string): Json => cat.rows.find((r: Json) => r.id === id);

describe('MB-31 B11 data files (hash manifest)', () => {
  it('the three seed files hash to the pinned sha256 of their raw bytes', () => {
    for (const key of Object.keys(PINNED_SHA)) {
      const bytes = fs.readFileSync(path.join(ROOT, SEED_FILES[key as keyof typeof SEED_FILES]));
      expect(crypto.createHash('sha256').update(bytes).digest('hex'), key).toBe(PINNED_SHA[key]);
    }
  });
});

describe('MB-31 catalogue invariants (B8)', () => {
  let C: Json;
  let D: Json;
  let SEEDS: Json;
  let CAT: Json;
  let SW: Json;

  beforeAll(async () => {
    C = req(path.join(ROOT, 'scripts/lib/compute/maxbld/catalogue.js')) as Json;
    D = await mod('scripts/analysis/bylaw/dsl.mjs');
    SEEDS = loadSeeds();
    CAT = SEEDS.catalogue;
    SW = SEEDS.switchboard;
  });

  // Q-K-ASSERT a (M-457): the ten increment-1 rows in their pinned order, then the 37 increment-2 rows
  it('schema + ten increment-1 rows in the pinned order, then the 37 increment-2 rows, all detached_house', () => {
    expect(CAT.schema).toBe('layer3-catalogue-v1');
    expect(CAT.rows).toHaveLength(171); // MB-121 (task-191, RR-1001 item 4, RR-1022, named re-pin): +9 best-fit rows (reno_ex_depth_m, reno_back_distance_max_m, reno_back_depth_fit_m, reno_back_width_m, reno_back_footprint_fit_m2, reno_back_rear_yard_m, reno_back_height_m, reno_back_main_wall_m, reno_up_fit_gfa_m2) on renovation_addition, increment 6; was 162 // MB-120 (task-188, RR-0696, RR-0697, named re-pin): +8 CoA rows (coa_form, coa_factor, coa_gfa_max_m2, coa_increment_sqm, coa_status on the three principal types; suite_coa_gfa_sqm, suite_coa_increment_sqm, suite_coa_status on the three garden-suite types), increment 6; was 154 // MB-117 (task-130, RR-0708, named re-pin): +4 suite rows (suite_interior_sqm, host_interior_sqm and their pitched copies) on house_with_secondary_suite, increment 6; was 150 // MB-116 (task-495, RR-0708, named re-pin): +10 pitched rows (two per-run inputs, seven pitched members, the floor above the main walls) on the three principal types; was 140 // MB-115 (task-494, RR-0708, RR-0716, named re-pin): +9 rows (seven Option 5 fitted copies, two house-plus-suite totals) on the three garden-suite types; was 131 // task-486 E1 (MB-113, RR-0654 item 1, named re-pin): +3 fitted rows rear_yard_fit_m, wall_storeys_fit, main_wall_height_fit_m on the three principal types; was 128 // MB-27 increment 6 (named re-pin): +21 renovation rows (reno_*); was 107; B5B-6 (named re-pin): +9 rows (3 from P2 a / P3 a, 6 D-65 candidate and allocation rows); was 98 // MB-27 increment 5 (lane B5B-2b): +33 suite rows per parcel (11 addon_ rows x the 3 add-on types); // MB-27 increment 5 (lane B5B-1, FIT-a / FD-1..FD-6 a, AR-7 b; the fitted rows on the row alone): +6 increment-5 rows (5 on all three types, units_fit on the houseplex); was 55 // MB-27 inc3 E8 rows (operator 2026-11-08 E8 ruling): +8 houseplex rows (basement_livable_m2, basement_units, units_flat, units_pitched_a, units_pitched_b, unit_count, houseplex_bedrooms, unit_area_m2); was 47
    expect(CAT.rows.slice(0, 10).map((r: Json) => r.id)).toEqual(ROW_IDS);
    for (const [i, row] of CAT.rows.entries()) {
      if (i >= 162) { // MB-121 (task-191, named re-pin): rows 162 to 170 are the best-fit rows, increment 6, on renovation_addition
        expect(row.increment).toBe('6');
        expect(row.id).toBe(['reno_ex_depth_m', 'reno_back_distance_max_m', 'reno_back_depth_fit_m', 'reno_back_width_m', 'reno_back_footprint_fit_m2', 'reno_back_rear_yard_m', 'reno_back_height_m', 'reno_back_main_wall_m', 'reno_up_fit_gfa_m2'][i - 162]);
        expect(row.building_type).toEqual(['renovation_addition']);
      } else if (i >= 159) { // (bounded to i < 162 by MB-121, task-191) MB-120 (task-188, RR-0696, RR-0697, named re-pin): rows 159 to 161 are the rear-suite CoA rows, increment 6, on the three garden-suite types
        expect(row.increment).toBe('6');
        expect(row.id).toBe(['suite_coa_gfa_sqm', 'suite_coa_increment_sqm', 'suite_coa_status'][i - 159]);
        expect(row.building_type).toEqual(['detached_house_garden_suite', 'detached_houseplex_garden_suite', 'house_with_secondary_suite_garden_suite']);
      } else if (i >= 154) { // MB-120 (task-188, RR-0696, RR-0697, named re-pin): rows 154 to 158 are the CoA rows, increment 6, on the three principal types
        expect(row.increment).toBe('6');
        expect(row.id).toBe(['coa_form', 'coa_factor', 'coa_gfa_max_m2', 'coa_increment_sqm', 'coa_status'][i - 154]);
        expect(row.building_type).toEqual(['detached_house', 'detached_houseplex', 'house_with_secondary_suite']);
      } else if (i >= 150) { // (bounded to i < 154 by MB-120 (task-188, RR-0696, RR-0697, named re-pin)) MB-117 (task-130, RR-0708, named re-pin): rows 150 to 153 are increment 6 and list house_with_secondary_suite only
        expect(row.increment).toBe('6');
        expect(row.building_type).toEqual(['house_with_secondary_suite']);
      } else if (i >= 140) { // MB-116 (task-495, RR-0708, named re-pin): rows 140 to 149 are increment 5 and list the three principal types
        expect(row.increment).toBe('5');
        expect(row.building_type).toEqual(['detached_house', 'detached_houseplex', 'house_with_secondary_suite']);
      } else if (i >= 131) { // MB-115 (task-494, RR-0708, RR-0716, named re-pin): rows 131 to 139 are increment 5 and list the three garden-suite types
        expect(row.increment).toBe('5');
        expect(row.building_type).toEqual(['detached_house_garden_suite', 'detached_houseplex_garden_suite', 'house_with_secondary_suite_garden_suite']);
      } else if (i >= 128) { // task-486 E1 (MB-113, RR-0654 item 1, named re-pin): +3 fitted rows rear_yard_fit_m, wall_storeys_fit, main_wall_height_fit_m on the three principal types: rows 128 to 130 are increment 5 and list the three principal types
        expect(row.increment).toBe('5');
        expect(row.building_type).toEqual(['detached_house', 'detached_houseplex', 'house_with_secondary_suite']);
      } else if (i >= 107) { // MB-27 increment 6 (named re-pin): the 21 renovation rows (reno_*) list only the six renovation types, increment 6
        expect(row.increment).toBe('6');
        expect((row.building_type as string[]).every((b) => b.startsWith('renovation_'))).toBe(true);
      } else {
      // MB-27 increment 4 (D-8 a named move; P-3, Q2 a): the 47 increment-1/2 rows list the suite house too; the 8 houseplex-only rows do not
      expect(row.building_type).toEqual(i >= 61 ? ['detached_house_garden_suite', 'detached_houseplex_garden_suite', 'house_with_secondary_suite_garden_suite'] : (i >= 47 && i < 55) || i === 60 ? ['detached_houseplex'] : ['detached_house', 'detached_houseplex', 'house_with_secondary_suite']); // DL-21 a move 1 (Q2 a): every row's building_type is a list; the houseplex-only increment-3 rows list the houseplex alone
      expect(row.increment).toBe(i < 10 ? '1' : i < 47 ? '2' : i < 55 ? '3' : '5'); // MB-27 increment 5 (lane B5B-1, FIT-a / FD-1..FD-6 a, AR-7 b; the fitted rows on the row alone): the six increment-5 rows close the list
      }
      expect(row.clauses.length).toBeGreaterThan(0);
      expect(row.rules.length).toBeGreaterThan(0);
      expect(row.example_ids.length).toBeGreaterThan(0);
    }
  });

  it('every row points at a live switchboard row and the five name spaces are disjoint', () => {
    const swIds = new Set(SW.rows.map((r: Json) => r.id));
    for (const row of CAT.rows) expect(swIds.has(row.switch), row.id).toBe(true);
    const spaces = new Map<string, string[]>([
      ['rows', CAT.rows.map((r: Json) => r.id)],
      ['facts', CAT.facts.map((f: Json) => f.id)],
      ['geometry_inputs', CAT.geometry_inputs.map((g: Json) => g.id)],
      ['lot_flags', CAT.lot_flags.map((l: Json) => l.id)],
      ['dsl_target', Object.keys(SEEDS.vocab.dsl_target)],
    ]);
    const keys = [...spaces.keys()];
    for (const a of keys) {
      for (const b of keys) {
        if (a >= b) continue;
        const left = spaces.get(a) as string[];
        const right = spaces.get(b) as string[];
        const overlap = left.filter((id) => right.includes(id));
        expect(overlap, `${a} vs ${b}`).toEqual([]);
      }
    }
  });

  it('literals are only 0, 1, 2 and no expression spells 6.0', () => {
    expect(D.literalsOf).toBeTypeOf('function');
    for (const row of CAT.rows.filter((r: Json) => r.form === 'expr')) {
      const lits = D.literalsOf(D.parseExpr(row.expression, { layer: 'l3' }));
      for (const lit of lits) expect([0, 1, 2]).toContain(lit.value);
      expect(row.expression).not.toContain('6.0');
    }
  });

  it('names resolve: checkRowL3 is [] for every expression row but the front row', () => {
    const U = C.unitsFor(CAT, SEEDS.vocab, SEEDS.buildingTypes);
    for (const row of exprRows(CAT)) expect(D.checkRowL3(row, U), row.id).toEqual([]);
  });

  it('front row: l2(front_setback_fallback_m) names a stored target, no violation', () => {
    const U = C.unitsFor(CAT, SEEDS.vocab, SEEDS.buildingTypes);
    expect(D.checkRowL3(rowOf(CAT, 'front_setback_used_m'), U)).toEqual([]);
  });

  it('validateCatalogue on the real seeds: no violation', () => {
    // MB-27 increment 4 (E7, Spec 69a M-344 dated note 2026-11-11): the units_max revision is an increment-4 revision; was ['1', '2', '3']
    expect(C.validateCatalogue(SEEDS, ['1', '2', '3', '4', '5', '6', '6b'])).toHaveLength(0); // MB-121 (task-191): the 6b revision of reno_back_gfa_m2; was ['1', '2', '3', '4', '5', '6'] // MB-27 increment 5 (lane B5B-1, FIT-a / FD-1..FD-6 a, AR-7 b; the fitted rows on the row alone): the increment-5 rows; was ['1', '2', '3', '4'] // Q-K-ASSERT a (M-457): the increment-2 rows; was ['1']
  });

  // D-3 a (MB-27 increment 4, Spec 69a M-379 dated note 2026-11-11; card ~/Buildo-scratch/mcbylaws/inc4/cards/CARD-D3-SUITE-SIZE.md):
  // the LC-33 host/suite interior split (150.10.40.40, M-199, INV-13) is owed to increment 6; until then no suite row cites it.
  it('D-3 scope guard: no catalogue row of the suite house cites 150.10.40.40 or reads suite_interior_sqm before increment 6', () => {
    const early = CAT.rows.filter((r: Json) => ([] as string[]).concat(r.building_type).includes('house_with_secondary_suite') && Number.parseInt(String(r.increment), 10) < 6
      && (JSON.stringify(r.clauses || []).includes('150.10.40.40') || String(r.expression || '').includes('suite_interior_sqm')));
    expect(early.map((r: Json) => r.id)).toEqual([]);
  });

  it('validateCatalogue rejects a renamed fact, a deleted switchboard row, a 6 ratio and a fact named fsi', () => {
    const base = C.validateCatalogue(SEEDS, ['1']).length;
    const renamed = clone(SEEDS);
    renamed.catalogue.facts.find((f: Json) => f.id === 'ring_n').id = 'ring_count';
    expect(C.validateCatalogue(renamed, ['1']).length).toBeGreaterThan(base);

    const noSwitch = clone(SEEDS);
    noSwitch.switchboard.rows = noSwitch.switchboard.rows.filter((r: Json) => r.id !== 'formula:height_max_m');
    expect(C.validateCatalogue(noSwitch, ['1']).length).toBeGreaterThan(base);

    const badRatio = clone(SEEDS);
    const front = badRatio.catalogue.rows.find((r: Json) => r.id === 'front_setback_used_m');
    front.expression = front.expression.replace('÷ 2 ratio', '÷ 6 ratio');
    expect(C.validateCatalogue(badRatio, ['1']).length).toBeGreaterThan(base);

    const fsi = clone(SEEDS);
    fsi.catalogue.facts.push({ id: 'fsi', unit: 'ratio', source: 'user', flags: [] });
    expect(C.validateCatalogue(fsi, ['1']).length).toBeGreaterThan(base);
  });

  it('topoOrder puts every row after the rows it names, and throws on a cycle', () => {
    const order = C.topoOrder(CAT);
    const at = (id: string) => order.indexOf(id);
    expect(at('front_setback_used_m')).toBeLessThan(at('depth_room_m'));
    expect(at('depth_room_m')).toBeLessThan(at('buildable_depth_m'));
    expect(at('buildable_depth_m')).toBeLessThan(at('footprint_max_m2'));
    expect(at('footprint_max_m2')).toBeLessThan(at('gfa_max_m2'));
    expect(at('storeys_max')).toBeLessThan(at('gfa_max_m2'));

    const cyclic = clone(CAT);
    cyclic.rows.find((r: Json) => r.id === 'height_max_m').expression = 'storeys_max';
    cyclic.rows.find((r: Json) => r.id === 'storeys_max').expression = 'height_max_m';
    expect(() => C.topoOrder(cyclic)).toThrow();
  });

  it('seedShas + sha256 are stable and key-order independent', () => {
    const shas = C.seedShas(SEEDS);
    for (const key of ['catalogue_sha', 'switchboard_sha', 'building_types_sha']) expect(shas[key]).toMatch(/^[0-9a-f]{64}$/);
    expect(C.seedShas(SEEDS)).toEqual(shas);
    expect(C.sha256({ b: 1, a: 2 })).toBe(C.sha256({ a: 2, b: 1 }));
  });

  it('FS-SB2a: the ring facts and the two calibration settings exist with their citations', () => {
    const ringN = CAT.facts.find((f: Json) => f.id === 'ring_n');
    const ringMean = CAT.facts.find((f: Json) => f.id === 'ring_est_mean_m');
    expect(ringN.unit).toBe('units');
    expect(ringMean.unit).toBe('m');
    expect(ringN.flags ?? ringMean.flags).toContain('front_yard_needs_survey');
    for (const id of ['fya_placeholder_ring_depth', 'fya_placeholder_ring_min_n']) {
      const decl = CAT.settings.find((s: Json) => s.id === id);
      expect(decl.citation.startsWith('CARD-fs-sb2a'), id).toBe(true);
    }
  });

  it('L31-14: the seam flags, the refuse terminal and the unit seam are declared', () => {
    const storeys = rowOf(CAT, 'storeys_max');
    expect(storeys.input_flags['lv(s1_ceiling_min_m)']).toEqual(['storeys_from_minimum_ceiling']);
    expect(storeys.terminal).toBe('refuse');
    expect(rowOf(CAT, 'gfa_max_m2').optional_targets).toEqual(['gfa_m2']);
    expect(rowOf(CAT, 'footprint_max_m2').status_map['setting_not_fitted:footprint_shape_factor']).toBe(
      'shape_factor_not_fitted',
    );
  });

  it('every lv() setting is seeded (waits C1 seeds)', () => {
    const decls = C.settingDecls(CAT, SEEDS.logicVariables);
    const vals = C.settingVals(CAT, SEEDS.logicVariables);
    for (const setting of CAT.settings) {
      expect(decls[setting.id], setting.id).toBeTruthy();
      expect('value' in vals[setting.id], setting.id).toBe(true);
    }
  });

  it('increment ids are the closed set (MB-68 increments.json)', () => {
    const p = path.join(ROOT, 'scripts/analysis/mcbylaws-loop/data/increments.json');
    expect(fs.existsSync(p), p).toBe(true);
    const inc = JSON.parse(fs.readFileSync(p, 'utf8'));
    const ids: string[] = (Array.isArray(inc) ? inc : inc.ids ?? inc.rows ?? inc.increments).map((x: Json) => (typeof x === 'string' ? x : x.id));
    expect(ids).toContain('1');
  });
});
