// task-501 step M (PLAN-501-v3 section 3 M): one child round trip for the measure, no database. A lane measure tool, not product code; task-505 builds
// the real child. Reads one JSON message from stdin ({ row, config, lookups }), loads the step's own core, runs materializeRows on that one row and writes
// one JSON message to stdout: the row count, the child's own core time and its peak memory (process.resourceUsage().maxRSS, in kilobytes).
'use strict';
const path = require('node:path');

const chunks = [];
process.stdin.on('data', (c) => chunks.push(c));
process.stdin.on('end', () => {
  const msg = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  const core = require(path.join(process.cwd(), 'scripts/lib/compute/compute-maxbld-scenarios.js'));
  const t0 = performance.now();
  const out = core.materializeRows([msg.row], { config: msg.config, lookups: msg.lookups });
  const coreMs = performance.now() - t0;
  process.stdout.write(JSON.stringify({ rows: out.rows.e1, core_ms: coreMs, max_rss_kb: process.resourceUsage().maxRSS }));
});
