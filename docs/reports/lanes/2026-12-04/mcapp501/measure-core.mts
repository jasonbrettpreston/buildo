// task-501 step M (PLAN-501-v3 section 3 M; RR-0696 item 12, MORNING-DECISIONS.md:3589 "12 y", read at :3590 as "measure first"; RR-0749, MD:3887):
// the core's time on the 25 golden lots and the cost of one child-process round trip, with NO database. A lane measure tool, not product code.
// Run from the repo root: npx tsx docs/reports/lanes/2026-12-04/mcapp501/measure-core.mts > docs/reports/lanes/2026-12-04/mcapp501/measure.out
// Inputs: goldenBatch() (src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts) and the seed config built as customer-report-compute.logic.test.ts
// builds it (each descriptor logic variable at its seed default). Per lot, 3 repetitions of: the in-process materializeRows call; one spawn and JSON round
// trip through measure-child.cjs (node start, core load, materializeRows, JSON both ways), with its stdin and stdout bytes and the child's peak memory.
// This card has no decision rule and builds no child: task-505 reads these figures.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
// The harness is a CommonJS-compiled .ts module under tsx (the package has no "type": "module"): its exports arrive on the namespace or on default.
const harness = (await import('../../../../../src/tests/steps/compute_maxbld_scenarios/golden25-harness.ts')) as Record<string, any> & { default?: Record<string, any> }; // eslint-disable-line @typescript-eslint/no-explicit-any
const goldenBatch = (harness.goldenBatch ?? harness.default?.goldenBatch) as () => { rows: Record<string, any>[]; raw: Record<string, any> }; // eslint-disable-line @typescript-eslint/no-explicit-any

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped CommonJS module surface
const ROOT = process.cwd();
const REPS = 3;
const CHILD = path.join(ROOT, 'docs/reports/lanes/2026-12-04/mcapp501/measure-child.cjs');
const readJson = (rel: string): Json => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const core = createRequire(path.join(ROOT, 'package.json'))(path.join(ROOT, 'scripts/lib/compute/compute-maxbld-scenarios.js')) as Json;

const config: Json = {};
const lv = readJson('scripts/seeds/logic_variables.json');
for (const d of readJson('scripts/compute-maxbld-scenarios.descriptor.json').config.logic_variables as Json[]) config[d.name] = lv[d.name].default;

const median = (xs: number[]): number => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)] as number;
const r0 = (x: number): number => Math.round(x);

interface Trip { wall_ms: number; child_core_ms: number; in_bytes: number; out_bytes: number; max_rss_kb: number; rows: number }
function roundTrip(row: Json, lookups: Json): Promise<Trip> {
  return new Promise((resolve, reject) => {
    const msg = JSON.stringify({ row, config, lookups });
    const t0 = performance.now();
    const child = spawn(process.execPath, [CHILD], { cwd: ROOT, stdio: ['pipe', 'pipe', 'inherit'] });
    const out: Buffer[] = [];
    child.stdout.on('data', (c: Buffer) => out.push(c));
    child.on('error', reject);
    child.on('close', (code) => {
      const text = Buffer.concat(out).toString('utf8');
      const parsed = JSON.parse(text) as { rows: Json[]; core_ms: number; max_rss_kb: number };
      const wall = performance.now() - t0;
      if (code !== 0) { reject(new Error(`child exit ${code}`)); return; }
      resolve({ wall_ms: wall, child_core_ms: parsed.core_ms, in_bytes: Buffer.byteLength(msg), out_bytes: Buffer.byteLength(text), max_rss_kb: parsed.max_rss_kb, rows: parsed.rows.length });
    });
    child.stdin.end(msg);
  });
}

const g = goldenBatch();
const lines: string[] = [];
const say = (s: string): void => { lines.push(s); };
say('measure.out: task-501 step M (PLAN-501-v3 section 3 M). The core (materializeRows, the step\'s own export) on the 25 golden lots, in process and through');
say('one child round trip (measure-child.cjs), with NO database. Golden-pool figures, informative for task-505: not the ONE-4 a pass mark (first-open p95 on');
say('100 real lots, task-82 O3). Wall ms, median of 3 repetitions (min, max in brackets). in = stdin bytes, out = stdout bytes, rss = the child\'s peak memory.');
say(`machine: ${os.cpus()[0]?.model ?? 'unknown'} x${os.cpus().length}, ${r0(os.totalmem() / 2 ** 30)} GB, node ${process.version}, ${process.platform}; run ${new Date().toISOString()}; load average at start (1, 5, 15 min) ${os.loadavg().map((x) => x.toFixed(1)).join(', ')}`);
say('');
say('lot      core_ms med (min,max)   trip_ms med (min,max)   child_core_ms   trip-core ms   rows   in_bytes   out_bytes   rss_MB');

interface LotFig { cold: number; gap: number; id: number; coreMed: number; coreMax: number; tripMed: number; tripMax: number; over: number; inB: number; outB: number; rssKb: number }
const figs: LotFig[] = [];
for (const row of g.rows as Json[]) {
  const coreTimes: number[] = [];
  let rows = 0;
  for (let i = 0; i < REPS; i += 1) {
    const t0 = performance.now();
    const res = core.materializeRows([row], { config, lookups: g.raw }) as { rows: { e1: Json[] } };
    coreTimes.push(performance.now() - t0);
    rows = res.rows.e1.length;
  }
  const trips: Trip[] = [];
  for (let i = 0; i < REPS; i += 1) trips.push(await roundTrip(row, g.raw));
  if (trips.some((t) => t.rows !== rows)) throw new Error(`lot ${row.id}: the child returned ${trips.map((t) => t.rows).join('/')} rows, in process ${rows}`);
  const tw = trips.map((t) => t.wall_ms);
  const f: LotFig = {
    id: row.id as number, coreMed: median(coreTimes), coreMax: Math.max(...coreTimes), tripMed: median(tw), tripMax: Math.max(...tw),
    over: median(trips.map((t) => t.wall_ms - t.child_core_ms)), cold: median(trips.map((t) => t.child_core_ms)) - median(coreTimes), gap: median(tw) - median(coreTimes), inB: trips[0]!.in_bytes, outB: trips[0]!.out_bytes, rssKb: Math.max(...trips.map((t) => t.max_rss_kb)),
  };
  figs.push(f);
  say(`${String(f.id).padEnd(8)} ${`${r0(f.coreMed)} (${r0(Math.min(...coreTimes))},${r0(f.coreMax)})`.padEnd(23)} ${`${r0(f.tripMed)} (${r0(Math.min(...tw))},${r0(f.tripMax)})`.padEnd(23)} ${String(r0(median(trips.map((t) => t.child_core_ms)))).padEnd(15)} ${String(r0(f.over)).padEnd(14)} ${String(rows).padEnd(6)} ${String(f.inB).padEnd(10)} ${String(f.outB).padEnd(11)} ${(f.rssKb / 1024).toFixed(0)}`);
}

const top = [...figs].sort((a, b) => b.coreMed - a.coreMed)[0]!;
const topTrip = [...figs].sort((a, b) => b.tripMed - a.tripMed)[0]!;
const overs = figs.map((f) => f.over);
say('');
say('SUMMARY (the lines a summary quotes)');
say(`- max core time over the 25 golden lots (median of 3): ${r0(top.coreMed)} ms, lot ${top.id}; the slowest single repetition: ${r0(Math.max(...figs.map((f) => f.coreMax)))} ms.`);
say(`- median core time over the 25 lots: ${r0(median(figs.map((f) => f.coreMed)))} ms; sum over the 25 lots run one after another: ${r0(figs.reduce((s, f) => s + f.coreMed, 0))} ms.`);
say(`- one child round trip (node start + core load + core + JSON both ways): max ${r0(topTrip.tripMed)} ms (lot ${topTrip.id}); its cost over the core alone (trip minus the child's own core time), median over the lots ${r0(median(overs))} ms, max ${r0(Math.max(...overs))} ms.`);
say(`- the child's own core time against the warm in-process core (a fresh process has no warm JIT): median over the lots +${r0(median(figs.map((f) => f.cold)))} ms, max +${r0(Math.max(...figs.map((f) => f.cold)))} ms; so one round trip against the in-process core, median +${r0(median(figs.map((f) => f.gap)))} ms, max +${r0(Math.max(...figs.map((f) => f.gap)))} ms.`);
say(`- message sizes: stdin ${Math.min(...figs.map((f) => f.inB))} to ${Math.max(...figs.map((f) => f.inB))} bytes (one row + config + lookups); stdout ${Math.min(...figs.map((f) => f.outB))} to ${Math.max(...figs.map((f) => f.outB))} bytes (the core's rows).`);
say(`- child peak memory (maxRSS): ${(Math.min(...figs.map((f) => f.rssKb)) / 1024).toFixed(0)} to ${(Math.max(...figs.map((f) => f.rssKb)) / 1024).toFixed(0)} MB.`);
say('- beside it, not measured here: the walk figure, compute_ms 21,879 ms, the whole compute of one request before task-82 (~/Buildo-scratch/lanes-20261126/PHONE-WALK-SORT-20261126.txt:79-83).');
say('- beside it, DERIVED (not measured): the 1,271-entry pool figure, 3 x 1,002 ms + 250 ms = 3,256 ms (three garden-suite types at task-82\'s 1,271-pool maximum, docs/reports/lanes/2026-12-03/mcengine82/measure.out:61, plus about 0.25 s of the other rows, its line 1).');
say(`- load average at the end (1, 5, 15 min): ${os.loadavg().map((x) => x.toFixed(1)).join(', ')} on ${os.cpus().length} cores (wall times stretch on a busy machine: compare the start line).`);
process.stdout.write(`${lines.join('\n')}\n`);
