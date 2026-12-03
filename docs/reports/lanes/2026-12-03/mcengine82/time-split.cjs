// task-82 (MB-114) lane tool: the informative before/after timing of the split pass (plan PLAN-82-v3 section 5 item 5), no database.
// Usage: node time-split.cjs <tree root> <label>. Synthetic pools (pool-gen.cjs) 145, 450, 900, 1,271 on six golden lots, the
// detached-house garden-suite type, 3 repetitions; wall ms of chooseSplit and the call counts (runRowsIn, neighbourFacts).
// INFORMATIVE ONLY: it is not the ONE-4 a pass mark, which is the 100-lot timing on real lots (orchestrator step O3).
'use strict';

const path = require('node:path');
const { makeTree, ADDON } = require('./dump-split.cjs');
const poolGen = require('./pool-gen.cjs');

function wrap(obj, key) {
  const orig = obj[key];
  const c = { n: 0, restore: () => { obj[key] = orig; } };
  obj[key] = function counted(...a) { c.n += 1; return orig.apply(this, a); };
  return c;
}

function main() {
  const root = path.resolve(process.argv[2] || '.');
  const label = process.argv[3] || 'unknown';
  const t = makeTree(root);
  const rowsLib = t.lib('scripts/lib/compute/maxbld/rows.js');
  const split = t.lib('scripts/lib/compute/maxbld/split.js');
  const nf = t.lib('scripts/lib/compute/maxbld/neighbour-facts.js');
  const S = t.seeds();
  const decl = S.buildingTypes.split;
  const lots = t.goldenLots();
  const keys = [...lots.keys()].sort();
  const six = keys.slice(0, 5).concat(['A0561']);
  console.log(`time-split ${label} (informative; wall ms of chooseSplit, detached_house_garden_suite, 3 reps)`);
  const all = [];
  for (const key of six) {
    for (const n of [0, ...poolGen.SIZES]) {
      const ms = [];
      let counts = null;
      for (let rep = 0; rep < 3; rep += 1) {
        const inputs = t.inputsOf(S, lots.get(key), ADDON.detached_house);
        if (n > 0) Object.assign(inputs.neighbours, poolGen.pools(n, n));
        const a = wrap(rowsLib, 'runRowsIn');
        const b = wrap(nf, 'neighbourFacts');
        const t0 = process.hrtime.bigint();
        split.chooseSplit(inputs, decl, S);
        ms.push(Number(process.hrtime.bigint() - t0) / 1e6);
        counts = { runRowsIn: a.n, neighbourFacts: b.n };
        a.restore();
        b.restore();
      }
      ms.sort((x, y) => x - y);
      all.push(ms[1]);
      console.log(`${key} pool ${n === 0 ? 'golden' : n}: median ${ms[1].toFixed(0)} ms (${ms.map((x) => x.toFixed(0)).join(', ')}); runRowsIn ${counts.runRowsIn}; neighbourFacts ${counts.neighbourFacts}`);
    }
  }
  all.sort((x, y) => x - y);
  console.log(`all ${all.length} medians: min ${all[0].toFixed(0)} ms, median ${all[all.length >> 1].toFixed(0)} ms, max ${all[all.length - 1].toFixed(0)} ms`);
}

main();
