// SPEC LINK: docs/specs/00-architecture/137_mcqueue.md 7.4 (the fold) and 7.5 (no push while a lane holds unfolded build work); task-498 C4 (RR-0716 moved task-493's D11 and D12 here; RR-0762 D2 wide,
// D3 (a) yes, (b) no; RR-0725 the push check). scripts/analysis/backlog-fold.mjs runs ONLY on temporary repositories these tests make: a makeProject() board on wf2/board, lanes made with
// git worktree add -b and a take note, .git/hooks recorders that can refuse or sleep, a fixture rule-lists.json whose list is written by scripts/gen.mjs, and stub report writers.
// Every case checks HEAD, the status and MERGE_HEAD after the run.
import { describe, expect, it } from 'vitest';
import { spawn } from 'node:child_process';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { backlog, backlogBin, makeProject, mk, ROOT, run, tmp } from './helpers';

const ID = { GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t' };
const SCRIPT = path.join(ROOT, 'scripts/analysis/backlog-fold.mjs');
const G = (cwd: string, ...a: string[]) => run('git', ['-c', 'commit.gpgsign=false', ...a], { cwd, env: ID });
const write = (root: string, rel: string, text: string) => { fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true }); fs.writeFileSync(path.join(root, rel), text); };
// task-527 D1: gen-fail rewrites a generated path the merge did not touch and fails; gen-person edits a merged path outside the generated set and fails; gen-touch makes three
// edits of other board writers mid-run (another card, a new review file, a spec file outside the generated set) and goes on
const GEN = "import fs from 'node:fs';\nconst F = process.env.FLAGS;\nif (fs.existsSync(F + '/gen-fail')) { fs.writeFileSync('docs/gen.md', 'GEN touched\\n'); console.error('gen: FAIL'); process.exit(1); }\nif (fs.existsSync(F + '/gen-lock')) { fs.writeFileSync('docs/gen.md', 'GEN locked\\n'); fs.writeFileSync('.git/index.lock', ''); console.error('gen: FAIL'); process.exit(1); }\nif (fs.existsSync(F + '/gen-person')) { fs.writeFileSync('src/x.ts', 'person edit\\n'); console.error('gen: FAIL'); process.exit(1); }\nif (fs.existsSync(F + '/gen-touch')) { fs.appendFileSync(fs.readFileSync(F + '/gen-touch', 'utf8').trim(), '\\nedited mid-run\\n'); fs.mkdirSync('docs/reports/reviews/task-9', { recursive: true }); fs.writeFileSync('docs/reports/reviews/task-9/seat.md', 'seat\\n'); fs.appendFileSync('docs/spec.md', 'edit\\n'); }\nif (fs.existsSync(process.env.FLAGS + '/gen-new')) { fs.writeFileSync('docs/new-output.txt', 'made by the writer\\n'); fs.writeFileSync(process.env.FLAGS + '/gen-started', 'x'); const t = Date.now(); while (Date.now() - t < 3000) { /* sleep */ } }\nif (fs.existsSync(process.env.FLAGS + '/gen-conclude')) { const { spawnSync } = await import('node:child_process'); spawnSync('git', ['-c', 'core.hooksPath=/dev/null', 'commit', '-q', '-m', 'concluded by something else'], { stdio: 'inherit' }); }\nfs.writeFileSync('docs/gen.md', 'GEN ' + fs.readFileSync('docs/src.txt', 'utf8'));\n";
// the hook recorders: each call is logged; a flag file makes the pre-commit refuse (always, from its Nth call, on a policy path, or, task-527 prereg-gate, a non-pre-registration path while HEAD holds no pre-registration: the FAIL:C:no-rules of cite-arms.mjs) or sleep
const PRE = (flags: string) => `#!/bin/sh\nF="$(git rev-parse --git-common-dir)/fixture-flags"\necho pre >> "${flags}/calls"\nn=$(grep -c pre "${flags}/calls")\n[ -f "${flags}/sleep" ] && sleep 3\n[ -f "${flags}/refuse" ] && { echo "HOOK: refused by the fixture pre-commit"; exit 1; }\n[ -f "${flags}/refuse-at" ] && [ "$n" -ge "$(cat "${flags}/refuse-at")" ] && { echo "HOOK: refused at call $n"; exit 1; }\nif [ -f "${flags}/prereg-gate" ] && [ -z "$(git ls-tree -r --name-only HEAD | grep 'coa-expected/prereg-')" ]; then p=$(git diff --cached --name-only | grep -vE 'coa-expected/prereg-|^docs/reports/panels/|^backlog/' | head -1); [ -n "$p" ] && { echo "FAIL:C:no-rules $p"; exit 1; }; fi\nif [ -f "${flags}/policy" ]; then p=$(git diff --cached --name-only | grep -E '^scripts/steps/|coa-expected/prereg-' | head -1); [ -n "$p" ] && { echo "POLICY: refused $p"; exit 1; }; fi\nexit 0\n`;
const MSG = (flags: string) => `#!/bin/sh\nF="$(git rev-parse --git-common-dir)/fixture-flags"\necho msg >> "${flags}/calls"\nexit 0\n`;

type B = { board: string; base: string; flags: string; task: string; env: Record<string, string> };
// speed fix after the station FAIL (task-498, RR-0751): the board is built ONCE per variant and copied per case (fs.cpSync, links kept), not re-made by git init, backlog init and commits;
// the hooks find their flag folder in the repository's own git dir, so a copy needs no rewrite
const BOARDS = new Map<string, { dir: string; task: string }>();
function buildBoard(o: { report?: boolean; many?: boolean }) {
  const board = makeProject();
  G(board, 'symbolic-ref', 'HEAD', 'refs/heads/wf2/board');
  G(board, 'config', 'user.name', 't'); G(board, 'config', 'user.email', 't@t');
  write(board, '.gitignore', 'node_modules\n');
  write(board, 'scripts/analysis/rule-lists.json', JSON.stringify({ lists: { gen: { file: 'docs/gen.md', whole: true, generated_by: 'scripts/gen.mjs' } } }, null, 2));
  write(board, 'scripts/gen.mjs', GEN);
  write(board, 'docs/src.txt', 'source one\n'); write(board, 'docs/gen.md', 'GEN source one\n');
  write(board, 'src/x.ts', 'export const x = 1;\n');
  if (o.report) plantReport(board, o.many === true);
  const task = mk(board, 'Fold me', ['-d', 'Files: src/x.ts', '--type', 'build', '-l', 'LANE-RECORDS']);
  fs.mkdirSync(path.join(board, '.git/fixture-flags'));
  for (const [n, t] of [['pre-commit', PRE('$F')], ['commit-msg', MSG('$F')]] as [string, string][]) { const h = path.join(board, '.git/hooks', n); fs.writeFileSync(h, t); fs.chmodSync(h, 0o755); }
  G(board, 'add', '-A'); G(board, 'commit', '-q', '-m', 'fixture');
  return { dir: board, task };
}
function makeBoard(o: { report?: boolean; many?: boolean } = {}): B {
  const key = o.report ? (o.many ? 'report-many' : 'report') : 'plain';
  let t = BOARDS.get(key);
  if (!t) { t = buildBoard(o); BOARDS.set(key, t); }
  const base = tmp('fold'); const board = path.join(base, 'board');
  fs.cpSync(t.dir, board, { recursive: true, verbatimSymlinks: true });
  const flags = path.join(board, '.git/fixture-flags');
  return { board, base, flags, task: t.task, env: { ...ID, HOME: base, FLAGS: flags, STUB_LOG: path.join(base, 'writers.log') } };
}
const take = (b: B, task: string, name: string) => {
  const wt = path.join(b.base, `wt-${name.toLowerCase()}`); const branch = `wf2/${name.toLowerCase().replace(/^bl-/, '')}`;
  { const e = backlog(b.board, ['task', 'edit', task, '-s', 'RUNNING', '-a', `@lane-${name}`, '--append-notes', `2026-12-04 taken on the board at lane launch (lane ${name}, worktree ${wt}, branch ${branch}), RR-0240`]); expect(e.status, e.stdout + e.stderr).toBe(0); } // round 2 fix out-code-review-p3#1: a failed setup step is not read as a refusal
  G(b.board, 'add', '-A'); { const e = G(b.board, 'commit', '-q', '-m', `take ${task}`); expect(e.status, e.stdout + e.stderr).toBe(0); }
  G(b.board, 'worktree', 'add', '-q', '-b', branch, wt, 'HEAD');
  return { wt, branch, name, task };
};
type L = ReturnType<typeof take>;
const work = (l: L, files: Record<string, string>, msg = 'work', trailers = '') => { for (const [k, v] of Object.entries(files)) write(l.wt, k, v); G(l.wt, 'add', '-A'); const r = G(l.wt, 'commit', '-q', '-m', `${msg}\n\n${trailers}Task: ${l.task}\n`); expect(r.status, r.stdout + r.stderr).toBe(0); return G(l.wt, 'rev-parse', 'HEAD').stdout.trim(); };
const LD = (name: string) => `docs/reports/lanes/2026-12-04/${name}`;
const close = (l: L, o: { grounder?: boolean; trailers?: string } = {}) => {
  write(l.wt, `${LD(l.name)}/TASK`, `${l.task}\n`);
  if (o.grounder !== false) write(l.wt, `${LD(l.name)}/GROUNDER.md`, `Grounder: Oak\nLane: ${l.name}\n`);
  { const e = backlog(l.wt, ['task', 'edit', l.task, '-s', 'BUILT']); expect(e.status, e.stdout + e.stderr).toBe(0); }
  G(l.wt, 'add', '-A'); { const e = G(l.wt, 'commit', '-q', '-m', `close\n\n${o.trailers ?? ''}Task: ${l.task}\n`); expect(e.status, e.stdout + e.stderr).toBe(0); }
  return G(l.wt, 'rev-parse', 'HEAD').stdout.trim();
};
const closedLane = (b: B, o: { trailers?: string; files?: Record<string, string> } = {}) => { const l = take(b, b.task, 't1'); work(l, o.files ?? { 'src/x.ts': 'export const x = 2;\n' }, 'work', o.trailers ?? ''); close(l); return l; };
const fold = (b: B, extra: string[] = [], lane = 't1') => run('node', [SCRIPT, '--lane', lane, '--board', b.board, ...extra], { env: b.env });
const headOf = (cwd: string) => G(cwd, 'rev-parse', 'HEAD').stdout.trim();
const stateOf = (b: B) => ({ head: headOf(b.board), status: G(b.board, 'status', '--porcelain', '--untracked-files=all').stdout, merge: fs.existsSync(path.join(b.board, '.git/MERGE_HEAD')) });
const parents = (cwd: string, rev = 'HEAD') => G(cwd, 'rev-list', '--parents', '-n', '1', rev).stdout.trim().split(' ').slice(1);
const unchanged = (b: B, before: { head: string }) => { const s = stateOf(b); expect(s.head).toBe(before.head); expect(s.status).toBe(''); expect(s.merge).toBe(false); };
const refused = (r: { status: number | null; stdout: string; stderr: string }, re: RegExp) => { expect(r.status, r.stdout + r.stderr).toBe(3); expect(r.stderr).toMatch(re); };

// the report family stubs at the real paths (the .ts ones run through the repo's node_modules linked into the fixture)
const stubWriter = (name: string, out: Record<string, string>) => `import fs from 'node:fs';\nconst a = process.argv.slice(2).join(' ');\nfs.appendFileSync(process.env.STUB_LOG, '${name}' + (a ? ' ' + a : '') + '\\n');\nconst f = process.env.FLAGS;\nif (a.includes('--check')) { if (fs.existsSync(f + '/check-fail-${name}')) { console.error('${name}: check FAIL'); process.exit(1); } } else {\n${Object.entries(out).map(([p, t]) => `  fs.mkdirSync(${JSON.stringify(path.posix.dirname(p))}, { recursive: true }); fs.writeFileSync(${JSON.stringify(p)}, ${JSON.stringify(t)});`).join('\n')}\n  if (fs.existsSync(f + '/new-${name}')) fs.writeFileSync('scripts/surfaces/_schema/new-output.json', '{}\\n');\n}\n`;
// task-527: the stub writers JSON.parse their inputs as the real ones do (seed-report-v2.mjs:113, report-capture.ts:25, report-page-capture.ts:37) and rebuild only rendered_tree and
// fingerprint; the page stub throws the real report-page-capture.ts:77 text when the landing sample's response_fixture.need names a fill its illustrative.common lacks
const J = (o: unknown) => `${JSON.stringify(o, null, 2)}\n`;
type Obj = Record<string, unknown>;
const rebuilt = (j: Obj, from: string): Obj => ({ ...j, rendered_tree: { built: j[from] ?? null }, fingerprint: 'fp' });
const LANDING = 'scripts/surfaces/web_landing.sample.json';
const RG = 'src/tests/fixtures/surfaces/report'; const PG = 'src/tests/fixtures/report-page';
const DECL = 'scripts/surfaces/_schema/report-v2.decl.json'; const SCHEMA_MD = 'docs/reference/report.md';
const sampleOf = (o: Obj = {}) => J(rebuilt({ harness: 'h', address: '1 Main', illustrative: { common: { a: 'x' } }, response_fixture: { r: 1 }, rendered_tree: null, fingerprint: null, ...o }, 'illustrative'));
const goldenOf = (state: string, target: string, o: Obj = {}) => J(rebuilt({ harness: 'h', state, target, response_fixture: { r: 1 }, rendered_tree: null, fingerprint: null, ...o }, 'response_fixture'));
// the task-188 shape (conflicts-188-3.txt): 18 report states and 8 page states, four targets each, 104 goldens
const REPORT_STATES = ['ad_slot_absent', 'ad_slot_present', 'at_least', 'error', 'images_empty', 'images_present', 'loading', 'loading_checked', 'loading_checked_gated', 'miss', 'not_buildable', 'not_evaluated', 'not_modelled', 'not_permitted', 'permitted', 'variant_flat', 'variant_pitched_a', 'variant_pitched_b'];
const PAGE_STATES = ['entered', 'entered_used', 'entry_off', 'lot_view_drawn', 'lot_view_edges', 'lot_view_shape', 'lot_view_unevaluated', 'v21'];
const TARGETS = ['admin', 'mobile', 'pdf', 'web'];
const goldensOf = (many: boolean) => [...(many ? REPORT_STATES : ['permitted']).flatMap((s) => (many ? TARGETS : ['web']).map((t) => ({ rel: `${RG}/${s}.${t}.json`, s, t }))), ...(many ? PAGE_STATES : ['v21']).flatMap((s) => (many ? TARGETS : ['web']).map((t) => ({ rel: `${PG}/${s}.${t}.json`, s, t })))];
const REBUILD = "const J2 = (o) => JSON.stringify(o, null, 2) + '\\n';\nconst rb = (j, from) => ({ ...j, rendered_tree: { built: j[from] ?? null }, fingerprint: 'fp' });\nconst dirAll = (d) => { for (const n of fsx.readdirSync(d)) if (n.endsWith('.json')) { const p = d + '/' + n; fsx.writeFileSync(p, J2(rb(JSON.parse(fsx.readFileSync(p, 'utf8')), 'response_fixture'))); } };\n";
function plantReport(board: string, many = false) {
  fs.symlinkSync(path.join(ROOT, 'node_modules'), path.join(board, 'node_modules'));
  const declText = JSON.stringify({ outputs: { markdown: SCHEMA_MD } }) + '\n';
  write(board, 'scripts/surfaces/_schema/seed-report-v2.mjs', `// the real script names its outputs as outFiles['report-v2.decl.json'] = ... (read by the fold)\nimport fs0 from 'node:fs';\nif (!process.argv.includes('--check')) JSON.parse(fs0.readFileSync(${JSON.stringify(DECL)}, 'utf8'));\n${stubWriter('seed-report-v2', { [DECL]: declText })}`);
  write(board, DECL, declText);
  write(board, 'scripts/analysis/report-schema.mjs', stubWriter('report-schema', { [SCHEMA_MD]: 'REPORT generated\n' }));
  write(board, SCHEMA_MD, 'REPORT generated\n');
  write(board, 'scripts/surfaces/report-checks.mjs', `export const GOLDEN_DIR = '${RG}';\n`);
  write(board, 'scripts/surfaces/report-capture.ts', `import fsx from 'node:fs';\n${REBUILD}if (!process.argv.includes('--check')) dirAll(${JSON.stringify(RG)});\n${stubWriter('report-capture', {})}`);
  write(board, 'scripts/surfaces/report-page-capture.ts', `export const PAGE_GOLDEN_DIR = '${PG}';\nexport const LANDING_SAMPLE = '${LANDING}';\nimport fsx from 'node:fs';\n${REBUILD}if (!process.argv.includes('--check')) {\n  const j = JSON.parse(fsx.readFileSync(LANDING_SAMPLE, 'utf8'));\n  fsx.appendFileSync(process.env.STUB_LOG as string, 'page sees landing ' + JSON.stringify(j.rendered_tree) + '\\n');\n  const need = j.response_fixture?.need ?? (fsx.existsSync('scripts/surfaces/need.txt') ? fsx.readFileSync('scripts/surfaces/need.txt', 'utf8').trim() : undefined);\n  if (need && !j.illustrative?.common?.[need]) throw new Error('landing sample: o4.size.row.value (R+15) is a cloned value left unfilled');\n  fsx.writeFileSync(LANDING_SAMPLE, J2(rb(j, 'illustrative')));\n  dirAll(PAGE_GOLDEN_DIR);\n}\n${stubWriter('report-page-capture', {})}`);
  for (const g of goldensOf(many)) write(board, g.rel, goldenOf(g.s, g.t));
  write(board, LANDING, sampleOf());
  write(board, 'scripts/surfaces/_schema/report-v2-seed/.keep', '');
}

// task-527 E4 (RR-0945 item 3): after the merge began, a fold failure prints a hand step only in four named cases
describe('task-527 E4: no fold failure after the merge began prints a hand step but the four named cases', () => {
  const ALLOWED = [/recover by hand with a corrective merge commit of the same form/, /git merge concluded on its own .*recover by hand/, /the merge was concluded by something else .*recover by hand/, /a person's edit on merged path\(s\) outside the generated set blocks the abort: .*recover by hand/];
  // round 1 fold out-code-review-p2#1 (grounder Sonnet-Rule-OG527, LOW): FQ-E4 runs its own exit-1 shapes, so it holds run alone, first or under a name filter
  it('FQ-E4: its own exit-1 runs (a person\'s edit on a merged path, a failing family check, a refusing commit hook) print "by hand" only on the four lines named; every "by hand" text of the source is one of them or an exit-3 refusal return (R5, R6, R7, R9)', () => {
    const fails: string[] = [];
    const shape = (b: B, flag: string) => { fs.writeFileSync(path.join(b.flags, flag), ''); const r = fold(b); expect(r.status, `${flag}: ${r.stdout}${r.stderr}`).toBe(1); fails.push(r.stderr); };
    { const b = makeBoard(); closedLane(b); shape(b, 'gen-person'); }
    { const b = makeBoard({ report: true }); const l = take(b, b.task, 't1'); work(l, { 'src/x.ts': '2\n', [SCHEMA_MD]: 'REPORT lane\n' }); close(l); shape(b, 'check-fail-report-capture'); }
    { const b = makeBoard(); closedLane(b); shape(b, 'refuse'); }
    expect(fails.flatMap((s) => s.split('\n')).filter((l) => l.includes('by hand') && !ALLOWED.some((re) => re.test(l)))).toEqual([]);
    expect(fails.some((s) => ALLOWED[3]!.test(s))).toBe(true);
    const src = fs.readFileSync(SCRIPT, 'utf8').split('\n').filter((l) => l.includes('by hand') && !/^\s*\/\//.test(l));
    const SRC: RegExp[] = [/recover by hand with a corrective merge commit of the same form/, /git merge concluded on its own.*recover by hand/, /the merge was concluded by something else.*recover by hand/, /blocks the abort: .*recover by hand/, /return (refuse\(|\{ refuse: )?`R[5679]: /];
    const srcBad = (ls: string[]) => ls.filter((l) => !SRC.some((re) => re.test(l)));
    expect(srcBad(src)).toEqual([]);
    const planted = '    return { code: 1, lines: [`backlog-fold: FAILED at step 1: the R9: check said so; recover by hand`] };'; // round 1 fold out-code-review-p2#2: a hand step on a failure line that quotes a rule id
    expect(srcBad([planted])).toEqual([planted]);
  }, 120000);
});

describe('task-498 C4: backlog-fold.mjs refusals, all before any write', () => {
  it('F1: a modified, untracked, staged file, a MERGE_HEAD, and an untracked or modified file under backlog/ are each refused (exit 3), HEAD unchanged', () => {
    const b = makeBoard(); closedLane(b);
    const before = stateOf(b);
    write(b.board, 'docs/src.txt', 'edited\n'); refused(fold(b), /R2: the board .* is dirty.*docs\/src\.txt/); write(b.board, 'docs/src.txt', 'source one\n');
    write(b.board, 'stray.txt', 'x'); refused(fold(b), /R2: .*stray\.txt/); fs.rmSync(path.join(b.board, 'stray.txt'));
    write(b.board, 'staged.txt', 'x'); G(b.board, 'add', 'staged.txt'); refused(fold(b), /R2: .*staged\.txt/); G(b.board, 'rm', '-q', '--cached', 'staged.txt'); fs.rmSync(path.join(b.board, 'staged.txt'));
    fs.writeFileSync(path.join(b.board, '.git/MERGE_HEAD'), `${before.head}\n`); refused(fold(b), /R2: .*MERGE_HEAD exists/); fs.rmSync(path.join(b.board, '.git/MERGE_HEAD'));
    write(b.board, 'backlog/stray.md', 'x'); refused(fold(b), /R2: board edits under backlog\/ are not yet committed \(the board commit job takes them within 10 minutes\)/); fs.rmSync(path.join(b.board, 'backlog/stray.md'));
    const card = path.join(b.board, 'backlog/tasks', fs.readdirSync(path.join(b.board, 'backlog/tasks'))[0]!); const text = fs.readFileSync(card, 'utf8');
    fs.appendFileSync(card, '\nedited\n'); refused(fold(b), /R2: board edits under backlog\//); fs.writeFileSync(card, text);
    unchanged(b, before);
    expect(fold(b).status).toBe(0); // control: the clean board folds
  });
  it('F2: a lane RUNNING at its tip is refused "close first" (RR-0762 D3 b)', () => {
    const b = makeBoard(); const l = take(b, b.task, 't1'); work(l, { 'src/x.ts': 'export const x = 2;\n' });
    const before = stateOf(b);
    refused(fold(b), /R4: close first: task-\d+ is RUNNING in the lane tip/);
    unchanged(b, before);
  });
  // task-516 part C (RR-0842): the first block's other lane covers src/x.ts, which the fold changes, so the narrowed R5 still refuses it
  it('F3: another live RUNNING lane with an untracked in-out-code-review-p1.txt whose Files line covers a path the fold changes is refused naming it and the path; controls: that lane BUILT with its tip in the board, a branch with out files but no worktree, a lane with no review files', () => {
    const mkOther = (b: B, files = 'src/y.ts') => { const t2 = mk(b.board, 'Other card', ['-d', `Files: ${files}`, '--type', 'build']); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', 'other card'); return take(b, t2, 't2'); };
    const b = makeBoard(); const l2 = mkOther(b, 'src/y.ts, src/x.ts'); closedLane(b);
    write(l2.wt, `${LD('t2')}/TASK`, `${l2.task}\n`); work(l2, { 'src/y.ts': 'y\n' }); write(l2.wt, `${LD('t2')}/in-out-code-review-p1.txt`, 'input\n');
    const before = stateOf(b);
    refused(fold(b), new RegExp(`R5: lane\\(s\\) in the review-to-close window whose covered paths this fold changes: t2 ${l2.task} output review \\(docs/reports/lanes/2026-12-04/t2\\): src/x\\.ts \\(Spec 137 7\\.4; fold after their close\\)`));
    unchanged(b, before);
    // control 1: the other card BUILT on the board with its tip in the board is not live
    const c = makeBoard(); const o = mkOther(c); write(o.wt, `${LD('t2')}/out-code-review.txt`, 'x\n');
    backlog(c.board, ['task', 'edit', o.task, '-s', 'BUILT']); G(c.board, 'add', '-A'); G(c.board, 'commit', '-q', '-m', 'other built'); G(o.wt, 'merge', '-q', '--ff-only', 'wf2/board');
    closedLane(c);
    const rc = fold(c); expect(rc.status, rc.stdout + rc.stderr).toBe(0);
    // control 2: a RUNNING card whose branch has out files but no worktree
    const d = makeBoard(); const p = mkOther(d); write(p.wt, `${LD('t2')}/TASK`, `${p.task}\n`); work(p, { [`${LD('t2')}/out-code-review.txt`]: 'x\n' }); G(d.board, 'worktree', 'remove', '--force', p.wt);
    closedLane(d);
    expect(fold(d).status).toBe(0);
    // control 3: a lane with no review files (building) is not in the window
    const e = makeBoard(); const q = mkOther(e); work(q, { 'src/y.ts': 'y\n' });
    closedLane(e);
    expect(fold(e).status).toBe(0);
  });
  it('F5: a hand-file conflict is refused before any write; a docs/gen.md-only conflict folds and the file equals the generator output', () => {
    const b = makeBoard(); const l = take(b, b.task, 't1'); work(l, { 'src/x.ts': 'export const x = 2;\n' }); close(l);
    write(b.board, 'src/x.ts', 'export const x = 3;\n'); G(b.board, 'commit', '-qam', 'board edit of x');
    const before = stateOf(b);
    refused(fold(b), /R9: the merge conflicts outside the generated set: src\/x\.ts/);
    unchanged(b, before);
    const c = makeBoard(); const m = take(c, c.task, 't1'); work(m, { 'src/x.ts': 'export const x = 2;\n', 'docs/gen.md': 'GEN a hand edit in the lane\n' }); close(m);
    write(c.board, 'docs/src.txt', 'source board\n'); write(c.board, 'docs/gen.md', 'GEN source board\n'); G(c.board, 'commit', '-qam', 'board regenerates');
    const r = fold(c);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(G(c.board, 'show', 'HEAD:docs/gen.md').stdout).toBe('GEN source board\n');
    expect(stateOf(c).status).toBe('');
  });
  it('F10: a missing --body file exits 2 and HEAD is unchanged', () => {
    const b = makeBoard(); closedLane(b); const before = stateOf(b);
    const r = fold(b, ['--body', path.join(b.base, 'nope.txt')]);
    expect(r.status, r.stdout + r.stderr).toBe(2);
    unchanged(b, before);
  });
  it('F14: a src file committed after the close commit is refused naming C and the path; control: a records-only commit after the close folds', () => {
    const b = makeBoard(); const l = closedLane(b); const C = headOf(l.wt);
    work(l, { 'src/late.ts': 'late\n' }, 'late code');
    refused(fold(b), new RegExp(`R4: code changed after the close commit ${C.slice(0, 9)}: src/late\\.ts`));
    const c = makeBoard(); const m = closedLane(c);
    work(m, { [`${LD('t1')}/REPORT.md`]: 'report\n' }, 'records');
    expect(fold(c).status).toBe(0);
  });
  it('F15: a scripts/steps path and no spec is refused without the N-A line; it folds with a lane commit line; a --body N-A line never stands in for it', () => {
    const b = makeBoard(); closedLane(b, { files: { 'scripts/steps/a.mjs': 'a\n' } });
    const body = path.join(b.base, 'body.txt'); fs.writeFileSync(body, 'prose\nSpec-diff: N-A the body names a reason here\n');
    refused(fold(b), /R8: the lane diff touches scripts\/steps\/a\.mjs and no spec/);
    refused(fold(b, ['--body', body]), /R8: /);
    const c = makeBoard(); closedLane(c, { files: { 'scripts/steps/a.mjs': 'a\n' }, trailers: 'Spec-diff: N-A the step file is a fixture with no behaviour\n' });
    const r = fold(c);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(G(c.board, 'log', '-1', '--format=%B').stdout).toContain('Spec-diff: N-A the step file is a fixture with no behaviour');
  });
  it('F16: a card edited on the board after the branch point is refused; control: an untouched card folds', () => {
    const b = makeBoard(); closedLane(b);
    backlog(b.board, ['task', 'edit', b.task, '--append-notes', 'an orchestrator note on the board']); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', 'board edit');
    refused(fold(b), /R6: task-\d+ was edited on the board after the branch point/);
    const c = makeBoard(); closedLane(c); // round 1 fix out-code-review-p3#2: the control, as F14 has it
    expect(fold(c).status).toBe(0);
  });
  it('F18: a close commit with no GROUNDER.md is refused', () => {
    const b = makeBoard(); const l = take(b, b.task, 't1'); work(l, { 'src/x.ts': 'export const x = 2;\n' }); close(l, { grounder: false });
    refused(fold(b), /R4: grounder first: the close commit [0-9a-f]{9} holds no docs\/reports\/lanes\/<date>\/t1\/GROUNDER\.md/);
  });
  it('F8b: two distinct McBylaws-Task ids are refused; one MB id and one MF id both carry', () => {
    const b = makeBoard(); const l = take(b, b.task, 't1'); work(l, { 'src/x.ts': '2\n' }, 'one', 'McBylaws-Task: MB-1\n'); work(l, { 'src/x.ts': '3\n' }, 'two', 'McBylaws-Task: MB-2\n'); close(l);
    refused(fold(b), /R7: the lane commits name 2 distinct McBylaws-Task ids \(MB-1, MB-2\)/);
    const c = makeBoard(); const m = take(c, c.task, 't1'); work(m, { 'src/x.ts': '2\n' }, 'one', 'McBylaws-Task: MB-1\n'); work(m, { 'src/x.ts': '3\n' }, 'two', 'McFrontend-Task: MF-9\n'); close(m);
    expect(fold(c).status).toBe(0);
    const msg = G(c.board, 'log', '-1', '--format=%B').stdout;
    expect(msg).toMatch(/^McBylaws-Task: MB-1$/m); expect(msg).toMatch(/^McFrontend-Task: MF-9$/m);
  });
  it('FO1: a board with two defects reports R2 before R4; a lane in the window and card-edited reports R5 first', () => {
    const b = makeBoard(); const l = take(b, b.task, 't1'); work(l, { 'src/x.ts': '2\n' });
    write(b.board, 'stray.txt', 'x');
    refused(fold(b), /R2: /);
    const c = makeBoard(); const t2 = mk(c.board, 'Other card', ['-d', 'Files: src/y.ts, src/x.ts', '--type', 'build']); G(c.board, 'add', '-A'); G(c.board, 'commit', '-q', '-m', 'other'); const o = take(c, t2, 't2'); // task-516 part C: t2 covers src/x.ts, which t1 changes
    closedLane(c); write(o.wt, `${LD('t2')}/TASK`, `${t2}\n`); work(o, { 'src/y.ts': 'y\n' }); write(o.wt, `${LD('t2')}/out-code-review.txt`, 'x\n');
    backlog(c.board, ['task', 'edit', c.task, '--append-notes', 'board edit']); G(c.board, 'add', '-A'); G(c.board, 'commit', '-q', '-m', 'board edit');
    refused(fold(c), /R5: lane\(s\) in the review-to-close window whose covered paths this fold changes: t2 /);
  });
});

describe('task-498 C4: the fold and its failures', () => {
  it('F4: a board HEAD that is an ancestor of T still gives two parents, ^1 the old HEAD and ^2 T', () => {
    const b = makeBoard(); const l = closedLane(b); const T = headOf(l.wt); const old = headOf(b.board);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(parents(b.board)).toEqual([old, T]);
    expect(G(b.board, 'log', '-1', '--format=%s').stdout.trim()).toMatch(new RegExp(`^Merge wf2/t1 \\(${T.slice(0, 9)}\\) into wf2/board: fold ${b.task}, Fold me, BUILT$`));
    expect(stateOf(b).status).toBe('');
  });
  it('F6: a refusing pre-commit leaves no MERGE_HEAD, a clean status and HEAD unchanged (exit 1, RR-0762 D3 a)', () => {
    const b = makeBoard(); closedLane(b); const before = stateOf(b);
    fs.writeFileSync(path.join(b.flags, 'refuse'), '');
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(r.stderr).toContain('HOOK: refused by the fixture pre-commit');
    unchanged(b, before);
  });
  it('F7: a bare remote is unchanged; the script text holds no push, reset, stash, checkout, switch, restore, --amend, --no-verify or --force, and a planted one fails the canary', () => {
    const b = makeBoard(); closedLane(b);
    const remote = path.join(b.base, 'remote.git'); G(b.base, 'clone', '-q', '--bare', b.board, remote); G(b.board, 'remote', 'add', 'origin', remote); G(b.board, 'fetch', '-q', 'origin');
    const ref = G(remote, 'rev-parse', 'wf2/board').stdout.trim();
    expect(fold(b).status).toBe(0);
    expect(G(remote, 'rev-parse', 'wf2/board').stdout.trim()).toBe(ref);
    const canary = (t: string) => [/['"](push|reset|stash|checkout|switch|restore)['"]/, /--amend\b/, /--no-verify\b/, /--force\b/].filter((re) => re.test(t)).map(String);
    const src = fs.readFileSync(SCRIPT, 'utf8');
    expect(canary(src)).toEqual([]);
    expect(canary(`${src}\nspawnSync('git', ['push'])`).length).toBe(1);
  });
  it('F8: two lane commits with different Operator-Ruling trailers: the message holds Task: and the union', () => {
    const b = makeBoard(); const l = take(b, b.task, 't1'); work(l, { 'src/x.ts': '2\n' }, 'one', 'Operator-Ruling: RR-0001, RR-0002\n'); work(l, { 'src/x.ts': '3\n' }, 'two', 'Operator-Ruling: RR-0002, RR-0003\n'); close(l);
    expect(fold(b).status).toBe(0);
    const msg = G(b.board, 'log', '-1', '--format=%B').stdout;
    expect(msg).toMatch(/^Operator-Ruling: RR-0001, RR-0002, RR-0003$/m);
    expect(msg).toMatch(new RegExp(`^Task: ${b.task}$`, 'm'));
  });
  it('F9: --dry-run on a foldable lane prints the plan, exit 0, with HEAD, the index tree and the status unchanged; on a refused lane it gives the live run line and exit 3', () => {
    const b = makeBoard(); const l = closedLane(b);
    const tree = G(b.board, 'write-tree').stdout.trim(); const before = stateOf(b);
    const r = fold(b, ['--dry-run']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).toContain(`Merge wf2/t1 (${headOf(l.wt).slice(0, 9)}) into wf2/board: fold ${b.task}`);
    expect(r.stdout).toMatch(/writers \(each only when its output is tracked\): node scripts\/gen\.mjs --write/);
    expect(r.stdout).toContain('dry run: nothing written');
    unchanged(b, before); expect(G(b.board, 'write-tree').stdout.trim()).toBe(tree);
    const c = makeBoard(); const m = take(c, c.task, 't1'); work(m, { 'src/x.ts': '2\n' });
    const dr = fold(c, ['--dry-run']); const live = fold(c);
    expect(dr.status).toBe(3); expect(live.status).toBe(3); expect(dr.stderr).toBe(live.stderr);
  });
  it('F11: a G-only conflict whose regenerated text equals HEAD\'s folds', () => {
    const b = makeBoard(); const l = take(b, b.task, 't1'); work(l, { 'src/x.ts': '2\n', 'docs/gen.md': 'GEN hand edit\n' }); close(l);
    write(b.board, 'docs/src.txt', 'source two\n'); write(b.board, 'docs/gen.md', 'GEN source two\n'); G(b.board, 'commit', '-qam', 'board regenerates gen');
    const was = G(b.board, 'show', 'HEAD:docs/gen.md').stdout;
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(G(b.board, 'show', 'HEAD:docs/gen.md').stdout).toBe(was);
  });
  it('F11b: a generated file that merged clean but which the writer changes is staged in the fold', () => {
    const b = makeBoard(); closedLane(b, { files: { 'src/x.ts': '2\n', 'docs/src.txt': 'source lane\n' } });
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(G(b.board, 'show', 'HEAD:docs/gen.md').stdout).toBe('GEN source lane\n');
    expect(stateOf(b).status).toBe('');
  });
  it('F12: a merge concluded by something else (the stub concludes it in the writer step) gives exit 1 with the sha and no abort', () => {
    const b = makeBoard(); closedLane(b); const old = headOf(b.board);
    fs.writeFileSync(path.join(b.flags, 'gen-conclude'), '');
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    const now = headOf(b.board);
    expect(now).not.toBe(old);
    expect(r.stderr).toContain(`the merge was concluded by something else`);
    expect(r.stderr).toContain(now);
    expect(fs.existsSync(path.join(b.board, '.git/MERGE_HEAD'))).toBe(false);
  });
  it('F13: verifyParents with a wrong parent returns the recovery text; with the right ones null', async () => {
    const m = await import(SCRIPT) as { verifyParents: (a: { sha: string; parents: string[]; oldHead: string; step: string }) => string | null };
    expect(m.verifyParents({ sha: 's', parents: ['a', 'b'], oldHead: 'a', step: 'b' })).toBeNull();
    expect(m.verifyParents({ sha: 's', parents: ['a', 'c'], oldHead: 'a', step: 'b' })).toMatch(/corrective merge commit of the same form/);
  });
  it('F17: commit 0 (a prereg, its panel record and the card) and commit 1 (a second prereg and the card) fold as three merges; control: a commit 0 that also touches src gives one merge', () => {
    const P = (id: string) => `scripts/analysis/bylaw-validation/coa-expected/prereg-${id}-1.json`;
    const b = makeBoard(); const l = take(b, b.task, 't1');
    const c0 = work(l, { [P('MF-7')]: '{}\n', 'docs/reports/panels/MF-7.json': '{}\n' }, 'commit 0'); const c1 = work(l, { [P('MB-8')]: '{}\n' }, 'commit 1');
    work(l, { 'src/x.ts': '2\n' }); close(l);
    const T = headOf(l.wt); const old = headOf(b.board);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const s1 = G(b.board, 'rev-parse', 'HEAD~2').stdout.trim(); const s2 = G(b.board, 'rev-parse', 'HEAD~1').stdout.trim();
    expect(parents(b.board, s1)).toEqual([old, c0]); expect(parents(b.board, s2)).toEqual([s1, c1]); expect(parents(b.board)).toEqual([s2, T]);
    expect(G(b.board, 'log', '-1', '--format=%s', s1).stdout).toMatch(/fold task-\d+ step 1, the pre-registration prereg-MF-7-1\.json and its panel record alone with the card/);
    const c = makeBoard(); const m = take(c, c.task, 't1'); work(m, { [P('MF-7')]: '{}\n', 'src/x.ts': '2\n' }, 'commit 0 with code'); close(m);
    const old2 = headOf(c.board);
    expect(fold(c).status).toBe(0);
    expect(parents(c.board)[0]).toBe(old2);
  });
  it('F17b: step 2 refused by the pre-commit: step 1 stays landed and is reported by sha, step 2 is aborted, exit 1', () => {
    const P = (id: string) => `scripts/analysis/bylaw-validation/coa-expected/prereg-${id}-1.json`;
    const b = makeBoard(); const l = take(b, b.task, 't1');
    work(l, { [P('MF-7')]: '{}\n' }, 'commit 0'); work(l, { 'src/x.ts': '2\n' }); close(l);
    const preBefore = (fs.existsSync(path.join(b.flags, 'calls')) ? fs.readFileSync(path.join(b.flags, 'calls'), 'utf8') : '').split('\n').filter((x) => x === 'pre').length;
    fs.writeFileSync(path.join(b.flags, 'refuse-at'), String(preBefore + 2));
    const old = headOf(b.board);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    const s1 = headOf(b.board);
    expect(parents(b.board)[0]).toBe(old);
    expect(r.stdout).toContain(`step 1 landed ${s1}`);
    expect(r.stderr).toMatch(/landed before the failure: step 1/);
    expect(stateOf(b).status).toBe(''); expect(stateOf(b).merge).toBe(false);
  });
  it('F19: a lane with an MF trailer prints the station and the queue row line; a lane with none prints no queue row owed; no queue file changes', () => {
    const b = makeBoard(); closedLane(b, { trailers: 'McFrontend-Task: MF-9\n' });
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).toContain(`station owed on ${headOf(b.board)}`);
    expect(r.stdout).toContain('queue row owed: MF-9 status line in the McFrontend queue');
    expect(stateOf(b).status).toBe('');
    const c = makeBoard(); closedLane(c);
    const s = fold(c);
    expect(s.stdout).toContain('no queue row owed (the card has no MB or MF id)');
  });
  // task-527 D4 re-pin: the stub samples are JSON with members; a sample whose only difference is rendered_tree takes the board's copy, resolved before the family writers run
  it('F20: the report family runs in order (the conflicted landing sample resolved to the board\'s copy, seed, schema, capture, page capture, each with its --check) and every changed output is staged', () => {
    const b = makeBoard({ report: true }); const l = take(b, b.task, 't1');
    const lane = JSON.parse(sampleOf()) as Obj; const board = JSON.parse(sampleOf()) as Obj;
    work(l, { 'src/x.ts': '2\n', [SCHEMA_MD]: 'REPORT lane\n', [LANDING]: J({ ...lane, rendered_tree: { lane: 1 } }) }); close(l);
    write(b.board, SCHEMA_MD, 'REPORT board\n'); write(b.board, LANDING, J({ ...board, rendered_tree: { board: 1 } })); G(b.board, 'commit', '-qam', 'board report edit');
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const log = fs.readFileSync(b.env.STUB_LOG!, 'utf8').split('\n').filter(Boolean);
    expect(log).toEqual(['seed-report-v2 --write', 'seed-report-v2 --check', 'report-schema --write', 'report-schema --check', 'report-capture', 'report-capture --check', 'page sees landing {"board":1}', 'report-page-capture', 'report-page-capture --check']);
    expect(G(b.board, 'show', `HEAD:${SCHEMA_MD}`).stdout).toBe('REPORT generated\n');
    expect(G(b.board, 'show', `HEAD:${LANDING}`).stdout).toBe(sampleOf());
    expect(stateOf(b).status).toBe('');
  }, 120000);
  it('F20 (task-527): a landing sample whose address differs on both sides is refused in R9 before any write (exit 3, no writer ran)', () => {
    const b = makeBoard({ report: true }); const l = take(b, b.task, 't1');
    work(l, { 'src/x.ts': '2\n', [LANDING]: sampleOf({ address: '2 Lane St' }) }); close(l);
    write(b.board, LANDING, sampleOf({ address: '3 Board St' })); G(b.board, 'commit', '-qam', 'board sample edit');
    const before = stateOf(b);
    refused(fold(b), new RegExp(`R9: .*${LANDING.replace(/\./g, '\\.')}`));
    expect(fs.existsSync(b.env.STUB_LOG!)).toBe(false);
    unchanged(b, before);
  }, 120000);
  it('F20b: a writer that makes a new untracked output, then a failing --check: exit 1, the merge aborted, the new output removed, the full status empty, HEAD unchanged', () => {
    const b = makeBoard({ report: true }); const l = take(b, b.task, 't1');
    work(l, { 'src/x.ts': '2\n', 'docs/reference/report.md': 'REPORT lane\n' }); close(l);
    fs.writeFileSync(path.join(b.flags, 'new-seed-report-v2'), ''); fs.writeFileSync(path.join(b.flags, 'check-fail-seed-report-v2'), '');
    const before = stateOf(b);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(r.stderr).toMatch(/seed-report-v2\.mjs --check failed/);
    expect(fs.existsSync(path.join(b.board, 'scripts/surfaces/_schema/new-output.json'))).toBe(false);
    unchanged(b, before);
  });
  it('F21: a gate-watched path with its N-A line and a refusing policy hook: the hook lines are reported, exit 1, the board clean; the same hook refuses a prereg-first step', () => {
    const b = makeBoard(); closedLane(b, { files: { 'scripts/steps/x.mjs': 'x\n' }, trailers: 'Spec-diff: N-A the step file is a fixture with no behaviour\n' });
    fs.writeFileSync(path.join(b.flags, 'policy'), '');
    const before = stateOf(b);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(r.stderr).toContain('POLICY: refused scripts/steps/x.mjs');
    unchanged(b, before);
    const c = makeBoard(); const l = take(c, c.task, 't1'); work(l, { 'scripts/analysis/bylaw-validation/coa-expected/prereg-MF-7-1.json': '{}\n' }, 'commit 0'); work(l, { 'src/x.ts': '2\n' }); close(l);
    fs.writeFileSync(path.join(c.flags, 'policy'), '');
    const before2 = stateOf(c);
    const p = fold(c);
    expect(p.status, p.stdout + p.stderr).toBe(1);
    expect(p.stderr).toContain('POLICY: refused scripts/analysis/bylaw-validation/coa-expected/prereg-MF-7-1.json');
    unchanged(c, before2);
  });
  for (const sig of ['SIGINT', 'SIGTERM'] as const) {
    it(`F22: ${sig} while a writer sleeps after making a new untracked output: exit non-zero, no MERGE_HEAD, no untracked path left, HEAD unchanged`, async () => {
      const b = makeBoard(); closedLane(b);
      fs.writeFileSync(path.join(b.flags, 'gen-new'), '');
      const before = stateOf(b);
      const env: NodeJS.ProcessEnv = { ...(Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_'))) as NodeJS.ProcessEnv), ...b.env };
      const c = spawn('node', [SCRIPT, '--lane', 't1', '--board', b.board], { env });
      let err = ''; c.stderr.on('data', (d: Buffer) => { err += String(d); });
      const done = new Promise<number | null>((res) => c.on('close', (code: number | null) => res(code)));
      const t0 = Date.now();
      while (!fs.existsSync(path.join(b.flags, 'gen-started')) && Date.now() - t0 < 20000) await new Promise((r) => setTimeout(r, 50));
      c.kill(sig);
      const code = await done;
      expect(code, err).not.toBe(0);
      expect(err).toContain(`interrupted by ${sig}`);
      expect(err).toMatch(/the merge was aborted; the board is back at [0-9a-f]{9} with a clean status/); // round 1 fix out-code-review-p1#1: the abort line of the one fail() call reaches the person
      unchanged(b, before);
    }, 60000);
  }
  it('F23: a pre-commit that sleeps 3 s and passes folds (a slow hook is not a failure)', () => {
    const b = makeBoard(); closedLane(b);
    fs.writeFileSync(path.join(b.flags, 'sleep'), '');
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
  }, 60000);
});

describe('task-498 C4: liveLanes and the push check (RR-0762 D2 wide)', () => {
  type Live = { lanes: { lane: string; task: string; stage: string; branch: string }[]; errors: { lane: string }[] };
  const live = async (board: string) => (await import(SCRIPT) as { liveLanes: (b: string) => Live }).liveLanes(board);
  const card = (b: B, title: string) => { const t = mk(b.board, title, ['-d', 'Files: src/y.ts', '--type', 'build']); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', title); return t; };
  it('LV1: the stages building, output review, grounded and fold owed; a round-2 file newer than GROUNDER.md reads output review; BUILT with its tip in the board is not live; @lane-BL-Foo maps to wf2/foo', async () => {
    const b = makeBoard();
    const a1 = take(b, card(b, 'A'), 'a1'); work(a1, { 'src/a1.ts': '1\n' });
    const a2 = take(b, card(b, 'B'), 'a2'); work(a2, { 'src/a2.ts': '1\n', [`${LD('a2')}/TASK`]: `${a2.task}\n` }); write(a2.wt, `${LD('a2')}/out-code-review.txt`, 'x\n');
    const a3 = take(b, card(b, 'C'), 'a3'); work(a3, { 'src/a3.ts': '1\n', [`${LD('a3')}/TASK`]: `${a3.task}\n`, [`${LD('a3')}/out-code-review.txt`]: 'x\n' }); write(a3.wt, `${LD('a3')}/GROUNDER.md`, 'g\n');
    const a4 = take(b, card(b, 'D'), 'a4'); work(a4, { 'src/a4.ts': '1\n' }); close(a4);
    const a5 = take(b, card(b, 'E'), 'a5'); work(a5, { 'src/a5.ts': '1\n', [`${LD('a5')}/TASK`]: `${a5.task}\n` }); write(a5.wt, `${LD('a5')}/GROUNDER.md`, 'g\n');
    const later = new Date(Date.now() + 5000); write(a5.wt, `${LD('a5')}/out-code-review-r2.txt`, 'x\n'); fs.utimesSync(path.join(a5.wt, `${LD('a5')}/out-code-review-r2.txt`), later, later);
    const foo = take(b, card(b, 'F'), 'BL-Foo'); work(foo, { 'src/foo.ts': '1\n' });
    const done = take(b, card(b, 'G'), 'a6'); backlog(b.board, ['task', 'edit', done.task, '-s', 'BUILT']); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', 'g built');
    const r = await live(b.board);
    expect(r.errors).toEqual([]);
    const st = Object.fromEntries(r.lanes.map((x) => [x.lane, x.stage]));
    expect(st).toEqual({ a1: 'building', a2: 'output review', a3: 'grounded', a4: 'closed, fold owed', a5: 'output review', 'BL-Foo': 'building' });
    expect(r.lanes.find((x) => x.lane === 'BL-Foo')?.branch).toBe('wf2/foo');
  });
  const pc = (b: B, extra: string[] = [], env: Record<string, string> = {}) => run('node', [SCRIPT, '--push-check', '--board', b.board, ...extra], { env: { ...b.env, ...env } });
  it('PK1: a live lane with an unfolded scripts/ commit and a lane at stage building are named with their stage (exit 3); controls: a tip in the board, a records-only branch, a dead branch with no worktree', () => {
    const b = makeBoard();
    const p1 = take(b, card(b, 'A'), 'p1'); work(p1, { 'scripts/z.mjs': '1\n', [`${LD('p1')}/TASK`]: `${p1.task}\n`, [`${LD('p1')}/out-code-review.txt`]: 'x\n' });
    const p2 = take(b, card(b, 'B'), 'p2'); work(p2, { 'src/p2.ts': '1\n' });
    const r = pc(b);
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(new RegExp(`p1 ${p1.task} output review: 1 unfolded build commit\\(s\\), first path scripts/z\\.mjs$`, 'm')); // round 2 fix out-code-review-p3#3: the match ends with the path
    expect(r.stderr).toContain(`p2 ${p2.task} building: 1 unfolded build commit(s), first path src/p2.ts`);
    const c = makeBoard();
    take(c, card(c, 'A'), 'q1'); // tip in the board
    const q2 = take(c, card(c, 'B'), 'q2'); work(q2, { [`${LD('q2')}/REPORT.md`]: 'r\n', [`${LD('q2')}/TASK`]: `${q2.task}\n` }); // records only
    const q3 = take(c, card(c, 'C'), 'q3'); work(q3, { 'src/q3.ts': '1\n' }); G(c.board, 'worktree', 'remove', '--force', q3.wt); // dead branch
    const ok = pc(c);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    expect(ok.stdout).toContain('no lane blocks a push');
  });
  it('PK2: --push-check --force exits 2; an environment variable changes nothing; the source reads no environment override', () => {
    const b = makeBoard(); const p = take(b, card(b, 'A'), 'p1'); work(p, { 'src/a.ts': '1\n' });
    expect(pc(b, ['--force']).status).toBe(2);
    expect(pc(b, [], { BACKLOG_FOLD_FORCE: '1', PUSH_CHECK: '0', FORCE: '1' }).status).toBe(3);
    expect(fs.readFileSync(SCRIPT, 'utf8')).not.toMatch(/process\.env/);
  });
  it('PK3: a listed worktree whose branch ref is deleted exits 1 naming it', () => {
    const b = makeBoard(); const p = take(b, card(b, 'A'), 'p1'); work(p, { 'src/a.ts': '1\n' });
    G(b.board, 'update-ref', '-d', 'refs/heads/wf2/p1');
    const r = pc(b);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(r.stderr).toMatch(/cannot read lane p1 \(\S*wt-p1\): branch wf2\/p1 does not resolve; the push is not cleared/); // git lists the worktree by its real path
    expect(p.wt).toMatch(/wt-p1$/);
  });
});

// task-516 part C (RR-0842 "Q2 yes"; Spec 137 7.4): R5 refuses a fold only for a window lane whose covered paths the fold changes, a change to one of the four close-check keys of
// scripts/analysis/rule-lists.json, or a lane whose state cannot be read; no override flag, and --dry-run refuses what a live run refuses; the push check is unchanged
describe('task-516 part C: R5 narrowed to what a window lane covers', () => {
  const TABLE = 'scripts/analysis/rule-lists.json';
  const tableWith = (extra: Record<string, unknown>) => `${JSON.stringify({ ...extra, lists: { gen: { file: 'docs/gen.md', whole: true, generated_by: 'scripts/gen.mjs' } } }, null, 2)}\n`;
  const other = (b: B, files: string) => { const t2 = mk(b.board, 'Other card', ['-d', `Files: ${files}`, '--type', 'build']); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', 'other card'); return take(b, t2, 't2'); };
  const review = (l: L) => { write(l.wt, `${LD(l.name)}/TASK`, `${l.task}\n`); work(l, { 'src/y.ts': 'y\n' }); write(l.wt, `${LD(l.name)}/in-out-code-review-p1.txt`, 'input\n'); };
  const cardOf = (b: B, task: string) => `backlog/tasks/${fs.readdirSync(path.join(b.board, 'backlog/tasks')).find((n) => n.toLowerCase().startsWith(`${task} `))}`;
  // round 1 fix out-code-review-p1#5: win typed with the lane shape windowRefusal reads (type-only)
  type WinLane = { lane: string; task: string; stage: string; worktree: string; tip: string; cardFile: string; folder: string | null };
  type WR = (a: { board: string; head: string; T: string; win: WinLane[]; showAt: (rev: string, p: string) => string | null }) => string | null;
  const mod = async () => await import(SCRIPT) as { windowRefusal: WR; laneLaunchOf: (a: { board: string; lane: string; cardFile: string }) => string | null };
  const fw1 = () => { const b = makeBoard(); const l2 = other(b, 'src/y.ts'); const l1 = closedLane(b); review(l2); return { b, l1, l2 }; };
  const fw4 = () => { const b = makeBoard(); const l2 = other(b, 'src/y.ts'); const rel = cardOf(b, l2.task); const l1 = take(b, b.task, 't1'); work(l1, { 'src/x.ts': '2\n', [rel]: `${fs.readFileSync(path.join(b.board, rel), 'utf8')}\nedited by t1\n` }); close(l1); review(l2); return { b, l2, rel }; };
  it('FW1: a window lane whose Files line covers none of the fold\'s paths does not block it (two parents); the push check still names that lane (exit 3)', () => {
    const { b, l1, l2 } = fw1(); const T = headOf(l1.wt); const old = headOf(b.board);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(parents(b.board)).toEqual([old, T]);
    const p = run('node', [SCRIPT, '--push-check', '--board', b.board], { env: b.env });
    expect(p.status, p.stdout + p.stderr).toBe(3);
    expect(p.stderr).toContain(`t2 ${l2.task} output review`);
  });
  for (const key of ['base_ref', 'finished_statuses', 'protected_paths', 'exempt']) {
    it(`FW2: a fold that changes ${key} of the table is refused while a lane is in the window, naming the key`, () => {
      const b = makeBoard(); const l2 = other(b, 'src/y.ts'); closedLane(b, { files: { 'src/x.ts': '2\n', [TABLE]: tableWith({ [key]: ['changed'] }) } }); review(l2);
      const before = stateOf(b);
      refused(fold(b), new RegExp(`R5: this fold changes ${key} of scripts/analysis/rule-lists\\.json while lane\\(s\\) are in the review-to-close window: t2 ${l2.task} output review`));
      unchanged(b, before);
    });
  }
  it('FW2 control: a fold that changes only lists in the table is not refused by R5', () => {
    const b = makeBoard(); const l2 = other(b, 'src/y.ts');
    closedLane(b, { files: { 'src/x.ts': '2\n', [TABLE]: `${JSON.stringify({ lists: { gen: { file: 'docs/gen.md', whole: true, generated_by: 'scripts/gen.mjs' }, more: { file: 'docs/src.txt', whole: true } } }, null, 2)}\n` } }); review(l2);
    const r = fold(b);
    expect(r.stderr).not.toMatch(/R5: /);
    expect(r.status, r.stdout + r.stderr).toBe(0);
  });
  it('FW3: a window lane covering docs/gen.md is refused although the lane changes only src/x.ts, because the fold\'s writer rewrites docs/gen.md on every fold', () => {
    const b = makeBoard(); const l2 = other(b, 'docs/gen.md'); closedLane(b); review(l2);
    const before = stateOf(b);
    refused(fold(b), new RegExp(`R5: lane\\(s\\) in the review-to-close window whose covered paths this fold changes: t2 ${l2.task} output review \\(docs/reports/lanes/2026-12-04/t2\\): docs/gen\\.md \\(`));
    unchanged(b, before);
  });
  it('FW4: a fold whose diff edits the window lane\'s own card is refused naming the card path', () => {
    const { b, l2, rel } = fw4();
    const before = stateOf(b);
    const r = fold(b);
    refused(r, new RegExp(`R5: lane\\(s\\) in the review-to-close window whose covered paths this fold changes: t2 ${l2.task} output review`));
    expect(r.stderr).toContain(rel);
    unchanged(b, before);
  });
  it('FW5: a window lane whose branch deletes its card is refused as unreadable; a listed worktree with a deleted branch ref gives the liveLanes R5 line', () => {
    const b = makeBoard(); const l2 = other(b, 'src/y.ts'); const rel = cardOf(b, l2.task); closedLane(b); review(l2);
    G(l2.wt, 'rm', '-q', rel); { const e = G(l2.wt, 'commit', '-q', '-m', `drop card\n\nTask: ${l2.task}\n`); expect(e.status, e.stdout + e.stderr).toBe(0); }
    const before = stateOf(b);
    refused(fold(b), new RegExp(`R5: cannot read the covered paths of lane t2 ${l2.task} \\(\\S+\\): card unreadable at [0-9a-f]{9}; the fold cannot be proved to leave its window untouched \\(fail closed\\)`));
    unchanged(b, before);
    const c = makeBoard(); const m2 = other(c, 'src/y.ts'); closedLane(c); review(m2);
    G(c.board, 'update-ref', '-d', 'refs/heads/wf2/t2');
    refused(fold(c), /R5: cannot read lane t2 \(\S*wt-t2\): branch wf2\/t2 does not resolve; the window cannot be proved empty/);
  });
  it('FW5c: the fold changes the table and the board copy is not valid JSON: refused as unreadable', () => {
    const b = makeBoard(); write(b.board, TABLE, '{ not json\n'); G(b.board, 'commit', '-qam', 'board table broken');
    const l2 = other(b, 'src/y.ts'); closedLane(b, { files: { 'src/x.ts': '2\n', [TABLE]: tableWith({ base_ref: 'x' }) } }); review(l2);
    const before = stateOf(b);
    refused(fold(b), /R5: cannot read the fold's changed paths \(scripts\/analysis\/rule-lists\.json at head: .*\); the window cannot be proved untouched \(fail closed\)/);
    unchanged(b, before);
  });
  it('FW5d: the lane and the board edit the same key line of the table: refused with the conflict line, not the parse line', () => {
    const b = makeBoard(); const l2 = other(b, 'src/y.ts'); closedLane(b, { files: { 'src/x.ts': '2\n', [TABLE]: tableWith({ base_ref: 'lane' }) } }); review(l2);
    write(b.board, TABLE, tableWith({ base_ref: 'board' })); G(b.board, 'commit', '-qam', 'board table edit');
    const before = stateOf(b);
    const r = fold(b);
    refused(r, new RegExp(`R5: the fold conflicts in scripts/analysis/rule-lists\\.json while lane\\(s\\) are in the review-to-close window: t2 ${l2.task} output review`));
    expect(r.stderr).not.toMatch(/cannot read the fold's changed paths/);
    unchanged(b, before);
  });
  it('FW5e: windowRefusal on a folder that is not a repository, with a lane in the window, refuses as unreadable; with an empty window it returns null', async () => {
    const m = await mod();
    const win: WinLane[] = [{ lane: 't2', task: 'task-2', stage: 'output review', worktree: '/nowhere', tip: 'c'.repeat(40), cardFile: 'backlog/tasks/task-2 - x.md', folder: null }];
    expect(m.windowRefusal({ board: tmp('empty'), head: 'a'.repeat(40), T: 'b'.repeat(40), win, showAt: () => null })).toMatch(/^R5: cannot read the fold's changed paths/);
    expect(m.windowRefusal({ board: tmp('empty'), head: 'a'.repeat(40), T: 'b'.repeat(40), win: [], showAt: () => null })).toBeNull();
  });
  it('FW6: --dry-run refuses exactly what a live run refuses (FW4: exit 3 both, same stderr); on FW1 it exits 0 and writes nothing', () => {
    const { b } = fw4();
    const dr = fold(b, ['--dry-run']); const live = fold(b);
    expect(dr.status).toBe(3); expect(live.status).toBe(3); expect(dr.stderr).toBe(live.stderr);
    const c = fw1().b; const before = stateOf(c);
    const r = fold(c, ['--dry-run']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).toContain('dry run: nothing written');
    unchanged(c, before);
  });
  it('FW7: the launch commit R5 reads for a window lane equals launchCommitOf of the close check, run in the fixture board', async () => {
    const { b, l2 } = fw1(); const rel = cardOf(b, l2.task);
    const mine = (await mod()).laneLaunchOf({ board: b.board, lane: 't2', cardFile: rel });
    const clc = path.join(ROOT, 'scripts/hooks/check-lane-close.mjs');
    const r = run('node', ['--input-type=module', '-e', `import { launchCommitOf } from ${JSON.stringify(clc)}; process.stdout.write(String(launchCommitOf({ ref: 'refs/heads/wf2/board', laneAssign: '@lane-t2', file: ${JSON.stringify(rel)} })));`], { cwd: b.board });
    expect(r.status, r.stderr).toBe(0);
    expect(mine).toMatch(/^[0-9a-f]{40}$/);
    expect(mine).toBe(r.stdout.trim());
  });
  it('FW8: Spec 137 7.4 states the narrowed R5', () => {
    const spec = fs.readFileSync(path.join(ROOT, 'docs/specs/00-architecture/137_mcqueue.md'), 'utf8');
    const line = spec.split('\n').find((l) => l.startsWith('A lane is folded into the board with')) ?? '';
    for (const s of ['RR-0842', 'whose covered paths the fold changes', 'on disk in its worktree and on the board head', 'base_ref, finished_statuses, protected_paths or exempt', 'cannot be read']) expect(line).toContain(s);
  });
  it('FW9: a board commit after the lane tip that adds src/x.ts to the window lane\'s Files line makes the fold of a src/x.ts change refused naming that lane', () => {
    const { b, l2 } = fw1();
    { const e = backlog(b.board, ['task', 'edit', l2.task, '-d', 'Files: src/y.ts, src/x.ts']); expect(e.status, e.stdout + e.stderr).toBe(0); }
    G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', 'board widens t2');
    const before = stateOf(b);
    refused(fold(b), new RegExp(`R5: lane\\(s\\) in the review-to-close window whose covered paths this fold changes: t2 ${l2.task} output review \\(docs/reports/lanes/2026-12-04/t2\\): src/x\\.ts`));
    unchanged(b, before);
  });
  // round 1 fix out-code-review-p1#3 (grounder Marten-Rule-O516, MED; RR-0842 item 3, fail closed): an on-disk card that cannot be read refuses, live and dry run alike
  it('FW10: a window lane whose card cannot be read on disk refuses the fold as unreadable; --dry-run gives the same stderr', () => {
    const { b, l2 } = fw1(); const rel = cardOf(b, l2.task);
    fs.rmSync(path.join(l2.wt, rel));
    const before = stateOf(b);
    const dr = fold(b, ['--dry-run']); const live = fold(b);
    refused(live, new RegExp(`R5: cannot read the covered paths of lane t2 ${l2.task} \\(\\S+\\): card unreadable on disk \\(ENOENT\\); the fold cannot be proved to leave its window untouched \\(fail closed\\)`));
    expect(dr.status).toBe(3); expect(dr.stderr).toBe(live.stderr);
    unchanged(b, before);
  });
  // round 1 fix out-code-review-p1#1 (grounder Marten-Rule-O516, MED; RR-0842 item 1): the writer set is read from the head table and from the merged tree, so a lists row the lane adds counts its output
  it('FW12: the lane adds a lists row whose output docs/gen2.md a window lane covers, without touching docs/gen2.md: refused naming t2 and docs/gen2.md; --dry-run gives the same stderr', () => {
    const b = makeBoard(); const l2 = other(b, 'docs/gen2.md');
    closedLane(b, { files: { 'src/x.ts': '2\n', [TABLE]: `${JSON.stringify({ lists: { gen: { file: 'docs/gen.md', whole: true, generated_by: 'scripts/gen.mjs' }, gen2: { file: 'docs/gen2.md', whole: true, generated_by: 'scripts/gen.mjs' } } }, null, 2)}\n` } }); review(l2);
    const before = stateOf(b);
    const dr = fold(b, ['--dry-run']); const live = fold(b);
    refused(live, new RegExp(`R5: lane\\(s\\) in the review-to-close window whose covered paths this fold changes: t2 ${l2.task} output review \\(docs/reports/lanes/2026-12-04/t2\\): docs/gen2\\.md \\(`));
    expect(dr.status).toBe(3); expect(dr.stderr).toBe(live.stderr);
    unchanged(b, before);
  });
});

// task-527 (RR-0936 "yes to all  - if this will solve the proble"; plan PLAN-527-v4 section 1): each failure of 2026-12-08 is a test red before the fix and green after
const cardRelOf = (b: B, task: string) => `backlog/tasks/${fs.readdirSync(path.join(b.board, 'backlog/tasks')).find((n) => n.toLowerCase().startsWith(`${task} `))}`;
const statusLines = (b: B) => G(b.board, 'status', '--porcelain', '--untracked-files=all').stdout.split('\n').filter(Boolean).map((l) => l.replace(/"/g, '')).sort();
const handLines = (s: string) => s.split('\n').filter((l) => l.includes('by hand'));
describe('task-527 D1: the fold stages its own writers\' changes before it undoes its merge', () => {
  it('FQ-D1: the lane edits docs/src.txt and hand-edits docs/gen.md, a family check fails: exit 1, the board at its old head with a clean status and no MERGE_HEAD, no operator command', () => {
    const b = makeBoard({ report: true }); const l = take(b, b.task, 't1');
    work(l, { 'docs/src.txt': 'source lane\n', 'docs/gen.md': 'GEN a hand edit\n', [SCHEMA_MD]: 'REPORT lane\n' }); close(l);
    fs.writeFileSync(path.join(b.flags, 'check-fail-report-capture'), '');
    const before = stateOf(b);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(r.stderr).not.toContain('git merge --abort failed');
    expect(handLines(r.stderr)).toEqual([]);
    unchanged(b, before);
  }, 120000);
  it('FQ-D1b: a writer edits another card, makes a review file and edits a spec outside the generated set mid-run; a check fails: all three stay as they were made; on success none is in the fold commit', () => {
    const setup = () => {
      const b = makeBoard({ report: true });
      const other = mk(b.board, 'Other card', ['-d', 'Files: src/y.ts', '--type', 'build']); write(b.board, 'docs/spec.md', 'spec\n'); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', 'other card and spec');
      const l = take(b, b.task, 't1'); work(l, { 'src/x.ts': '2\n', [SCHEMA_MD]: 'REPORT lane\n' }); close(l);
      fs.writeFileSync(path.join(b.flags, 'gen-touch'), cardRelOf(b, other));
      return { b, card: cardRelOf(b, other) };
    };
    const { b, card } = setup();
    fs.writeFileSync(path.join(b.flags, 'check-fail-report-capture'), '');
    const head = headOf(b.board);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(headOf(b.board)).toBe(head);
    expect(fs.existsSync(path.join(b.board, '.git/MERGE_HEAD'))).toBe(false);
    expect(statusLines(b)).toEqual([` M ${card}`, ' M docs/spec.md', '?? docs/reports/reviews/task-9/seat.md'].sort());
    expect(fs.readFileSync(path.join(b.board, 'docs/reports/reviews/task-9/seat.md'), 'utf8')).toBe('seat\n');
    const s = setup();
    const ok = fold(s.b);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    const inCommit = G(s.b.board, 'diff', '--name-only', 'HEAD^1', 'HEAD').stdout.split('\n').filter(Boolean);
    for (const p of [s.card, 'docs/spec.md', 'docs/reports/reviews/task-9/seat.md']) expect(inCommit).not.toContain(p);
    expect(statusLines(s.b)).toEqual([` M ${s.card}`, ' M docs/spec.md', '?? docs/reports/reviews/task-9/seat.md'].sort());
  }, 120000);
  it('FQ-D1c: a writer rewrites a tracked generated path the merge did not touch, then fails: the status after is clean (acceptance 1)', () => {
    const b = makeBoard(); closedLane(b);
    fs.writeFileSync(path.join(b.flags, 'gen-fail'), '');
    const before = stateOf(b);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    unchanged(b, before);
  }, 60000);
  it('FQ-D1d: a person\'s edit on a merged path outside the generated set, then a failure: exit 1, the abort refused, MERGE_HEAD left, and the one hand line names the path', () => {
    const b = makeBoard(); closedLane(b);
    fs.writeFileSync(path.join(b.flags, 'gen-person'), '');
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(fs.existsSync(path.join(b.board, '.git/MERGE_HEAD'))).toBe(true);
    const hand = handLines(r.stderr);
    expect(hand.length).toBe(1);
    expect(hand[0]).toContain('src/x.ts');
  }, 60000);
});

// round 1 fold out-code-review-p1#5 (grounder Sonnet-Rule-OG527, LOW): a failed git add before the abort is said as that, not as a person's edit
describe('task-527 D1 round 1 fold: the staging failure is named', () => {
  it('FQ-D1e: a writer leaves .git/index.lock and fails: the stderr names git add, not a person\'s edit, and holds no hand step (exit 1)', () => {
    const b = makeBoard(); closedLane(b);
    fs.writeFileSync(path.join(b.flags, 'gen-lock'), '');
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(r.stderr).toMatch(/the generated paths could not be staged before the abort \(git add: /);
    expect(r.stderr).not.toContain("a person's edit");
    expect(handLines(r.stderr)).toEqual([]);
  }, 60000);
});

describe('task-527 D4: a cleanly merged landing sample keeps the fills the lane added', () => {
  const NEED = 'size.row.value#R+15';
  it('FQ-D4: the lane adds the fill and the board leaves the sample alone: exit 0 and the fill is at HEAD (task-522, 9cb835a0d)', () => {
    const b = makeBoard({ report: true }); const l = take(b, b.task, 't1');
    work(l, { 'src/x.ts': '2\n', 'scripts/surfaces/need.txt': `${NEED}\n`, [LANDING]: sampleOf({ illustrative: { common: { a: 'x', [NEED]: '1,200 sq ft' } } }) }); close(l);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stderr).not.toContain('cloned value left unfilled');
    expect(JSON.parse(G(b.board, 'show', `HEAD:${LANDING}`).stdout).illustrative.common[NEED]).toBe('1,200 sq ft');
    expect(stateOf(b).status).toBe('');
  }, 120000);
  it('FQ-D4b: the sample merges clean (the lane changes illustrative, the board response_fixture); the merged copy is kept and the writer\'s throw decides: exit 1 and the board backed out clean', () => {
    const b = makeBoard({ report: true }); const l = take(b, b.task, 't1');
    work(l, { 'src/x.ts': '2\n', [LANDING]: sampleOf({ illustrative: { common: { a: 'x', b: 'y' } } }) }); close(l);
    write(b.board, LANDING, sampleOf({ response_fixture: { r: 1, need: 'zz' } })); G(b.board, 'commit', '-qam', 'board needs zz');
    const before = stateOf(b);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(r.stderr).toContain('cloned value left unfilled');
    unchanged(b, before);
  }, 120000);
  it('FQ-D4c: a conflicted sample where only the lane changed an authored member takes the lane\'s copy', () => {
    const b = makeBoard({ report: true }); const l = take(b, b.task, 't1');
    work(l, { 'src/x.ts': '2\n', [LANDING]: J({ ...(JSON.parse(sampleOf({ illustrative: { common: { a: 'x', [NEED]: 'lane fill' } } })) as Obj), fingerprint: 'fp-lane' }) }); close(l);
    write(b.board, LANDING, J({ ...(JSON.parse(sampleOf()) as Obj), fingerprint: 'fp-board' })); G(b.board, 'commit', '-qam', 'board fingerprint');
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(G(b.board, 'show', `HEAD:${LANDING}`).stdout).toBe(sampleOf({ illustrative: { common: { a: 'x', [NEED]: 'lane fill' } } }));
  }, 120000);
});

describe('task-527 D2: conflicted generated files are resolved before any writer reads them', () => {
  it('FQ-D2: the task-188 shape (104 goldens, the decl json, the schema md and the landing sample, 107 conflicts) takes the board\'s copy, regenerates, and the writers exit 0', () => {
    const b = makeBoard({ report: true, many: true }); const l = take(b, b.task, 't1');
    const side = (who: string) => {
      const files: Record<string, string> = {};
      for (const g of goldensOf(true)) files[g.rel] = J({ ...(JSON.parse(goldenOf(g.s, g.t)) as Obj), rendered_tree: { [who]: 1 } });
      files[DECL] = JSON.stringify({ outputs: { markdown: SCHEMA_MD }, v: who }) + '\n';
      files[SCHEMA_MD] = `REPORT ${who}\n`;
      files[LANDING] = J({ ...(JSON.parse(sampleOf()) as Obj), rendered_tree: { [who]: 1 } });
      return files;
    };
    work(l, { 'src/x.ts': '2\n', ...side('lane') }); close(l);
    for (const [k, v] of Object.entries(side('board'))) write(b.board, k, v);
    G(b.board, 'commit', '-qam', 'board regenerates');
    const T = headOf(l.wt); const old = headOf(b.board);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).toContain("conflicted generated: 107 (board's copy 107, lane's copy 0)");
    expect(parents(b.board)).toEqual([old, T]);
    expect(G(b.board, 'grep', '-n', '-e', '^<<<<<<<', 'HEAD').stdout).toBe('');
    expect(G(b.board, 'show', `HEAD:${RG}/permitted.web.json`).stdout).toBe(goldenOf('permitted', 'web'));
    expect(stateOf(b).status).toBe('');
  }, 240000);
  it('FQ-D2b: a golden whose response_fixture both sides changed is refused in R9 (exit 3, nothing written), dry and live alike; a lane-only authored change takes the lane\'s copy', () => {
    const rel = `${RG}/permitted.web.json`;
    const b = makeBoard({ report: true }); const l = take(b, b.task, 't1');
    work(l, { 'src/x.ts': '2\n', [rel]: goldenOf('permitted', 'web', { response_fixture: { r: 'lane' } }) }); close(l);
    write(b.board, rel, goldenOf('permitted', 'web', { response_fixture: { r: 'board' } })); G(b.board, 'commit', '-qam', 'board golden');
    const before = stateOf(b);
    const dr = fold(b, ['--dry-run']); const live = fold(b);
    refused(live, new RegExp(`R9: .*${rel.replace(/\./g, '\\.')}`));
    expect(dr.status).toBe(3); expect(dr.stderr).toBe(live.stderr);
    expect(fs.existsSync(b.env.STUB_LOG!)).toBe(false);
    unchanged(b, before);
    const c = makeBoard({ report: true }); const m = take(c, c.task, 't1');
    work(m, { 'src/x.ts': '2\n', [rel]: J({ ...(JSON.parse(goldenOf('permitted', 'web', { response_fixture: { r: 'lane' } })) as Obj), fingerprint: 'fp-lane' }) }); close(m);
    write(c.board, rel, J({ ...(JSON.parse(goldenOf('permitted', 'web')) as Obj), fingerprint: 'fp-board' })); G(c.board, 'commit', '-qam', 'board fingerprint');
    const r = fold(c);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(G(c.board, 'show', `HEAD:${rel}`).stdout).toBe(goldenOf('permitted', 'web', { response_fixture: { r: 'lane' } }));
  }, 120000);
  type Res = (a: { path: string; gs: unknown; base: string | null; head: string | null; lane: string | null }) => { side?: string; refuse?: string };
  it('FQ-D2c: a props golden both sides changed in view takes the board\'s copy; one both changed in props is refused; a page golden both changed in rendered_tree takes the board\'s copy', async () => {
    const { resolveGenerated } = await import(SCRIPT) as { resolveGenerated: Res };
    const gs = { set: [], landing: 'L.json', family: [{ name: 'report-capture', outputs: [], dirs: ['R'] }, { name: 'report-page-capture', outputs: ['L.json'], dirs: ['P'] }] };
    const props = (o: Obj) => J({ harness: 'h', state: 'page_v21', target: 'mobile', view: { v: 0 }, props: { p: 0 }, ...o });
    expect(resolveGenerated({ path: 'P/props/page_v21.mobile.json', gs, base: props({}), head: props({ view: { v: 'board' } }), lane: props({ view: { v: 'lane' } }) })).toEqual({ side: 'board' });
    expect(resolveGenerated({ path: 'P/props/page_v21.mobile.json', gs, base: props({}), head: props({ props: { p: 'board' } }), lane: props({ props: { p: 'lane' } }) }).refuse).toMatch(/both/);
    expect(resolveGenerated({ path: 'P/v21.web.json', gs, base: goldenOf('v21', 'web'), head: J({ ...(JSON.parse(goldenOf('v21', 'web')) as Obj), rendered_tree: 'board' }), lane: J({ ...(JSON.parse(goldenOf('v21', 'web')) as Obj), rendered_tree: 'lane' }) })).toEqual({ side: 'board' });
    expect(resolveGenerated({ path: 'R/states.json', gs, base: '{"a":1}\n', head: '{"a":2}\n', lane: '{"a":3}\n' }).refuse).toMatch(/both/);
    expect(resolveGenerated({ path: 'docs/reference/report.md', gs, base: 'a\n', head: 'b\n', lane: 'c\n' })).toEqual({ side: 'board' });
  });
  it('FQ-D2d: a golden that conflicts only at the final merge (a pre-registration step first) folds in two merges with the golden regenerated', () => {
    const rel = `${RG}/permitted.web.json`;
    const b = makeBoard({ report: true }); const l = take(b, b.task, 't1');
    work(l, { 'scripts/analysis/bylaw-validation/coa-expected/prereg-MF-7-1.json': '{}\n' }, 'commit 0');
    work(l, { 'src/x.ts': '2\n', [rel]: J({ ...(JSON.parse(goldenOf('permitted', 'web')) as Obj), rendered_tree: 'lane' }) }); close(l);
    write(b.board, rel, J({ ...(JSON.parse(goldenOf('permitted', 'web')) as Obj), rendered_tree: 'board' })); G(b.board, 'commit', '-qam', 'board golden');
    const old = headOf(b.board);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(parents(b.board, 'HEAD~1')[0]).toBe(old);
    expect(G(b.board, 'show', `HEAD:${rel}`).stdout).toBe(goldenOf('permitted', 'web'));
    expect(stateOf(b).status).toBe('');
  }, 120000);
  // FQ-M: REBUILT_MEMBERS equals what each writer builds and does not copy from the old file, read from the capture sources (read, never changed)
  const topKeys = (body: string) => { const out: string[] = []; let depth = 0; let cur = ''; for (const ch of body) { if ('{[('.includes(ch)) depth++; if ('}])'.includes(ch)) depth--; if (ch === ',' && depth === 0) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out.map((s) => s.trim()).filter(Boolean).map((s) => { const m = /^(\.\.\.)?(\w+)\s*(?::\s*([\s\S]+))?$/.exec(s); return { key: m?.[1] ? `...${m[2]}` : m?.[2] ?? s, expr: m?.[3]?.trim() ?? m?.[2] ?? '' }; }); };
  const objAfter = (src: string, at: number) => { const i = src.indexOf('{', at); let d = 0; for (let k = i; k < src.length; k++) { if (src[k] === '{') d++; if (src[k] === '}') { d--; if (d === 0) return src.slice(i + 1, k); } } return ''; };
  const at = (src: string, anchor: string, from = 0) => { const i = src.indexOf(anchor, from); if (i < 0) throw new Error(`FQ-M: the anchor ${anchor} is not in the capture source`); return i; };
  const rebuiltOf = (src: string, from: number) => topKeys(objAfter(src, at(src, 'const next = {', from))).filter((e) => e.expr !== `g.${e.key}`).map((e) => e.key).sort();
  // round 1 fold out-code-review-p2#4 (grounder Sonnet-Rule-OG527, LOW): a renamed anchor fails FQ-M naming it, never reads another object
  it('FQ-M anchor: a source with no const next anchor throws naming it', () => {
    expect(() => rebuiltOf('const other = { a: 1, b: 2 };\n', 0)).toThrow(/const next = \{/);
  });
  it('FQ-M: REBUILT_MEMBERS equals the members each capture writer rebuilds (report, page, landing sample: rendered_tree and fingerprint; props: every written key except props)', async () => {
    const { REBUILT_MEMBERS } = await import(SCRIPT) as { REBUILT_MEMBERS: Record<string, string[]> };
    const rc = fs.readFileSync(path.join(ROOT, 'scripts/surfaces/report-capture.ts'), 'utf8');
    const pc = fs.readFileSync(path.join(ROOT, 'scripts/surfaces/report-page-capture.ts'), 'utf8');
    expect(rebuiltOf(rc, 0)).toEqual([...REBUILT_MEMBERS.golden!].sort());
    expect(rebuiltOf(pc, at(pc, 'export const capturePages'))).toEqual([...REBUILT_MEMBERS.golden!].sort());
    expect(rebuiltOf(pc, at(pc, 'export const captureLandingSample'))).toEqual([...REBUILT_MEMBERS.landing!].sort());
    const head = topKeys(objAfter(pc, at(pc, 'const head = {', at(pc, 'export const captureMobileViews')))).map((e) => e.key);
    const views = pc.slice(at(pc, 'export const captureMobileViews'));
    const written = new Set<string>();
    for (const m of views.matchAll(/JSON\.stringify\(\{/g)) for (const e of topKeys(objAfter(views, m.index!))) for (const k of e.key === '...head' ? head : [e.key]) written.add(k);
    expect(written.has('props')).toBe(true);
    expect([...written].filter((k) => k !== 'props').sort()).toEqual([...REBUILT_MEMBERS.props!].sort());
  });
});

describe('task-527 D3: a leading board merge is walked past to the pre-registration steps', () => {
  const P = (id: string) => `scripts/analysis/bylaw-validation/coa-expected/prereg-${id}-1.json`;
  // the lane's first commit merges a later board commit (git merge, a clean merge), then two pre-registration commits with the card, then the work and the close
  const leadingMerge = (b: B) => {
    const l = take(b, b.task, 't1');
    write(b.board, 'docs/later.txt', 'later\n'); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', 'a later board commit');
    { const e = G(l.wt, 'merge', '-q', '--no-ff', '-m', `Merge wf2/board into wf2/t1\n\nTask: ${l.task}\n`, 'wf2/board'); expect(e.status, e.stdout + e.stderr).toBe(0); }
    return l;
  };
  const card = (l: L, note: string) => { const e = backlog(l.wt, ['task', 'edit', l.task, '--append-notes', note]); expect(e.status, e.stdout + e.stderr).toBe(0); };
  it('FQ-D3: three merges, parents [old, c0], [s1, c1], [s2, T], exit 0, through a gate that refuses a non-pre-registration path while HEAD holds none (task-188 at 0a045bb4d, 13fcaa2b3, be89b3751)', () => {
    const b = makeBoard(); const l = leadingMerge(b);
    card(l, 'prereg one'); const c0 = work(l, { [P('MF-7')]: '{}\n', 'docs/reports/panels/MF-7.json': '{}\n' }, 'commit 0');
    card(l, 'prereg two'); const c1 = work(l, { [P('MB-8')]: '{}\n' }, 'commit 1');
    work(l, { 'src/x.ts': '2\n' }); close(l);
    fs.writeFileSync(path.join(b.flags, 'prereg-gate'), '');
    const T = headOf(l.wt); const old = headOf(b.board);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const s1 = G(b.board, 'rev-parse', 'HEAD~2').stdout.trim(); const s2 = G(b.board, 'rev-parse', 'HEAD~1').stdout.trim();
    expect(parents(b.board, s1)).toEqual([old, c0]); expect(parents(b.board, s2)).toEqual([s1, c1]); expect(parents(b.board)).toEqual([s2, T]);
    expect(stateOf(b).status).toBe('');
  }, 120000);
  it('FQ-D3b: a leading merge carrying a hand change, a leading merge of a branch not in the board, and a leading octopus merge each stop the walk (one merge planned)', () => {
    const plan = (b: B) => { const r = fold(b, ['--dry-run']); expect(r.status, r.stdout + r.stderr).toBe(0); return /in (\d+) merge\(s\)/.exec(r.stdout)?.[1]; };
    const finish = (l: L) => { work(l, { [P('MF-7')]: '{}\n' }, 'commit 0'); work(l, { 'src/x.ts': '2\n' }); close(l); };
    // control: the clean leading merge is walked past
    const a = makeBoard(); finish(leadingMerge(a)); expect(plan(a)).toBe('2');
    // a hand change inside the merge
    const b = makeBoard(); const l = take(b, b.task, 't1');
    write(b.board, 'docs/later.txt', 'later\n'); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', 'later');
    G(l.wt, 'merge', '-q', '--no-ff', '--no-commit', 'wf2/board'); write(l.wt, 'src/hand.ts', 'hand\n'); G(l.wt, 'add', '-A'); { const e = G(l.wt, 'commit', '-q', '-m', `Merge with a hand change\n\nTask: ${l.task}\n`); expect(e.status, e.stdout + e.stderr).toBe(0); }
    finish(l); expect(plan(b)).toBe('1');
    // a branch not in the board
    const c = makeBoard(); const m = take(c, c.task, 't1');
    G(m.wt, 'branch', 'side'); G(m.wt, 'worktree', 'add', '-q', path.join(c.base, 'side'), 'side'); write(path.join(c.base, 'side'), 'docs/side.txt', 'side\n'); G(path.join(c.base, 'side'), 'add', '-A'); G(path.join(c.base, 'side'), 'commit', '-q', '-m', `side\n\nTask: ${m.task}\n`);
    { const e = G(m.wt, 'merge', '-q', '--no-ff', '-m', `Merge side\n\nTask: ${m.task}\n`, 'side'); expect(e.status, e.stdout + e.stderr).toBe(0); }
    finish(m); expect(plan(c)).toBe('1');
    // an octopus merge (three parents) whose tree equals the clean merge of the first two
    const d = makeBoard(); const n = take(d, d.task, 't1');
    for (const k of ['b0', 'b1']) { write(d.board, `docs/${k}.txt`, `${k}\n`); G(d.board, 'add', '-A'); G(d.board, 'commit', '-q', '-m', k); }
    const b1 = headOf(d.board); const b0 = G(d.board, 'rev-parse', 'HEAD~1').stdout.trim();
    const oc = G(n.wt, 'commit-tree', `${b1}^{tree}`, '-p', 'HEAD', '-p', b1, '-p', b0, '-m', `octopus\n\nTask: ${n.task}\n`).stdout.trim();
    { const e = G(n.wt, 'merge', '-q', '--ff-only', oc); expect(e.status, e.stdout + e.stderr).toBe(0); }
    finish(n); expect(plan(d)).toBe('1');
  }, 120000);
});

describe('task-527 section 0: the cited lines of backlog-fold.mjs stay where Spec 137 7.4 and the brief cite them', () => {
  it('FQ-L: line 292 is the git merge --no-ff --no-commit call and lines 208 to 212 collect the McBylaws-Task and McFrontend-Task trailers', () => {
    const lines = fs.readFileSync(SCRIPT, 'utf8').split('\n');
    expect(lines[291]).toContain("run(['git', 'merge', '--no-ff', '--no-commit', step.sha])");
    expect(lines[207]).toMatch(/^\s*\/\/ R7: the McBylaws-Task and McFrontend-Task trailers/);
    expect(lines.slice(207, 212).join('\n')).toContain("ids('McBylaws-Task')");
    expect(lines[211]).toContain('R7: the lane commits name');
  });
});

// task-527 section 2: --next folds each closed lane in turn, takes the run lock, writes its full output to a dated file and one summary line per run; it never pushes and never writes queue rows
describe('task-527 section 2: --next, the run lock and the output', () => {
  const next = (b: B, extra: string[] = []) => run('node', [SCRIPT, '--next', '--board', b.board, ...extra], { env: b.env });
  const folds = (b: B) => path.join(b.base, 'Buildo-scratch/folds');
  const summary = (b: B) => { const p = path.join(folds(b), 'fold-next.log'); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8').split('\n').filter(Boolean) : []; };
  const dated = (b: B) => { const out: string[] = []; if (!fs.existsSync(folds(b))) return out; for (const d of fs.readdirSync(folds(b)).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x))) for (const f of fs.readdirSync(path.join(folds(b), d))) out.push(fs.readFileSync(path.join(folds(b), d, f), 'utf8')); return out; };
  const card = (b: B, title: string) => { const t = mk(b.board, title, ['-d', 'Files: src/y.ts', '--type', 'build']); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', title); return t; };
  // a close with a set committer time, so the order oldest close first is testable
  const closeAt = (l: L, when: string) => {
    write(l.wt, `${LD(l.name)}/TASK`, `${l.task}\n`); write(l.wt, `${LD(l.name)}/GROUNDER.md`, `Grounder: Oak\nLane: ${l.name}\n`);
    { const e = backlog(l.wt, ['task', 'edit', l.task, '-s', 'BUILT']); expect(e.status, e.stdout + e.stderr).toBe(0); }
    G(l.wt, 'add', '-A'); { const e = run('git', ['-c', 'commit.gpgsign=false', 'commit', '-q', '-m', `close\n\nTask: ${l.task}\n`], { cwd: l.wt, env: { ...ID, GIT_COMMITTER_DATE: when } }); expect(e.status, e.stdout + e.stderr).toBe(0); }
  };
  const twoClosed = (b: B) => {
    const n1 = take(b, card(b, 'A'), 'n1'); const n2 = take(b, card(b, 'B'), 'n2');
    work(n1, { 'src/n1.ts': '1\n' }); work(n2, { 'src/n2.ts': '1\n' });
    closeAt(n2, '2026-12-08T09:00:00'); closeAt(n1, '2026-12-08T10:00:00');
    return { n1, n2 };
  };
  it('FQ-N1: two closed lanes fold in the order of their close commits, oldest first, each a merge of the board and its tip; the owed station and queue lines are printed and no queue file changes', () => {
    const b = makeBoard(); const { n1, n2 } = twoClosed(b); const old = headOf(b.board);
    const r = next(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const first = G(b.board, 'rev-parse', 'HEAD~1').stdout.trim();
    expect(parents(b.board, first)).toEqual([old, headOf(n2.wt)]);
    expect(parents(b.board)).toEqual([first, headOf(n1.wt)]);
    expect(r.stdout).toContain(`station owed on ${headOf(b.board)}`);
    expect(r.stdout).toContain('no queue row owed');
    expect(stateOf(b).status).toBe('');
    expect(summary(b).at(-1)).toMatch(/ exit 0 landed 2/);
    expect(fs.existsSync(path.join(b.board, '.git/backlog-fold.lock'))).toBe(false);
  }, 120000);
  it('FQ-N2: a lane refused at R5 is skipped and logged, exit 0; when the window lane leaves the window the next run folds it', () => {
    const b = makeBoard();
    const w = take(b, card(b, 'W'), 'w1'); write(w.wt, `${LD('w1')}/TASK`, `${w.task}\n`); work(w, { 'src/w.ts': 'w\n' });
    { const e = backlog(b.board, ['task', 'edit', w.task, '-d', 'Files: src/y.ts, src/x.ts']); expect(e.status).toBe(0); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', 'w covers x'); }
    closedLane(b); write(w.wt, `${LD('w1')}/in-out-code-review-p1.txt`, 'input\n');
    const old = headOf(b.board);
    const r = next(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stderr).toMatch(/t1 skipped: R5: /);
    expect(headOf(b.board)).toBe(old);
    expect(summary(b).at(-1)).toMatch(/exit 0 landed 0; refused: t1: R5: /);
    fs.rmSync(path.join(w.wt, `${LD('w1')}/in-out-code-review-p1.txt`));
    const s = next(b);
    expect(s.status, s.stdout + s.stderr).toBe(0);
    expect(summary(b).at(-1)).toMatch(/ exit 0 landed 1/);
  }, 120000);
  it('FQ-N3: a MERGE_HEAD on the board means no start: exit 3, nothing merged, the reason and its age in the summary line', () => {
    const b = makeBoard(); closedLane(b); const old = headOf(b.board);
    fs.writeFileSync(path.join(b.board, '.git/MERGE_HEAD'), `${old}\n`);
    const r = next(b);
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(headOf(b.board)).toBe(old);
    expect(summary(b).at(-1)).toMatch(/exit 3 landed 0; refused: N3: .*MERGE_HEAD exists \(\d+ s old\)/);
  }, 60000);
  it('FQ-N3b: board-ff.zsh on a board holding a MERGE_HEAD with its remote ahead changes neither HEAD, the index nor MERGE_HEAD', () => {
    const b = makeBoard(); const l = closedLane(b);
    const remote = path.join(b.base, 'remote.git'); G(b.base, 'clone', '-q', '--bare', b.board, remote);
    const ahead = G(remote, 'commit-tree', 'HEAD^{tree}', '-p', 'HEAD', '-m', 'ahead').stdout.trim(); G(remote, 'update-ref', 'refs/heads/wf1/mb-rulings', ahead);
    G(b.board, 'remote', 'add', 'origin', remote);
    { const e = G(b.board, 'merge', '--no-ff', '--no-commit', l.branch); expect(e.status, e.stdout + e.stderr).toBe(0); }
    const before = { head: headOf(b.board), index: G(b.board, 'diff', '--cached', '--name-only').stdout, mh: fs.readFileSync(path.join(b.board, '.git/MERGE_HEAD'), 'utf8') };
    const r = run('zsh', ['-f', path.join(ROOT, 'scripts/board/board-ff.zsh')], { env: { ...b.env, BOARD_ROOT: b.board, BOARD_STATUS_FILE: path.join(b.base, 'ff-status.txt') } });
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect({ head: headOf(b.board), index: G(b.board, 'diff', '--cached', '--name-only').stdout, mh: fs.readFileSync(path.join(b.board, '.git/MERGE_HEAD'), 'utf8') }).toEqual(before);
    expect(G(b.board, 'rev-parse', 'origin/wf1/mb-rulings').stdout.trim()).toBe(ahead);
  }, 60000);
  const pidStart = (pid: number) => run('ps', ['-o', 'lstart=', '-p', String(pid)]).stdout.trim();
  it('FQ-N4: a held run lock (a live pid with its own start time) stops a second fold: exit 3 naming the pid and the age, for --next and --lane alike', () => {
    const b = makeBoard(); closedLane(b); const old = headOf(b.board);
    const lock = path.join(b.board, '.git/backlog-fold.lock'); fs.writeFileSync(lock, `${process.pid} ${pidStart(process.pid)}\n`);
    const r = next(b);
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(summary(b).at(-1)).toMatch(new RegExp(`refused: N4: the run lock .* is held by pid ${process.pid} \\(\\d+ s old\\)`));
    const f = fold(b);
    expect(f.status, f.stdout + f.stderr).toBe(3);
    expect(f.stderr).toMatch(/N4: the run lock .* is held by pid/);
    expect(headOf(b.board)).toBe(old); expect(fs.existsSync(lock)).toBe(true);
  }, 60000);
  it('FQ-N4b: an empty lock past the age, an unparseable lock past the age, and a live pid with a different start time are each taken over; a fresh empty lock is held', () => {
    const b = makeBoard(); const lock = path.join(b.board, '.git/backlog-fold.lock');
    const old = new Date(Date.now() - 5 * 60 * 1000);
    for (const text of ['', 'garbage\n', `${process.pid} Mon Jan  1 00:00:00 2001\n`]) {
      fs.writeFileSync(lock, text); if (!text.startsWith(String(process.pid))) fs.utimesSync(lock, old, old);
      const r = next(b);
      expect(r.status, `${JSON.stringify(text)}: ${r.stdout}${r.stderr}`).toBe(0);
      expect(fs.existsSync(lock)).toBe(false);
    }
    fs.writeFileSync(lock, '');
    expect(next(b).status).toBe(3);
  }, 60000);
  // round 1 fold out-code-review-p1#2 (grounder Sonnet-Rule-OG527, MED): a pid with no start time is held while that pid is alive
  it('FQ-N4c: a lock holding only a live pid, 5 minutes old, is held (exit 3 naming the pid, the lock stays); one holding only a dead pid is taken over', () => {
    const b = makeBoard(); const lock = path.join(b.board, '.git/backlog-fold.lock');
    const old = new Date(Date.now() - 5 * 60 * 1000);
    fs.writeFileSync(lock, `${process.pid}\n`); fs.utimesSync(lock, old, old);
    const r = next(b);
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(new RegExp(`N4: the run lock .* is held by pid ${process.pid}`));
    expect(fs.existsSync(lock)).toBe(true);
    const dead = run('node', ['-e', 'process.stdout.write(String(process.pid))']).stdout.trim();
    fs.writeFileSync(lock, `${dead}\n`); fs.utimesSync(lock, old, old);
    const s = next(b);
    expect(s.status, s.stdout + s.stderr).toBe(0);
    expect(fs.existsSync(lock)).toBe(false);
  }, 60000);
  it('FQ-N5: a failed fold writes its marker once, backs out clean and stops (exit 1, the second lane untouched); the failed lane is skipped until its tip changes', () => {
    const b = makeBoard(); const { n1, n2 } = twoClosed(b); const old = headOf(b.board);
    fs.writeFileSync(path.join(b.flags, 'refuse'), '');
    const r = next(b);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(stateOf(b).head).toBe(old); expect(stateOf(b).merge).toBe(false); expect(stateOf(b).status).toBe('');
    const marker = path.join(folds(b), 'failed', `n2-${headOf(n2.wt).slice(0, 9)}.txt`);
    expect(fs.existsSync(marker)).toBe(true);
    expect(fs.readFileSync(marker, 'utf8')).toContain('HOOK: refused by the fixture pre-commit');
    fs.rmSync(path.join(b.flags, 'refuse'));
    const s = next(b);
    expect(s.status, s.stdout + s.stderr).toBe(0);
    expect(s.stdout).toMatch(/n2 skipped: it failed at its tip/);
    expect(parents(b.board)).toEqual([old, headOf(n1.wt)]);
  }, 120000);
  const SUITE = (b: B) => path.join(b.base, 'Buildo-scratch/SUITE.lock');
  it('FQ-N6: a station suite lock naming the board stops the start (exit 3, N6 after the fold\'s own prefix); one naming another worktree does not', () => {
    const b = makeBoard(); closedLane(b); const old = headOf(b.board);
    fs.mkdirSync(path.dirname(SUITE(b)), { recursive: true }); fs.writeFileSync(SUITE(b), `owner push-station suite abc1234 ${b.board} 2026-12-08T10:00:00\n`);
    const r = next(b);
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(/^backlog-fold: refused: N6: a station run is in progress/m);
    expect(headOf(b.board)).toBe(old);
    fs.writeFileSync(SUITE(b), `owner push-station suite abc1234 ${path.join(b.base, 'elsewhere')} 2026-12-08T10:00:00\n`);
    expect(next(b).status).toBe(0);
  }, 120000);
  it('FQ-N6b: an unreadable station lock and one not in the push station\'s form are refusals, not "no lock"', () => {
    const b = makeBoard(); closedLane(b);
    fs.mkdirSync(SUITE(b), { recursive: true });
    const r = next(b); expect(r.status).toBe(3); expect(r.stderr).toMatch(/N6: the station lock .* cannot be read/);
    fs.rmSync(SUITE(b), { recursive: true }); fs.writeFileSync(SUITE(b), 'someone else\n');
    const s = next(b); expect(s.status).toBe(3); expect(s.stderr).toMatch(/N6: the station lock .* is not in the form/);
  }, 60000);
  it('FQ-N7: the launchd job runs --next every 1200 s with node@24, not at load, with PATH holding node@24/bin and /opt/homebrew/bin', () => {
    const t = fs.readFileSync(path.join(ROOT, 'scripts/board/launchd/com.maxbld.board-fold.plist'), 'utf8');
    expect(t).toContain('<key>ProgramArguments</key><array><string>/opt/homebrew/opt/node@24/bin/node</string><string>/Users/brettpreston_macmini/Buildo-wt-board/scripts/analysis/backlog-fold.mjs</string><string>--next</string></array>');
    expect(t).toContain('<key>StartInterval</key><integer>1200</integer>');
    expect(t).toContain('<key>RunAtLoad</key><false/>');
    const env = /<key>EnvironmentVariables<\/key><dict><key>PATH<\/key><string>([^<]+)<\/string><\/dict>/.exec(t)?.[1] ?? '';
    expect(env.split(':')).toEqual(expect.arrayContaining(['/opt/homebrew/opt/node@24/bin', '/opt/homebrew/bin']));
  });
  it('FQ-N8: the operator\'s STOP file means no start (exit 3, N8 with its age in the summary line)', () => {
    const b = makeBoard(); closedLane(b); const old = headOf(b.board);
    write(b.board, '.board/STOP', '');
    const r = next(b);
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(headOf(b.board)).toBe(old);
    expect(summary(b).at(-1)).toMatch(/refused: N8: the operator's hold file .*STOP exists \(\d+ s old\)/);
  }, 60000);
  it('FQ-N9: --next --dry-run prints the plan and writes nothing (no output file, no summary line, no lock)', () => {
    const b = makeBoard(); closedLane(b); const before = stateOf(b);
    const r = next(b, ['--dry-run']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).toContain('dry run: nothing written');
    expect(fs.existsSync(folds(b))).toBe(false);
    unchanged(b, before);
    expect(next(b, ['--lane', 't1']).status).toBe(2);
  }, 60000);
  it('FQ-N10: a modified docs/reports/reviews file at start gives exit 3 with R2 named in the summary line', () => {
    const b = makeBoard(); write(b.board, 'docs/reports/reviews/task-9/seat.md', 'seat\n'); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', 'a review file');
    closedLane(b); write(b.board, 'docs/reports/reviews/task-9/seat.md', 'edited\n');
    const r = next(b);
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(summary(b).at(-1)).toMatch(/exit 3 landed 0; refused: R2: .*docs\/reports\/reviews\/task-9\/seat\.md/);
  }, 60000);
  it('FQ-N11: a child that runs past its bound is ended (TIMEOUT), the merge backed out, the marker written and the lock released (exit 1)', async () => {
    const b = makeBoard(); const l = closedLane(b); const before = stateOf(b);
    fs.writeFileSync(path.join(b.flags, 'gen-new'), '');
    const m = await import(SCRIPT) as { foldNext: (a: { board: string; childMaxMs: { child: number; commit: number } }) => Promise<number> };
    const keep = { HOME: process.env.HOME, FLAGS: process.env.FLAGS, STUB_LOG: process.env.STUB_LOG };
    Object.assign(process.env, { HOME: b.base, FLAGS: b.flags, STUB_LOG: b.env.STUB_LOG });
    let code: number;
    try { code = await m.foldNext({ board: b.board, childMaxMs: { child: 1000, commit: 60000 } }); } finally { for (const [k, v] of Object.entries(keep)) { if (v === undefined) delete process.env[k]; else process.env[k] = v; } }
    expect(code).toBe(1);
    unchanged(b, before);
    expect(fs.existsSync(path.join(b.base, 'Buildo-scratch/folds/failed', `t1-${headOf(l.wt).slice(0, 9)}.txt`))).toBe(true);
    expect(fs.existsSync(path.join(b.board, '.git/backlog-fold.lock'))).toBe(false);
  }, 60000);
  it('FQ-O: the dated output file holds every child\'s argv, exit code and full output (a failing check\'s text included); a --lane live run writes the same file', () => {
    const b = makeBoard({ report: true }); const l = take(b, b.task, 't1'); work(l, { 'src/x.ts': '2\n', [SCHEMA_MD]: 'REPORT lane\n' }); close(l);
    fs.writeFileSync(path.join(b.flags, 'check-fail-report-capture'), '');
    const r = next(b);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    const text = dated(b).join('\n');
    expect(text).toContain('$ npx tsx scripts/surfaces/report-capture.ts --check\nexit 1\n');
    expect(text).toContain('report-capture: check FAIL');
    expect(text).toContain('$ node scripts/surfaces/_schema/seed-report-v2.mjs --write\nexit 0');
    const c = makeBoard(); closedLane(c);
    expect(fold(c).status).toBe(0);
    expect(dated(c).join('\n')).toContain('$ git commit -F -\nexit 0');
  }, 120000);
  // round 1 fold out-code-review-p1#4 (grounder Sonnet-Rule-OG527, MED): a throw after the merge began backs out like any failure, and its output is kept.
  // The injection: the lane adds a directory at the path of the seed writer, so the step's own read of the generated set (generatedSet over the merged work tree) throws EISDIR after
  // git merge --no-commit began; the grounder's getter trick was not used (a getter read in boundChild runs after the child is spawned, so the child would outlive the back-out)
  const throwingLane = (b: B) => closedLane(b, { files: { 'src/x.ts': '2\n', 'scripts/surfaces/_schema/seed-report-v2.mjs/x.txt': 'a directory where a file is read\n' }, trailers: 'Spec-diff: N-A a fixture directory with no behaviour\n' });
  it('FQ-O3: a throw after the merge began, under --next and under --lane: exit 1, no MERGE_HEAD, HEAD at the old head, a clean status, the dated file holds the git merge argv and its exit code, and the failure names the throw', () => {
    const b = makeBoard(); const l = throwingLane(b); const before = stateOf(b);
    const r = next(b);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    unchanged(b, before);
    expect(dated(b).join('\n')).toContain(`$ git merge --no-ff --no-commit ${headOf(l.wt)}\nexit 0`);
    expect(summary(b).at(-1)).toMatch(/exit 1 landed 0; refused: t1: backlog-fold: FAILED at step 1 \([0-9a-f]{9}\): threw: .*EISDIR/);
    const c = makeBoard(); const m = throwingLane(c); const before2 = stateOf(c);
    const s = fold(c);
    expect(s.status, s.stdout + s.stderr).toBe(1);
    unchanged(c, before2);
    expect(s.stderr).toMatch(/FAILED at step 1 \([0-9a-f]{9}\): threw: .*EISDIR/);
    expect(dated(c).join('\n')).toContain(`$ git merge --no-ff --no-commit ${headOf(m.wt)}\nexit 0`);
  }, 120000);
  it('FQ-O2: a run where every candidate is refused (R6 for each) writes the dated file and names each reason in the summary line', () => {
    const b = makeBoard(); const n1 = take(b, card(b, 'A'), 'n1'); const n2 = take(b, card(b, 'B'), 'n2');
    work(n1, { 'src/n1.ts': '1\n' }); work(n2, { 'src/n2.ts': '1\n' }); close(n1); close(n2);
    for (const t of [n1.task, n2.task]) backlog(b.board, ['task', 'edit', t, '--append-notes', 'a board note']);
    G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', 'board notes');
    const r = next(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(dated(b).length).toBe(1);
    const line = summary(b).at(-1) ?? '';
    expect(line).toMatch(/landed 0; refused: n\d: R6: .* \| n\d: R6: /);
  }, 120000);
});


// task-528 C (grounder Sonnet-Rule-F519; PLAN-528-v3 section 1): a lane whose leading pre-registration step already landed has two merge bases with the board (the board commit it merged and
// its own commit 0); the fold reads the base on the lane's first-parent chain for R6, R9, the generated-file resolution and the walk, and R8 keeps the plain base
describe('task-528 C: the fold base for a lane whose leading pre-registration step landed', () => {
  const P = (id: string) => `scripts/analysis/bylaw-validation/coa-expected/prereg-${id}-1.json`;
  const card = (cwd: string, task: string, note: string) => { const e = backlog(cwd, ['task', 'edit', task, '--append-notes', note]); expect(e.status, e.stdout + e.stderr).toBe(0); };
  // later: the commit is dated an hour ahead, so git merge-base (one base) prints it, as it printed the board commit d7895f848 (14:35) over commit 0 36847260e (12:36) for task-519
  const commitBoard = (b: B, files: Record<string, string>, msg: string, later = false) => { for (const [k, v] of Object.entries(files)) write(b.board, k, v); G(b.board, 'add', '-A'); const when = `${Math.floor(Date.now() / 1000) + 3600} +0000`; const e = run('git', ['-c', 'commit.gpgsign=false', 'commit', '-q', '-m', msg], { cwd: b.board, env: { ...ID, ...(later ? { GIT_COMMITTER_DATE: when, GIT_AUTHOR_DATE: when } : {}) } }); expect(e.status, e.stdout + e.stderr).toBe(0); return headOf(b.board); };
  const preCalls = (b: B) => (fs.existsSync(path.join(b.flags, 'calls')) ? fs.readFileSync(path.join(b.flags, 'calls'), 'utf8') : '').split('\n').filter((x) => x === 'pre').length;
  // the task-519 shape: c0 is a pre-registration alone with the card; the board adds B1; the lane merges B1, works and closes
  const shape = (b: B, workFiles: Record<string, string> = { 'src/x.ts': '2\n' }, trailers = '') => {
    const l = take(b, b.task, 't1');
    card(l.wt, l.task, 'prereg one'); const c0 = work(l, { [P('MF-7')]: '{}\n' }, 'commit 0');
    const B1 = commitBoard(b, { 'docs/later.txt': 'later\n' }, 'a later board commit', true);
    { const e = G(l.wt, 'merge', '-q', '--no-ff', '-m', `Merge wf2/board into wf2/t1\n\nTask: ${l.task}\n`, 'wf2/board'); expect(e.status, e.stdout + e.stderr).toBe(0); }
    work(l, workFiles, 'work', trailers); close(l);
    return { l, c0, B1, T: headOf(l.wt) };
  };
  // run 1 lands step 1 and the fixture pre-commit refuses step 2
  const landStep1 = (b: B, c0: string) => {
    fs.writeFileSync(path.join(b.flags, 'refuse-at'), String(preCalls(b) + 2));
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    fs.rmSync(path.join(b.flags, 'refuse-at'));
    const s1 = headOf(b.board);
    expect(parents(b.board, s1)[1]).toBe(c0);
    expect(stateOf(b).status).toBe('');
    return s1;
  };
  const handLand = (b: B, sha: string, task: string) => { const e = G(b.board, 'merge', '-q', '--no-ff', '-m', `Merge ${sha.slice(0, 9)} by hand\n\nTask: ${task}\n`, sha); expect(e.status, e.stdout + e.stderr).toBe(0); return headOf(b.board); };
  it('FQ-C1: run 2 after a landed step 1 folds the rest in one merge, parents [s1, T] (today: R6, edited on the board after the branch point)', () => {
    const b = makeBoard(); const { c0, T } = shape(b);
    const s1 = landStep1(b, c0);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).toMatch(/in 1 merge\(s\)/);
    expect(parents(b.board)).toEqual([s1, T]);
    expect(stateOf(b).status).toBe(''); expect(stateOf(b).merge).toBe(false);
  }, 120000);
  it('FQ-C1 (generated): after step 1 the board and the lane both changed docs/gen.md: the plan takes the board\'s copy as mergeRefusal names it, and the fold lands it regenerated', () => {
    const b = makeBoard(); const { c0, T } = shape(b, { 'src/x.ts': '2\n', 'docs/gen.md': 'lane hand\n' });
    landStep1(b, c0);
    const E = commitBoard(b, { 'docs/gen.md': 'board hand\n' }, 'the board edits its generated file');
    const d = fold(b, ['--dry-run']);
    expect(d.status, d.stdout + d.stderr).toBe(0);
    expect(d.stdout).toMatch(/conflicted generated: 1 \(board's copy 1, lane's copy 0\)/);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(parents(b.board)).toEqual([E, T]);
    expect(fs.readFileSync(path.join(b.board, 'docs/gen.md'), 'utf8')).toBe('GEN source one\n');
  }, 120000);
  it('FQ-C1 (R8): a hand-landed step 1 and a merged board commit: a scripts/steps path with no spec and no N-A line is refused at R8; with a lane N-A line it folds', () => {
    const b = makeBoard(); const x = shape(b, { 'scripts/steps/a.mjs': 'a\n' });
    handLand(b, x.c0, x.l.task);
    refused(fold(b), /R8: the lane diff touches scripts\/steps\/a\.mjs and no spec/);
    const c = makeBoard(); const y = shape(c, { 'scripts/steps/a.mjs': 'a\n' }, 'Spec-diff: N-A the step file is a fixture with no behaviour\n');
    const h = handLand(c, y.c0, y.l.task);
    const r = fold(c);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(parents(c.board)).toEqual([h, y.T]);
  }, 120000);
  it('FQ-C1b: the board edits the card after step 1 landed: refused at R6', () => {
    const b = makeBoard(); const { c0 } = shape(b);
    landStep1(b, c0);
    card(b.board, b.task, 'an orchestrator note on the board'); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', 'board edit');
    const before = stateOf(b);
    refused(fold(b), /R6: task-\d+ was edited on the board after the branch point/);
    unchanged(b, before);
  }, 120000);
  it('FQ-C1c: the board edits the card before a hand landing of step 1 that keeps the lane\'s card: refused at R6, naming the edit before the landing', () => {
    const b = makeBoard(); const { c0, l } = shape(b);
    card(b.board, b.task, 'an orchestrator note on the board'); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', 'board edit');
    const cardRel = cardRelOf(b, b.task);
    G(b.board, 'merge', '-q', '--no-ff', '--no-commit', c0);
    write(b.board, cardRel, G(b.board, 'show', `${c0}:${cardRel}`).stdout);
    G(b.board, 'add', '-A'); { const e = G(b.board, 'commit', '-q', '-m', `Merge c0 by hand over the board edit\n\nTask: ${l.task}\n`); expect(e.status, e.stdout + e.stderr).toBe(0); }
    expect(G(b.board, 'rev-parse', `HEAD:${cardRel}`).stdout).toBe(G(b.board, 'rev-parse', `${c0}:${cardRel}`).stdout);
    refused(fold(b), /R6: task-\d+ was edited on the board at [0-9a-f]{9} before the landing [0-9a-f]{9} of [0-9a-f]{9}/);
  }, 120000);
  it('FQ-C1d: no merge base: foldBase is null and foldProof refuses naming "cannot be read"', async () => {
    const m = await import(SCRIPT) as { foldBase: (a: { cwd: string; head: string; T: string }) => string | null; foldProof: (a: { cwd: string; head: string; tip: string; cardRel: string }) => string | null };
    const d = tmp('nobase'); G(d, 'init', '-q'); write(d, 'a.txt', 'a\n'); G(d, 'add', '-A'); G(d, 'commit', '-q', '-m', 'a');
    const a = headOf(d); const o = G(d, 'commit-tree', `${a}^{tree}`, '-m', 'an unrelated root').stdout.trim();
    expect(m.foldBase({ cwd: d, head: a, T: o })).toBeNull();
    expect(m.foldProof({ cwd: d, head: a, tip: o, cardRel: 'backlog/tasks/task-1 - x.md' })).toMatch(/cannot be read/);
  });
  it('FQ-C1e: a landed code commit c1 after c0: the fold base is c1 and the plan is one merge with no pre-registration step', async () => {
    const m = await import(SCRIPT) as { foldBase: (a: { cwd: string; head: string; T: string }) => string | null };
    const b = makeBoard(); const l = take(b, b.task, 't1');
    card(l.wt, l.task, 'prereg one'); work(l, { [P('MF-7')]: '{}\n' }, 'commit 0'); const c1 = work(l, { 'src/x.ts': '2\n' }, 'commit 1');
    commitBoard(b, { 'docs/later.txt': 'later\n' }, 'a later board commit');
    { const e = G(l.wt, 'merge', '-q', '--no-ff', '-m', `Merge wf2/board into wf2/t1\n\nTask: ${l.task}\n`, 'wf2/board'); expect(e.status, e.stdout + e.stderr).toBe(0); }
    work(l, { 'src/y.ts': 'y\n' }); close(l);
    const h = handLand(b, c1, l.task); const T = headOf(l.wt);
    expect(m.foldBase({ cwd: b.board, head: h, T })).toBe(c1);
    const d = fold(b, ['--dry-run']);
    expect(d.status, d.stdout + d.stderr).toBe(0);
    expect(d.stdout).toMatch(/in 1 merge\(s\)/); expect(d.stdout).not.toMatch(/step 1, the pre-registration/);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(parents(b.board)).toEqual([h, T]);
  }, 120000);
  const has = (...s: string[]) => s.every((x) => G(ROOT, 'cat-file', '-e', `${x}^{commit}`).status === 0);
  const cardAt = (rev: string, id: string) => G(ROOT, 'ls-tree', '-r', '--name-only', rev, 'backlog/tasks').stdout.split('\n').find((n) => n.startsWith(`backlog/tasks/${id} `)) ?? '';
  it.skipIf(!has('90559fdb9', '2f6949fbd', '36847260e'))('FQ-C1r: real history, task-519: foldBase is 36847260e for 90559fdb9 and 2f6949fbd, and foldProof returns null (reads only)', async () => {
    const m = await import(SCRIPT) as { foldBase: (a: { cwd: string; head: string; T: string }) => string | null; foldProof: (a: { cwd: string; head: string; tip: string; cardRel: string }) => string | null };
    expect(m.foldBase({ cwd: ROOT, head: '90559fdb9', T: '2f6949fbd' })).toMatch(/^36847260e/);
    expect(m.foldProof({ cwd: ROOT, head: '90559fdb9', tip: '2f6949fbd', cardRel: cardAt('2f6949fbd', 'task-519') })).toBeNull();
  });
  it.skipIf(!has('104c3cd9a', '0aec8e62d', '2c9dfe072'))('FQ-C1r2: real history, task-79: foldBase is 2c9dfe072 for 104c3cd9a and 0aec8e62d, and foldProof returns null (reads only)', async () => {
    const m = await import(SCRIPT) as { foldBase: (a: { cwd: string; head: string; T: string }) => string | null; foldProof: (a: { cwd: string; head: string; tip: string; cardRel: string }) => string | null };
    expect(m.foldBase({ cwd: ROOT, head: '104c3cd9a', T: '0aec8e62d' })).toMatch(/^2c9dfe072/);
    expect(m.foldProof({ cwd: ROOT, head: '104c3cd9a', tip: '0aec8e62d', cardRel: cardAt('0aec8e62d', 'task-79') })).toBeNull();
  });
});

// task-528 B (grounder Sonnet-Rule-R79): laneStage reads the highest numbered grounder file through rule-lists.mjs latestRecord
describe('task-528 B: laneStage reads the latest grounder file', () => {
  it('FQ-ST: GROUNDER-2.md newer than the out-*-r2 files reads "grounded"; GROUNDER.md alone, older than them, reads "output review"', async () => {
    const m = await import(SCRIPT) as { laneStage: (a: { worktree: string; lane: string; task: string; cardFile: string }) => { stage: string } };
    const wt = tmp('stage');
    const dir = path.join(wt, 'docs/reports/lanes/2026-12-08/L1');
    write(wt, 'docs/reports/lanes/2026-12-08/L1/TASK', 'task-9\n');
    const at = (n: string, s: number) => { fs.writeFileSync(path.join(dir, n), `${n}\n`); fs.utimesSync(path.join(dir, n), s, s); };
    at('GROUNDER.md', 1000); at('out-code-review-r2.txt', 2000);
    const arg = { worktree: wt, lane: 'L1', task: 'task-9', cardFile: 'backlog/tasks/task-9 - x.md' };
    expect(m.laneStage(arg).stage).toBe('output review');
    at('GROUNDER-2.md', 3000);
    expect(m.laneStage(arg).stage).toBe('grounded');
  });
});

// task-528 commit 5 (PLAN-528-v3 sections 4 E1 and 5; Spec 137 7.7): after a run, outside the fold lock, a refresh step runs plan-prep refresh for each waiting card whose launch gate refuses
// and writes ~/Buildo-scratch/backlog-pilot/BOARD-STATUS-FOLD.txt. The waiting cards carry real plan evidence (the task-375 writer docs/reports/reviews/task-375/plant-evidence.mjs, as the
// backlog-lane fixture does), on the fold board with a milestone and the path map the repo table reads. refreshBin is the test-only seam of foldNext and refreshWaiting (unset: rule-lists.mjs).
describe('task-528 E1: the refresh step after a fold and the board status file', () => {
  const Q = 'the quote the waiting plan grounder cited here';
  const SRCQ = (pre: string[] = [], quote = Q) => [...pre, 'export const a = 1;', `export const q = "${quote}";`, ''].join('\n');
  const statusFile = (b: B) => path.join(b.base, 'Buildo-scratch/backlog-pilot/BOARD-STATUS-FOLD.txt');
  const statusText = (b: B) => (fs.existsSync(statusFile(b)) ? fs.readFileSync(statusFile(b), 'utf8') : '');
  const next = (b: B, extra: string[] = []) => run('node', [SCRIPT, '--next', '--board', b.board, ...extra], { env: b.env });
  const SEATS: Record<string, string> = { int: 'integration', rea: 'reality-check', reg: 'regression' };
  const WAIT = new Map<string, { dir: string; w: string }>();
  /** a fold board holding one waiting card (LATER) whose plan review passes the launch gate; int#1 cites src/q.ts:2 at the ground commit */
  const waiting = (type: 'fix' | 'build' = 'fix'): B & { w: string } => {
    let t = WAIT.get(type);
    if (!t) {
      const b0 = makeBoard();
      write(b0.board, 'backlog/milestones/m-0 - foundations.md', '---\nid: m-0\ntitle: "Increment 1·A Foundations [F]"\n---\n\n## Description\n\nx\n');
      write(b0.board, 'mcbylaws/protected-paths.json', fs.readFileSync(path.join(ROOT, 'mcbylaws/protected-paths.json'), 'utf8'));
      write(b0.board, 'src/q.ts', SRCQ());
      const w = mk(b0.board, 'Wait for me', ['-d', 'Waiting card.\n\nFiles: scripts/analysis/thing.mjs', '--type', type, '--ac', 'x', '-m', 'm-0']);
      G(b0.board, 'add', '-A'); G(b0.board, 'commit', '-q', '-m', 'waiting card');
      const pe = run('node', [path.join(ROOT, 'docs/reports/reviews/task-375/plant-evidence.mjs'), b0.board, w, 'mcwait', ROOT, backlogBin()], { env: ID });
      expect(pe.status, pe.stdout + pe.stderr).toBe(0);
      const gp = path.join(b0.board, `docs/reports/reviews/${w}/GROUNDER-PLAN.md`);
      const g = fs.readFileSync(gp, 'utf8').replace(/^(int|rea|reg)#1 REJECTED docs\/a\.md:1 "a small note that changes nothing" (.*)$/gm, (_m, ab: string, why: string) => `${ab}#1 REJECTED docs/reports/reviews/${w}/seat-${SEATS[ab]}-1.md:2 "${ab}#1 LOW: a small note" ${why}`)
        .replace(/^int#1 REJECTED \S+ "[^"]*"/m, `int#1 REJECTED src/q.ts:2 "${Q}"`);
      fs.writeFileSync(gp, g); G(b0.board, 'add', '-A'); G(b0.board, 'commit', '-q', '-m', 'seat quotes');
      t = { dir: b0.board, w }; WAIT.set(type, t);
    }
    const b = makeBoard();
    fs.rmSync(b.board, { recursive: true, force: true }); fs.cpSync(t.dir, b.board, { recursive: true, verbatimSymlinks: true });
    return { ...b, w: t.w };
  };
  /** a waiting card with only a grounder file at HEAD (its gate refuses), for the stub child cases */
  const cheap = (b: B, title: string, header = 'Lane: mcwait\n') => { const t = mk(b.board, title, ['-d', 'Files: src/y.ts', '--type', 'fix']); write(b.board, `docs/reports/reviews/${t}/GROUNDER-PLAN.md`, `Grounder: Fir\n${header}`); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', title); return t; };
  type FN = (a: { board: string; dry?: boolean; childMaxMs?: { child: number; commit: number }; signals?: { signal: string | null }; refreshBin?: string }) => Promise<number>;
  type RW = (a: { board: string; signals?: { signal: string | null }; childMaxMs?: { child: number; commit: number }; refreshBin?: string }) => Promise<{ lines: string[] }>;
  const inProc = async <T,>(b: B, fn: (m: { foldNext: FN; refreshWaiting: RW }) => Promise<T>): Promise<T> => {
    const m = await import(SCRIPT) as { foldNext: FN; refreshWaiting: RW };
    const keep = { HOME: process.env.HOME, FLAGS: process.env.FLAGS, STUB_LOG: process.env.STUB_LOG };
    Object.assign(process.env, { HOME: b.base, FLAGS: b.flags, STUB_LOG: b.env.STUB_LOG });
    try { return await fn(m); } finally { for (const [k, v] of Object.entries(keep)) { if (v === undefined) delete process.env[k]; else process.env[k] = v; } }
  };
  const stub = (b: B, body: string) => { const p = path.join(b.base, `stub-${Math.random().toString(36).slice(2)}.mjs`); fs.writeFileSync(p, `import fs from 'node:fs'; import { spawn } from 'node:child_process';\nconst a = process.argv; const task = a[a.indexOf('--task') + 1]; const board = a[a.indexOf('--board') + 1]; void spawn; void board;\n${body}\n`); return p; };
  const dated = (b: B) => { const f = path.join(b.base, 'Buildo-scratch/folds'); const out: string[] = []; if (!fs.existsSync(f)) return out; for (const d of fs.readdirSync(f).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x))) for (const n of fs.readdirSync(path.join(f, d))) out.push(fs.readFileSync(path.join(f, d, n), 'utf8')); return out; };
  const line = (b: B, id: string) => statusText(b).split('\n').find((l) => l.startsWith(`${id} `)) ?? '';

  it('FQ-RF: a landing that moves a waiting card\'s cited line ends with REFRESH-PLAN-1.md committed after the merge, both station lines printed, "gate ok refresh: committed" in the status file, exit 0', () => {
    const b = waiting(); const l = take(b, b.task, 't1'); work(l, { 'src/q.ts': SRCQ(['// a line the lane added', '// another line the lane added']) }); close(l);
    const r = next(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(G(b.board, 'show', '--name-only', '--format=%s', 'HEAD').stdout).toContain(`docs/reports/reviews/${b.w}/REFRESH-PLAN-1.md`);
    const merge = G(b.board, 'rev-parse', 'HEAD^').stdout.trim();
    expect(parents(b.board, merge)[1]).toBe(headOf(l.wt));
    expect(r.stdout).toContain(`station owed on ${merge}`);
    expect(r.stdout).toContain(`board head after refresh ${headOf(b.board)}`);
    const s = statusText(b).split('\n');
    expect(s[0]).toMatch(new RegExp(`^board ${merge} at \\d{4}-\\d{2}-\\d{2}T\\S+ push \\S`));
    expect(s[1]).toBe(`head after refresh ${headOf(b.board)}`);
    expect(line(b, b.w)).toMatch(/^task-\d+ mcwait gate ok refresh: committed [0-9a-f]{7,}/);
    expect(stateOf(b).status).toBe('');
    expect(fs.existsSync(path.join(b.board, '.git/backlog-fold.lock'))).toBe(false);
  }, 180000);
  it('FQ-RF (gone quote, --lane): the lane changed the cited quote: "refresh: owed: int#1", nothing committed by the refresh, exit 0', () => {
    const b = waiting(); const l = take(b, b.task, 't1'); work(l, { 'src/q.ts': SRCQ([], 'a text that replaced the cited quote') }); close(l);
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(parents(b.board)[1]).toBe(headOf(l.wt));
    expect(line(b, b.w)).toMatch(/ refused \d+: .* refresh: owed: int#1$/);
    expect(r.stdout).not.toContain('board head after refresh');
  }, 180000);
  it('FQ-RF2: an index lock refuses the child; a later tick with nothing landed and an unchanged head retries and commits', async () => {
    const b = waiting();
    write(b.board, 'src/q.ts', SRCQ(['// a line a fold added'])); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', 'a fold');
    fs.writeFileSync(path.join(b.board, '.git/index.lock'), '');
    const res = await inProc(b, (m) => m.refreshWaiting({ board: b.board }));
    expect(res.lines.find((x) => x.startsWith(`${b.w} `))).toMatch(/refresh: refused: .*index\.lock/);
    fs.rmSync(path.join(b.board, '.git/index.lock'));
    const h = headOf(b.board);
    const r = next(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(G(b.board, 'rev-parse', 'HEAD^').stdout.trim()).toBe(h);
    expect(line(b, b.w)).toMatch(/ mcwait gate ok refresh: committed /);
  }, 180000);
  it('FQ-RF3: a stub child sleeps past a small bound: its process group is killed, the line says "timed out after", and exit 0', async () => {
    const b = makeBoard(); const t = cheap(b, 'Slow');
    const pidFile = path.join(b.base, 'grandchild.pid');
    const bin = stub(b, `const c = spawn('sleep', ['30'], { stdio: 'ignore' }); fs.writeFileSync(${JSON.stringify(pidFile)}, String(c.pid)); setTimeout(() => {}, 30000);`);
    const code = await inProc(b, (m) => m.foldNext({ board: b.board, childMaxMs: { child: 60000, commit: 1500 }, refreshBin: bin }));
    expect(code).toBe(0);
    expect(line(b, t)).toMatch(/refresh: timed out after 1500 ms$/);
    const pid = Number(fs.readFileSync(pidFile, 'utf8'));
    await new Promise((res) => setTimeout(res, 300));
    expect(() => process.kill(pid, 0)).toThrow();
  }, 60000);
  it('FQ-RF4: SIGTERM during a child: no further child is started, and the running one finishes', async () => {
    const b = makeBoard(); const t1 = cheap(b, 'One'); const t2 = cheap(b, 'Two');
    const log = path.join(b.base, 'stub-calls'); fs.mkdirSync(log);
    const bin = stub(b, `fs.writeFileSync(${JSON.stringify(log)} + '/started-' + task, ''); setTimeout(() => fs.writeFileSync(${JSON.stringify(log)} + '/done-' + task, ''), 1500);`);
    const signals = { signal: null as string | null };
    const code = await inProc(b, async (m) => {
      const p = m.foldNext({ board: b.board, signals, refreshBin: bin });
      const iv = setInterval(() => { if (fs.readdirSync(log).some((n) => n.startsWith('started-'))) { signals.signal = 'SIGTERM'; clearInterval(iv); } }, 20);
      try { return await p; } finally { clearInterval(iv); }
    });
    expect(code).toBe(0);
    const seen = fs.readdirSync(log).sort();
    expect(seen.filter((n) => n.startsWith('started-'))).toHaveLength(1);
    expect(seen.filter((n) => n.startsWith('done-'))).toHaveLength(1);
    const other = seen.includes(`started-${t1}`) ? t2 : t1;
    expect(line(b, other)).toMatch(/refresh: not run: stopped by SIGTERM$/);
  }, 60000);
  it('FQ-RF5: the fold lock file is absent while the child runs', async () => {
    const b = makeBoard(); const l = closedLane(b); cheap(b, 'Lockless');
    const seen = path.join(b.base, 'lock-seen');
    const bin = stub(b, `fs.writeFileSync(${JSON.stringify(seen)}, fs.existsSync(board + '/.git/backlog-fold.lock') ? 'present' : 'absent');`);
    const code = await inProc(b, (m) => m.foldNext({ board: b.board, refreshBin: bin }));
    expect(code).toBe(0);
    expect(parents(b.board)[1]).toBe(headOf(l.wt));
    expect(fs.readFileSync(seen, 'utf8')).toBe('absent');
  }, 120000);
  it('FQ-E1a: a card refused after a rule-list fold has its refused line and its owed lens; a card with no review folder has no line', () => {
    const b = waiting('build'); const plain = mk(b.board, 'No review', ['-d', 'Files: src/y.ts', '--type', 'fix']); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', 'plain card');
    const l = take(b, b.task, 't1'); work(l, { 'docs/specs/00-architecture/plan-protocol.md': `${fs.readFileSync(path.join(b.board, 'docs/specs/00-architecture/plan-protocol.md'), 'utf8')}\nA new rule line the lane added.\n` }); close(l);
    const r = next(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(line(b, b.w)).toMatch(/^task-\d+ mcwait refused \d+: .*plan-protocol.* refresh: owed: lens plan-compliance-plan-protocol$/);
    expect(line(b, plain)).toBe('');
    const dayFile = dated(b).find((x) => x.includes(`${b.w} mcwait refused`));
    expect(dayFile, 'the status lines go in the dated file too').toBeTruthy();
  }, 180000);
  // task-541 P4 (RR-1085): a waiting card whose gate refuses only for its claimed ids gets no refresh child (refresh cannot repair an id claim); another refusal still starts one
  it('FW1: a gate refused only by an ids line starts no child ("refresh: not run: ids only"); a card with another refusal still starts one', async () => {
    const b = waiting();
    backlog(b.board, ['task', 'edit', b.w, '--append-plan', 'Ids claimed: MF-900']);
    const m = await import(path.join(ROOT, 'scripts/hooks/check-lane-close.mjs')) as { planHash: (t: string) => string };
    const tf = path.join(b.board, 'backlog/tasks', fs.readdirSync(path.join(b.board, 'backlog/tasks')).find((n) => n.startsWith(`${b.w} -`)) as string);
    const h = m.planHash(fs.readFileSync(tf, 'utf8'));
    for (const n of ['GROUNDER-PLAN.md', 'FOLD-CHECK.md']) { const p = path.join(b.board, `docs/reports/reviews/${b.w}/${n}`); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/^(\s*Plan:\s*\S+\s+sha256:)[0-9a-f]{12}(\s*)$/gm, `$1${h}$2`)); }
    G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', 'the plan claims an id');
    const t2 = cheap(b, 'Another refusal');
    const log = path.join(b.base, 'fw1-calls'); fs.mkdirSync(log);
    const bin = stub(b, `fs.writeFileSync(${JSON.stringify(log)} + '/started-' + task, '');`);
    const res = await inProc(b, (mm) => mm.refreshWaiting({ board: b.board, refreshBin: bin }));
    const mine = res.lines.find((x) => x.startsWith(`${b.w} `)) ?? '';
    expect(mine, res.lines.join('\n')).toMatch(/ refused 1: ids: MF-900: MF-900 is not claimed in the ledger.* refresh: not run: ids only$/);
    expect(fs.readdirSync(log).sort()).toEqual([`started-${t2}`]);
  }, 180000);
  it('FQ-E1b: a read error is written as that card\'s line, and the exit is unchanged', () => {
    const b = makeBoard(); const t = cheap(b, 'No lane', 'no lane header here\n');
    const r = next(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(line(b, t)).toMatch(/read error: .*Lane/);
  }, 60000);
  it('FQ-E1c: --dry-run writes no status file and runs no refresh', () => {
    const b = makeBoard(); cheap(b, 'Dry'); const h = headOf(b.board);
    const r = next(b, ['--dry-run']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(fs.existsSync(statusFile(b))).toBe(false);
    expect(headOf(b.board)).toBe(h);
  }, 60000);
  it('FQ-E1d: the pilot folder is unwritable: one stderr line, no temp left, the exit unchanged', () => {
    const b = makeBoard(); cheap(b, 'Unwritable', 'no lane header here\n');
    const dir = path.dirname(statusFile(b)); fs.mkdirSync(dir, { recursive: true }); fs.chmodSync(dir, 0o555);
    try {
      const r = next(b);
      expect(r.status, r.stdout + r.stderr).toBe(0);
      expect(r.stderr.trim().split('\n').filter((x) => /status not written: /.test(x))).toHaveLength(1);
      expect(fs.readdirSync(dir)).toEqual([]);
    } finally { fs.chmodSync(dir, 0o755); }
  }, 60000);
});

// task-528 commit 7 (PLAN-528-v3 section 4): the three real-history reads moved from task-527 (card note (3)) and the four LOW piles of task-527 round 2 (a) to (c); pile (d) is the clause
// removed from the FQ-M helper above, in place (route ruling Sonnet-Rule-R528G point 2)
describe('task-528 commit 7: real-history fold reads and the task-527 round 2 piles', () => {
  const next = (b: B) => run('node', [SCRIPT, '--next', '--board', b.board], { env: b.env });
  const folds = (b: B) => path.join(b.base, 'Buildo-scratch/folds');
  const summary = (b: B) => { const p = path.join(folds(b), 'fold-next.log'); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8').split('\n').filter(Boolean) : []; };
  const dated = (b: B) => { const out: string[] = []; if (!fs.existsSync(folds(b))) return out; for (const d of fs.readdirSync(folds(b)).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x))) for (const f of fs.readdirSync(path.join(folds(b), d))) out.push(fs.readFileSync(path.join(folds(b), d, f), 'utf8')); return out; };
  const pidStart = (pid: number) => run('ps', ['-o', 'lstart=', '-p', String(pid)]).stdout.trim();
  const card = (b: B, title: string) => { const t = mk(b.board, title, ['-d', 'Files: src/y.ts', '--type', 'build']); G(b.board, 'add', '-A'); G(b.board, 'commit', '-q', '-m', title); return t; };
  const closeAt = (l: L, when: string) => {
    write(l.wt, `${LD(l.name)}/TASK`, `${l.task}\n`); write(l.wt, `${LD(l.name)}/GROUNDER.md`, `Grounder: Oak\nLane: ${l.name}\n`);
    { const e = backlog(l.wt, ['task', 'edit', l.task, '-s', 'BUILT']); expect(e.status, e.stdout + e.stderr).toBe(0); }
    G(l.wt, 'add', '-A'); { const e = run('git', ['-c', 'commit.gpgsign=false', 'commit', '-q', '-m', `close\n\nTask: ${l.task}\n`], { cwd: l.wt, env: { ...ID, GIT_COMMITTER_DATE: when } }); expect(e.status, e.stdout + e.stderr).toBe(0); }
  };
  type FN = (a: { board: string }) => Promise<number>;
  const inProc = async <T,>(b: B, fn: (m: { foldNext: FN }) => Promise<T>): Promise<T> => {
    const m = await import(SCRIPT) as { foldNext: FN };
    const keep = { HOME: process.env.HOME, FLAGS: process.env.FLAGS, STUB_LOG: process.env.STUB_LOG };
    Object.assign(process.env, { HOME: b.base, FLAGS: b.flags, STUB_LOG: b.env.STUB_LOG });
    try { return await fn(m); } finally { for (const [k, v] of Object.entries(keep)) { if (v === undefined) delete process.env[k]; else process.env[k] = v; } }
  };

  // pile (a): the board changes between the plan and the landing of the first lane (a file appears when its plan line is printed, and goes when the refusal is printed), so landPlan's
  // re-read gives exit 3 for that lane only
  it('FQ-N12: a landPlan exit 3 skips that lane as a refused candidate with no marker, and the run goes on: the next lane lands, exit 0', async () => {
    const b = makeBoard();
    const n1 = take(b, card(b, 'A'), 'n1'); const n2 = take(b, card(b, 'B'), 'n2');
    work(n1, { 'src/n1.ts': '1\n' }); work(n2, { 'src/n2.ts': '1\n' });
    closeAt(n2, '2026-12-08T09:00:00'); closeAt(n1, '2026-12-08T10:00:00');
    const old = headOf(b.board); const stray = path.join(b.board, 'docs/stray.txt');
    const out = process.stdout.write.bind(process.stdout); const er = process.stderr.write.bind(process.stderr);
    let planned = false; let said = '';
    process.stdout.write = ((chunk: string | Uint8Array, ...rest: unknown[]) => { const s = String(chunk); said += s; if (!planned && s.startsWith('backlog-fold: fold ')) { planned = true; fs.writeFileSync(stray, 'a change after the plan\n'); } return (out as (...x: unknown[]) => boolean)(chunk, ...rest); }) as typeof process.stdout.write;
    process.stderr.write = ((chunk: string | Uint8Array, ...rest: unknown[]) => { const s = String(chunk); said += s; if (s.includes('the board moved or changed while the refusals ran')) fs.rmSync(stray, { force: true }); return (er as (...x: unknown[]) => boolean)(chunk, ...rest); }) as typeof process.stderr.write;
    let code: number;
    try { code = await inProc(b, (m) => m.foldNext({ board: b.board })); } finally { process.stdout.write = out; process.stderr.write = er; }
    expect(code, said).toBe(0);
    expect(said).toMatch(/backlog-fold: n2 skipped: the board moved or changed while the refusals ran/);
    expect(parents(b.board)).toEqual([old, headOf(n1.wt)]);
    expect(fs.existsSync(path.join(folds(b), 'failed', `n2-${headOf(n2.wt).slice(0, 9)}.txt`))).toBe(false);
    expect(summary(b).at(-1)).toMatch(/ exit 0 landed 1; refused: n2: the board moved or changed while the refusals ran/);
    expect(stateOf(b).status).toBe('');
  }, 120000);
  // pile (b): a marker write that fails for another reason than EEXIST is said and named in the summary line
  it('FQ-N13: a failed fold whose marker cannot be written (EACCES) says so and adds "marker not written, will retry" to the summary line (exit 1, no marker)', () => {
    const b = makeBoard(); const l = closedLane(b);
    fs.writeFileSync(path.join(b.flags, 'refuse'), '');
    const failed = path.join(folds(b), 'failed'); fs.mkdirSync(failed, { recursive: true }); fs.chmodSync(failed, 0o555);
    try {
      const r = next(b);
      expect(r.status, r.stdout + r.stderr).toBe(1);
      expect(r.stderr).toMatch(/backlog-fold: t1: the marker .* was not written \(EACCES\)/);
      expect(summary(b).join('\n')).toMatch(/ exit 1 landed 0; refused: [\s\S]*t1: marker not written, will retry \(EACCES\)/); // the FAILED part carries the hook's own lines
      expect(fs.existsSync(path.join(failed, `t1-${headOf(l.wt).slice(0, 9)}.txt`))).toBe(false);
    } finally { fs.chmodSync(failed, 0o755); }
  }, 60000);
  // pile (c): the --lane lock refusal keeps its output in the dated file, as every other live --lane run does
  it('FQ-O4: a --lane run refused by a held run lock writes the dated file holding the refusal (exit 3, HEAD and the lock unchanged)', () => {
    const b = makeBoard(); closedLane(b); const old = headOf(b.board);
    const lock = path.join(b.board, '.git/backlog-fold.lock'); fs.writeFileSync(lock, `${process.pid} ${pidStart(process.pid)}\n`);
    const f = fold(b);
    expect(f.status, f.stdout + f.stderr).toBe(3);
    expect(dated(b).join('\n')).toMatch(new RegExp(`backlog-fold: refused: N4: the run lock .* is held by pid ${process.pid}`));
    expect(headOf(b.board)).toBe(old); expect(fs.existsSync(lock)).toBe(true);
  }, 60000);

  // the real-history reads (task-527 card note (3)): each is skipped when an object is absent; every git call reads, and the only git call that writes (git merge-tree --write-tree)
  // runs in a throw-away bare repository that borrows the real objects through objects/info/alternates, so its trees go to that repository, never into this one
  const has = (...s: string[]) => s.every((x) => G(ROOT, 'cat-file', '-e', `${x}^{commit}`).status === 0);
  const show = (rev: string, p: string) => { const x = G(ROOT, 'show', `${rev}:${p}`); return x.status === 0 ? x.stdout : null; };
  const changed = (a: string, b: string) => new Set(G(ROOT, 'diff', '--name-only', '--no-renames', a, b).stdout.split('\n').filter(Boolean));
  const cardAt = (rev: string, id: string) => G(ROOT, 'ls-tree', '-r', '--name-only', rev, 'backlog/tasks').stdout.split('\n').find((n) => n.startsWith(`backlog/tasks/${id} `)) ?? '';
  const borrow = () => { const d = tmp('alt'); G(d, 'init', '-q', '--bare'); fs.writeFileSync(path.join(d, 'objects/info/alternates'), `${path.resolve(ROOT, G(ROOT, 'rev-parse', '--git-common-dir').stdout.trim(), 'objects')}\n`); return d; };
  const loose = (d: string) => fs.readdirSync(path.join(d, 'objects')).filter((x) => /^[0-9a-f]{2}$/.test(x)).reduce((n, x) => n + fs.readdirSync(path.join(d, 'objects', x)).length, 0);
  type GS = { set: { outputs: string[]; dirs?: string[] }[]; family: { outputs: string[]; dirs?: string[] }[]; landing: string | null };
  type M = { foldBase: (a: { cwd: string; head: string; T: string }) => string | null; generatedSet: (show: (p: string) => string | null) => GS; resolveGenerated: (a: { path: string; gs: GS; base: string | null; head: string | null; lane: string | null }) => { side?: string; refuse?: string }; walkPast: (a: { board: string; c: string; head: string }) => boolean };
  const inG = (p: string, gs: GS) => [...gs.set, ...gs.family].some((w) => w.outputs.includes(p) || (w.dirs ?? []).some((d) => p.startsWith(`${d.replace(/\/+$/, '')}/`)));
  it.skipIf(!has('13fcaa2b3', 'daae44441'))('FQ-D2r: real history, task-188: for head 13fcaa2b3 and T daae44441 every path changed on both sides that git merge reads as conflicted (107) is inside generatedSet(head), and resolveGenerated takes the board\'s copy for each; the both-sides paths outside it merge clean', async () => {
    const m = await import(SCRIPT) as M;
    const head = '13fcaa2b3'; const T = 'daae44441';
    const mb = m.foldBase({ cwd: ROOT, head, T }) ?? '';
    expect(mb).toMatch(/^1ef17af2d/);
    const both = [...changed(mb, head)].filter((p) => changed(mb, T).has(p));
    const gs = m.generatedSet((p) => show(head, p));
    const mt = G(borrow(), 'merge-tree', '--write-tree', '--name-only', '--no-messages', head, T);
    expect(mt.status, mt.stderr).toBe(1);
    const conflicts = [...new Set(mt.stdout.split('\n').slice(1).filter(Boolean))].sort();
    expect(conflicts).toHaveLength(107);
    expect(both.filter((p) => inG(p, gs)).sort()).toEqual(conflicts);
    expect(both.filter((p) => !inG(p, gs)).filter((p) => conflicts.includes(p))).toEqual([]);
    for (const p of conflicts) expect(m.resolveGenerated({ path: p, gs, base: show(mb, p), head: show(head, p), lane: show(T, p) }), p).toEqual({ side: 'board' });
  }, 120000);
  it.skipIf(!has('ec9039cf9', 'daae44441', '8fe7d41a3', '5d95ed2b2', '1ef17af2d'))('FQ-D3r: real history, task-188: the walk over ec9039cf9..daae44441 with head 8fe7d41a3 walks past the leading board merge and gives the steps 5d95ed2b2 and 1ef17af2d; no object is written', async () => {
    const m = await import(SCRIPT) as M;
    const { PREREG_FORM_RE, MF_PREREG_FORM_RE } = await import(path.join(ROOT, 'scripts/analysis/mcbylaws/prereg-name.mjs')) as { PREREG_FORM_RE: RegExp; MF_PREREG_FORM_RE: RegExp };
    const d = borrow(); const head = '8fe7d41a3';
    const T = G(d, 'rev-parse', 'daae44441').stdout.trim(); const cardRel = cardAt('daae44441', 'task-188');
    expect(cardRel).not.toBe('');
    // the loop of planFold (backlog-fold.mjs:232-242), read with the same git calls on the borrowed repository
    const walked: string[] = []; const steps: string[] = [];
    for (const c of G(d, 'rev-list', '--reverse', '--first-parent', 'ec9039cf9..daae44441').stdout.split('\n').filter(Boolean)) {
      if (c === T) break; if (m.walkPast({ board: d, c, head })) { walked.push(c); continue; }
      const ps = G(d, 'diff-tree', '--no-commit-id', '--name-only', '-r', '--no-renames', c).stdout.split('\n').filter(Boolean);
      const pre = ps.filter((p) => PREREG_FORM_RE.test(p) || MF_PREREG_FORM_RE.test(p));
      const ids2 = pre.map((p) => (PREREG_FORM_RE.exec(p) ?? MF_PREREG_FORM_RE.exec(p))![1]);
      if (!(pre.length > 0 && ps.every((p) => pre.includes(p) || p === cardRel || ids2.some((id) => p === `docs/reports/panels/${id}.json`)))) break;
      steps.push(c);
    }
    expect(walked.map((s) => s.slice(0, 9))).toEqual(['28e059388']);
    expect(steps.map((s) => s.slice(0, 9))).toEqual(['5d95ed2b2', '1ef17af2d']);
    expect(loose(d)).toBe(0);
  }, 60000);
  it.skipIf(!has('217f9d763', '0dbc9a6cf'))('FQ-D4r: real history, task-522: for 217f9d763 and 0dbc9a6cf the landing sample is not a both-sides path; the lane blob holds the fill, the board blob 53c8553ea does not', async () => {
    const m = await import(SCRIPT) as M;
    const head = '217f9d763'; const T = '0dbc9a6cf';
    const mb = m.foldBase({ cwd: ROOT, head, T }) ?? '';
    expect(mb).not.toBe('');
    const L = m.generatedSet((p) => show(head, p)).landing ?? '';
    expect(L).toMatch(/web_landing\.sample\.json$/);
    expect(changed(mb, T).has(L)).toBe(true);
    expect(changed(mb, head).has(L)).toBe(false);
    expect(G(ROOT, 'rev-parse', `${head}:${L}`).stdout.trim()).toMatch(/^53c8553ea/);
    const fill = (rev: string) => (JSON.parse(show(rev, L) ?? '{}') as { illustrative?: { common?: Record<string, unknown> } }).illustrative?.common?.['size.row.value#R+15'];
    expect(fill(T)).toBeDefined();
    expect(fill(head)).toBeUndefined();
  }, 60000);
});
