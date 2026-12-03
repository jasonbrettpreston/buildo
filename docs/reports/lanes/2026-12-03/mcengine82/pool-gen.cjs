// task-82 (MB-114) lane tool: the fixed-seed synthetic neighbour pools of the split speed-up proof (plan PLAN-82-v3 section 5 item 1, D5).
// A plain LCG; no clock, no random source. Zone and ring lists of n entries, the street list of 110 (lot 240011 in measure.md item 2).
'use strict';

function lcg(seed) {
  let x = seed >>> 0;
  return () => {
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    return (x >>> 1) / 0x80000000;
  };
}

/** n pool entries {id, est, abutter}: est in [3, 12) m at 4 places, every 37th entry an abutter, every 53rd a null estimate. */
function poolOf(n, seed, idBase) {
  const next = lcg(seed);
  const out = [];
  for (let i = 0; i < n; i += 1) {
    const est = Math.round((3 + next() * 9) * 1e4) / 1e4;
    out.push({ id: idBase + i, est: i % 53 === 52 ? null : est, abutter: i % 37 === 36 });
  }
  return out;
}

/** The pools of one size: zone and ring of n, street of 110. */
function pools(n, seed) {
  return { zone: poolOf(n, seed, 700000), ring: poolOf(n, seed + 1, 600000), street: poolOf(110, seed + 2, 800000) };
}

module.exports = { lcg, poolOf, pools, SIZES: [145, 450, 900, 1271] };
