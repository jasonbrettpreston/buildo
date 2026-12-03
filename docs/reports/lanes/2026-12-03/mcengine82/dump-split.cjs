// task-82 (MB-114) lane tool: the output-identity dump of the split speed-up (plan PLAN-82-v3 section 5 item 1, D1 to D6).
// Usage: node dump-split.cjs <tree root> <commit sha of the tree> > dump-<side>.out
// Read-only over committed JSON and the CommonJS libraries of <tree root> (a git archive of the launch base, or the build tree).
// Re-implements golden25-harness.ts (seeds with HEADLINE_ON, goldenLotsWithEnv, goldenBatch) and the inputsFor of
// increment5-split.logic.test.ts:45-61, because an archive tree has no test runner. No clock, no random source, no database.
// Output: a header (the sha256 of this file and of pool-gen.cjs, the tree's commit sha), a line BODY, the body, and as the last
// line "BODY-SHA256 <hex>", the sha256 of the body bytes. Each body line is "<label>\t<sha256 of JSON.stringify(value)>\t<length>"
// (the value at full precision); the chooseSplit returns (D1) are also printed whole.
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { createRequire } = require('node:module');
const poolGen = require('./pool-gen.cjs');

const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const STEP = 'compute-max' + 'bld-scenarios';
const ADDON = { detached_house: 'detached_house_garden_suite', detached_houseplex: 'detached_houseplex_garden_suite', house_with_secondary_suite: 'house_with_secondary_suite_garden_suite' };
const HEADLINE_ON = { 'formula:gfa_max_m2:increment_2': 'on', 'formula:gfa_flat_m2': 'on', 'formula:gfa_pitched_a_m2': 'on', 'formula:gfa_pitched_b_m2': 'on' };
const G25 = 'src/tests/fixtures/layer3/golden-25';

function makeTree(root) {
  const req = createRequire(path.join(root, 'package.json'));
  const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
  const readJsonl = (rel) => fs.readFileSync(path.join(root, rel), 'utf8').split('\n').filter((l) => l.trim() !== '').map((l) => JSON.parse(l));
  const lib = (rel) => req(path.join(root, rel));

  function seeds() {
    const SCOPE = readJson('scripts/seeds/bylaw/layer2-scope.json');
    const s = {
      catalogue: readJson('scripts/seeds/bylaw/layer3-catalogue.json'),
      switchboard: readJson('scripts/seeds/bylaw/switchboard.json'),
      buildingTypes: readJson('scripts/seeds/bylaw/building-types.json'),
      logicVariables: readJson('scripts/seeds/logic_variables.json'),
      vocab: readJson('scripts/seeds/bylaw/vocab.json'),
      layer2Classes: SCOPE.classes,
      layer2Options: SCOPE.options,
    };
    for (const [id, state] of Object.entries(HEADLINE_ON)) {
      const row = s.switchboard.rows.find((r) => r.id === id);
      if (row) row.state = state;
    }
    return s;
  }

  function core() {
    const MZ = lib('scripts/lib/bylaw-materialize.js');
    const lr = lib('scripts/lib/bylaw-lot-row.js');
    const rb = lib('scripts/lib/bylaw-resolution.js');
    const SCOPE = readJson('scripts/seeds/bylaw/layer2-scope.json');
    const VOCAB = readJson('scripts/seeds/bylaw/vocab.json');
    const INPUT = readJson('docs/reference/bylaw-layer2-input.json');
    const MAP = readJson('scripts/seeds/bylaw/layer2-map.json');
    const zoneList = readJson('scripts/seeds/logic_variables.json').resolve_bylaws_population_zone_classes.default;
    const env = MZ.makeEnv({ body: INPUT.body, map: MAP, scope: SCOPE, vocab: VOCAB, zoneList, versions: { table_version: INPUT.table_version, evaluator_version: INPUT.evaluator_version } });
    const parcels = readJson(`${G25}/parcels-rows.json`);
    const out = MZ.materializeBatch(parcels, env);
    const dicts = lr.makeDecodeDicts({ units: out.rows.units, texts: out.rows.texts });
    const pairs = rb.scopePairs(SCOPE);
    const optionPairs = rb.optionPairs(SCOPE, VOCAB.design_options);
    return { MZ, lr, SCOPE, VOCAB, MAP, parcels, out, dicts, pairs, optionPairs };
  }

  /** goldenLotsWithEnv().lots plus the raw decoded cells and options of each lot (increment5-split.logic.test.ts CELLS). */
  function goldenLots() {
    const C = lib('scripts/lib/compute/maxbld/layer2-cells.js');
    const k = core();
    const expected = readJsonl(`${G25}/expected.jsonl`);
    const lines = readJsonl(`${G25}/inputs.jsonl`);
    const lots = new Map();
    for (const lot of k.out.rows.lots) {
      const e = expected.find((x) => x.parcel_id === lot.parcel_id);
      const cells = k.lr.decodeLotResults({ lot, pairs: k.pairs, classes: k.SCOPE.classes, map: k.MAP, dicts: k.dicts, optionPairs: k.optionPairs }).filter((d) => !d.option);
      const options = k.lr.decodeOptionResults({ lot, pairs: k.pairs, classes: k.SCOPE.classes, map: k.MAP, dicts: k.dicts, optionPairs: k.optionPairs });
      const byClass = (cls) => ({
        l2: C.decodeCells(cells, cls, 'principal').cells,
        l2Options: C.decodeOptionCells(options, cls, 'principal', { designOptions: k.VOCAB.design_options, notAbove: k.MZ.withNotAbove }),
      });
      lots.set(String(e.case).split('_')[0], { parcel_id: lot.parcel_id, e, line: lines.find((l) => l.case === e.case), byClass, cells, options });
    }
    return lots;
  }

  function neighboursOf(line, bt) {
    const neighbours = (line.abutments || []).map((a) => ({ same_street: a.sameStreet, residential: a.res, bldg_m: a.bldg, est: a.est, est_status: a.st }));
    const street = line.street_pool ? line.street_pool.values.map((v, i) => ({ id: i + 1, est: v })) : [];
    return { user: [], neighbours, own: null, street, zone: [], ring: [], bt_units: bt.units, bt_units_floor: bt.units_floor };
  }

  /** The runner input of one building type of one golden lot: an add-on type decoded as increment5-split.logic.test.ts:45-61, else parcelInput. */
  function inputsOf(S, lot, btId) {
    const T = lib('scripts/lib/compute/maxbld/two-structure.js');
    const MZ = lib('scripts/lib/bylaw-materialize.js');
    const bt = S.buildingTypes.rows.find((b) => b.id === btId);
    const line = lot.line;
    const p = line.parcel || {};
    let l2;
    let l2Options;
    if (typeof bt.addon_of === 'string') {
      const two = T.decodeAddon(lot.cells, lot.options, bt, { buildingTypes: S.buildingTypes, designOptions: readJson('scripts/seeds/bylaw/vocab.json').design_options, notAbove: MZ.withNotAbove });
      l2 = two.l2;
      l2Options = two.l2Options;
    } else {
      const c = lot.byClass(bt.class);
      l2 = c.l2;
      l2Options = c.l2Options;
    }
    return {
      seeds: S, buildingType: bt.id, l2, l2Options, perm: { code: line.permitted_word.code, gate: line.permitted_word.gate },
      geometry: { lot_frontage_m: p.frontage, lot_depth_m: p.depth, lot_area_m2: p.area }, flags: { corner_lot: p.corner, through_lot: p.through },
      neighbours: neighboursOf(line, bt), rows: {},
    };
  }

  /** goldenBatch() of golden25-harness.ts. */
  function goldenBatch() {
    const k = core();
    const expected = readJsonl(`${G25}/expected.jsonl`);
    const lines = readJsonl(`${G25}/inputs.jsonl`);
    const rowsOut = k.out.rows.lots.map((lot) => {
      const e = expected.find((x) => x.parcel_id === lot.parcel_id);
      const line = lines.find((l) => l.case === e.case);
      const view = (d) => ({ parcel_id: lot.parcel_id, lot_gate: lot.lot_gate ?? null, ...d });
      return {
        id: lot.parcel_id,
        parcel: k.parcels.find((p) => p.id === lot.parcel_id),
        lot: { parcel_id: lot.parcel_id, lot_gate: lot.lot_gate ?? null, permitted: lot.permitted, permitted_text_ids: lot.permitted_text_ids ?? null, table_version: lot.table_version, evaluator_version: lot.evaluator_version },
        cells: k.lr.decodeLotResults({ lot, pairs: k.pairs, classes: k.SCOPE.classes, map: k.MAP, dicts: k.dicts, optionPairs: k.optionPairs }).filter((d) => !d.option).map(view),
        options: k.lr.decodeOptionResults({ lot, pairs: k.pairs, classes: k.SCOPE.classes, map: k.MAP, dicts: k.dicts, optionPairs: k.optionPairs }).map((d) => { const { option_name: _n, ...rest } = d; return view(rest); }), // eslint-disable-line no-unused-vars
        abutters: (line.abutments || []).map((a, i) => ({ parcel_id: lot.parcel_id, neighbour_id: 900000 + i, shared_len_m: 10, est: a.est, est_status: a.st, bldg_m: a.bldg, same_street: a.sameStreet, residential: a.res })),
        street: line.street_pool ? line.street_pool.values.map((v, i) => ({ id: 800000 + i, est: v })) : [],
        zone: [],
        ring_edges: [],
      };
    });
    return { rows: rowsOut, raw: { bylaw_resolution_units: k.out.rows.units, bylaw_resolution_texts: k.out.rows.texts } };
  }

  /** The validated config at the seed defaults (runtime-loader.logic.test.ts seedConfig). */
  function seedConfig() {
    const lv = readJson('scripts/seeds/logic_variables.json');
    const D = readJson(`scripts/${STEP}.descriptor.json`);
    const out = {};
    for (const d of D.config.logic_variables) out[d.name] = lv[d.name].default;
    return out;
  }

  return { req, lib, readJson, seeds, goldenLots, inputsOf, goldenBatch, seedConfig };
}

/** The values of the row-kind candidates of one context, each from its own one-row runRowsIn call (the parent's reads). */
function separateCandidateValues(rowsLib, decl, ctx, base) {
  const vals = {};
  for (const c of [...(decl.common_candidates || []), ...(ctx.path.candidates || [])]) {
    if (c.kind === decl.kinds.row) vals[c.row] = rowsLib.runRowsIn([c.row], ctx.arm, base)[c.row];
  }
  return vals;
}

function depthsOf(split, rowsLib, base, decl, ctx, lo, hi) {
  // the build tree's candidateDepths takes the candidate values as a sixth argument (plan S1); the parent reads them itself
  if (split.candidateDepths.length >= 6) return split.candidateDepths(base, decl, ctx, lo, hi, separateCandidateValues(rowsLib, decl, ctx, base));
  return split.candidateDepths(base, decl, ctx, lo, hi);
}

function main() {
  const root = path.resolve(process.argv[2] || '.');
  const commit = process.argv[3] || 'unknown';
  const t = makeTree(root);
  const rowsLib = t.lib('scripts/lib/compute/maxbld/rows.js');
  const split = t.lib('scripts/lib/compute/maxbld/split.js');
  const catLib = t.lib('scripts/lib/compute/maxbld/catalogue.js');
  const S = t.seeds();
  const decl = S.buildingTypes.split;
  const lots = t.goldenLots();
  const keys = [...lots.keys()].sort();
  const body = [];
  const line = (label, value) => {
    const s = JSON.stringify(value === undefined ? null : value);
    body.push(`${label}\t${sha(s)}\t${s.length}`);
  };
  const safe = (fn) => { try { return { ok: fn() }; } catch (e) { return { threw: String(e && e.message) }; } };

  // D1: chooseSplit's full return, every candidateDepths array and every evaluate result; 25 golden lots x 3 add-on types
  const lo = (catLib.settingVals(S.catalogue, S.logicVariables)[decl.range.min_setting] || {}).value;
  for (const key of keys) {
    for (const cls of Object.keys(ADDON)) {
      const inputs = t.inputsOf(S, lots.get(key), ADDON[cls]);
      const r = safe(() => split.chooseSplit(inputs, decl, S));
      line(`D1 ${key} ${cls} chooseSplit`, r);
      body.push(`D1 ${key} ${cls} chooseSplit-json\t${JSON.stringify(r)}`);
      const hiRes = rowsLib.runRowsIn([decl.range.max_row], 'base', inputs)[decl.range.max_row];
      const hi = hiRes && hiRes.status === 'computed' ? hiRes.value : null;
      if (hi === null || lo === null || lo === undefined || !(hi >= lo)) continue;
      for (const arm of split.armsOf(decl, S)) {
        for (const p of decl.paths) {
          for (const alloc of p.allocations) {
            const ctx = { arm, path: p, alloc };
            const depths = safe(() => depthsOf(split, rowsLib, inputs, decl, ctx, lo, hi));
            line(`D1 ${key} ${cls} ${arm}/${p.id}/${alloc.id} depths`, depths);
            // every evaluate result of the context, one line: the array of {d, result} in depth order (full precision, hashed whole)
            line(`D1 ${key} ${cls} ${arm}/${p.id}/${alloc.id} evaluate-all`, (depths.ok || []).map((d) => ({ d, r: safe(() => split.evaluate(inputs, decl, ctx, d, [])) })));
          }
        }
      }
    }
  }

  // D3: runAllRows for all 12 building types on every golden lot
  for (const key of keys) {
    for (const bt of S.buildingTypes.rows) line(`D3 ${key} ${bt.id} runAllRows`, safe(() => rowsLib.runAllRows(t.inputsOf(S, lots.get(key), bt.id))));
  }

  // D4 and D2: the step's rows arm over the golden batch (the stored rows, with content_sha); D2 = its split output rows
  const step = t.lib(`scripts/lib/compute/${STEP}.js`);
  const g = t.goldenBatch();
  const m = safe(() => step.materializeRows(g.rows, { config: t.seedConfig(), lookups: g.raw }));
  if (m.threw) line('D4 materializeRows threw', m);
  else {
    const res = m.ok;
    for (const k of Object.keys(res).sort()) {
      if (k !== 'rows') { line(`D4 ${k}`, res[k]); continue; }
      for (const tbl of Object.keys(res.rows).sort()) {
        const list = res.rows[tbl];
        line(`D4 rows.${tbl} count`, Array.isArray(list) ? list.length : list);
        if (!Array.isArray(list)) continue;
        const byParcel = new Map();
        for (const r of list) { const pid = r && r.parcel_id; if (!byParcel.has(pid)) byParcel.set(pid, []); byParcel.get(pid).push(r); }
        for (const [pid, rs] of byParcel) line(`D4 rows.${tbl} parcel ${pid}`, rs);
        const outIds = new Set(Object.values(decl.outputs).filter((o) => o && typeof o.id === 'string').map((o) => o.id));
        line(`D2 rows.${tbl} split outputs`, list.filter((r) => r && outIds.has(r.field_id)));
      }
    }
  }

  // D5: synthetic pools 145, 450, 900 and 1,271 on six lots (detached_house_garden_suite)
  for (const key of keys.slice(0, 5).concat(keys.includes('A0561') ? ['A0561'] : [])) {
    for (const n of poolGen.SIZES) {
      const inputs = t.inputsOf(S, lots.get(key), ADDON.detached_house);
      Object.assign(inputs.neighbours, poolGen.pools(n, n));
      line(`D5 ${key} pool ${n} chooseSplit`, safe(() => split.chooseSplit(inputs, decl, S)));
      line(`D5 ${key} pool ${n} runAllRows`, safe(() => rowsLib.runAllRows(inputs)));
    }
  }

  // D6: owner-input variants on A0561, the lot orders, the error messages
  const lotA = lots.get('A0561');
  const vary = {
    settings: (i) => ({ ...i, settings: { [decl.range.min_setting]: { value: 4.5 } } }),
    switches: (i) => ({ ...i, switches: { 'formula:gfa_flat_m2': 'off' } }),
    facts: (i) => ({ ...i, facts: t.lib('scripts/lib/compute/maxbld/neighbour-facts.js').neighbourFacts(i.neighbours, null).facts }),
    user: (i) => ({ ...i, neighbours: { ...i.neighbours, user: [7.5, 8.25] } }),
  };
  for (const [name, f] of Object.entries(vary)) {
    const inputs = f(t.inputsOf(S, lotA, ADDON.detached_house));
    line(`D6 A0561 ${name} chooseSplit`, safe(() => split.chooseSplit(inputs, decl, S)));
    line(`D6 A0561 ${name} runAllRows`, safe(() => rowsLib.runAllRows(inputs)));
  }
  const order = (list) => list.map((key) => [key, rowsLib.runAllRows(t.inputsOf(S, lots.get(key), 'detached_house'))]);
  const declared = order(keys);
  const shuffled = order(keys.slice().reverse().filter((_, i) => i % 2 === 0).concat(keys.slice().reverse().filter((_, i) => i % 2 === 1)));
  for (const [key, v] of declared) line(`D6 order declared ${key}`, v);
  for (const [key, v] of shuffled.sort((a, b) => (a[0] < b[0] ? -1 : 1))) line(`D6 order shuffled ${key}`, v);
  const base = t.inputsOf(S, lotA, ADDON.detached_house);
  line('D6 error run', safe(() => rowsLib.runRowsIn([decl.main_gfa_row], 'no_such_run', base)));
  line('D6 error row', safe(() => rowsLib.runRowsIn(['no_such_row'], 'base', base)));
  const badDecl = { ...decl, common_candidates: [...decl.common_candidates, { kind: decl.kinds.row, row: 'no_such_candidate' }] };
  line('D6 error candidate', safe(() => split.chooseSplit(base, badDecl, S)));

  const here = __dirname;
  const text = body.join('\n') + '\n';
  process.stdout.write(`dump-split.cjs sha256 ${sha(fs.readFileSync(path.join(here, 'dump-split.cjs')))}\n`);
  process.stdout.write(`pool-gen.cjs sha256 ${sha(fs.readFileSync(path.join(here, 'pool-gen.cjs')))}\n`);
  process.stdout.write(`tree ${commit}\nBODY\n${text}BODY-SHA256 ${sha(text)}\n`);
}

if (require.main === module) main();
module.exports = { makeTree, separateCandidateValues, ADDON };
