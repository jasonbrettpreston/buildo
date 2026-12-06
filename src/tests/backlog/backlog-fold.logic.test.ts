// SPEC LINK: docs/specs/00-architecture/137_mcqueue.md 7.4 (the fold) and 7.5 (no push while a lane holds unfolded build work); task-498 C4 (RR-0716 moved task-493's D11 and D12 here; RR-0762 D2 wide,
// D3 (a) yes, (b) no; RR-0725 the push check). scripts/analysis/backlog-fold.mjs runs ONLY on temporary repositories these tests make: a makeProject() board on wf2/board, lanes made with
// git worktree add -b and a take note, .git/hooks recorders that can refuse or sleep, a fixture rule-lists.json whose list is written by scripts/gen.mjs, and stub report writers.
// Every case checks HEAD, the status and MERGE_HEAD after the run.
import { describe, expect, it } from 'vitest';
import { spawn } from 'node:child_process';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { backlog, makeProject, mk, ROOT, run, tmp } from './helpers';

const ID = { GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t' };
const SCRIPT = path.join(ROOT, 'scripts/analysis/backlog-fold.mjs');
const G = (cwd: string, ...a: string[]) => run('git', ['-c', 'commit.gpgsign=false', ...a], { cwd, env: ID });
const write = (root: string, rel: string, text: string) => { fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true }); fs.writeFileSync(path.join(root, rel), text); };
const GEN = "import fs from 'node:fs';\nif (fs.existsSync(process.env.FLAGS + '/gen-new')) { fs.writeFileSync('docs/new-output.txt', 'made by the writer\\n'); fs.writeFileSync(process.env.FLAGS + '/gen-started', 'x'); const t = Date.now(); while (Date.now() - t < 3000) { /* sleep */ } }\nif (fs.existsSync(process.env.FLAGS + '/gen-conclude')) { const { spawnSync } = await import('node:child_process'); spawnSync('git', ['-c', 'core.hooksPath=/dev/null', 'commit', '-q', '-m', 'concluded by something else'], { stdio: 'inherit' }); }\nfs.writeFileSync('docs/gen.md', 'GEN ' + fs.readFileSync('docs/src.txt', 'utf8'));\n";
// the hook recorders: each call is logged; a flag file makes the pre-commit refuse (always, from its Nth call, or on a policy path) or sleep
const PRE = (flags: string) => `#!/bin/sh\nF="$(git rev-parse --git-common-dir)/fixture-flags"\necho pre >> "${flags}/calls"\nn=$(grep -c pre "${flags}/calls")\n[ -f "${flags}/sleep" ] && sleep 3\n[ -f "${flags}/refuse" ] && { echo "HOOK: refused by the fixture pre-commit"; exit 1; }\n[ -f "${flags}/refuse-at" ] && [ "$n" -ge "$(cat "${flags}/refuse-at")" ] && { echo "HOOK: refused at call $n"; exit 1; }\nif [ -f "${flags}/policy" ]; then p=$(git diff --cached --name-only | grep -E '^scripts/steps/|coa-expected/prereg-' | head -1); [ -n "$p" ] && { echo "POLICY: refused $p"; exit 1; }; fi\nexit 0\n`;
const MSG = (flags: string) => `#!/bin/sh\nF="$(git rev-parse --git-common-dir)/fixture-flags"\necho msg >> "${flags}/calls"\nexit 0\n`;

type B = { board: string; base: string; flags: string; task: string; env: Record<string, string> };
// speed fix after the station FAIL (task-498, RR-0751): the board is built ONCE per variant and copied per case (fs.cpSync, links kept), not re-made by git init, backlog init and commits;
// the hooks find their flag folder in the repository's own git dir, so a copy needs no rewrite
const BOARDS = new Map<string, { dir: string; task: string }>();
function buildBoard(o: { report?: boolean }) {
  const board = makeProject();
  G(board, 'symbolic-ref', 'HEAD', 'refs/heads/wf2/board');
  G(board, 'config', 'user.name', 't'); G(board, 'config', 'user.email', 't@t');
  write(board, '.gitignore', 'node_modules\n');
  write(board, 'scripts/analysis/rule-lists.json', JSON.stringify({ lists: { gen: { file: 'docs/gen.md', whole: true, generated_by: 'scripts/gen.mjs' } } }, null, 2));
  write(board, 'scripts/gen.mjs', GEN);
  write(board, 'docs/src.txt', 'source one\n'); write(board, 'docs/gen.md', 'GEN source one\n');
  write(board, 'src/x.ts', 'export const x = 1;\n');
  if (o.report) plantReport(board);
  const task = mk(board, 'Fold me', ['-d', 'Files: src/x.ts', '--type', 'build', '-l', 'LANE-RECORDS']);
  fs.mkdirSync(path.join(board, '.git/fixture-flags'));
  for (const [n, t] of [['pre-commit', PRE('$F')], ['commit-msg', MSG('$F')]] as [string, string][]) { const h = path.join(board, '.git/hooks', n); fs.writeFileSync(h, t); fs.chmodSync(h, 0o755); }
  G(board, 'add', '-A'); G(board, 'commit', '-q', '-m', 'fixture');
  return { dir: board, task };
}
function makeBoard(o: { report?: boolean } = {}): B {
  const key = o.report ? 'report' : 'plain';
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
function plantReport(board: string) {
  fs.symlinkSync(path.join(ROOT, 'node_modules'), path.join(board, 'node_modules'));
  write(board, 'scripts/surfaces/_schema/seed-report-v2.mjs', `// the real script names its outputs as outFiles['report-v2.decl.json'] = ... (read by the fold)\n${stubWriter('seed-report-v2', { 'scripts/surfaces/_schema/report-v2.decl.json': JSON.stringify({ outputs: { markdown: 'docs/reference/report.md' } }) + '\n' })}`);
  write(board, 'scripts/surfaces/_schema/report-v2.decl.json', JSON.stringify({ outputs: { markdown: 'docs/reference/report.md' } }) + '\n');
  write(board, 'scripts/analysis/report-schema.mjs', stubWriter('report-schema', { 'docs/reference/report.md': 'REPORT generated\n' }));
  write(board, 'docs/reference/report.md', 'REPORT generated\n');
  write(board, 'scripts/surfaces/report-checks.mjs', "export const GOLDEN_DIR = 'src/tests/fixtures/surfaces/report';\n");
  write(board, 'scripts/surfaces/report-capture.ts', stubWriter('report-capture', { 'src/tests/fixtures/surfaces/report/a.json': '{"golden":1}\n' }));
  write(board, 'src/tests/fixtures/surfaces/report/a.json', '{"golden":1}\n');
  write(board, 'scripts/surfaces/report-page-capture.ts', `export const PAGE_GOLDEN_DIR = 'src/tests/fixtures/report-page';\nexport const LANDING_SAMPLE = 'scripts/surfaces/web_landing.sample.json';\nimport fs2 from 'node:fs';\nif (!process.argv.includes('--check')) fs2.appendFileSync(process.env.STUB_LOG as string, 'page sees landing ' + fs2.readFileSync('scripts/surfaces/web_landing.sample.json', 'utf8'));\n${stubWriter('report-page-capture', { 'src/tests/fixtures/report-page/v21.web.json': '{"page":1}\n', 'scripts/surfaces/web_landing.sample.json': '{"landing":"rebuilt"}\n' })}`);
  write(board, 'src/tests/fixtures/report-page/v21.web.json', '{"page":1}\n');
  write(board, 'scripts/surfaces/web_landing.sample.json', '{"landing":"rebuilt"}\n');
  write(board, 'scripts/surfaces/_schema/report-v2-seed/.keep', '');
}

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
  it('F20: the report family runs in order (landing sample from the board, seed, schema, capture, page capture, each with its --check) and every changed output is staged', () => {
    const b = makeBoard({ report: true }); const l = take(b, b.task, 't1');
    work(l, { 'src/x.ts': '2\n', 'docs/reference/report.md': 'REPORT lane\n', 'scripts/surfaces/web_landing.sample.json': '{"landing":"lane"}\n' }); close(l);
    write(b.board, 'docs/reference/report.md', 'REPORT board\n'); write(b.board, 'scripts/surfaces/web_landing.sample.json', '{"landing":"board"}\n'); G(b.board, 'commit', '-qam', 'board report edit');
    const r = fold(b);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const log = fs.readFileSync(b.env.STUB_LOG!, 'utf8').split('\n').filter(Boolean);
    expect(log).toEqual(['seed-report-v2 --write', 'seed-report-v2 --check', 'report-schema --write', 'report-schema --check', 'report-capture', 'report-capture --check', 'page sees landing {"landing":"board"}', 'report-page-capture', 'report-page-capture --check']);
    expect(G(b.board, 'show', 'HEAD:docs/reference/report.md').stdout).toBe('REPORT generated\n');
    expect(G(b.board, 'show', 'HEAD:scripts/surfaces/web_landing.sample.json').stdout).toBe('{"landing":"rebuilt"}\n');
    expect(stateOf(b).status).toBe('');
  });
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
