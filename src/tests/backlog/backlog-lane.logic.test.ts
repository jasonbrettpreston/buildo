// SPEC LINK: RR-0240 (the take on the board at lane launch, MORNING-DECISIONS.md:947-951), RR-0242 (one-command launch, :953-955), Spec 08 section 7 rule 9 (08_agents.md:339), task-310 (R8e).
// scripts/analysis/backlog-lane.mjs --task task-N --lane <name>: the whole lane launch from the task file, on a temp board (a git repo with a Backlog project, helpers.ts) and a fake panel-tools directory.
// No launchctl in tests: `--no-launchd` runs the board-commit job script inline instead of kickstarting the agent.
import { describe, expect, it } from 'vitest';
import { spawn, spawnSync } from 'node:child_process';
import * as crypto from 'node:crypto';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { backlog, backlogBin, makeProject, mk, ROOT, run, tmp } from './helpers';

const ID = { GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t' };
const git = (cwd: string, ...a: string[]) => run('git', ['-c', 'commit.gpgsign=false', ...a], { cwd, env: ID });
const AC = 'Writes scripts/analysis/thing.mjs and the notes file docs/out/NOTES.md, nothing else';
const SCRIPT = path.join(__dirname, '../../../scripts/analysis/backlog-lane.mjs');
// task-375 D: a build or fix launch needs real plan evidence on the board (the launch gate); the program in docs/reports/reviews/task-375/plant-evidence.mjs writes it for a fixture board with the real helpers (lens-input inputs, REVIEW headers, GROUNDER-PLAN.md, seat reports, round block, references, Plan line) and commits it
function plantEvidence(board: string, task: string, laneName = 'BL-T1') {
  const r = run('node', [path.join(ROOT, 'docs/reports/reviews/task-375/plant-evidence.mjs'), board, task, laneName, ROOT, backlogBin()], { env: ID });
  if (r.status !== 0) throw new Error(`plantEvidence: ${r.stdout}${r.stderr}`);
  // task-453 S1: the launch gate grounds seat findings (a 20+ character quote of its own, on the cited line of a file the board holds); the shared program cites docs/a.md, which this board
  // does not hold, with one quote for every seat, so each seat verdict is re-pointed at line 2 of its own seat report and the evidence committed again
  const gp = path.join(board, `docs/reports/reviews/${task}/GROUNDER-PLAN.md`);
  const names: Record<string, string> = { int: 'integration', rea: 'reality-check', reg: 'regression' };
  if (!fs.existsSync(gp)) return; // a task the program writes no evidence for (no resolvable lists)
  const g = fs.readFileSync(gp, 'utf8').replace(/^(int|rea|reg)#1 REJECTED docs\/a\.md:1 "a small note that changes nothing" (.*)$/gm, (_m, ab: string, why: string) => `${ab}#1 REJECTED docs/reports/reviews/${task}/seat-${names[ab]}-1.md:2 "${ab}#1 LOW: a small note" ${why}`);
  fs.writeFileSync(gp, g);
  git(board, 'add', '-A'); git(board, 'commit', '-q', '-m', 'plan evidence: seat quotes');
}

// task-509 C1 (plan section 5, the card's gap line of 2026-12-05): every fixture board copy goes through copyBoard
type CopyFn = (src: string, dest: string) => void;
const cpBoard: CopyFn = (src, dest) => fs.cpSync(src, dest, { recursive: true, verbatimSymlinks: true });
// the card's own remedy ('the copy needs a retry'): a file that vanishes during the copy (ENOENT), whatever removes it, is met by the next
// attempt; the partial destination is removed first; at most 3 attempts in all, then the last error is thrown; any other error at once
const COPY_ATTEMPTS = 3;
function copyBoard(src: string, dest: string, cp: CopyFn = cpBoard): void {
  for (let attempt = 1; ; attempt += 1) {
    try { cp(src, dest); return; } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== 'ENOENT' || attempt >= COPY_ATTEMPTS) throw e;
      fs.rmSync(dest, { recursive: true, force: true });
    }
  }
}
type Fx = { board: string; base: string; wt: string; main: string; pt: string; task: string; args: string[] };
// task-538 T4: the fake brief.mjs prints the brief on stdout when there is no --out (as brief.mjs does), logs each call to calls.log beside it
// ("stdout <spec>" or "out <spec>"), and refuses a spec holding the planted word with a REFUSED line on stdout and exit 1 (brief.mjs:12-24, :47)
const REFUSE_WORD = 'PLANTEDGUARDWORD';
const FAKE_BRIEF = [
  "import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';",
  "const a = process.argv; const sf = a[a.indexOf('--spec') + 1]; const s = fs.readFileSync(sf, 'utf8'); const o = a.indexOf('--out');",
  "fs.appendFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'calls.log'), `${o > 0 ? 'out' : 'stdout'} ${sf}\\n`);",
  `if (s.includes('${REFUSE_WORD}')) { console.log('REFUSED: generated brief carries a forbidden whole name (1); fix the spec text'); process.exit(1); }`,
  "if (o > 0) fs.writeFileSync(a[o + 1], `FAKE BRIEF\\n${s}`); else console.log(`FAKE BRIEF\\n${s}`);",
  '',
].join('\n');
// speed fix after the station FAIL (task-498, RR-0751): the board of each option set is built ONCE (git init, backlog init, the card, the plan evidence) and copied per case
// (fs.cpSync); every case still gets its own board, base, worktree path and panel-tools folder, so no case sees another one's writes
const FIXTURE_BOARDS = new Map<string, { dir: string; task: string }>();
function fixtureBoard(opts: Parameters<typeof fixture>[0] = {}): { board: string; task: string } {
  const { hook: _hook, ...key } = opts; void _hook;
  const k = JSON.stringify(key);
  let t = FIXTURE_BOARDS.get(k);
  if (!t) {
    const board = makeProject();
    const type = opts.type ?? 'build'; // task-493 F4 (pending open item 9): the default card is a build card; type '' asks for the typeless case
    fs.mkdirSync(path.join(board, 'backlog/milestones'), { recursive: true });
    fs.writeFileSync(path.join(board, 'backlog/milestones/m-0 - foundations.md'), `---\nid: m-0\ntitle: "Increment 1·A Foundations [${opts.letter ?? 'F'}]"\n---\n\n## Description\n\nx\n`);
    fs.writeFileSync(path.join(board, '.gitignore'), '.board/\n.cursor/active_task*\n');
    fs.mkdirSync(path.join(board, '.cursor'), { recursive: true });
    fs.writeFileSync(path.join(board, '.cursor/active_task.md'), '# Active Task: the plan\n');
    fs.mkdirSync(path.join(board, 'mcbylaws'), { recursive: true }); // the table reuses this path map (globs_from)
    fs.copyFileSync(path.join(__dirname, '../../../mcbylaws/protected-paths.json'), path.join(board, 'mcbylaws/protected-paths.json'));
    fs.mkdirSync(path.join(board, 'mobile'), { recursive: true });
    fs.writeFileSync(path.join(board, 'mobile/.keep'), '');
    if (opts.light) { fs.mkdirSync(path.join(board, 'mobile/src/constants'), { recursive: true }); fs.writeFileSync(path.join(board, 'mobile/src/constants/reportPage.ts'), 'export const A = 1;\n'); } // task-547: the light card's file is tracked on the board
    const task = mk(board, opts.title ?? 'Launch me', ['-d', `Launch description text.${opts.light ? '\n\nPath: light' : ''}${opts.files === null ? '' : `\n\nFiles: ${opts.files ?? 'scripts/analysis/thing.mjs'}`}`, ...(type ? ['--type', type] : []), '--ac', AC, '--ref', 'docs/a.md', '--doc', 'docs/b.md', ...(opts.noMilestone ? [] : ['-m', 'm-0']), ...(opts.status ? ['-s', opts.status] : [])]);
    git(board, 'add', '-A'); git(board, 'commit', '-q', '-m', 'fixture');
    if (['build', 'fix'].includes(type) && !opts.noMilestone && !opts.noEvidence) plantEvidence(board, task);
    t = { dir: board, task };
    FIXTURE_BOARDS.set(k, t);
  }
  const board = path.join(tmp('lane-board'), 'board');
  copyBoard(t.dir, board);
  return { board, task: t.task };
}
function fixture(opts: { status?: string; hook?: boolean; files?: string | null; type?: string; letter?: string; noMilestone?: boolean; noEvidence?: boolean; title?: string; light?: boolean } = {}): Fx {
  const base = tmp('lane');
  const { board, task } = fixtureBoard(opts);
  if (opts.hook) { const h = path.join(board, '.git/hooks/pre-commit'); fs.writeFileSync(h, '#!/bin/sh\nexit 1\n'); fs.chmodSync(h, 0o755); }
  const main = path.join(base, 'main');
  fs.mkdirSync(path.join(main, 'node_modules'), { recursive: true }); fs.mkdirSync(path.join(main, 'mobile/node_modules'), { recursive: true });
  const pt = path.join(base, 'panel-tools'); fs.mkdirSync(pt);
  fs.writeFileSync(path.join(pt, 'brief.mjs'), FAKE_BRIEF);
  const wt = path.join(base, 'wt-t1');
  const args = ['--task', task, '--lane', 'BL-T1', '--board', board, '--worktree', wt, '--lane-dir', path.join(base, 'lane-dir'), '--main', main, '--panel-tools', pt, '--backlog-bin', backlogBin(), '--date', '2026-11-19'];
  return { board, base, wt, main, pt, task, args };
}
const lane = (f: Fx, extra: string[] = []) => run('node', [SCRIPT, ...f.args, ...extra], { env: ID });
const statusOf = (f: Fx) => /^Status: .*?(\w+)$/m.exec(backlog(f.board, ['task', 'view', f.task, '--plain']).stdout)?.[1];
const refused = (r: { status: number | null; stdout: string; stderr: string }, re: RegExp) => { expect(r.status, r.stdout + r.stderr).toBe(3); const lines = r.stderr.trim().split('\n'); expect(lines).toHaveLength(1); expect(lines[0]).toMatch(re); };

// task-509 C1 (plan section 5): two station runs threw ENOENT on .git/objects inside the first copy of a just-built fixture board;
// the copy is retried on ENOENT (3 attempts in all, the partial destination removed between them) and any other error is rethrown at once
describe('copyBoard: the fixture board copy retries a vanished file (task-509 C1)', () => {
  const errOf = (code: string) => Object.assign(new Error(`${code}: copy failed`), { code });
  const srcBoard = () => { const s = path.join(tmp('cb-src'), 'board'); fs.mkdirSync(path.join(s, '.git/objects'), { recursive: true }); fs.writeFileSync(path.join(s, '.git/config'), 'x\n'); return s; };
  it('R1: ENOENT once, then the copy succeeds: copyBoard returns and the destination holds the files', () => {
    const src = srcBoard(); const dest = path.join(tmp('cb-dest'), 'board');
    let calls = 0;
    copyBoard(src, dest, (s, d) => { calls += 1; if (calls === 1) { fs.mkdirSync(d, { recursive: true }); throw errOf('ENOENT'); } cpBoard(s, d); });
    expect(calls).toBe(2);
    expect(fs.readFileSync(path.join(dest, '.git/config'), 'utf8')).toBe('x\n');
  });
  it('R2: ENOENT three times: the third error is thrown after 3 calls and the destination was removed between calls', () => {
    const src = srcBoard(); const dest = path.join(tmp('cb-dest'), 'board');
    const seen: boolean[] = [];
    const errs: Error[] = [];
    const cp: CopyFn = (_s, d) => { seen.push(fs.existsSync(d)); fs.mkdirSync(d, { recursive: true }); const e = errOf('ENOENT'); errs.push(e); throw e; };
    let thrown: unknown;
    try { copyBoard(src, dest, cp); } catch (e) { thrown = e; }
    expect(errs).toHaveLength(3);
    expect(thrown).toBe(errs[2]);
    expect(seen).toEqual([false, false, false]);
  });
  it('R3: EACCES once: rethrown at once after 1 call', () => {
    const src = srcBoard(); const dest = path.join(tmp('cb-dest'), 'board');
    let calls = 0;
    const e1 = errOf('EACCES');
    expect(() => copyBoard(src, dest, () => { calls += 1; throw e1; })).toThrow(e1);
    expect(calls).toBe(1);
  });
});

describe('backlog-lane refusals (AC #2): exit 3, one line, nothing written', () => {
  for (const s of ['RUNNING', 'BUILT', 'DONE']) {
    it(`refuses a task in status ${s}`, () => {
      const f = fixture({ status: s });
      refused(lane(f), new RegExp(`not LATER or WAITS.*${s}`));
      expect(fs.existsSync(f.wt)).toBe(false);
    });
  }
  it('accepts WAITS as well as LATER (dry-run)', () => {
    const f = fixture({ status: 'WAITS' });
    expect(lane(f, ['--dry-run']).status).toBe(0);
  });
  it('refuses a missing worktree parent', () => {
    const f = fixture();
    refused(lane(f, ['--worktree', path.join(f.base, 'nope/deeper/wt')]), /worktree parent .* does not exist/);
  });
  it('refuses an existing worktree directory', () => {
    const f = fixture(); fs.mkdirSync(f.wt);
    refused(lane(f), /worktree .* already exists/);
    expect(statusOf(f)).toBe('LATER');
  });
  it('refuses an existing branch', () => {
    const f = fixture(); git(f.board, 'branch', 'wf2/t1');
    refused(lane(f), /branch wf2\/t1 already exists/);
  });
  it('refuses a dirty board: a modified file outside backlog/ (and an untracked one), but not a change inside backlog/', () => {
    const f = fixture();
    fs.writeFileSync(path.join(f.board, 'mobile/.keep'), 'edited');
    refused(lane(f), /board checkout .* dirty outside backlog\/.*mobile\/\.keep/);
    git(f.board, 'checkout', '--', 'mobile/.keep');
    fs.writeFileSync(path.join(f.board, 'stray.txt'), 'x');
    refused(lane(f), /dirty outside backlog\/.*stray\.txt/);
    fs.rmSync(path.join(f.board, 'stray.txt'));
    fs.appendFileSync(path.join(f.board, 'backlog/milestones/m-0 - foundations.md'), '\nmore\n');
    fs.symlinkSync(f.main, path.join(f.board, 'mobile/node_modules'));
    expect(lane(f, ['--dry-run']).status).toBe(0);
  });
  it('refuses a missing backlog binary, a bad lane name, a missing task and a missing input', () => {
    const f = fixture();
    refused(lane(f, ['--backlog-bin', path.join(f.base, 'nobin')]), /backlog binary not found/);
    refused(lane(f, ['--lane', '../x']), /lane name/);
    refused(lane(f, ['--task', 'task-999']), /task-999 not found/);
    refused(lane(f, ['--main', path.join(f.base, 'nomain')]), /node_modules .* not found/);
    refused(lane(f, ['--panel-tools', path.join(f.base, 'nopt')]), /brief\.mjs not found/);
  });
  it('exits 2 on a usage error (no --task)', () => {
    const r = run('node', [SCRIPT, '--lane', 'x'], { env: ID });
    expect(r.status).toBe(2);
  });
});

describe('backlog-lane --dry-run (AC #3): prints every command, writes nothing', () => {
  it('prints take, kickstart, worktree add, two ln, cp, backlog-brief, brief.mjs and a BRIEF-FILE line, and changes nothing', () => {
    const f = fixture();
    const headBefore = git(f.board, 'rev-parse', 'HEAD').stdout.trim();
    const r = lane(f, ['--dry-run']);
    expect(r.status, r.stderr).toBe(0);
    const o = r.stdout;
    expect(o).toMatch(/backlog task edit task-\d+ -s RUNNING -a @lane-BL-T1 --append-notes '2026-11-19 taken on the board at lane launch \(lane BL-T1, worktree .*, branch wf2\/t1\), RR-0240'/);
    expect(o).toMatch(/launchctl kickstart -k gui\/\d+\/com\.maxbld\.board-commit/);
    expect(o).toMatch(/git worktree add -b wf2\/t1 .*wt-t1 '?<board HEAD after the take commit>'?/);
    expect(o.match(/\bln -s /g)).toHaveLength(2);
    expect(o).toMatch(/ln -s .*main\/node_modules .*wt-t1\/node_modules/);
    expect(o).toMatch(/ln -s .*main\/mobile\/node_modules .*wt-t1\/mobile\/node_modules/);
    expect(o).toMatch(/cp .*\.cursor\/active_task\.md .*wt-t1\/\.cursor\/active_task\.md/);
    expect(o).toMatch(/node .*backlog-brief\.mjs --task task-\d+ --lane BL-T1 --stage 1 --root .*wt-t1 --date 2026-11-19 > .*G1-task-\d+\.md/);
    expect(o).toMatch(/node .*panel-tools\/brief\.mjs --spec .*task\.json --out .*BRIEF\.md/);
    expect(o).toMatch(/^BRIEF-FILE: .*BRIEF\.md sha256=<sha256 of the brief>$/m);
    expect(fs.existsSync(f.wt)).toBe(false);
    expect(fs.existsSync(path.join(f.base, 'lane-dir'))).toBe(false);
    expect(git(f.board, 'rev-parse', 'HEAD').stdout.trim()).toBe(headBefore);
    expect(statusOf(f)).toBe('LATER');
  });
  it('quotes paths with spaces and the middle dot', () => {
    const f = fixture();
    const base = path.join(f.base, 'with space·dot'); fs.mkdirSync(base);
    const r = lane(f, ['--dry-run', '--worktree', path.join(base, 'wt x')]);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toContain(`'${path.join(base, 'wt x')}'`);
    expect(r.stdout).toContain(`'${path.join(base, 'wt x', 'node_modules')}'`);
  });
  it('prints the task.json it would write: required fields, outputs from the AC paths, writeScope without a file, groups from the milestone', () => {
    const f = fixture();
    const r = lane(f, ['--dry-run']);
    const spec = JSON.parse(/^TASK-JSON .*?: (\{.*\})$/m.exec(r.stdout)?.[1] ?? 'null');
    expect(spec).not.toBeNull();
    expect(spec.lane).toBe('BL-T1');
    expect(spec.goal).toMatch(/^Launch me[\s\S]*Launch description text\./);
    expect(spec.groups).toEqual(['F']);
    expect(spec.writeScope).toEqual([path.join(f.base, 'lane-dir'), f.wt]);
    expect(spec.outputs).toEqual(expect.arrayContaining([path.join(f.wt, 'scripts/analysis/thing.mjs'), path.join(f.wt, 'docs/out/NOTES.md'), path.join(f.base, 'lane-dir/REPORT.md')]));
    expect(spec.inputs.join('\n')).toMatch(/G1-task-\d+\.md/);
    expect(spec.inputs.join('\n')).toContain('backlog task view');
    expect(spec.inputs.join('\n')).toContain('docs/a.md');
    expect(spec.inputs.join('\n')).toContain('docs/b.md');
    expect(spec.extra.join('\n')).toMatch(/^Ticket: task-\d+/m);
    expect(spec.extra.join('\n')).toContain('scripts/deepseek-review.js review <diff file>'); // RR-0374: output lenses only, no plan review command
  });
  // task-436 T1 (RR-0385, decision-170): the builder's model is printed on the line directly before BRIEF-FILE and the split is in the brief's extra
  it('T1 dry run: the second-to-last line is AGENT-MODEL: opus, the last is BRIEF-FILE, and extra carries the Opus/Sonnet split', () => {
    const f = fixture();
    const r = lane(f, ['--dry-run']);
    expect(r.status, r.stderr).toBe(0);
    const lines = r.stdout.trim().split('\n');
    expect(lines[lines.length - 2]).toMatch(/^AGENT-MODEL: opus \(RR-0385/);
    expect(lines[lines.length - 1]).toMatch(/^BRIEF-FILE: /);
    const spec = JSON.parse(/^TASK-JSON .*?: (\{.*\})$/m.exec(r.stdout)?.[1] ?? 'null');
    expect(spec, r.stdout).not.toBeNull();
    expect(spec.extra.join('\n')).toContain('runs on Opus');
    expect(spec.extra.join('\n')).toContain('every grounder run on Sonnet');
  });
  // task-437 T1 (RR-0385 items 3 and 4, decision-170): the brief states the two-round rule and the round-2 MED form
  it('task-437 T1 dry run: extra states two output rounds at most, the round-2 MED form ruling:RR-0385 and LOW/NIT not fixed or folded; no "r3, ..."', () => {
    const f = fixture();
    const r = lane(f, ['--dry-run']);
    expect(r.status, r.stderr).toBe(0);
    const spec = JSON.parse(/^TASK-JSON .*?: (\{.*\})$/m.exec(r.stdout)?.[1] ?? 'null');
    expect(spec, r.stdout).not.toBeNull();
    const extra = spec.extra.join('\n') as string;
    expect(extra).toContain('two output rounds at most');
    expect(extra).toContain('ruling:RR-0385');
    expect(extra).toContain('not fixed or folded');
    expect(extra).not.toContain('r3, ...');
  });
});

describe('backlog-lane real launch on the temp board (AC #1)', () => {
  it('takes the task, waits for the job commit, cuts the worktree, links, writes G1 and task.json, runs brief.mjs and prints BRIEF-FILE with its sha256', () => {
    const f = fixture();
    const head0 = git(f.board, 'rev-parse', 'HEAD').stdout.trim();
    const r = lane(f, ['--no-launchd']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(statusOf(f)).toBe('RUNNING');
    const view = backlog(f.board, ['task', 'view', f.task, '--plain']).stdout;
    expect(view).toContain('Assignee: @lane-BL-T1');
    expect(view).toMatch(/taken on the board at lane launch \(lane BL-T1, worktree .*wt-t1, branch wf2\/t1\), RR-0240/);
    expect(git(f.board, 'status', '--porcelain', '--', 'backlog').stdout.trim()).toBe('');
    const head1 = git(f.board, 'rev-parse', 'HEAD').stdout.trim();
    expect(head1).not.toBe(head0);
    expect(git(f.wt, 'rev-parse', 'HEAD').stdout.trim()).toBe(head1);
    expect(git(f.wt, 'rev-parse', '--abbrev-ref', 'HEAD').stdout.trim()).toBe('wf2/t1');
    expect(fs.readlinkSync(path.join(f.wt, 'node_modules'))).toBe(path.join(f.main, 'node_modules'));
    expect(fs.readlinkSync(path.join(f.wt, 'mobile/node_modules'))).toBe(path.join(f.main, 'mobile/node_modules'));
    expect(fs.readFileSync(path.join(f.wt, '.cursor/active_task.md'), 'utf8')).toBe('# Active Task: the plan\n');
    const ld = path.join(f.base, 'lane-dir');
    expect(fs.readFileSync(path.join(ld, `G1-${f.task}.md`), 'utf8')).toMatch(new RegExp(`^Ticket: ${f.task} .* · lane BL-T1 · stage 1`, 'm'));
    const spec = JSON.parse(fs.readFileSync(path.join(ld, 'task.json'), 'utf8'));
    for (const k of ['lane', 'goal', 'inputs', 'outputs', 'groups', 'writeScope']) expect(spec[k], k).toBeTruthy();
    for (const w of spec.writeScope) expect(fs.statSync(w).isDirectory()).toBe(true);
    const brief = fs.readFileSync(path.join(ld, 'BRIEF.md'));
    expect(brief.toString()).toMatch(/^FAKE BRIEF/);
    const sha = crypto.createHash('sha256').update(brief).digest('hex');
    expect(r.stdout.trim().split('\n').pop()).toBe(`BRIEF-FILE: ${path.join(ld, 'BRIEF.md')} sha256=${sha}`);
    expect(fs.existsSync(path.join(f.wt, `docs/reports/reviews/${f.task}/context-r1.md`))).toBe(true);
  });
  it('uses --spec instead of a generated task.json when given', () => {
    const f = fixture();
    const spec = path.join(f.base, 'mine.json');
    fs.writeFileSync(spec, JSON.stringify({ lane: 'BL-T1', goal: 'g', outputs: ['o'], writeScope: [f.base], groups: ['F'] }));
    const r = lane(f, ['--no-launchd', '--spec', spec]);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(fs.existsSync(path.join(f.base, 'lane-dir/task.json'))).toBe(false);
    expect(fs.readFileSync(path.join(f.base, 'lane-dir/BRIEF.md'), 'utf8')).toContain('"goal":"g"');
  });
  // task-436 T2 and T3 (RR-0385, decision-170). The model line is written as a literal: the script exports nothing (GROUNDER-PLAN.md, plan-plan-review-deepseek#19).
  const MODEL_LINE = 'Model (RR-0385, decision-170): this lane is the building seat and runs on Opus; the reality-check, integration and regression seats and every grounder run on Sonnet; the review lenses are DeepSeek.';
  it('T2 real launch: the line before the last is AGENT-MODEL: opus and BRIEF.md carries the split; the last line is still BRIEF-FILE', () => {
    const f = fixture();
    const r = lane(f, ['--no-launchd']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const lines = r.stdout.trim().split('\n');
    expect(lines[lines.length - 2]).toMatch(/^AGENT-MODEL: opus \(RR-0385/);
    expect(lines[lines.length - 1]).toMatch(/^BRIEF-FILE: \S+ sha256=[0-9a-f]{64}$/);
    expect(fs.readFileSync(path.join(f.base, 'lane-dir/BRIEF.md'), 'utf8')).toContain('runs on Opus');
  });
  it('T3 (a) --spec with no extra: the merged extra ends with the model line, once', () => {
    const f = fixture();
    const spec = path.join(f.base, 'mine.json');
    fs.writeFileSync(spec, JSON.stringify({ lane: 'BL-T1', goal: 'g', outputs: ['o'], writeScope: [f.base], groups: ['F'] }));
    const r = lane(f, ['--no-launchd', '--spec', spec]);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const extra = JSON.parse(fs.readFileSync(path.join(f.base, 'lane-dir/task.merged.json'), 'utf8')).extra as string[];
    expect(extra[extra.length - 1]).toBe(MODEL_LINE);
    expect(extra.filter((x) => x === MODEL_LINE)).toHaveLength(1);
  });
  it('T3 (b) --spec whose extra already holds the model line: it ends with it, once (survive-the-fix lock)', () => {
    const f = fixture();
    const spec = path.join(f.base, 'mine.json');
    fs.writeFileSync(spec, JSON.stringify({ lane: 'BL-T1', goal: 'g', outputs: ['o'], writeScope: [f.base], groups: ['F'], extra: ['own extra', 'Compliance lens, ONCE PER RULE LIST (given)', MODEL_LINE] }));
    const r = lane(f, ['--no-launchd', '--spec', spec]);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const extra = JSON.parse(fs.readFileSync(path.join(f.base, 'lane-dir/task.merged.json'), 'utf8')).extra as string[];
    expect(extra[extra.length - 1]).toBe(MODEL_LINE);
    expect(extra.filter((x) => x === MODEL_LINE)).toHaveLength(1);
  });
  it('refuses after the wait when the job commit never lands, naming the state and the recovery command (exit 3, one line)', () => {
    const f = fixture({ hook: true });
    const r = lane(f, ['--no-launchd', '--wait-ms', '1500']);
    refused(r, /board commit did not land within 1500 ms.*backlog task edit task-\d+ -s LATER -a ''/);
    expect(fs.existsSync(f.wt)).toBe(false);
  });
});

// task-358 (REVIEW.LENSES): the brief names the Spec 08 lens set (08_agents.md:334 "NEVER run one generic pass") for plan and output review, by task type.
describe('backlog-lane review line names the lens set (task-358)', () => {
  const lensBrief = (type: string | null, files: string) => {
    const f = fixture({ type: type ?? '', files }); // task-493 F4: fixture() types the card and plants the evidence of a build or fix card itself
    const r = lane(f, ['--dry-run']);
    const spec = JSON.parse(/^TASK-JSON .*?: (\{.*\})$/m.exec(r.stdout)?.[1] ?? 'null');
    expect(spec, r.stdout + r.stderr).not.toBeNull();
    return spec.extra.join('\n') as string;
  };
  it('a build on a surface: code-review alone (task-460: no compliance, ux or error-paths at output), in parallel, outputs out-<lens>.txt (no plan lens: RR-0374), a separate grounder rules in GROUNDER.md; no security', () => {
    const e = lensBrief('build', 'mobile/app/(app)/x.tsx, src/tests/');
    expect(e).toContain('lens-code-review.md');
    for (const l of ['lens-compliance.md', 'lens-ux.md', 'lens-error-paths.md', 'lens-security.md']) expect(e).not.toContain(l);
    expect(e).not.toContain('plan-review-deepseek.md'); // task-423 D2: the brief orders no plan stage
    expect(e).not.toMatch(/plan review/i);
    expect(e).toMatch(/output review/i);
    expect(e).toContain('in parallel');
    // the output names agree with the layout sentence and the close check (task-407 fold: the old r1-<lens>.txt / round 2 / TRIAGE.md wording contradicted both)
    expect(e).toContain('outputs out-<lens>.txt in the lane report dir');
    expect(e).not.toContain('outputs plan-<lens>.txt');
    expect(e).not.toContain('r1-<lens>.txt');
    expect(e).not.toContain('TRIAGE.md');
    expect(e).toContain('a separate grounder rules every finding in GROUNDER.md');
    expect(e).toContain('NEVER run one generic pass');
  });
  // task-407 (V2.LAYOUT): the close check reads lens outputs only directly in docs/reports/lanes/<date>/<lane>/ (plan-/out-/in- names); two lanes filed in subfolders because the brief never said so.
  // one text in two files (brief: backlog-lane.mjs, refusal: scripts/hooks/check-lane-close.mjs): parity pin, the shared fragments must be in both sources
  const LAYOUT_NAMES = 'plan-<lens>[-<list id>][-pN].txt, out-<lens>[-<list id>][-pN].txt, in-<same name>';
  it('PARITY: the layout fragments the brief states are the ones the close check refusal states (names, subfolder examples, the rN round form, fix-*.txt)', () => {
    const src = (p: string) => fs.readFileSync(path.join(ROOT, p), 'utf8');
    for (const p of ['scripts/analysis/backlog-lane.mjs', 'scripts/hooks/check-lane-close.mjs']) {
      for (const frag of [LAYOUT_NAMES, '(lens-plan/, lens-out/, stage2/)', 'out-<lens>[-<list id>]-rN.txt', 'fix-*.txt', 'never stands in for a round-1 name']) expect(src(p), `${p} lacks: ${frag}`).toContain(frag); // task-448 (RR-0424): the brief and the refusal message say the same
    }
  });
  it('task-470 T7 (RR-0511 piece 3): the brief states the test-only skip with STATION.pass and keeps the whole-range round 2 under the SAME names for a fix that touches non-test code', () => {
    const e = lensBrief('build', 'scripts/analysis/x.mjs, src/tests/');
    expect(e).toContain('STATION.pass');
    expect(e).toContain('touches test files only');
    expect(e).toContain('under the SAME names');
    expect(e).toContain('the narrowed round 2 is task-509'); // task-498 C1: re-pinned from task-414 (RR-0762 D1 moved the narrowed round 2 to task-509)
    expect(e).not.toContain('task-414');
    // task-540 B (re-pin): a non-test fix stands with STATION.pass and FIX-CHECK.md, signed by an agent that is not the lane; without them the whole-range round 2 is owed
    expect(e).toContain('FIX-CHECK.md');
    expect(e).toContain('an agent that is not the lane');
  });
  it('G6 (task-540 G): a board whose close check names REVIEW_FORM single gives a build brief the single line (the reviewer command, in-out-single.txt, FIX-CHECK, the compliance marker); with no export the lens text is unchanged', () => {
    const f = fixture({ type: 'build', files: 'scripts/analysis/x.mjs, src/tests/' });
    const lensRun = lane(f, ['--dry-run']);
    const specOf = (r: { stdout: string }) => JSON.parse(/^TASK-JSON .*?: (\{.*\})$/m.exec(r.stdout)?.[1] ?? 'null') as { extra: string[] } | null;
    const lensText = specOf(lensRun)?.extra.join('\n') ?? '';
    expect(lensText).toContain('Review lens set (Spec 08 section 7 rule 4');
    fs.mkdirSync(path.join(f.board, 'scripts/hooks'), { recursive: true });
    fs.writeFileSync(path.join(f.board, 'scripts/hooks/check-lane-close.mjs'), "export const REVIEW_FORM = 'single';\n");
    git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'the switch on the board');
    const r = lane(f, ['--dry-run']);
    const e = specOf(r)?.extra.join('\n') ?? '';
    expect(e, r.stdout + r.stderr).toContain('Review form single (REVIEW_FORM in scripts/hooks/check-lane-close.mjs');
    expect(e).toContain(`node scripts/analysis/backlog-brief.mjs --reviewer --task ${f.task} --lane BL-T1`);
    expect(e).toContain('in-out-single.txt');
    expect(e).toContain('FIX-CHECK.md');
    expect(e).toMatch(/Compliance lens, ONCE PER RULE LIST[^\n]*none for this task/);
    expect(e).not.toContain('Review lens set (Spec 08 section 7 rule 4');
  });
  it('every brief, build or record-only, states the one folder, the file names, the round-2 form and that the compliance lens reviews the whole change (split, never trimmed)', () => {
    for (const e of [lensBrief('build', 'scripts/analysis/x.mjs, src/tests/'), lensBrief('record', 'docs/specs/00-architecture/08_agents.md')]) {
      expect(e).toMatch(/REVIEW FILES GO IN ONE PLACE: docs\/reports\/lanes\/\d{4}-\d{2}-\d{2}\/\S+\/ directly \(no subfolders/);
      expect(e).toContain(LAYOUT_NAMES);
      expect(e).toContain('in-<same name>');
      expect(e).toContain('out-<lens>[-<list id>]-rN.txt');
      expect(e).toContain('under the SAME names'); // task-448 (RR-0422): a fix round re-makes the review files under the same names
      expect(e).toContain('fix-*.txt');
      // V2.WHOLE (task-410): lens-input splits the rule list at its headings AND, when the diff leaves no room for a list part, the DIFF at file boundaries (the tool, never by hand)
      expect(e).toContain('Every output lens reviews the WHOLE change'); // task-460 (plan Q6)
      // task-483 item 1 (L1, fold F5): the brief gives the close check's own command, not a hand-built git diff
      expect(e).toMatch(/make the diff with `node scripts\/hooks\/check-lane-close\.mjs --review-diff task-\d+ > <diff file>`/);
      expect(e).not.toContain('git -c core.quotepath=false diff --no-ext-diff');
      expect(e).not.toContain('-S@lane-');
      expect(e).toContain('the base is the task\'s launch commit on the board');
      expect(e).not.toContain(':(exclude,glob)');
      expect(e).toContain('the card\'s own task file are left out');
      expect(e).toContain('lens-input splits the rule list at its headings and, when the diff leaves no room for a list part, splits the DIFF at file boundaries into chunks (never by hand, never inside a file)');
      expect(e).toContain('each chunk goes against every list part');
      expect(e).toContain('stamped chunk c of m with its path list');
      expect(e).toContain('out-<lens>-pN.txt');
      expect(e).toContain('one file alone over the room is refused naming the file and its size: report that to the orchestrator at once');
      expect(e).toContain('The close check recomputes the changed paths of the task range');
      expect(e).toContain('closes in TWO commits (Spec 137 Rule 3 as amended for lane build and fix tasks): the work (code, tests, task notes) lands first; the closing commit carries only the lane');
      expect(e).not.toMatch(/the diff is never split or trimmed to core files/);
      expect(e).not.toMatch(/puts the whole diff in every part/);
      expect(e).not.toMatch(/a diff over the review tool's bound is split/);
    }
  });
  // task-483 item 5b (RR-0679, RR-0683): every generated brief states lane practices 1 to 3 of the Spec 137 note (2026-12-02); text only, no new check. task-498 C1: four practices, the fourth in build and fix briefs only
  it('L2: every brief, build or record-only, holds lane practice lines 1 to 3; practice 4 is in build and fix briefs only', () => {
    for (const e of [lensBrief('build', 'scripts/analysis/x.mjs, src/tests/'), lensBrief('record', 'docs/specs/00-architecture/08_agents.md')]) {
      expect(e).toContain('Lane practice 1 (RR-0679, RR-0683; Spec 137 note 2026-12-02): after launch only the lane writes its card file');
      expect(e).toContain('the orchestrator sends rulings as text; the lane makes the board merges into its own worktree, of a board commit the orchestrator names');
      expect(e).not.toContain('makes the board merges into the lane');
      expect(e).toContain('of a board commit the orchestrator names, and its proving merge comes before its last station run; a later merge needs a new close (RR-0820'); // task-527 section 4 (d)
      expect(e).toContain('Lane practice 2 (RR-0679, RR-0683; Spec 137 note 2026-12-02): the orchestrator starts the separate grounder the moment the review inputs are committed');
      expect(e).toContain('node scripts/hooks/check-lane-close.mjs --outcomes <lane report dir>');
      expect(e).toContain('Lane practice 3 (RR-0679, RR-0683; Spec 137 note 2026-12-02): commit at a boundary');
      expect(e).toContain('run the station after each large commit, not once at the end');
    }
    const specText = fs.readFileSync(path.join(ROOT, 'docs/specs/00-architecture/137_mcqueue.md'), 'utf8');
    expect(specText.split('(M-246, prior text kept; task-515, lane mcfix515;').length - 1).toBe(1);
    const note = specText.split('\n').find((l) => l.startsWith('Dated note 2026-12-02 (M-246, prior text kept; task-483 item 5a')) ?? '';
    expect(note).toContain('the orchestrator sends rulings as text and makes the board merges into the lane;');
    expect(note).toContain('RR-0820');
    expect(note).toContain('the lane makes the board merges into its own worktree, of a board commit the orchestrator names');
    expect(note).toContain('Dated note 2026-12-08 (M-246, prior text kept; task-527, lane mctools527;'); expect(note).toContain('and its proving merge comes before its last station run; a later merge needs a new close'); // task-527 section 4 (d)
  });
  // task-509 C2 (plan section 1(c)): the merge sentence of Spec 137 7.4 is a line of every brief; one parity assertion reads it from 7.4, so the two copies cannot drift
  it('L3: every brief, build or record-only, holds the 7.4 merge sentence, read from Spec 137', () => {
    const spec = fs.readFileSync(path.join(ROOT, 'docs/specs/00-architecture/137_mcqueue.md'), 'utf8');
    const sentence = /A merge of a named board commit into a lane, whoever makes it,[^\n]*/.exec(spec)?.[0] ?? '';
    expect(sentence).toContain('git merge --no-ff --no-commit <commit>, then git commit');
    for (const e of [lensBrief('build', 'scripts/analysis/x.mjs, src/tests/'), lensBrief('record', 'docs/specs/00-architecture/08_agents.md')]) expect(e).toContain(sentence);
  });
  // task-498 C1 (RR-0751, "yes to both"): lane practice 4, the station suite on the last work commit before the review inputs, said in build and fix briefs only
  it('SO1: build and fix briefs hold lane practice 4 (only after STATION PASS); a record-only brief does not', () => {
    for (const ty of ['build', 'fix']) {
      const e = lensBrief(ty, 'scripts/analysis/x.mjs, src/tests/');
      // task-516 part A (RR-0751, RR-0839): the lane runs the station suite, not the orchestrator
      expect(e, ty).toContain('Lane practice 4 (RR-0751, RR-0839; Spec 137 note 2026-12-02, dated 2026-12-04, corrected 2026-12-06): the lane runs the station suite on its last work commit (bash ~/Buildo-scratch/push-station/station.sh suite <lane worktree>)');
      expect(e, ty).toContain('with the worktree clean (everything committed, saved reports included)');
      expect(e, ty).toContain('writes and commits nothing until the run ends');
      expect(e, ty).toContain('one suite at a time');
      expect(e, ty).toContain('never run two at once');
      expect(e, ty).toContain('only after STATION PASS on that commit');
      expect(e, ty).toContain('read with station.sh status <lane worktree>');
      expect(e, ty).toContain('the orchestrator writes nothing into the lane worktree while the run is live');
      expect(e, ty).not.toContain('the orchestrator runs the station suite');
    }
    const r = lensBrief('record', 'docs/specs/00-architecture/08_agents.md');
    expect(r).not.toContain('Lane practice 4');
    expect(r).not.toContain('only after STATION PASS');
    // the Spec 137 note: prior text kept, one dated note of task-516 part A appended on the same line
    const specText = fs.readFileSync(path.join(ROOT, 'docs/specs/00-architecture/137_mcqueue.md'), 'utf8');
    expect(specText.split('(M-246, prior text kept; task-516 part A, lane mcfix516;').length - 1).toBe(1);
    const note = specText.split('\n').find((l) => l.startsWith('Dated note 2026-12-02 (M-246, prior text kept; task-483 item 5a')) ?? '';
    expect(note).toContain('(4) the orchestrator runs the station suite');
    expect(note).toContain('RR-0839');
    expect(note).toContain('the lane runs the station suite on its last work commit (bash ~/Buildo-scratch/push-station/station.sh suite <lane worktree>) with the worktree clean (everything committed, saved reports included), and writes and commits nothing until the run ends (the station refuses a dirty worktree and fails a run whose worktree changed); the station allows one suite at a time, so a refusal for a held lock means wait and run it again, never run two at once; the lane makes its review inputs only after STATION PASS on that commit, read with station.sh status <lane worktree>; the orchestrator writes nothing into the lane worktree while the run is live');
    expect(specText.split('the orchestrator runs the station suite').length - 1).toBe(1);
  });
  // task-375 FIX.TOOLS D11 (Spec 08 section 7 rule 4 dated note, 08_agents.md:338; scripts/deepseek-review.js:189 fills "(no pasted context provided)" when --context is absent):
  // every plan lens command carries --context, as the output lens commands do.
  it('task-423 D2: the brief orders no plan lens; every output lens command carries --context, and the --context value is not a flag', () => {
    const e = lensBrief('build', 'scripts/analysis/x.mjs, src/tests/');
    expect(e).not.toMatch(/Plan review lenses/);
    const seg = /Output review lenses[^:]*: ([\s\S]*?)\. Compliance lens/.exec(e)?.[1] ?? '';
    const cmd = /each `([^`]+)`/.exec(seg)?.[1] ?? '';
    expect(seg).toContain('lens-code-review.md');
    expect(cmd).toContain('scripts/deepseek-review.js review');
    expect(cmd).toMatch(/--template \.claude\/review-templates\/<lens file> --context docs\/reports\/reviews\/\S+\/context-r2\.md --section "Task"/);
  });
  // task-375 A3: every lens command passes the committed context (context-r1.md) and one --section per CONTEXT_SECTIONS entry; no command leaves a lens on the placeholder
  it('A3: plan, output and compliance commands all pass the committed context and the five sections; the date name and the pasted-context placeholder are gone', () => {
    const e = lensBrief('build', 'scripts/analysis/x.mjs, src/tests/');
    const SECT = '--section "Task" --section "Description" --section "Acceptance criteria" --section "Decisions naming this task" --section "Implementation Notes"';
    const ctx = /docs\/reports\/reviews\/\S+?\/context-r2\.md/.exec(e)?.[0] ?? '(none)';
    expect(ctx).not.toBe('(none)');
    const cmds = e.match(/scripts\/deepseek-review\.js review [^`]*/g) ?? [];
    expect(cmds.length).toBeGreaterThanOrEqual(1); // the output lens command (task-460: no compliance command for a build); no plan lens (RR-0374)
    for (const c of cmds) { expect(c, c).toContain(`--context ${ctx}`); expect(c, c).toContain(SECT); }
    expect(e).not.toContain('<pasted-context file>');
    expect(e).not.toMatch(/context-<date>|context-20\d\d/);
    expect(e).not.toContain('lens-input --list L'); // task-460: a build brief orders no compliance run at output
    expect(lensBrief('record', 'docs/specs/00-architecture/08_agents.md')).toContain('lens-input --list L --context docs/reports/reviews/'); // task-493 F4: a record card with a docs-only Files line (a non-code type naming code files is refused) // the per-document form is the default (RR-0374) where lists are asked
    expect(e).not.toContain('plan: --material-from'); // no plan stage
    expect(e).toMatch(/lens-input --context \S+ --material <diff file>/);
  });
  // task-432 (INPUTS.4, RR-0378 step 5, 08_agents.md:529): the lens line gives the lane the command that makes the next context file each review round
  it('T4: the lens line of a build brief and of a record brief holds the re-run command with --task, --lane, --stage, --root <worktree> and --board <board>, and the word highest-numbered', () => {
    for (const type of ['build', 'record'] as const) {
      const f = fixture({ type, files: type === 'build' ? 'scripts/analysis/x.mjs, src/tests/' : 'docs/specs/00-architecture/08_agents.md' }); // task-493 F4
      const r = lane(f, ['--dry-run']);
      const e = (JSON.parse(/^TASK-JSON .*?: (\{.*\})$/m.exec(r.stdout)?.[1] ?? 'null') as { extra: string[] } | null)?.extra.join('\n') ?? '';
      expect(e, r.stdout + r.stderr).not.toBe('');
      expect(e).toContain(`node scripts/analysis/backlog-brief.mjs --task ${f.task} --lane BL-T1 --stage 1 --root ${f.wt} --board ${f.board} > /dev/null`);
      expect(e).toContain('highest-numbered context-rN.md');
      expect(e).toContain('Fresh context every review round');
    }
  });
  it('task-460 (RR-0464): no security lens at output when the Files line touches entitlements, auth, stripe or a metered route; the grounder reads those files for exploit paths', () => {
    for (const files of ['src/lib/entitlements.ts', 'src/app/api/auth/x.ts', 'src/lib/stripe/webhook.ts', 'src/app/api/parcels/lookup/route.ts (metered route)']) {
      expect(lensBrief('build', files), files).not.toContain('lens-security.md');
      expect(lensBrief('build', files), files).toContain('exploit paths');
    }
  });
  it('a build that is not on a surface has no ux lens', () => {
    const e = lensBrief('build', 'scripts/analysis/x.mjs, src/tests/');
    expect(e).toContain('lens-code-review.md');
    expect(e).not.toContain('lens-ux.md');
  });
  it('a record-only task runs compliance only', () => {
    const e = lensBrief('record', 'docs/specs/00-architecture/08_agents.md');
    expect(e).toContain('lens-compliance.md');
    for (const l of ['lens-code-review.md', 'lens-ux.md', 'lens-error-paths.md', 'lens-security.md']) expect(e).not.toContain(l);
  });
  // task-445 (FINAL.8, RR-0391): the launch brief names the security lens for an API route or library path
  it('B1: a build on an API route or a src/lib path names no lens-security.md at output (task-460, RR-0464); control: a front-end component does not either', () => {
    for (const files of ['src/app/api/parcels/search/route.ts', 'src/lib/massing/geometry.ts']) expect(lensBrief('build', files), files).not.toContain('lens-security.md');
    expect(lensBrief('build', 'src/components/x.tsx')).not.toContain('lens-security.md');
  });
});

// task-366 (COMPLY.2): the launch resolves the task's Files line through scripts/analysis/rule-lists.json (data decides) and attaches the governing rule lists.
describe('backlog-lane attaches the rule lists by touched path (task-366)', () => {
  const TABLE = JSON.parse(fs.readFileSync(path.join(__dirname, '../../../scripts/analysis/rule-lists.json'), 'utf8')) as { lists: Record<string, { file: string }>; rows: { id: string; lists: string[] }[] };
  const dry = (o: Parameters<typeof fixture>[0]) => {
    const f = fixture(o);
    const r = lane(f, ['--dry-run']);
    const spec = JSON.parse(/^TASK-JSON .*?: (\{.*\})$/m.exec(r.stdout)?.[1] ?? 'null');
    return { f, r, spec, inputs: (spec?.inputs ?? []).join('\n') as string, extra: (spec?.extra ?? []).join('\n') as string };
  };
  it('a mobile file plus an API route: the brief names every list of both rows, each with its file, READ whole before planning (AC #2)', () => {
    const { r, inputs } = dry({ files: 'mobile/src/app/x.tsx, src/app/api/parcels/search/route.ts' });
    expect(r.status, r.stderr).toBe(0);
    expect(inputs).toContain('Rule lists that govern this task');
    expect(inputs).toMatch(/READ each whole before planning/);
    for (const row of ['mobile', 'api-lib', 'storage']) for (const l of TABLE.rows.find((x) => x.id === row)!.lists) {
      expect(inputs, row + ': ' + l).toContain(TABLE.lists[l]!.file);
      expect(inputs).toContain(l + ':');
    }
    expect(inputs).not.toContain('storage-doc16'); // task-448 (RR-0421 item 3 a)
    expect(inputs).toContain('backlog/docs/increments/doc-1 - Increment-F-requirements.md');
  });
  it('task-423 (d), RR-0374: the lens line orders the per-document compliance review at the output stage only (one run per resolved list), names the joined command in one clause as an accepted form that is not the default, and no longer says to copy plan-*.txt', () => {
    // task-493 F4: the list text of a check card on code paths moves in process to rule-lists-table.logic.test.ts (RT1, RT2: a non-code type naming code files is refused at launch); the record brief keeps the per-list text
    const extra = dry({ files: 'docs/specs/00-architecture/08_agents.md', type: 'record' }).extra;
    expect(extra).toContain('ONCE PER RULE LIST');
    expect(extra).not.toContain('ONE JOINED RUN PER STAGE');
    expect(extra).toContain('lens-input --list L --context');
    expect(extra).toMatch(/accepted form that is not the default[^.]*RR-0374/);
    expect(extra).toContain('--list rules --lists');
    expect(extra).not.toContain('copy plan-*.txt');
    expect(extra).not.toContain('plan: --material-from');
    expect(extra).not.toMatch(/Plan review lenses/);
    expect(extra).toContain('scripts/analysis/rule-lists.mjs lens-input');
    expect(extra).toMatch(/a separate grounder rules on every finding/);
    expect(extra).toContain('GROUNDER.md');
    const b = dry({ files: 'mobile/src/app/x.tsx, src/app/api/parcels/search/route.ts', type: 'build' }).extra;
    expect(b).toContain('lens-code-review.md');
    expect(b).not.toContain('lens-error-paths.md');
    expect(b).not.toContain('out-compliance-');
    expect(b).not.toContain('out-engineering-');
    expect(b).toContain('ONCE PER RULE LIST');
  });
  it('A3/D2: the extra block carries no plan review line (the plan is reviewed before launch, RR-0374)', () => {
    const { extra } = dry({ files: 'scripts/analysis/x.mjs, src/tests/', type: 'build' });
    expect(extra).not.toMatch(/Review \(review mode/);
    expect(extra).not.toContain('plan-review-deepseek.md');
  });
  // task-375 B1: the take adds the compliance:<list id> <file> references, only the ids the task does not carry yet
  it('B1: the take command adds one compliance reference per resolved list; a list already referenced is not added again', () => {
    const f = fixture({ files: 'scripts/analysis/thing.mjs', type: 'build' });
    const lists = (JSON.parse(run('node', ['scripts/analysis/rule-lists.mjs', 'resolve', '--files', 'scripts/analysis/thing.mjs', '--type', 'build', '--letter', 'F'], { cwd: ROOT }).stdout) as { lists: { id: string; file: string }[] }).lists;
    const take = (o: string) => /^\$ cd \S+ && .*task edit \S+ -s RUNNING.*$/m.exec(o)?.[0] ?? '';
    const r1 = lane(f, ['--dry-run']);
    const t1 = take(r1.stdout);
    expect(t1).toBeTruthy();
    expect([...t1.matchAll(/--add-ref 'compliance:/g)]).toHaveLength(lists.length);
    for (const l of lists) expect(t1).toContain(`--add-ref 'compliance:${l.id} ${l.file}'`);
    backlog(f.board, ['task', 'edit', f.task, '--add-ref', `compliance:${lists[0]!.id} an older path`]);
    const t2 = take(lane(f, ['--dry-run']).stdout);
    expect([...t2.matchAll(/--add-ref 'compliance:/g)]).toHaveLength(lists.length - 1);
    expect(t2).not.toContain(`'compliance:${lists[0]!.id} `);
  });
  // task-375 D5: the launch gate
  it('D: a build launch with no plan evidence on the board is refused, one line per missing item, nothing taken, in dry-run too (no flag turns it off)', () => {
    const f = fixture({ files: 'scripts/analysis/thing.mjs', type: 'build', noEvidence: true });
    for (const extra of [['--dry-run'], []]) {
      const r = lane(f, extra);
      expect(r.status, r.stdout + r.stderr).toBe(3);
      const lines = r.stderr.trim().split('\n');
      expect(lines[0]).toMatch(/refused: plan gate: .*no plan evidence folder docs\/reports\/reviews\/task-\d+\//);
      expect(lines.length).toBeGreaterThan(1);
      expect(statusOf(f)).toBe('LATER');
      expect(fs.existsSync(f.wt)).toBe(false);
    }
  });
  it('D: with the evidence the dry-run prints "plan gate ok: <L> lists" with L the resolved-list count and the Plan hash; a one-word edit of the task refuses with the new expected Plan line', () => {
    const f = fixture({ files: 'scripts/analysis/thing.mjs', type: 'build' });
    const L = (JSON.parse(run('node', ['scripts/analysis/rule-lists.mjs', 'resolve', '--files', 'scripts/analysis/thing.mjs', '--type', 'build', '--letter', 'F'], { cwd: ROOT }).stdout) as { lists: unknown[] }).lists.length;
    const ok = lane(f, ['--dry-run']);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    expect(ok.stdout).toMatch(new RegExp(`plan gate ok: ${L} lists, \\d+ findings, Plan sha256:[0-9a-f]{12}`));
    backlog(f.board, ['task', 'edit', f.task, '--append-notes', 'one more word']);
    const bad = lane(f, ['--dry-run']);
    expect(bad.status, bad.stdout + bad.stderr).toBe(3);
    expect(bad.stderr).toMatch(/is not the hash of the task as it is now[\s\S]*expected: Plan: task-\d+ sha256:[0-9a-f]{12}/);
    expect(bad.stderr).toMatch(/FOLD-CHECK\.md: the Plan line "Plan: task-\d+ sha256:[0-9a-f]{12}" is not the hash of the task as it is now[\s\S]*expected: Plan: task-\d+ sha256:[0-9a-f]{12}/);
    expect(statusOf(f)).toBe('LATER');
  });
  it('task-419 (a): a board whose evidence folder lacks FOLD-CHECK.md (committed) is refused at the launch dry run naming the file; with the file back the dry run prints "plan gate ok"', () => {
    const f = fixture({ files: 'scripts/analysis/thing.mjs', type: 'build' });
    const fold = path.join(f.board, 'docs/reports/reviews', f.task, 'FOLD-CHECK.md');
    const text = fs.readFileSync(fold, 'utf8');
    expect(text).toMatch(/^Checked by: Fold-G1$/m);
    expect(lane(f, ['--dry-run']).status).toBe(0); // control: the planted evidence passes
    git(f.board, 'rm', '-q', fold);
    const c = git(f.board, 'commit', '-q', '-m', 'drop the fold check');
    expect(c.status, c.stdout + c.stderr).toBe(0);
    const bad = lane(f, ['--dry-run']);
    expect(bad.status, bad.stdout + bad.stderr).toBe(3);
    expect(bad.stderr).toMatch(/FOLD-CHECK\.md is missing/);
    expect(statusOf(f)).toBe('LATER');
    // the folder is read from the board HEAD: a copy that is ignored (so the board is clean) and not committed is not seen
    fs.appendFileSync(path.join(f.board, '.git/info/exclude'), 'docs/reports/reviews/*/FOLD-CHECK.md\n');
    fs.writeFileSync(fold, text);
    const ign = lane(f, ['--dry-run']);
    expect(ign.status, ign.stdout + ign.stderr).toBe(3);
    expect(ign.stderr).toMatch(/FOLD-CHECK\.md is missing/);
    git(f.board, 'add', '-f', fold);
    const c2 = git(f.board, 'commit', '-q', '-m', 'the fold check again');
    expect(c2.status, c2.stdout + c2.stderr).toBe(0);
    const ok = lane(f, ['--dry-run']);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    expect(ok.stdout).toMatch(/plan gate ok/);
  });
  it('D: a task of another type (record) is not gated and launches with no plan evidence', () => {
    const f = fixture({ files: 'docs/specs/00-architecture/08_agents.md', type: 'record' });
    const r = lane(f, ['--dry-run']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).not.toContain('plan gate');
  });
  it('g375#2: a board that already holds context-r1.md (the plan evidence): the lens lines name the file the brief wrote (context-r2.md), in the dry-run and in the real launch', () => {
    const f = fixture({ files: 'scripts/analysis/thing.mjs', type: 'build' });
    expect(fs.existsSync(path.join(f.board, `docs/reports/reviews/${f.task}/context-r1.md`))).toBe(true);
    const d = lane(f, ['--dry-run']);
    expect(d.stdout).toContain(`docs/reports/reviews/${f.task}/context-r2.md`);
    expect(d.stdout).not.toContain(`docs/reports/reviews/${f.task}/context-r1.md --`);
    const r = lane(f, ['--no-launchd']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const spec = JSON.parse(fs.readFileSync(path.join(f.base, 'lane-dir/task.json'), 'utf8')) as { extra: string[] };
    const named = /docs\/reports\/reviews\/\S+?\/(context-r\d+\.md)/.exec(spec.extra.join('\n'))?.[1];
    const written = fs.readdirSync(path.join(f.wt, `docs/reports/reviews/${f.task}`)).filter((n) => /^context-r\d+\.md$/.test(n)).sort().pop();
    expect(named).toBe(written);
    expect(named).toBe('context-r2.md');
  });
  it('task-375 suite fix: a launch dry-run run with GIT_DIR, GIT_INDEX_FILE and GIT_WORK_TREE of ANOTHER repository set (as inside a hook) still reads the board it was given', () => {
    const f = fixture({ files: 'scripts/analysis/thing.mjs', type: 'build' });
    const real = run('git', ['rev-parse', '--absolute-git-dir'], { cwd: ROOT }).stdout.trim();
    const r = spawnSync('node', [SCRIPT, ...f.args, '--dry-run'], { encoding: 'utf8', env: { ...process.env, ...ID, GIT_DIR: real, GIT_INDEX_FILE: path.join(real, 'index'), GIT_WORK_TREE: ROOT } });
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).toMatch(/plan gate ok: \d+ lists/);
  });
  it('a Files path no row matches is refused at launch with the path named (exit 3, one line, nothing written)', () => {
    const f = fixture({ files: 'scripts/analysis/thing.mjs, zzz-nothing/new.txt' });
    refused(lane(f), /zzz-nothing\/new\.txt/);
    expect(fs.existsSync(f.wt)).toBe(false);
    expect(statusOf(f)).toBe('LATER');
  });
  it('a task with no Files line is refused, but a record-only task gets the every-task lists (the queue lists are off since task-448, RR-0418)', () => {
    refused(lane(fixture({ files: null })), /no Files/);
    const { r, inputs } = dry({ files: null, type: 'record' });
    expect(r.status, r.stderr).toBe(0);
    expect(inputs).not.toContain('137_mcqueue.md');
    expect(inputs).toContain('plan-protocol.md');
  });
  it('ATTACK 11: --rule-lists with a table other than the repo one is refused unless the test env var is set; a Files line of only exempt paths for a build task is refused', () => {
    const f = fixture({ type: 'record', files: 'docs/specs/00-architecture/08_agents.md' }); // task-493 F4
    const fake = path.join(f.base, 'fake-table.json');
    fs.writeFileSync(fake, JSON.stringify({ contract_version: 1, lists: {}, rows: [{ id: 'all', globs: ['**'], lists: [], why: 'x' }], exempt: [], increment_docs: { F: 'none' } }));
    const r = lane(f, ['--dry-run', '--rule-lists', fake]);
    refused(r, /--rule-lists/);
    console.log(`ATTACK 11: REFUSED: ${r.stderr.trim().slice(0, 200)}`);
    const ok = run('node', [SCRIPT, ...f.args, '--dry-run', '--rule-lists', fake], { env: { ...ID, RULE_LISTS_ALLOW_OVERRIDE: '1' } });
    expect(ok.status, ok.stdout + ok.stderr).toBe(3); // D4 (task-453): the run stops on the fake table's own content, not on the override
    expect(ok.stderr).toMatch(/cannot read the rule-list table or one of its path maps/);
    expect(ok.stderr).not.toMatch(/--rule-lists/);
    const e = fixture({ files: 'docs/reports/lanes/x/', type: 'build' });
    refused(lane(e), /no rule list/);
  });
  it('a real launch with --spec (what the orchestrator runs) still writes the rule-list block and the per-list lens line into the brief it tells the lane to read', () => {
    const f = fixture({ files: 'mobile/src/app/x.tsx, src/app/api/parcels/search/route.ts', type: 'build' });
    const spec = path.join(f.base, 'mine.json');
    fs.writeFileSync(spec, JSON.stringify({ lane: 'BL-T1', goal: 'g', inputs: ['own input'], outputs: ['o'], writeScope: [f.base], groups: ['F'], extra: ['own extra'] }));
    const r = lane(f, ['--no-launchd', '--spec', spec]);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const brief = fs.readFileSync(path.join(f.base, 'lane-dir/BRIEF.md'), 'utf8');
    expect(brief).toContain('Rule lists that govern this task');
    expect(brief).toContain('mobile-98: docs/specs/03-mobile/98_mobile_testing_protocol.md');
    expect(brief).not.toContain('storage-doc16');
    expect(brief).not.toContain('out-compliance-mobile-98'); // task-460: no list at the output of a build
    expect(brief).toContain('Compliance lens, ONCE PER RULE LIST'); // the marker the --spec merge reads
    expect(brief).toContain('own input');
    expect(brief).toContain('own extra');
    expect(fs.readFileSync(spec, 'utf8')).not.toContain('Rule lists that govern'); // the orchestrator's own file is not rewritten
  });
  // V2.LIST round 2 (task-406): launch refuses an incomplete resolved set and a build task with no milestone (its objectives cannot be attached)
  it('launch refuses a build task with no milestone, and a table whose every_task is empty; the control launches (dry-run)', () => {
    expect(lane(fixture(), ['--dry-run']).status).toBe(0);
    refused(lane(fixture({ noMilestone: true, type: 'build' }), ['--dry-run']), /no milestone/);
    const f = fixture({ type: 'record', files: 'docs/specs/00-architecture/08_agents.md' }); // task-493 F4
    const t = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/analysis/rule-lists.json'), 'utf8')) as Record<string, unknown>;
    t.every_task = [];
    const fake = path.join(f.base, 'empty-every-task.json');
    fs.writeFileSync(fake, JSON.stringify(t));
    const r = run('node', [SCRIPT, ...f.args, '--dry-run', '--rule-lists', fake], { env: { ...ID, RULE_LISTS_ALLOW_OVERRIDE: '1' } });
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(/every_task/);
  });
  it('a milestone letter with no increment requirements document is refused naming the letter', () => {
    refused(lane(fixture({ letter: 'Q' })), /increment.*Q|Q.*increment/);
  });
});

// ---- task-418 (LAUNCH.PREP): `rule-lists.mjs plan-prep <review|post|commit>` runs the mechanical steps before a build launch; it rules nothing (PLAN-418-v2). ----
// Fixture: the temp board above and plantEvidence (the evidence writer of task-375 D; no second writer is built). --review-bin is the test-only seam that replaces scripts/deepseek-review.js.
// Every spawned-CLI test first asserts the exit status and the first output line before any absence assertion (R-CP, 124a:296).
const RL = path.join(ROOT, 'scripts/analysis/rule-lists.mjs');
const DUMMY_ENV = (() => { const d = tmp('dotenv'); const p = path.join(d, 'env'); fs.writeFileSync(p, 'UNUSED=1\n'); return p; })();
const STUB = (() => {
  const p = path.join(tmp('stub'), 'review-stub.mjs');
  fs.writeFileSync(p, `import fs from 'node:fs'; import crypto from 'node:crypto'; import path from 'node:path';
const a = process.argv; const file = a[3]; const tpl = path.basename(a[a.indexOf('--template') + 1]); const mode = process.env.STUB_MODE || '';
if (process.env.STUB_FAIL && path.basename(file).includes(process.env.STUB_FAIL)) { console.error('stub: failing on ' + file); process.exit(1); }
console.log('[dotenv] injected 0 variables');
if (mode !== 'nohdr') console.log('REVIEW template=' + tpl + ' model=stub at=2026-11-21T00:00:00.000Z file_sha256=' + crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex') + ' prompt_sha256=' + 'c'.repeat(64));
console.log('body');
if (mode !== 'noverdict') console.log('VERDICT: PASS on stub');
`);
  return p;
})();
type PF = Fx & { rev: string };
// task-493 D7 (F7): every plan plan-prep reviews carries the known-traps line and a block with one line per trap; the board holds Spec 137 (prepFixture copies the real one)
const S137 = 'docs/specs/00-architecture/137_mcqueue.md';
const KT = (() => { try { const r = run('node', ['-e', "import('./scripts/analysis/rule-lists.mjs').then((m)=>console.log(JSON.stringify(m.knownTraps('.'))))"], { cwd: ROOT }); return JSON.parse(r.stdout) as { line: string; items: string[]; cases: string[] } | null; } catch { return null; } })();
// task-541 (re-pin): every plan also carries the failure-path block (one line per 7.6 case) and the Ids claimed line; cases: false leaves the block out, a string drops that case
const ktBlock = (o: { drop?: number; extra?: string; short?: number; cases?: false | string } = {}) => [KT?.line ?? 'no 7.6', 'Known traps:', ...(KT?.items ?? []).map((_, k) => k + 1).filter((n) => n !== o.drop).map((n) => (n === o.short ? `${n}: not applicable, ${'x'.repeat(29)}` : `${n}: not applicable, this plan changes no file the trap is about`)), ...(o.extra ? [o.extra] : []),
  ...(o.cases === false ? [] : (KT?.cases ?? []).filter((c) => c !== o.cases).map((c) => `${c}: not applicable, this plan has no page, link, request or stored row`)), 'Ids claimed: none'].join('\n');
const withSpec137 = (board: string) => { fs.mkdirSync(path.join(board, 'docs/specs/00-architecture'), { recursive: true }); fs.copyFileSync(path.join(ROOT, S137), path.join(board, S137)); };
const PREP_BOARDS = new Map<string, string>();
// round 2 fix out-code-review-p3#5: one HOME layout for every save-report case (the station lock lives under it)
const homeDir = () => { const h = tmp('home'); fs.mkdirSync(path.join(h, 'Buildo-scratch'), { recursive: true }); return h; };
function prepFixture(opts: { type?: string; files?: string | null; status?: string; plan?: string | null; evidence?: boolean } = {}): PF {
  const f = fixture({ type: opts.type ?? 'build', ...(opts.files !== undefined ? { files: opts.files } : {}), noEvidence: !opts.evidence });
  // speed fix after the station FAIL (task-498, RR-0751): the prepared board of each option set is made once; a later case still builds its base fixture (its own paths) and then replaces that board with a copy of the prepared one (round 2 fix out-code-review-p3#2: a speed cost only)
  const k = JSON.stringify(opts);
  const t = PREP_BOARDS.get(k);
  if (t) { fs.rmSync(f.board, { recursive: true, force: true }); copyBoard(t, f.board); return { ...f, rev: path.join(f.base, 'rev') }; }
  git(f.board, 'config', 'user.name', 't'); git(f.board, 'config', 'user.email', 't@t'); // plan-prep runs git with a GIT_*-free environment: the identity comes from the repository
  if (!opts.evidence) {
    const rs = run('node', [RL, 'resolve', '--root', f.board, '--files', opts.files ?? 'scripts/analysis/thing.mjs', '--type', opts.type ?? 'build', '--letter', 'F']);
    for (const l of rs.status === 0 ? (JSON.parse(rs.stdout) as { lists: { file: string }[] }).lists : []) { fs.mkdirSync(path.dirname(path.join(f.board, l.file)), { recursive: true }); fs.copyFileSync(path.join(ROOT, l.file), path.join(f.board, l.file)); }
    withSpec137(f.board); // task-493 F7
    git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'lists');
    if (opts.plan !== null) backlog(f.board, ['task', 'edit', f.task, '--plan', `${opts.plan ?? 'step 1: do the thing; step 2: test it'}\n${ktBlock()}`]); // task-493 F7 (c): every plan it writes, overrides included
  }
  if (opts.status) backlog(f.board, ['task', 'edit', f.task, '-s', opts.status]);
  const tpl = path.join(tmp('prep-template'), 'board');
  copyBoard(f.board, tpl);
  PREP_BOARDS.set(k, tpl);
  return { ...f, rev: path.join(f.base, 'rev') };
}
const prep = (f: Fx, phase: string, extra: string[] = [], env: Record<string, string> = {}) => run('node', [RL, 'plan-prep', phase, '--task', f.task, '--lane', 'BL-T1', '--board', f.board, '--backlog-bin', backlogBin(), '--launch-args', JSON.stringify(f.args.slice(6)), ...extra], { env: { ...ID, DEEPSEEK_API_KEY: 'dummy', DOTENV_CONFIG_PATH: DUMMY_ENV, ...env } });
const review = (f: Fx, extra: string[] = [], env: Record<string, string> = {}) => prep(f, 'review', ['--review-bin', STUB, ...extra], env);
const dirOf = (f: Fx) => path.join(f.board, 'docs/reports/reviews', f.task);
const names = (f: Fx, re: RegExp) => (fs.existsSync(dirOf(f)) ? fs.readdirSync(dirOf(f)).filter((n) => re.test(n)).sort() : []);
const first = (r: { stdout: string; stderr: string }) => (r.stdout + r.stderr).split('\n').find((l) => l.trim()) ?? '';
const refusal = (r: { status: number | null; stdout: string; stderr: string }, re: RegExp) => { expect(r.status, r.stdout + r.stderr).toBe(3); expect(r.stderr.trim().split('\n')).toHaveLength(1); expect(r.stderr).toMatch(/^plan-prep: refused: /); expect(r.stderr).toMatch(re); };
const taskFile = (f: Fx) => path.join(f.board, 'backlog/tasks', fs.readdirSync(path.join(f.board, 'backlog/tasks')).find((n) => n.startsWith(`${f.task} -`)) as string);
const planText = (f: Fx) => /<!-- SECTION:PLAN:BEGIN -->([\s\S]*?)<!-- SECTION:PLAN:END -->/.exec(fs.readFileSync(taskFile(f), 'utf8'))?.[1] ?? '';
const status = (f: Fx) => git(f.board, 'status', '--porcelain').stdout;

describe('plan-prep review (task-418): refusals, one line, nothing written; each with its control', () => {
  it('1: an empty Implementation Plan field is refused (exit 3, nothing written); with a plan the same board proceeds', () => {
    const f = prepFixture({ plan: null });
    refusal(review(f), /Implementation Plan/);
    expect(fs.existsSync(dirOf(f))).toBe(false);
    backlog(f.board, ['task', 'edit', f.task, '--plan', `a plan\n${ktBlock()}`]); // task-493 F7 (c)
    const ok = review(f);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    expect(names(f, /^context-r1\.md$/)).toHaveLength(1);
  });
  it('2: a task that is not LATER or WAITS, a Files path no row matches and a record task are refused; a resolving LATER build task is not', () => {
    refusal(review(prepFixture({ status: 'RUNNING' })), /not LATER or WAITS.*RUNNING/);
    refusal(review(prepFixture({ files: 'scripts/analysis/thing.mjs, zzz-nothing/new.txt' })), /zzz-nothing\/new\.txt/);
    refusal(review(prepFixture({ type: 'record' })), /type record/);
    const ok = review(prepFixture({ status: 'WAITS' }));
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
  });
  it('3: a dirty file outside backlog/ and the folder is refused; a change inside backlog/ and a node_modules link pass', () => {
    const f = prepFixture();
    fs.writeFileSync(path.join(f.board, 'stray.txt'), 'x');
    refusal(review(f), /dirty outside backlog\/.*stray\.txt/);
    expect(fs.existsSync(dirOf(f))).toBe(false);
    fs.rmSync(path.join(f.board, 'stray.txt'));
    fs.symlinkSync(os.tmpdir(), path.join(f.board, 'node_modules'));
    const ok = review(f);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
  });
  it('4: a plan-*.txt already in the folder is refused with its bytes unchanged; an empty folder is not', () => {
    const f = prepFixture();
    fs.mkdirSync(dirOf(f), { recursive: true });
    fs.writeFileSync(path.join(dirOf(f), 'plan-compliance-x.txt'), 'old bytes\n');
    refusal(review(f), /plan-compliance-x\.txt.*--new-round/); // task-493 D3: the refusal names the route
    expect(fs.readFileSync(path.join(dirOf(f), 'plan-compliance-x.txt'), 'utf8')).toBe('old bytes\n');
    expect(names(f, /^context-/)).toHaveLength(0);
    fs.rmSync(path.join(dirOf(f), 'plan-compliance-x.txt'));
    expect(review(f).status).toBe(0);
  });
});

describe('plan-prep review: the calls and what they leave', () => {
  it('5: one failing call is named, exit 1, the files of that run are deleted and the re-run succeeds; all succeeding writes every in- and plan- file', () => {
    const f = prepFixture();
    const bad = review(f, [], { STUB_FAIL: 'plan-compliance-agents-s7-s11' }); // task-453 (RR-0450): queue-137 is off the lane-tools row
    expect(bad.status, bad.stdout + bad.stderr).toBe(1);
    expect(bad.stderr).toMatch(/in-plan-compliance-agents-s7-s11\.txt/);
    expect(names(f, /^(in-)?plan-/)).toEqual([]);
    const ok = review(f);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    const outs = names(f, /^plan-compliance-.*\.txt$/);
    expect(outs.length).toBeGreaterThan(3);
    expect(outs.some((n) => /compliance-rules/.test(n))).toBe(false); // RR-0374: plan-prep produces the per-document form
    expect(names(f, /^in-plan-compliance-.*\.txt$/)).toHaveLength(outs.length);
    expect(names(f, /^plan-error-paths\.txt$/)).toHaveLength(1);
    expect(names(f, /^plan-plan-review-deepseek\.txt$/)).toHaveLength(0); // task-470 (RR-0511): the generic plan review is off
    expect(names(f, /^FINDINGS-PLAN\.md$/)).toHaveLength(1);
  });
  it('6: an output with no REVIEW header in its first 15 lines, or no VERDICT line, is exit 1 naming the file; a banner then the header on line 2 and a VERDICT pass', () => {
    for (const STUB_MODE of ['nohdr', 'noverdict']) {
      const f = prepFixture();
      const r = review(f, [], { STUB_MODE });
      expect(r.status, r.stdout + r.stderr).toBe(1);
      expect(r.stderr).toMatch(/plan-.*\.txt/);
      expect(names(f, /^(in-)?plan-/)).toEqual([]);
    }
    const f = prepFixture();
    expect(review(f).status).toBe(0);
    const o = fs.readFileSync(path.join(dirOf(f), names(f, /^plan-compliance-.*\.txt$/)[0] as string), 'utf8').split('\n');
    expect(o[0]).toMatch(/dotenv/);
    expect(o[1]).toMatch(/^REVIEW template=lens-compliance\.md /);
  });
  it('7: the inputs equal what the library writes for the same context (the plantEvidence call); another Description gives different inputs', async () => {
    const rl = await import(RL);
    const rt = (await import('node:module')).createRequire(`${ROOT}/x.js`)(`${ROOT}/scripts/lib/review-template.js`);
    const f = prepFixture();
    expect(review(f).status).toBe(0);
    const ctx = fs.readFileSync(path.join(dirOf(f), 'context-r1.md'), 'utf8');
    const table = rl.readTable();
    const rs = rl.resolveTask({ table, root: f.board, body: fs.readFileSync(taskFile(f), 'utf8'), type: 'build', letter: 'F' });
    // task-438 T5: the engineering list's input is named by its seat and sized with its own template
    expect(names(f, /^in-plan-engineering-eng-all/)).toHaveLength(1);
    expect(names(f, /^in-plan-compliance-eng-all/)).toHaveLength(0);
    const seat = (l: { file: string }) => (l.file === 'docs/specs/00_engineering_standards.md' ? 'engineering' : 'compliance');
    for (const l of rs.lists as { id: string; file: string }[]) for (const x of rl.buildLensInputs({ id: l.id, list: table.lists[l.id], root: f.board, material: rt.extractSections(ctx, rt.PLAN_SECTIONS), templateFile: path.join(ROOT, `.claude/review-templates/lens-${seat(l)}.md`), context: rt.extractSections(ctx, rt.CONTEXT_SECTIONS) }))
      expect(fs.readFileSync(path.join(dirOf(f), `in-plan-${seat(l)}-${l.id}${x.suffix}.txt`), 'utf8')).toBe(x.text);
    const g = prepFixture(); backlog(g.board, ['task', 'edit', g.task, '-d', 'another description\n\nFiles: scripts/analysis/thing.mjs']);
    expect(review(g).status).toBe(0);
    const a = names(f, /^in-plan-engineering-eng-all/)[0] as string;
    expect(fs.readFileSync(path.join(dirOf(g), a), 'utf8')).not.toBe(fs.readFileSync(path.join(dirOf(f), a), 'utf8'));
  });
  it('8: with context-r1.md present the phase writes context-r2.md and leaves r1 untouched', () => {
    const f = prepFixture();
    fs.mkdirSync(dirOf(f), { recursive: true });
    fs.writeFileSync(path.join(dirOf(f), 'context-r1.md'), '## Task\nold\n');
    const r = review(f);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(fs.readFileSync(path.join(dirOf(f), 'context-r1.md'), 'utf8')).toBe('## Task\nold\n');
    expect(names(f, /^context-r\d+\.md$/)).toEqual(['context-r1.md', 'context-r2.md']);
  });
  it('16: a fix task writes the plan lens outputs and no per-list inputs', () => {
    const f = prepFixture({ type: 'fix' });
    const r = review(f);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(names(f, /^plan-.*\.txt$/)).toEqual(['plan-error-paths.txt']); // task-470 (RR-0511): no plan-plan-review-deepseek.txt
    expect(names(f, /^in-/)).toEqual([]);
  });
  it('B2 (task-445, task-470 RR-0511): a fix task on a money path also writes plan-security.txt; control: a src/lib path with no security word writes none', () => {
    const f = prepFixture({ type: 'fix', files: 'src/lib/stripe/x.ts' });
    const r = review(f);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(names(f, /^plan-.*\.txt$/)).toEqual(['plan-error-paths.txt', 'plan-security.txt']);
    const g = prepFixture({ type: 'fix', files: 'src/lib/massing/geometry.ts' });
    const rg = review(g);
    expect(rg.status, rg.stdout + rg.stderr).toBe(0);
    expect(names(g, /^plan-.*\.txt$/)).toEqual(['plan-error-paths.txt']);
  });
  it('git environment: a foreign GIT_DIR, GIT_INDEX_FILE and GIT_WORK_TREE (as in a commit hook) still gives a successful review', () => {
    const f = prepFixture();
    const real = run('git', ['rev-parse', '--absolute-git-dir'], { cwd: ROOT }).stdout.trim();
    const r = review(f, [], { GIT_DIR: real, GIT_INDEX_FILE: path.join(real, 'index'), GIT_WORK_TREE: ROOT });
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(names(f, /^context-r1\.md$/)).toHaveLength(1);
  });
  it('15: --dry-run on each phase prints the commands (the real tool line included) and leaves the tree byte-identical', () => {
    const f = prepFixture();
    const before = status(f);
    const r = prep(f, 'review', ['--dry-run']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(first(r)).toMatch(/^\$ cd .* && node \S*backlog-brief\.mjs /);
    const li = r.stdout.split('\n').filter((l) => /lens-input/.test(l)).length;
    expect(li).toBeGreaterThan(3);
    expect(r.stdout).not.toMatch(/--list rules/); // RR-0374: the per-document form
    // task-438 T5: one engineering job (eng-all), on its own template; the compliance review lines are the lens-input lines minus the engineering ones
    const liEng = r.stdout.split('\n').filter((l) => /lens-input .*--out \S*in-plan-engineering-eng-all --template \S*lens-engineering\.md/.test(l)).length;
    expect(liEng).toBe(1);
    expect(r.stdout.split('\n').filter((l) => /scripts\/deepseek-review\.js review \S*in-plan-engineering-eng-all\S* --template \.claude\/review-templates\/lens-engineering\.md/.test(l))).toHaveLength(1);
    expect(r.stdout).not.toMatch(/in-plan-compliance-eng-all/);
    expect(r.stdout.split('\n').filter((l) => /scripts\/deepseek-review\.js review .*lens-compliance\.md/.test(l))).toHaveLength(li - liEng);
    expect(r.stdout).toMatch(/DOTENV_CONFIG_PATH=\S+ node -r \S*dotenv\/config scripts\/deepseek-review\.js review \S+ --template \.claude\/review-templates\/lens-error-paths\.md --context \S+ --section Task /);
    expect(r.stdout).not.toMatch(/plan-review-deepseek\.md/); // task-470 (RR-0511): the generic plan review is off
    expect(status(f)).toBe(before);
    expect(fs.existsSync(dirOf(f))).toBe(false);
    // task-541 (re-pin): the readers check prints nothing when it passes, so the first line is still the brief command, and --dry-run writes no READERS-PLAN.md
    expect(r.stdout.split('\n')[0]).toMatch(/^\$ cd .* && node \S*backlog-brief\.mjs /);
    expect(fs.existsSync(path.join(dirOf(f), 'READERS-PLAN.md'))).toBe(false);
    const e = prepFixture({ evidence: true });
    const eb = status(e);
    const p = prep(e, 'post', ['--dry-run']);
    expect(p.status, p.stdout + p.stderr).toBe(0);
    const c = prep(e, 'commit', ['--dry-run']);
    expect(c.status, c.stdout + c.stderr).toBe(0);
    expect(c.stdout).toMatch(/backlog-lane\.mjs .*--dry-run/);
    expect(status(e)).toBe(eb);
  });
});

// helpers of the post and commit tests: the state plantEvidence leaves, with the round line and the references stripped, as the agents' work (grounder, seats, fold) is
const seatsOf = (f: Fx) => names(f, /^seat-.*-1\.md$/).map((n) => n.replace(/^seat-|-1\.md$/g, ''));
const stripRound = (f: Fx) => {
  backlog(f.board, ['task', 'edit', f.task, '--plan', 'the plan text of the fixture task']);
  for (const x of [`GROUNDER-PLAN.md`, ...seatsOf(f).map((n) => `seat-${n}-1.md`)]) backlog(f.board, ['task', 'edit', f.task, '--remove-ref', `docs/reports/reviews/${f.task}/${x}`]);
};
const ZERO = (f: Fx) => `Plan review round 1: 0 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/${f.task}/GROUNDER-PLAN.md; triage docs/reports/reviews/${f.task}/TRIAGE-PLAN.md`;
const refsOf = (f: Fx) => backlog(f.board, ['task', 'view', f.task, '--plain']).stdout;
const sha12 = (s: string) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 12);
/** A seat finding of severity `sev` that the grounder CONFIRMS, with the Seat line re-stamped, as the agents would leave it. */
function confirmSeat(f: Fx, seat = 'integration', sev = 'HIGH') {
  const d = dirOf(f); const abbr = seat.slice(0, 3);
  const body = `# ${seat} seat\n### ${abbr}#1 ${sev}: a real finding\n`;
  fs.writeFileSync(path.join(d, `seat-${seat}-1.md`), body);
  let g = fs.readFileSync(path.join(d, 'GROUNDER-PLAN.md'), 'utf8');
  g = g.replace(new RegExp(`^${abbr}#1 REJECTED (.*)$`, 'm'), `${abbr}#1 CONFIRMED docs/reports/reviews/${f.task}/seat-${seat}-1.md:2 "${abbr}#1 ${sev}: a real finding" ${sev} real`).replace(new RegExp(`^(Seat: ${seat} \\S+ sha256:)[0-9a-f]{12}$`, 'm'), `$1${sha12(body)}`); // task-453 S1: the verdict quotes its seat line
  fs.writeFileSync(path.join(d, 'GROUNDER-PLAN.md'), g);
}

describe('plan-prep post (task-418)', () => {
  it('9: from the plantEvidence state with the round line and references stripped, post restores the exact zero-form line and the references; run twice, one block', () => {
    const f = prepFixture({ evidence: true });
    stripRound(f);
    expect(planText(f)).not.toMatch(/Plan review round/);
    const r = prep(f, 'post');
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(planText(f)).toContain(ZERO(f));
    const v = refsOf(f);
    for (const x of ['GROUNDER-PLAN.md', ...seatsOf(f).map((n) => `seat-${n}-1.md`)]) expect(v).toContain(`docs/reports/reviews/${f.task}/${x}`);
    const again = prep(f, 'post');
    expect(again.status, again.stdout + again.stderr).toBe(0);
    expect(first(again)).toMatch(/nothing to post/);
    expect(planText(f).split('Plan review round 1').length - 1).toBe(1);
  });
  it('9b: a different "Plan review round" line is refused naming it, the task unchanged', () => {
    const f = prepFixture({ evidence: true });
    backlog(f.board, ['task', 'edit', f.task, '--append-plan', 'Plan review round 2: 1 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder g; triage t']);
    const before = planText(f);
    const r = prep(f, 'post');
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(/Plan review round 2/);
    expect(planText(f)).toBe(before);
  });
  it('10: a CONFIRMED id with no TRIAGE-PLAN.md line is refused naming the id and the task is unchanged; with a folded quote that is in the task it posts', () => {
    const f = prepFixture({ evidence: true });
    stripRound(f);
    confirmSeat(f, 'integration', 'LOW');
    const before = planText(f);
    const r = prep(f, 'post');
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(/int#1/);
    expect(planText(f)).toBe(before);
    fs.writeFileSync(path.join(dirOf(f), 'TRIAGE-PLAN.md'), 'int#1 folded:"the plan text of the fixture task"\n');
    const ok = prep(f, 'post');
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    expect(planText(f)).toContain('Plan review round 1: 1 folded, 0 task, 0 ruling, 0 wontfix, 0 pile;');
    expect(refsOf(f)).toContain(`docs/reports/reviews/${f.task}/TRIAGE-PLAN.md`);
  });
  it('10b: a folded quote that is NOT in the task is exit 1 (the fold is not finished) and the task is unchanged', () => {
    const f = prepFixture({ evidence: true });
    stripRound(f);
    confirmSeat(f, 'integration', 'LOW');
    fs.writeFileSync(path.join(dirOf(f), 'TRIAGE-PLAN.md'), 'int#1 folded:"words that are nowhere in the task text"\n');
    const before = planText(f);
    const r = prep(f, 'post');
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(r.stderr).toMatch(/not in the task text/);
    expect(planText(f)).toBe(before);
  });
  it('12: a missing Seat line (integration, reality-check, regression where a Files path is tracked), an absent seat file and a seat file edited after the grounder are refused; all-new Files need no regression', () => {
    const f = prepFixture({ evidence: true });
    stripRound(f);
    expect(prep(f, 'post').status).toBe(0); // control: all-new Files, no regression seat
    for (const seat of ['integration', 'reality-check']) {
      const g = prepFixture({ evidence: true }); stripRound(g);
      const gp = path.join(dirOf(g), 'GROUNDER-PLAN.md');
      fs.writeFileSync(gp, fs.readFileSync(gp, 'utf8').split('\n').filter((l) => !l.startsWith(`Seat: ${seat} `)).join('\n'));
      const r = prep(g, 'post');
      expect(r.status, r.stdout + r.stderr).toBe(3);
      expect(r.stderr).toContain(`Seat: ${seat}`);
    }
    const t = prepFixture({ evidence: true, files: 'mobile/.keep' }); stripRound(t);
    expect(seatsOf(t)).toContain('regression');
    const gp = path.join(dirOf(t), 'GROUNDER-PLAN.md');
    fs.writeFileSync(gp, fs.readFileSync(gp, 'utf8').split('\n').filter((l) => !l.startsWith('Seat: regression ')).join('\n'));
    const rr = prep(t, 'post');
    expect(rr.status, rr.stdout + rr.stderr).toBe(3);
    expect(rr.stderr).toMatch(/Seat: regression/);
    const a = prepFixture({ evidence: true }); stripRound(a);
    fs.rmSync(path.join(dirOf(a), 'seat-integration-1.md'));
    const ra = prep(a, 'post');
    expect(ra.status, ra.stdout + ra.stderr).toBe(3);
    expect(ra.stderr).toMatch(/seat-integration-1\.md/);
    const e = prepFixture({ evidence: true }); stripRound(e);
    fs.appendFileSync(path.join(dirOf(e), 'seat-integration-1.md'), 'edited later\n');
    const re = prep(e, 'post');
    expect(re.status, re.stdout + re.stderr).toBe(1);
    expect(re.stderr).toMatch(/edited after/);
  });
});

describe('plan-prep commit and the end to end (task-418)', () => {
  const head = (f: Fx) => git(f.board, 'rev-parse', 'HEAD').stdout.trim();
  it('13: a staged file outside the folder, a failing hook and an index.lock leave nothing committed; the commit holds exactly the folder', () => {
    const f = prepFixture({ evidence: true });
    fs.writeFileSync(path.join(dirOf(f), 'TRIAGE-PLAN.md'), 'x\n');
    fs.writeFileSync(path.join(f.board, 'other.txt'), 'x'); git(f.board, 'add', 'other.txt');
    const h0 = head(f);
    const s = prep(f, 'commit');
    refusal(s, /other\.txt/);
    expect(head(f)).toBe(h0);
    git(f.board, 'rm', '--cached', '-q', 'other.txt'); fs.rmSync(path.join(f.board, 'other.txt'));
    fs.writeFileSync(path.join(f.board, '.git/index.lock'), '');
    refusal(prep(f, 'commit'), /index\.lock/);
    fs.rmSync(path.join(f.board, '.git/index.lock'));
    const hook = path.join(f.board, '.git/hooks/pre-commit');
    fs.writeFileSync(hook, '#!/bin/sh\necho hook says no\nexit 1\n'); fs.chmodSync(hook, 0o755);
    const hk = prep(f, 'commit');
    expect(hk.status, hk.stdout + hk.stderr).toBe(1);
    expect(hk.stderr + hk.stdout).toMatch(/hook says no/);
    expect(head(f)).toBe(h0);
    expect(git(f.board, 'diff', '--cached', '--name-only').stdout.trim()).toBe('');
    fs.rmSync(hook);
    const ok = prep(f, 'commit');
    expect(ok.stdout + ok.stderr).toMatch(/plan gate/);
    expect(head(f)).not.toBe(h0);
    expect(git(f.board, 'show', '--name-only', '--format=', 'HEAD').stdout.trim()).toBe(`docs/reports/reviews/${f.task}/TRIAGE-PLAN.md`);
  });
  it('fix round 1 (g418#1): --launch-args cannot turn the launch dry run into a real launch: the identity flags and --dry-run it carries are refused, the task stays LATER with no worktree and no branch; the control without the override is a dry run', () => {
    const f = prepFixture({ evidence: true });
    const bad = prep(f, 'commit', ['--launch-args', JSON.stringify(['--dry-run', 'x', '--no-launchd', ...f.args.slice(6)])]);
    expect(bad.status, bad.stdout + bad.stderr).toBe(3);
    expect(bad.stderr.trim().split('\n')).toHaveLength(1);
    expect(bad.stderr).toMatch(/^plan-prep: refused: .*--dry-run/);
    expect(statusOf(f)).toBe('LATER');
    expect(fs.existsSync(f.wt)).toBe(false);
    expect(git(f.board, 'branch', '--list', 'wf2/t1').stdout.trim()).toBe('');
    for (const flag of ['--task', '--lane', '--board']) refusal(prep(f, 'commit', ['--launch-args', JSON.stringify([flag, 'other'])]), new RegExp(flag));
    expect(statusOf(f)).toBe('LATER');
    const ok = prep(f, 'commit');
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    expect(ok.stdout).toMatch(/plan gate ok/);
    expect(statusOf(f)).toBe('LATER');
    expect(fs.existsSync(f.wt)).toBe(false);
  });
  it('11 and 14: a CONFIRMED HIGH folded: post, commit (the dry run prints the expected Plan line), the grounder copies it, commit again prints "plan gate ok"; one word edited in the task refuses with the new expected line', () => {
    const f = prepFixture({ evidence: true });
    stripRound(f);
    confirmSeat(f, 'integration', 'HIGH');
    fs.writeFileSync(path.join(dirOf(f), 'TRIAGE-PLAN.md'), 'int#1 folded:"the plan text of the fixture task"\n');
    const p = prep(f, 'post');
    expect(p.status, p.stdout + p.stderr).toBe(0);
    expect(planText(f)).toMatch(/int#1 HIGH folded /);
    const c1 = prep(f, 'commit');
    expect(c1.status, c1.stdout + c1.stderr).toBe(3);
    expect(c1.stderr).toMatch(/GROUNDER-PLAN\.md: the Plan line/);
    expect(c1.stderr).toMatch(/FOLD-CHECK\.md: the Plan line/);
    const exp = /expected: (Plan: \S+ sha256:[0-9a-f]{12})/.exec(c1.stderr)?.[1];
    expect(exp).toBeTruthy();
    const gp = path.join(dirOf(f), 'GROUNDER-PLAN.md');
    fs.writeFileSync(gp, fs.readFileSync(gp, 'utf8').replace(/^Plan: .*$/m, exp as string));
    const fp = path.join(dirOf(f), 'FOLD-CHECK.md');
    fs.writeFileSync(fp, fs.readFileSync(fp, 'utf8').replace(/^Plan: .*$/m, exp as string));
    const c2 = prep(f, 'commit');
    expect(c2.status, c2.stdout + c2.stderr).toBe(0);
    expect(c2.stdout).toMatch(/plan gate ok: \d+ lists, \d+ findings, Plan sha256:[0-9a-f]{12}/);
    backlog(f.board, ['task', 'edit', f.task, '-d', 'Launch description text, one word edited.\n\nFiles: scripts/analysis/thing.mjs']);
    const c3 = prep(f, 'commit');
    expect(c3.status, c3.stdout + c3.stderr).toBe(3);
    expect(c3.stderr).toMatch(/GROUNDER-PLAN\.md: the Plan line/);
    expect(c3.stderr).toMatch(/FOLD-CHECK\.md: the Plan line/);
    expect(c3.stderr).toMatch(/expected: Plan: \S+ sha256:[0-9a-f]{12}/);
    expect(/expected: (Plan: \S+ sha256:[0-9a-f]{12})/.exec(c3.stderr)?.[1]).not.toBe(exp);
  });
});

// task-453 (SEARCHFIX.5; RR-0440 MORNING-DECISIONS.md:2265, RR-0450 :2325, RR-0452 :2336; GROUNDER-D D16, T9): the brief's output lists and the failure after the take
describe('task-453: output_off in the brief, and the recovery lines after a failure past the take', () => {
  const extraOf = (o: Parameters<typeof fixture>[0]) => {
    const f = fixture(o);
    const r = lane(f, ['--dry-run']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const spec = JSON.parse(/^TASK-JSON .*?: (\{.*\})$/m.exec(r.stdout)?.[1] ?? 'null') as { extra?: string[] } | null;
    return (spec?.extra ?? []).join('\n');
  };
  it('a build and a fix task are not asked for out-compliance-plan-protocol (output_off); a check task still is (the close asks it at either stage)', () => {
    for (const type of ['build', 'fix']) {
      const x = extraOf({ type });
      expect(x, type).not.toContain('out-compliance-plan-protocol');
      expect(x, type).toContain('none for this task'); // task-460: every list is off at output
      expect(x, type).not.toContain('out-compliance-five-words');
    }
    expect(extraOf({ type: 'record', files: 'docs/specs/00-architecture/08_agents.md' })).toContain('out-compliance-plan-protocol'); // task-493 F4: a non-code card names docs only
  });
  it('D16 / T9 (BL-T4e, task-538): a brief.mjs that passes the check before the take and exits 1 at --out after it: exit 1, FAILED at, the undo command and the worktree and branch removal lines; the task stays RUNNING', () => {
    const f = fixture();
    fs.writeFileSync(path.join(f.pt, 'brief.mjs'), "process.exit(process.argv.includes('--out') ? 1 : 0);\n");
    const r = lane(f, ['--no-launchd']);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(r.stderr).toMatch(/FAILED at brief\.mjs/);
    expect(r.stderr).toMatch(/undo with: .*task edit task-\d+ -s LATER -a ''/);
    expect(r.stderr).toContain(`git -C ${f.board} worktree remove ${f.wt}`);
    expect(r.stderr).toContain(`git -C ${f.board} branch -D wf2/t1`);
    expect(statusOf(f)).toBe('RUNNING');
  });
});

// task-460 (PROC.OUTSHAPE; RR-0457 MORNING-DECISIONS.md:2367, RR-0458 :2372, RR-0459 :2377): the launch brief of a build or fix task names the code review and the grounder's validation duties, and no compliance run at output (AC #5)
describe('task-460: the brief names the code review and the validating grounder', () => {
  const extraOf = (o: Parameters<typeof fixture>[0]) => {
    const f = fixture(o);
    const r = lane(f, ['--dry-run']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    return ((JSON.parse(/^TASK-JSON .*?: (\{.*\})$/m.exec(r.stdout)?.[1] ?? 'null') as { extra?: string[] } | null)?.extra ?? []).join('\n');
  };
  it('T10: a build and a fix brief name lens-code-review.md, "none for this task" and the descriptor and milestone duties; no list lens, ux or error-paths template, no out-compliance or out-engineering file', () => {
    for (const type of ['build', 'fix']) {
      const x = extraOf({ type, files: 'mobile/src/app/x.tsx, scripts/analysis/x.mjs' });
      expect(x, type).toContain('lens-code-review.md');
      expect(x, type).toContain('none for this task');
      for (const t of ['lens-compliance.md', 'lens-engineering.md', 'lens-ux.md', 'lens-error-paths.md', 'out-compliance-', 'out-engineering-']) expect(x, `${type} ${t}`).not.toContain(t);
      for (const t of ['each changed descriptor', 'TRUE or FALSE with a file:line quote', 'milestone objectives', 'Validation section', 'exploit paths']) expect(x, `${type} ${t}`).toContain(t);
      expect(x, type).toContain('Compliance lens, ONCE PER RULE LIST');
    }
  });
  it('T10 control: a check brief keeps the list text and carries no validation duty sentence', () => {
    const x = extraOf({ type: 'record', files: 'docs/specs/00-architecture/08_agents.md' }); // task-493 F4
    expect(x).toContain('out-compliance-');
    expect(x).toContain('lens-compliance.md');
    expect(x).not.toContain('each changed descriptor');
    expect(x).not.toContain('exploit paths');
  });
  it('T11 (round 1 grounder, out-compliance-agents-s7-s11-p1#1): the layout sentence names the output lenses above, not error-paths, ux and security', () => {
    for (const type of ['build', 'fix']) {
      const x = extraOf({ type, files: 'mobile/src/app/x.tsx, scripts/analysis/x.mjs' });
      expect(x, type).not.toContain('error-paths, ux and security lenses');
      expect(x, type).toContain('the output lenses named above (the code review for a build or fix task)');
    }
  });
});

// task-493 D2 (F2, RR-0712 item 1, RR-0715): the grounder brief states every cite rule of grounderErrors, numbered, and the three RR-0715 rules as brief text.
describe('task-493 BR1: the grounder brief states the cite rules 1 to 13', () => {
  const extraOf = (o: Parameters<typeof fixture>[0]) => {
    const f = fixture(o);
    const r = lane(f, ['--dry-run']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    return ((JSON.parse(/^TASK-JSON .*?: (\{.*\})$/m.exec(r.stdout)?.[1] ?? 'null') as { extra?: string[] } | null)?.extra ?? []).join('\n');
  };
  const PHRASES = ['the full id of the findings list', 'has no space', 'one line number that exists', 'copied from that one line', '20 or more characters', 'no double quote, no backtick and no asterisk',
    'unique across all verdict lines', 'at most 3 times in its file', 'a reason of 30 or more characters', 'a Ruled line for every output', 'pending that item', 'never as a ruling', 'names every earlier sentence it replaces',
    'a lane report or a backlog card may not be cited'];
  it('every rule is numbered (1) to (13), in order, and pinned by its key phrase in the build and fix briefs', () => {
    for (const type of ['build', 'fix']) {
      const x = extraOf({ type, files: 'scripts/analysis/x.mjs' });
      // task-498 C1 (task-493 round 2 p2#6): the thirteen markers run in order inside the rule sentence, each after the one before
      const start = x.indexOf('The cite rules the close check enforces');
      expect(start, type).toBeGreaterThan(-1);
      let at = start;
      for (let n = 1; n <= 13; n += 1) { const k = x.indexOf(`(${n}) `, at); expect(k, `${type} (${n}) after (${n - 1})`).toBeGreaterThan(at); at = k; }
      for (const p of PHRASES) expect(x, `${type} ${p}`).toContain(p);
    }
  });
  // task-498 C1 (RR-0751): one copy of the rules: the brief's rule sentence is the close check's export, and backlog-lane.mjs retypes no rule
  it('GF3: the build brief holds GROUNDER_RULES_TEXT exactly and the six Validation labels from the export; backlog-lane.mjs holds no literal rule (5)', async () => {
    const m = await import(path.join(ROOT, 'scripts/hooks/check-lane-close.mjs')) as { GROUNDER_RULES: string[]; GROUNDER_RULES_TEXT: string; VALIDATION_LABELS: string[] };
    expect(m.GROUNDER_RULES).toHaveLength(13);
    expect(m.GROUNDER_RULES_TEXT).toBe(`The cite rules the close check enforces (scripts/hooks/check-lane-close.mjs grounderErrors): ${m.GROUNDER_RULES.slice(0, 10).join('; ')}. Stated rules, not checked (RR-0715): ${m.GROUNDER_RULES.slice(10).join('; ')}.`);
    const x = extraOf({ type: 'build', files: 'scripts/analysis/x.mjs' });
    expect(x).toContain(m.GROUNDER_RULES_TEXT);
    expect(x).toContain(`labels ${m.VALIDATION_LABELS.join(', ')} (the close refuses a missing label)`);
    const src = fs.readFileSync(path.join(ROOT, 'scripts/analysis/backlog-lane.mjs'), 'utf8');
    expect(src).not.toContain('(5) the quote is 20 or more characters');
    expect(src).not.toContain('labels plan, findings, descriptors');
  });
});

// task-493 A2: D6 with F4 (a card that names code files is type build or fix), F3 (another card's untracked review files are not dirt), D3 with F5 (plan-prep review --new-round), D5 with F6 (the size flag).
describe('task-493 F4: a card that names code files must be type build or fix', () => {
  it('TY1: a typeless, check or record card with a code Files line is refused at the launch dry run naming the command; build and fix pass', () => {
    for (const type of ['', 'check', 'record']) refused(lane(fixture({ type, files: 'scripts/analysis/thing.mjs' }), ['--dry-run']), /is type .*: a card that names code files must be type build or fix: backlog task edit task-\d+ --type build/);
    for (const type of ['build', 'fix']) { const r = lane(fixture({ type }), ['--dry-run']); expect(r.status, r.stdout + r.stderr).toBe(0); }
  });
  it('TY1d: the typeless cases kept: a typeless docs-only card launches; lensSet and codeTypeError read a typeless card as non-code', async () => {
    const r = lane(fixture({ type: '', files: 'docs/specs/00-architecture/08_agents.md' }), ['--dry-run']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const m = await import(path.join(ROOT, 'scripts/analysis/rule-lists.mjs')) as { lensSet: (a: { type: string; files: string }) => { out: string[] }; codeTypeError: (id: string, type: string, body: string) => string | null };
    expect(m.lensSet({ type: '', files: 'scripts/analysis/x.mjs' }).out).not.toContain('code-review');
    expect(m.codeTypeError('task-9', '', 'Files: docs/a.md')).toBeNull();
    expect(m.codeTypeError('task-9', '', 'Files: migrations/001.sql')).toMatch(/is type \(none\)/);
  });
  it('FX1: the default fixture (a build card with its plan evidence) launches in a dry run', () => {
    const r = lane(fixture(), ['--dry-run']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
  });
  it('TY2: plan-prep review on a typeless card with a code Files line prints the command', () => {
    refusal(review(prepFixture({ type: '' })), /a card that names code files must be type build or fix: backlog task edit task-\d+ --type build/);
  });
});

describe('task-493 F3: another card\'s untracked review files are not dirt', () => {
  const plant = (f: Fx) => { fs.mkdirSync(path.join(f.board, 'docs/reports/reviews/task-9'), { recursive: true }); fs.writeFileSync(path.join(f.board, 'docs/reports/reviews/task-9/x.txt'), 'another card review file\n'); };
  it('DB1: plan-prep review passes with an untracked docs/reports/reviews/task-9/x.txt; controls: the same path tracked and modified, staged, and an untracked docs/x.txt still refuse', () => {
    const f = prepFixture(); plant(f);
    const ok = review(f);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    const m = prepFixture(); plant(m); git(m.board, 'add', '-A'); git(m.board, 'commit', '-q', '-m', 'tracked'); fs.appendFileSync(path.join(m.board, 'docs/reports/reviews/task-9/x.txt'), 'edit\n');
    refusal(review(m), /dirty outside backlog\/.*task-9\/x\.txt/);
    const s = prepFixture(); plant(s); git(s.board, 'add', '-A');
    refusal(review(s), /dirty outside backlog\/.*task-9\/x\.txt/);
    const d = prepFixture(); fs.mkdirSync(path.join(d.board, 'docs'), { recursive: true }); fs.writeFileSync(path.join(d.board, 'docs/x.txt'), 'x\n');
    refusal(review(d), /dirty outside backlog\/.*docs\/x\.txt/);
  });
  it('DB2: plan-prep commit (dry run) passes with the untracked review file of another card', () => {
    const e = prepFixture({ evidence: true }); plant(e);
    const c = prep(e, 'commit', ['--dry-run']);
    expect(c.status, c.stdout + c.stderr).toBe(0);
  });
  it('DB3: the launch dry run passes with the untracked review file of another card; an untracked file elsewhere is refused', () => {
    const f = fixture(); plant(f);
    const r = lane(f, ['--dry-run']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const g = fixture(); fs.writeFileSync(path.join(g.board, 'docs-x.txt'), 'x\n');
    refused(lane(g, ['--dry-run']), /dirty outside backlog\//);
  });
});

describe('task-493 D3 (F5): plan-prep review --new-round', () => {
  const changePlan = (f: Fx) => { withSpec137(f.board); backlog(f.board, ['task', 'edit', f.task, '--append-plan', `step 3: one more step after the review\n${ktBlock()}`]); git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'plan changed'); }; // task-493 F7: the changed plan carries the known traps
  const head = (f: Fx, rel: string) => git(f.board, 'show', `HEAD:${rel}`);
  it('NR4b, NR4g: a changed plan whose earlier round is committed and closed is reviewed again; the earlier files are in history at HEAD and the grounder file is kept as a -r1 copy', () => {
    const f = prepFixture({ evidence: true });
    changePlan(f);
    const rel = `docs/reports/reviews/${f.task}`;
    const old = names(f, /^(in-)?plan-.*\.txt$/);
    expect(old.length).toBeGreaterThan(0);
    const r = review(f, ['--new-round']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).toMatch(new RegExp(`removed ${old.length} files of the earlier round \\(in history at [0-9a-f]+\\)`));
    for (const n of old) expect(head(f, `${rel}/${n}`).status, n).toBe(0);
    expect(fs.readFileSync(path.join(dirOf(f), 'GROUNDER-PLAN-r1.md'), 'utf8')).toBe(head(f, `${rel}/GROUNDER-PLAN.md`).stdout);
  });
  it('NR4c: an unchanged plan is refused /unchanged/', async () => {
    const f = prepFixture({ evidence: true });
    changePlan(f); // the plan with the known traps, then the grounder Plan line re-stamped to it: the plan is unchanged since grounding
    const clc = await import(path.join(ROOT, 'scripts/hooks/check-lane-close.mjs')) as { planHash: (t: string) => string };
    const gp = path.join(dirOf(f), 'GROUNDER-PLAN.md');
    fs.writeFileSync(gp, fs.readFileSync(gp, 'utf8').replace(/^(\s*Plan:\s*\S+\s+sha256:)[0-9a-f]{12}(\s*)$/m, `$1${clc.planHash(fs.readFileSync(taskFile(f), 'utf8'))}$2`)); git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'regrounded');
    refusal(review(f, ['--new-round']), /unchanged/);
  });
  it('NR4d: no GROUNDER-PLAN.md at HEAD is refused', () => {
    const f = prepFixture({ evidence: true }); changePlan(f);
    git(f.board, 'rm', '-q', `docs/reports/reviews/${f.task}/GROUNDER-PLAN.md`); git(f.board, 'commit', '-q', '-m', 'no grounder');
    refusal(review(f, ['--new-round']), /GROUNDER-PLAN\.md/);
  });
  it('NR4e: an earlier file that is not committed unmodified is refused', () => {
    const f = prepFixture({ evidence: true }); changePlan(f);
    const n = names(f, /^plan-.*\.txt$/)[0]!;
    fs.appendFileSync(path.join(dirOf(f), n), 'edited\n');
    refusal(review(f, ['--new-round']), /not committed/);
  });
  it('NR4f: a changed plan whose earlier round has an open MED outcome is refused /open outcome/', () => {
    const f = prepFixture({ evidence: true });
    confirmSeat(f, 'integration', 'MED'); git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'an open MED');
    changePlan(f);
    refusal(review(f, ['--new-round']), /open outcome/);
  });
  it('NR4h: --new-round with no earlier plan-*.txt is refused', () => {
    refusal(review(prepFixture(), ['--new-round']), /no earlier plan-/);
  });
});

describe('task-493 D5 (F6): the size flag of plan-prep review', () => {
  const REC = (() => {
    const p = path.join(tmp('stubrec'), 'review-rec.mjs');
    fs.writeFileSync(p, `import fs from 'node:fs'; import crypto from 'node:crypto'; import path from 'node:path';
const a = process.argv; const file = a[3]; const tpl = path.basename(a[a.indexOf('--template') + 1]);
fs.appendFileSync(process.env.STUB_LOG, (process.env.DEEPSEEK_REVIEW_MAX_CHARS || 'unset') + ' ' + (process.env.DEEPSEEK_REVIEW_RULING || 'unset') + '\\n');
if (process.env.STUB_OVER) { console.error('prompt is 125000 chars, over the 120000 bound'); process.exit(1); }
console.log('REVIEW template=' + tpl + ' model=stub at=2026-11-21T00:00:00.000Z file_sha256=' + crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex') + ' prompt_sha256=' + 'c'.repeat(64));
console.log('VERDICT: PASS on stub');
`);
    return p;
  })();
  const rec = (f: Fx, extra: string[], env: Record<string, string> = {}) => { const log = path.join(f.base, 'stub.log'); fs.writeFileSync(log, ''); const r = prep(f, 'review', ['--review-bin', REC, ...extra], { STUB_LOG: log, ...env }); return { r, calls: fs.readFileSync(log, 'utf8').split('\n').filter(Boolean) }; };
  it('MC1: --max-chars 130000 --ruling RR-0712 reaches every call, the result line says bound 130000 and FINDINGS-PLAN.md line 1 records it', () => {
    const f = prepFixture();
    const { r, calls } = rec(f, ['--max-chars', '130000', '--ruling', 'RR-0712']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(calls.length).toBeGreaterThan(0);
    for (const c of calls) expect(c).toBe('130000 RR-0712');
    expect(r.stdout).toMatch(/bound 130000/);
    expect(fs.readFileSync(path.join(dirOf(f), 'FINDINGS-PLAN.md'), 'utf8').split('\n')[0]).toBe('Size bound: 130000 (RR-0712)');
    const d = prepFixture(); const dr = rec(d, []);
    expect(dr.r.status, dr.r.stdout + dr.r.stderr).toBe(0);
    expect(fs.readFileSync(path.join(dirOf(d), 'FINDINGS-PLAN.md'), 'utf8').split('\n')[0]).toBe('Size bound: 120000 (default)');
  });
  it('MC5 (round 1 fix, out-code-review-p1#1): --max-chars 50000 with no ruling lowers the bound: every call sees 50000, the result line says bound 50000 and FINDINGS-PLAN.md line 1 says lowered', () => {
    const f = prepFixture();
    const { r, calls } = rec(f, ['--max-chars', '50000']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(calls.length).toBeGreaterThan(0);
    for (const c of calls) expect(c).toBe('50000 unset');
    expect(r.stdout).toMatch(/bound 50000/);
    expect(fs.readFileSync(path.join(dirOf(f), 'FINDINGS-PLAN.md'), 'utf8').split('\n')[0]).toBe('Size bound: 50000 (lowered)');
  });
  it('MC2: --max-chars 0, abc or 250000, and a malformed ruling id, exit 2', () => {
    for (const x of [['--max-chars', '0', '--ruling', 'RR-0712'], ['--max-chars', 'abc', '--ruling', 'RR-0712'], ['--max-chars', '250000', '--ruling', 'RR-0712'], ['--max-chars', '130000', '--ruling', 'RR-12']]) expect(rec(prepFixture(), x).r.status, x.join(' ')).toBe(2);
  });
  it('MC3: an ambient 130000 with no ruling id is refused naming --max-chars; with DEEPSEEK_REVIEW_RULING it passes', () => {
    const { r } = rec(prepFixture(), [], { DEEPSEEK_REVIEW_MAX_CHARS: '130000' });
    expect(r.status, r.stdout + r.stderr).toBe(2);
    expect(r.stderr).toMatch(/--max-chars/);
    const ok = rec(prepFixture(), [], { DEEPSEEK_REVIEW_MAX_CHARS: '130000', DEEPSEEK_REVIEW_RULING: 'RR-0712' });
    expect(ok.r.status, ok.r.stdout + ok.r.stderr).toBe(0);
  });
  it('MC4: a call failing over the bound gives a message naming --max-chars', () => {
    const { r } = rec(prepFixture(), [], { STUB_OVER: '1' });
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(r.stderr).toMatch(/--max-chars <n> --ruling RR-NNNN/);
  });
});

describe('task-493 KT3: plan-prep review checks the known traps of the plan', () => {
  it('KT3: a plan without the known-traps line is refused and the refusal prints the expected line; with the line and block it passes; a stale hash is refused', () => {
    const f = prepFixture({ plan: null });
    backlog(f.board, ['task', 'edit', f.task, '--plan', 'step 1: do the thing']);
    refusal(review(f), new RegExp(`lacks the known-traps line.*${(KT?.line ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
    backlog(f.board, ['task', 'edit', f.task, '--plan', `step 1: do the thing\n${ktBlock()}`]);
    const ok = review(f);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    const g = prepFixture({ plan: null });
    backlog(g.board, ['task', 'edit', g.task, '--plan', `step 1\n${ktBlock().replace(/sha256:[0-9a-f]{12}/, 'sha256:000000000000')}`]);
    refusal(review(g), /lacks the known-traps line/);
  });
  it('KT3b: a block missing a trap number is refused; KT3c: a number outside 1..N is refused; KT3d: a 29-character reason is refused; each prints the expected block', () => {
    const one = (block: string) => { const f = prepFixture({ plan: null }); backlog(f.board, ['task', 'edit', f.task, '--plan', `step 1\n${block}`]); return review(f); };
    refusal(one(ktBlock({ drop: 2 })), /Known traps block.*trap 2 has no line.*1: applies/);
    refusal(one(ktBlock({ extra: `${(KT?.items.length ?? 0) + 1}: applies, section 3` })), /outside 1\.\.\d+/);
    refusal(one(ktBlock({ short: 3 })), /trap 3: the reason is 29 characters/);
  });
});

// task-493 D9 (the --main default, the Validation brief text) and D10 with F10 (the exempt-entries sentence)
describe('task-493 M1, E1, V-brief: the launcher', () => {
  const specOf = (r: { stdout: string }) => JSON.parse(/^TASK-JSON .*?: (\{.*\})$/m.exec(r.stdout)?.[1] ?? 'null') as { inputs: string[]; extra: string[] } | null;
  it('M1: a dry run without --main links the board checkout node_modules (mobile included), not a stale copy', () => {
    const f = fixture();
    fs.mkdirSync(path.join(f.board, 'node_modules'), { recursive: true }); fs.mkdirSync(path.join(f.board, 'mobile/node_modules'), { recursive: true });
    const k = f.args.indexOf('--main');
    const args = [...f.args.slice(0, k), ...f.args.slice(k + 2)];
    const r = run('node', [SCRIPT, ...args, '--dry-run'], { env: ID });
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).toContain(`ln -s ${path.join(f.board, 'mobile/node_modules')} `);
    expect(r.stdout).toContain(`ln -s ${path.join(f.board, 'node_modules')} `);
  });
  it('E1: an exempt Files entry prints the sentence naming the proving checks and the code hook G1, not "the hooks always allow them"', () => {
    const f = fixture({ files: 'scripts/analysis/thing.mjs, docs/reports/lanes/x/' });
    const r = lane(f, ['--dry-run']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const inputs = (specOf(r)?.inputs ?? []).join('\n');
    expect(inputs).toContain('- Files entries with no rule list (exempt paths: records the lane writes and generated or gate-checked files, each with its proving check in scripts/analysis/rule-lists.json; the code hook G1 refuses a write under src, scripts, mobile or migrations');
    expect(inputs).not.toContain('the hooks always allow them');
  });
  it('V-brief: the build and fix briefs ask for "## Validation" with the six labels, and say the close refuses a missing label', () => {
    for (const type of ['build', 'fix']) {
      const x = (specOf(lane(fixture({ type }), ['--dry-run']))?.extra ?? []).join('\n');
      expect(x, type).toContain('## Validation');
      expect(x, type).toContain('labels plan, findings, descriptors, milestone, exploit, red-green');
      expect(x, type).toContain('the close refuses a missing label');
      expect(x, type).toContain('Validation section');
    }
  });
});

// ---- task-498 C2 (RR-0744): `rule-lists.mjs save-report` saves a read-only seat or grounder session's text once, checked first by the close check's own functions; MC6 and LC2 (plan-prep). ----
describe('task-498 C2: save-report', () => {
  const LOCK_NAME = ['SUITE', 'lock'].join('.');
  const saveR = (f: Fx, name: string, text: string, o: { home?: string; laneDir?: string } = {}) => run('node', [RL, 'save-report', '--task', f.task, '--name', name, '--root', f.board, ...(o.laneDir ? ['--lane-dir', o.laneDir] : [])], { input: text, env: { ...ID, HOME: o.home ?? homeDir() } });
  const LD2 = 'docs/reports/lanes/2026-12-04/BL-T1';
  const OUT = 'REVIEW template=lens-code-review.md model=stub at=2026-12-04T00:00:00.000Z file_sha256=' + 'a'.repeat(64) + ' prompt_sha256=' + 'c'.repeat(64) + '\nBUG severity=HIGH — clause "x" — src/a.ts:2 "y" — the claim — the fix\nVERDICT: FAIL\n';
  const SRC = 'export const one = 1;\nexport const quotedLine = "the line a grounder quotes in a verdict";\n';
  const laneBoard = () => {
    const f = prepFixture();
    fs.mkdirSync(path.join(f.board, 'src'), { recursive: true });
    fs.writeFileSync(path.join(f.board, 'src/a.ts'), SRC);
    fs.mkdirSync(path.join(f.board, LD2), { recursive: true });
    fs.writeFileSync(path.join(f.board, LD2, 'TASK'), `${f.task}\n`);
    fs.writeFileSync(path.join(f.board, LD2, 'out-code-review.txt'), OUT);
    backlog(f.board, ['task', 'edit', f.task, '-a', '@lane-BL-T1']);
    git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'lane folder');
    return f;
  };
  const VAL = `\n## Validation\n${['plan', 'findings', 'descriptors', 'milestone', 'exploit', 'red-green'].map((x) => `- ${x}: read src/a.ts:1 for this duty`).join('\n')}\n`;
  const ruled = (f: Fx) => { const t = fs.readFileSync(path.join(f.board, LD2, 'out-code-review.txt'), 'utf8'); return `Ruled: out-code-review.txt sha256:${crypto.createHash('sha256').update(t).digest('hex').slice(0, 12)} findings:1`; };
  const grounder = (f: Fx, quote: string, file = 'src/a.ts', line = 2) => `Grounder: Oak-Rule-Q1\nLane: BL-T1\n${ruled(f)}\nout-code-review#1 REJECTED ${file}:${line} "${quote}" the code already handles the case the lens names here\n${VAL}`;
  const SEAT = '# Integration seat\n### integration#1 HIGH: the gate reads the wrong ref at the board head\n';

  it('SV1: a seat text is saved byte-equal and the printed Seat line holds its sha256', () => {
    const f = prepFixture();
    const r = saveR(f, 'seat-integration-1.md', SEAT);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const p = path.join(dirOf(f), 'seat-integration-1.md');
    expect(fs.readFileSync(p, 'utf8')).toBe(SEAT);
    expect(r.stdout).toContain(`Seat: integration docs/reports/reviews/${f.task}/seat-integration-1.md sha256:${crypto.createHash('sha256').update(SEAT).digest('hex').slice(0, 12)}`);
    const rc = saveR(f, 'seat-reality-check-2.md', '### reality-check#1 MED: a figure\n');
    expect(rc.status, rc.stdout + rc.stderr).toBe(0);
    expect(rc.stdout).toMatch(/^Seat: reality-check docs\/reports\/reviews\/task-\d+\/seat-reality-check-2\.md sha256:[0-9a-f]{12}$/m);
  });
  it('SV2: a seat text with no finding line is refused with the close check text and no file is written', () => {
    const f = prepFixture();
    const r = saveR(f, 'seat-integration-1.md', '# Integration seat\nnothing found\n');
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toContain(`Seat integration: docs/reports/reviews/${f.task}/seat-integration-1.md holds no finding line (form: "### <seat id>#<n> CRITICAL|HIGH|MED|LOW|NIT: ..."); a seat file with no finding line is not a seat report`);
    expect(fs.existsSync(path.join(dirOf(f), 'seat-integration-1.md'))).toBe(false);
  });
  it('SV3, SV9: a quote not on its cited line is refused with the grounderErrors line, the same line --outcomes prints; corrected, the file is saved and the Ruled line printed', () => {
    const f = laneBoard();
    const bad = grounder(f, 'a quote that is nowhere in that file at all');
    const r = saveR(f, 'GROUNDER.md', bad, { laneDir: LD2 });
    expect(r.status, r.stdout + r.stderr).toBe(3);
    const lines = r.stderr.trim().split('\n').filter((l) => !l.startsWith('save-report:'));
    expect(lines).toEqual(['GROUNDER.md: finding out-code-review#1: the quote is not on src/a.ts:2']);
    expect(fs.existsSync(path.join(f.board, LD2, 'GROUNDER.md'))).toBe(false);
    // SV9 (no copy): --outcomes on the same folder with the same text prints the same line
    fs.writeFileSync(path.join(f.board, LD2, 'GROUNDER.md'), bad);
    const o = run('node', [path.join(ROOT, 'scripts/hooks/check-lane-close.mjs'), '--outcomes', LD2], { cwd: f.board, env: ID });
    expect(o.stdout.trim().split('\n').slice(1)).toEqual(lines);
    fs.rmSync(path.join(f.board, LD2, 'GROUNDER.md'));
    const good = grounder(f, 'the line a grounder quotes in a verdict');
    const ok = saveR(f, 'GROUNDER.md', good, { laneDir: LD2 });
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    expect(fs.readFileSync(path.join(f.board, LD2, 'GROUNDER.md'), 'utf8')).toBe(good);
    expect(ok.stdout).toContain(ruled(f));
  });
  it('SV4: GROUNDER-PLAN.md with a stale Plan line is refused naming the expected line', () => {
    const f = prepFixture();
    const r = saveR(f, 'GROUNDER-PLAN.md', 'Grounder: Oak-Rule-Q1\nLane: BL-T1\nPlan: ' + f.task + ' sha256:000000000000\n');
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(new RegExp(`the Plan line "Plan: ${f.task} sha256:000000000000" is not the hash of the task as it is now .*expected: Plan: ${f.task} sha256:[0-9a-f]{12}`));
    expect(fs.existsSync(path.join(dirOf(f), 'GROUNDER-PLAN.md'))).toBe(false);
  });
  it('SV5: a lane GROUNDER.md with no "## Validation" section is refused naming the six labels (no launch commit found: required, fail closed)', () => {
    const f = laneBoard();
    const r = saveR(f, 'GROUNDER.md', grounder(f, 'the line a grounder quotes in a verdict').replace(VAL, '\n'), { laneDir: LD2 });
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(/Validation[^\n]*plan, findings, descriptors, milestone, exploit, red-green/);
  });
  it('SV6: a cite under docs/reports/lanes/ is refused with the close check text', () => {
    const f = laneBoard();
    const r = saveR(f, 'GROUNDER.md', grounder(f, 'BUG severity=HIGH — clause', `${LD2}/out-code-review.txt`, 2), { laneDir: LD2 });
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toContain(`GROUNDER.md: finding out-code-review#1: ${LD2}/out-code-review.txt is a lane report; cite the code or the spec the grounder opened, not a lens output`);
  });
  it('SV7, SV7b: a station lock naming the root (through a symlink) is refused with its path, time and recovery; a lock naming another worktree saves; a lock in another form is refused', () => {
    const f = prepFixture();
    const h = homeDir();
    const link = path.join(tmp('link'), 'board-link');
    fs.symlinkSync(f.board, link);
    const lockPath = path.join(h, 'Buildo-scratch', LOCK_NAME);
    fs.writeFileSync(lockPath, `owner push-station suite abc123456 ${link} 2026-12-04T10:00:00Z\n`);
    const r = saveR(f, 'seat-integration-1.md', SEAT, { home: h });
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toContain(`a station run is in progress in ${f.board} (lock ${lockPath}, written 2026-12-04T10:00:00Z); save after it ends. If no station run is alive, the operator removes the stale lock; a session cannot`);
    expect(fs.existsSync(path.join(dirOf(f), 'seat-integration-1.md'))).toBe(false);
    fs.writeFileSync(lockPath, `owner push-station suite abc123456 ${tmp('other')} 2026-12-04T10:00:00Z\n`);
    const ok = saveR(f, 'seat-integration-1.md', SEAT, { home: h });
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    fs.writeFileSync(lockPath, 'held by hand\n');
    const odd = saveR(f, 'seat-integration-2.md', SEAT, { home: h });
    expect(odd.status, odd.stdout + odd.stderr).toBe(3);
    expect(odd.stderr).toMatch(/is not in the form the push station writes.*fail closed/);
  });
  it('SV8: an existing name is refused and its bytes are unchanged', () => {
    const f = prepFixture();
    expect(saveR(f, 'seat-integration-1.md', SEAT).status).toBe(0);
    const r = saveR(f, 'seat-integration-1.md', '### integration#1 LOW: another text\n');
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(/already exists: a name is written once/);
    expect(fs.readFileSync(path.join(dirOf(f), 'seat-integration-1.md'), 'utf8')).toBe(SEAT);
  });
  it('SV10: a FOLD-CHECK.md checked by the lane is refused with the gate text', async () => {
    const f = prepFixture();
    fs.mkdirSync(dirOf(f), { recursive: true });
    fs.writeFileSync(path.join(dirOf(f), 'GROUNDER-PLAN.md'), 'Grounder: Oak-Rule-Q1\nLane: BL-T1\n');
    const m = await import(path.join(ROOT, 'scripts/hooks/check-lane-close.mjs')) as { planHash: (t: string) => string; FOLD_CHECK_FORM: string };
    const r = saveR(f, 'FOLD-CHECK.md', `Checked by: BL-T1\nVerdict: PASS\nPlan: ${f.task} sha256:${m.planHash(fs.readFileSync(taskFile(f), 'utf8'))}\n`);
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toContain(`FOLD-CHECK.md: Checked by "BL-T1" is the lane (BL-T1) or a name that contains or is contained in it; a separate agent must check (${m.FOLD_CHECK_FORM})`);
  });
  it('SV11: empty text is refused and no file or temporary file remains', () => {
    const f = prepFixture();
    const r = saveR(f, 'seat-integration-1.md', '  \n\n');
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(/the text is empty/);
    expect(names(f, /^seat-integration-1\.md/)).toEqual([]);
  });
  it('SV12: a stale <name>.tmp from an interrupted run does not block a save; the final file is whole and the temporary file is gone', () => {
    const f = prepFixture();
    fs.mkdirSync(dirOf(f), { recursive: true });
    fs.writeFileSync(path.join(dirOf(f), 'seat-integration-1.md.tmp'), '### integration#1 HIGH: a half wri');
    const r = saveR(f, 'seat-integration-1.md', SEAT);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(fs.readFileSync(path.join(dirOf(f), 'seat-integration-1.md'), 'utf8')).toBe(SEAT);
    expect(names(f, /\.tmp$/)).toEqual([]);
  });
  // task-540 E (RR-1084 item 1): --dry-run runs every check of the real save and writes nothing
  const tree = (f: Fx) => { const out: string[] = []; const walk = (d: string) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.name === '.git') continue; if (e.isDirectory()) walk(p); else out.push(`${path.relative(f.board, p)} ${crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex')}`); } }; walk(f.board); return out.sort(); };
  const dryR = (f: Fx, name: string, text: string, laneDir?: string) => run('node', [RL, 'save-report', '--task', f.task, '--name', name, '--root', f.board, ...(laneDir ? ['--lane-dir', laneDir] : []), '--dry-run'], { input: text, env: { ...ID, HOME: homeDir() } });
  it('E1: --dry-run prints the refusals of the real save (same stderr, exit 3) or "would save" with the Ruled line (exit 0), and leaves the folder byte-identical', () => {
    const f = laneBoard();
    const before = tree(f);
    const bad = grounder(f, 'a quote that is nowhere in that file at all');
    const dry = dryR(f, 'GROUNDER.md', bad, LD2);
    expect(tree(f)).toEqual(before);
    const real = saveR(f, 'GROUNDER.md', bad, { laneDir: LD2 });
    expect(dry.status).toBe(3);
    expect(dry.stderr).toBe(real.stderr);
    const good = grounder(f, 'the line a grounder quotes in a verdict');
    const ok = dryR(f, 'GROUNDER.md', good, LD2);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    expect(ok.stdout).toContain(`save-report: would save ${LD2}/GROUNDER.md`);
    expect(ok.stdout).toContain(ruled(f));
    expect(tree(f)).toEqual(before);
    const seat = dryR(f, 'seat-integration-1.md', '# nothing\n');
    expect(seat.stderr).toBe(saveR(f, 'seat-integration-1.md', '# nothing\n').stderr);
  });
  it('E1b (task-540 B): save-report saves FIX-CHECK.md in the lane folder, its Fixed lines checked by the close check; a grounder who is the lane is refused', () => {
    const f = laneBoard();
    const head = run('git', ['rev-parse', 'HEAD'], { cwd: f.board }).stdout.trim();
    const text = (g: string) => `Grounder: ${g}\nLane: BL-T1\nFixed: out-code-review#1 ${head} src/a.ts:2 "the line a grounder quotes in a verdict"\n`;
    const lane = saveR(f, 'FIX-CHECK.md', text('BL-T1'), { laneDir: LD2 });
    expect(lane.status, lane.stdout + lane.stderr).toBe(3);
    expect(lane.stderr).toContain('FIX-CHECK.md: Grounder "BL-T1" is the lane');
    const off = saveR(f, 'FIX-CHECK.md', text('Oak-Fix-Q1').replace('src/a.ts:2', 'src/a.ts:1'), { laneDir: LD2 });
    expect(off.stderr).toContain('FIX-CHECK.md: out-code-review#1: the quote is not on src/a.ts:1');
    const ok = saveR(f, 'FIX-CHECK.md', text('Oak-Fix-Q1'), { laneDir: LD2 });
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    expect(fs.readFileSync(path.join(f.board, LD2, 'FIX-CHECK.md'), 'utf8')).toBe(text('Oak-Fix-Q1'));
    expect(saveR(f, 'FIX-CHECK-2.md', text('Oak-Fix-Q1'), { laneDir: LD2 }).status).toBe(0);
  });
});

describe('task-498 C2: plan-prep review, the bound and the lens count', () => {
  const REC = (() => {
    const p = path.join(tmp('stubrec6'), 'review-rec.mjs');
    fs.writeFileSync(p, `import fs from 'node:fs'; import crypto from 'node:crypto'; import path from 'node:path';
const a = process.argv; const file = a[3]; const tpl = path.basename(a[a.indexOf('--template') + 1]);
fs.appendFileSync(process.env.STUB_LOG, (process.env.DEEPSEEK_REVIEW_MAX_CHARS || 'unset') + '\\n');
console.log('REVIEW template=' + tpl + ' model=stub at=2026-11-21T00:00:00.000Z file_sha256=' + crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex') + ' prompt_sha256=' + 'c'.repeat(64));
if (process.env.STUB_NOTES) console.log('**BUG** severity=HIGH (a working note the model kept)');
console.log('VERDICT: PASS on stub');
`);
    return p;
  })();
  it('MC6 (task-493 round 2 p1#1): an ambient bound with --max-chars 120000 gives every spawn 120000', () => {
    const f = prepFixture();
    const log = path.join(f.base, 'stub6.log'); fs.writeFileSync(log, '');
    const r = prep(f, 'review', ['--review-bin', REC, '--max-chars', '120000'], { STUB_LOG: log, DEEPSEEK_REVIEW_MAX_CHARS: '130000', DEEPSEEK_REVIEW_RULING: 'RR-0712' });
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const calls = fs.readFileSync(log, 'utf8').split('\n').filter(Boolean);
    expect(calls.length).toBeGreaterThan(0);
    for (const c of calls) expect(c).toBe('120000');
  });
  it('LC2 (orchestrator item 41, part i): an output holding a decorated working-notes finding line makes plan-prep review exit 1 with the close check line and keeps no plan-*.txt', () => {
    const f = prepFixture();
    const log = path.join(f.base, 'stub7.log'); fs.writeFileSync(log, '');
    const r = prep(f, 'review', ['--review-bin', REC], { STUB_LOG: log, STUB_NOTES: '1' });
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(r.stderr).toMatch(new RegExp(`${f.task}: plan-\\S+\\.txt: finding lines altered or unparsable \\(the strict reading counts 0 BUG/DEFER lines, a loose reading 1\\): restore the review tool's own output`));
    expect(names(f, /^(in-)?plan-.*\.txt$/)).toEqual([]);
  });
});

// ---- task-498 C3: check-lane-close.mjs --outcomes on a plan folder (--task, --lane): the triage outcome form is checked when the triage is written ----
describe('task-498 C3: --outcomes on a plan folder', () => {
  const CLC = path.join(ROOT, 'scripts/hooks/check-lane-close.mjs');
  const outcomes = (f: Fx, extra: string[] = ['--task', f.task, '--lane', 'BL-T1']) => run('node', [CLC, '--outcomes', `docs/reports/reviews/${f.task}`, ...extra], { cwd: f.board, env: ID });
  const commitAll = (f: Fx) => { git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'triage'); };
  const planBoard = (sev = 'HIGH', triage = '') => { const f = prepFixture({ evidence: true }); stripRound(f); confirmSeat(f, 'integration', sev); fs.writeFileSync(path.join(dirOf(f), 'TRIAGE-PLAN.md'), triage); commitAll(f); return f; };
  it('TT1, TT4: a HIGH BUG with task:task-9 is refused "is not allowed for a HIGH BUG finding", the same line plan-prep post prints', () => {
    const f = planBoard('HIGH', 'int#1 task:task-9\n');
    const r = outcomes(f);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    const lines = r.stdout.trim().split('\n').slice(1);
    const hit = lines.find((l) => l.includes('is not allowed for a HIGH BUG finding'));
    expect(hit, r.stdout).toBeDefined();
    const p = prep(f, 'post');
    expect(p.status, p.stdout + p.stderr).toBe(1);
    expect(p.stderr.split('\n')).toContain(hit);
  });
  it('TT2: a MED CONFLICT with pile is refused "a CONFLICT takes ruling or folded only"', () => {
    const f = prepFixture({ evidence: true }); stripRound(f); confirmSeat(f, 'integration', 'MED');
    const gp = path.join(dirOf(f), 'GROUNDER-PLAN.md');
    fs.writeFileSync(gp, fs.readFileSync(gp, 'utf8').replace(/^int#1 CONFIRMED (.*) MED real$/m, 'int#1 CONFLICT $1 MED the operator rules whether the gate reads the board ref'));
    fs.writeFileSync(path.join(dirOf(f), 'TRIAGE-PLAN.md'), 'int#1 pile:"a reason that is long enough to pass the length rule"\n');
    commitAll(f);
    const r = outcomes(f);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(r.stdout).toContain('a CONFLICT takes ruling or folded only, not pile');
  });
  it('TT3: a folded quote not yet on the card passes --outcomes and is refused by post until it is on the card', () => {
    const f = planBoard('HIGH', 'int#1 folded:"words the fold will put on the card later"\n');
    const r = outcomes(f);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout.trim()).toBe('checked 1 ids');
    const p = prep(f, 'post');
    expect(p.status, p.stdout + p.stderr).toBe(1);
    expect(p.stderr).toMatch(/is not in the task text/);
    backlog(f.board, ['task', 'edit', f.task, '--append-plan', 'words the fold will put on the card later']);
    const ok = prep(f, 'post');
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
  });
  it('TT4b: a Grounder named as an assignee of the card is refused with the gate text; an unread card is refused (fail closed)', () => {
    const f = planBoard('HIGH', 'int#1 folded:"the plan text of the fixture task"\n');
    backlog(f.board, ['task', 'edit', f.task, '-a', '@grounder-fixture']);
    commitAll(f);
    const r = outcomes(f);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(r.stdout).toContain(`GROUNDER-PLAN.md: Grounder "grounder-fixture" is, contains or is contained in an assignee of ${f.task} (@grounder-fixture); a separate agent must ground`);
    const u = outcomes(f, ['--task', 'task-999', '--lane', 'BL-T1']);
    expect(u.status, u.stdout + u.stderr).toBe(1);
    expect(u.stdout).toContain('task-999: the card cannot be read at HEAD, so its assignee list and text cannot be checked (fail closed)');
  });
  it('TT5: a plan folder without --task (or --lane) is refused naming both', () => {
    const f = planBoard('HIGH', 'int#1 folded:"the plan text of the fixture task"\n');
    for (const extra of [[], ['--lane', 'BL-T1'], ['--task', f.task]]) {
      const r = outcomes(f, extra);
      expect(r.status, r.stdout + r.stderr).toBe(1);
      expect(r.stdout).toMatch(/needs --task task-N and --lane <name>/);
    }
    const ok = outcomes(f);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
  });
});

// ---- task-498 C3b (RR-0762 D4 a; task-493 A6, D4 with F5): plan-prep post --new-round keeps the earlier round as Superseded lines that no count reads ----
describe('task-498 C3b: post --new-round and the Superseded lines', () => {
  const twoRounds = () => {
    const f = prepFixture({ evidence: true });
    stripRound(f);
    confirmSeat(f, 'integration', 'HIGH');
    fs.writeFileSync(path.join(dirOf(f), 'TRIAGE-PLAN.md'), 'int#1 folded:"the plan text of the fixture task"\n');
    const one = prep(f, 'post');
    expect(one.status, one.stdout + one.stderr).toBe(0);
    confirmSeat(f, 'reality-check', 'HIGH');
    fs.writeFileSync(path.join(dirOf(f), 'TRIAGE-PLAN.md'), 'int#1 folded:"the plan text of the fixture task"\nrea#1 folded:"the plan text of the fixture task"\n');
    return f;
  };
  const lines = (f: Fx) => planText(f).split('\n').map((l) => l.trim()).filter(Boolean);
  it('NR9d: post --new-round leaves one live round line, a Superseded round 1 line and the prefixed old outcome lines; without the flag the refusal names it', () => {
    const f = twoRounds();
    const before = planText(f);
    const no = prep(f, 'post');
    expect(no.status, no.stdout + no.stderr).toBe(3);
    expect(no.stderr).toMatch(/plan-prep post --new-round, which keeps the earlier round as Superseded lines/);
    expect(planText(f)).toBe(before);
    const r = prep(f, 'post', ['--new-round']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const ls = lines(f);
    expect(ls.filter((l) => /^Plan review round \d+:/.test(l))).toEqual([`Plan review round 1: 2 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/${f.task}/GROUNDER-PLAN.md; triage docs/reports/reviews/${f.task}/TRIAGE-PLAN.md`]);
    expect(ls).toContain(`Superseded plan review round 1: 1 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/${f.task}/GROUNDER-PLAN.md; triage docs/reports/reviews/${f.task}/TRIAGE-PLAN.md`);
    expect(ls).toContain('Superseded round 1 int#1 HIGH folded the plan text of the');
    expect(ls).toContain('int#1 HIGH folded the plan text of the');
    expect(ls).toContain('rea#1 HIGH folded the plan text of the');
    expect(ls.indexOf('Superseded round 1 int#1 HIGH folded the plan text of the')).toBeLessThan(ls.indexOf('int#1 HIGH folded the plan text of the'));
  });
  it('SR1: the launch gate counts one round with a Superseded line present (no round or summary refusal)', () => {
    const f = twoRounds();
    expect(prep(f, 'post', ['--new-round']).status).toBe(0);
    git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'round 2');
    const r = lane(f, ['--dry-run']);
    expect(r.stderr).not.toMatch(/Implementation Plan field lacks/);
    expect(r.stderr).not.toMatch(/holds no "Plan review round/);
    expect(r.stderr).toMatch(/Plan line/); // the plan text changed, so only the Plan line is stale: the grounder re-issues it
  });
  it('SR2: a second post after --new-round does not refuse on the Superseded line', () => {
    const f = twoRounds();
    expect(prep(f, 'post', ['--new-round']).status).toBe(0);
    const again = prep(f, 'post');
    expect(again.status, again.stdout + again.stderr).toBe(0);
    expect(first(again)).toMatch(/nothing to post/);
  });
  it('SR3: outcomeErrors in plan mode judges an id only by its live line: a prefixed old line does not stand in for it', async () => {
    const m = await import(path.join(ROOT, 'scripts/hooks/check-lane-close.mjs')) as { outcomeErrors: (a: Record<string, unknown>) => { errors: string[] } };
    const verdicts = new Map([['x#1', { word: 'CONFIRMED', file: 'a', line: 1, quote: 'q', reason: 'HIGH real' }]]);
    const base = { verdicts, triageText: 'x#1 folded:"the plan text of the fixture task"\n', lensKinds: new Map(), mode: 'plan', facts: { taskText: () => 'the plan text of the fixture task' } };
    const wrap = (t: string) => `<!-- SECTION:FINAL_SUMMARY:BEGIN -->\n${t}\n<!-- SECTION:FINAL_SUMMARY:END -->`;
    const live = 'Review round 1: 1 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder g; triage t';
    const old = m.outcomeErrors({ ...base, summary: { text: wrap(`${live}\nSuperseded round 1 x#1 HIGH folded the plan text of the`), headText: '', grounderPath: 'g', triagePath: 't' } });
    expect(old.errors.join('\n')).toMatch(/lacks 1 of 2 required line/);
    const ok = m.outcomeErrors({ ...base, summary: { text: wrap(`${live}\nSuperseded round 1 x#1 HIGH folded the plan text of the\nx#1 HIGH folded the plan text of the`), headText: '', grounderPath: 'g', triagePath: 't' } });
    expect(ok.errors).toEqual([]);
  });
});

// ---- task-498 C5 (RR-0754): the launch gate is one function, planGateAt (check-lane-close.mjs), read by the launch and by backlog-next.mjs --lanes ----
describe('task-498 C5: planGateAt, the launch bytes and next card ready', () => {
  it('NX2: a next card whose plan evidence passes the gate prints "plan reviewed" with its Plan hash', () => {
    const f = prepFixture({ evidence: true });
    backlog(f.board, ['task', 'edit', f.task, '-l', 'LANE-X']);
    git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'label');
    const r = run('node', [path.join(ROOT, 'scripts/analysis/backlog-next.mjs'), '--root', f.board, '--lanes'], { env: ID });
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout.trim().split('\n')[0]).toMatch(new RegExp(`^LANE-X: no running card; next ${f.task}: plan reviewed \\(Plan sha256:[0-9a-f]{12}\\)$`)); // task-538 T5: the label line stays first; the added lines follow
    expect(r.stdout).toMatch(new RegExp(`^waiting ${f.task} \\(\\S+\\): plan reviewed \\(Plan sha256:[0-9a-f]{12}\\)$`, 'm'));
    expect(lane(f, ['--dry-run']).status).toBe(0); // the launch gate agrees
  });
  it('LG1: the launch dry run prints the exact "plan gate ok" line; a refusal is stderr lines "backlog-lane: refused: plan gate: ..." and exit 3', async () => {
    const f = fixture();
    const r = lane(f, ['--dry-run']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const m = await import(path.join(ROOT, 'scripts/hooks/check-lane-close.mjs')) as { planGateAt: (a: { board: string; taskId: string; lane: string }) => { errors: string[]; lists: number; findings: number; line: string } };
    const gate = m.planGateAt({ board: f.board, taskId: f.task, lane: 'BL-T1' });
    expect(gate.errors).toEqual([]);
    expect(r.stdout.split('\n')).toContain(`plan gate ok: ${gate.lists} lists, ${gate.findings} findings, ${gate.line.replace(/^Plan: \S+ /, 'Plan ')}`);
    const n = fixture({ noEvidence: true });
    const x = lane(n, ['--dry-run']);
    expect(x.status, x.stdout + x.stderr).toBe(3);
    const lines = x.stderr.trim().split('\n');
    expect(lines.length).toBeGreaterThan(0);
    for (const l of lines) expect(l).toMatch(/^backlog-lane: refused: plan gate: /);
    expect(lines).toEqual(m.planGateAt({ board: n.board, taskId: n.task, lane: 'BL-T1' }).errors.map((e) => `backlog-lane: refused: plan gate: ${e}`));
  });
});

// task-498 round 1 fixes (grounder Pine-Rule-K4): save-report out-code-review-p2#1 (MED), p2#2 (MED), p2#3 (LOW) and p2#6 (LOW)
describe('task-498 round 1: save-report refusals', () => {
  const sr = (f: Fx, name: string, text: string, extra: string[] = []) => run('node', [RL, 'save-report', '--task', f.task, '--name', name, ...extra], { input: text, env: { ...ID, HOME: homeDir() } });
  const planLine = async (f: Fx) => { const m = await import(path.join(ROOT, 'scripts/hooks/check-lane-close.mjs')) as { planHash: (t: string) => string }; return `Plan: ${f.task} sha256:${m.planHash(fs.readFileSync(taskFile(f), 'utf8'))}`; };
  const OUT = 'REVIEW template=lens-compliance.md model=stub at=2026-12-04T00:00:00.000Z file_sha256=' + 'a'.repeat(64) + ' prompt_sha256=' + 'c'.repeat(64) + '\nMET - c - d - e\nVERDICT: PASS on stub\n';
  it('RF1 (p2#1): a lane GROUNDER.md with no --root is refused naming --root (exit 2), not saved under the board default', () => {
    const f = prepFixture();
    const r = sr(f, 'GROUNDER.md', 'Grounder: Oak\nLane: BL-T1\n', ['--lane-dir', 'docs/reports/lanes/2026-12-04/BL-T1']);
    expect(r.status, r.stdout + r.stderr).toBe(2);
    expect(r.stderr).toContain('GROUNDER.md needs --root <lane worktree>');
  });
  it('RF2 (p2#2): a GROUNDER-PLAN.md or a lane GROUNDER.md with no lens output in its folder is refused', async () => {
    const f = prepFixture();
    const r = sr(f, 'GROUNDER-PLAN.md', `Grounder: Oak\nLane: BL-T1\n${await planLine(f)}\n`, ['--root', f.board]);
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(/no lens output \(plan-\*\.txt\) in docs\/reports\/reviews\/task-\d+\//);
    const l = sr(f, 'GROUNDER.md', 'Grounder: Oak\nLane: BL-T1\n', ['--root', f.board, '--lane-dir', 'docs/reports/lanes/2026-12-04/BL-T1']);
    expect(l.status, l.stdout + l.stderr).toBe(3);
    expect(l.stderr).toMatch(/no lens output \(plan-\*\.txt or out-\*\.txt\) in docs\/reports\/lanes\/2026-12-04\/BL-T1\//);
  });
  it('RF3 (p2#6): a Seat line whose file is absent is refused with the close check text', async () => {
    const f = prepFixture();
    fs.mkdirSync(dirOf(f), { recursive: true });
    fs.writeFileSync(path.join(dirOf(f), 'plan-compliance-x.txt'), OUT);
    const ruled = `Ruled: plan-compliance-x.txt sha256:${crypto.createHash('sha256').update(OUT).digest('hex').slice(0, 12)} findings:0`;
    const seat = `docs/reports/reviews/${f.task}/seat-integration-9.md`;
    const r = sr(f, 'GROUNDER-PLAN.md', `Grounder: Oak\nLane: BL-T1\n${ruled}\nSeat: integration ${seat} sha256:000000000000\n${await planLine(f)}\n`, ['--root', f.board]);
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toContain(`Seat integration: ${seat} is not in the repo (the file the Seat line names must be committed)`);
  });
  it('RF4 (p2#3): a name that is an Object property (toString, constructor) is a usage error', () => {
    const f = prepFixture();
    for (const name of ['toString', 'constructor']) expect(sr(f, name, 'x\n', ['--root', f.board]).status, name).toBe(2);
  });
});

// task-528 B (grounder Sonnet-Rule-R79; RR-0945 item 2; RR-0958, the task-79 hand copy; Spec 137 137_mcqueue.md:212): a re-issued grounder or fold-check file is saved through save-report as
// <STEM>-<n>.md, only after <STEM>.md and only under the next number; it keeps the base's Lane header and cannot change a verdict word on an unchanged lens output or seat report.
describe('task-528 B: save-report and plan-prep read and write numbered successors', () => {
  const saveR = (f: Fx, name: string, text: string, o: { laneDir?: string } = {}) => run('node', [RL, 'save-report', '--task', f.task, '--name', name, '--root', f.board, ...(o.laneDir ? ['--lane-dir', o.laneDir] : [])], { input: text, env: { ...ID, HOME: homeDir() } });
  const gp = (f: Fx) => fs.readFileSync(path.join(dirOf(f), 'GROUNDER-PLAN.md'), 'utf8');
  const LD3 = 'docs/reports/lanes/2026-12-08/BL-T1';
  const OUT = 'REVIEW template=lens-code-review.md model=stub at=2026-12-08T00:00:00.000Z file_sha256=' + 'a'.repeat(64) + ' prompt_sha256=' + 'c'.repeat(64) + '\nBUG severity=HIGH — clause "x" — src/a.ts:2 "y" — the claim — the fix\nVERDICT: FAIL\n';
  const QUOTE = 'the line a grounder quotes in a verdict';
  const laneBoard = () => {
    const f = prepFixture();
    fs.mkdirSync(path.join(f.board, 'src'), { recursive: true });
    fs.writeFileSync(path.join(f.board, 'src/a.ts'), `export const one = 1;\nexport const quotedLine = "${QUOTE}";\n`);
    fs.mkdirSync(path.join(f.board, LD3), { recursive: true });
    fs.writeFileSync(path.join(f.board, LD3, 'TASK'), `${f.task}\n`);
    fs.writeFileSync(path.join(f.board, LD3, 'out-code-review.txt'), OUT);
    backlog(f.board, ['task', 'edit', f.task, '-a', '@lane-BL-T1']);
    git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'lane folder');
    return f;
  };
  const VAL = `\n## Validation\n${['plan', 'findings', 'descriptors', 'milestone', 'exploit', 'red-green'].map((x) => `- ${x}: read src/a.ts:1 for this duty`).join('\n')}\n`;
  const laneG = (o: { lane?: string; word?: string; line?: number } = {}) => `Grounder: Oak-Rule-Q1\nLane: ${o.lane ?? 'BL-T1'}\nRuled: out-code-review.txt sha256:${crypto.createHash('sha256').update(OUT).digest('hex').slice(0, 12)} findings:1\nout-code-review#1 ${o.word ?? 'REJECTED'} src/a.ts:${o.line ?? 2} "${QUOTE}" the code already handles the case the lens names here\n${VAL}`;

  it('SV11 (task-528): a successor needs its base and the next number; an existing name is told the next name; for each stem', () => {
    const none = prepFixture();
    const nb = saveR(none, 'GROUNDER-PLAN-2.md', 'Grounder: Oak-Rule-Q1\nLane: BL-T1\n');
    expect(nb.status, nb.stdout + nb.stderr).toBe(3);
    expect(nb.stderr).toMatch(/GROUNDER-PLAN-2\.md is a numbered successor, but \S+\/GROUNDER-PLAN\.md does not exist.*save it as GROUNDER-PLAN\.md/);
    const f = prepFixture({ evidence: true });
    const base = gp(f);
    const ex = saveR(f, 'GROUNDER-PLAN.md', base);
    expect(ex.status).toBe(3);
    expect(ex.stderr).toMatch(/already exists: a name is written once; save it as GROUNDER-PLAN-2\.md/);
    const skip = saveR(f, 'GROUNDER-PLAN-3.md', base);
    expect(skip.status).toBe(3);
    expect(skip.stderr).toMatch(/is not the next number of GROUNDER-PLAN: save it as GROUNDER-PLAN-2\.md/);
    const ok = saveR(f, 'GROUNDER-PLAN-2.md', base);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    expect(fs.readFileSync(path.join(dirOf(f), 'GROUNDER-PLAN-2.md'), 'utf8')).toBe(base);
    const fc = fs.readFileSync(path.join(dirOf(f), 'FOLD-CHECK.md'), 'utf8');
    const fc4 = saveR(f, 'FOLD-CHECK-4.md', fc);
    expect(fc4.stderr).toMatch(/save it as FOLD-CHECK-2\.md/);
    const fc2 = saveR(f, 'FOLD-CHECK-2.md', fc);
    expect(fc2.status, fc2.stdout + fc2.stderr).toBe(0);
    const lb = laneBoard();
    const g2 = saveR(lb, 'GROUNDER-2.md', laneG(), { laneDir: LD3 });
    expect(g2.status).toBe(3);
    expect(g2.stderr).toMatch(/save it as GROUNDER\.md/);
  });
  it('SV12 (task-528): a successor whose quote is off its line is refused with the base kind\'s text, naming the successor', () => {
    const f = prepFixture({ evidence: true });
    const r = saveR(f, 'GROUNDER-PLAN-2.md', gp(f).replace(/^(int#1 REJECTED \S+) "[^"]*"/m, '$1 "a quote that is nowhere in that seat file"'));
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(/GROUNDER-PLAN-2\.md: finding int#1: the quote is not on docs\/reports\/reviews\/task-\d+\/seat-integration-1\.md:2/);
    expect(names(f, /^GROUNDER-PLAN-2\.md/)).toEqual([]);
  });
  it('SV13 (task-528): two runs for one successor at once: one saves, the other is told the next name; no temporary file stays', async () => {
    const f = prepFixture({ evidence: true });
    const text = gp(f);
    const go = () => new Promise<{ code: number | null; err: string }>((resolve) => {
      const c = spawn('node', [RL, 'save-report', '--task', f.task, '--name', 'GROUNDER-PLAN-2.md', '--root', f.board], { env: { ...process.env, ...ID, HOME: homeDir() } });
      let err = ''; c.stderr.on('data', (d) => { err += d; }); c.on('close', (code) => resolve({ code, err })); c.stdin.end(text);
    });
    const [a, b] = await Promise.all([go(), go()]);
    expect([a.code, b.code].sort()).toEqual([0, 3]);
    expect((a.code === 3 ? a : b).err).toMatch(/save it as GROUNDER-PLAN-3\.md/);
    expect(names(f, /\.tmp$/)).toEqual([]);
  });
  it('SV14 (task-528): a flipped verdict word on an unchanged seat report is refused naming the id; with the seat report re-made the new word is accepted', () => {
    const f = prepFixture({ evidence: true });
    const base = gp(f);
    const flip = base.replace(/^int#1 REJECTED (\S+) ("[^"]*").*$/m, 'int#1 CONFIRMED $1 $2 LOW because the seat names a real gap');
    const r = saveR(f, 'GROUNDER-PLAN-2.md', flip);
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(/the verdict word changed for int#1 \(REJECTED -> CONFIRMED\)/);
    confirmSeat(f, 'integration', 'LOW');
    git(f.board, 'add', '--', path.join(dirOf(f), 'seat-integration-1.md')); // the grounder check reads a cited file from the index, then HEAD
    const remade = gp(f);
    fs.writeFileSync(path.join(dirOf(f), 'GROUNDER-PLAN.md'), base);
    const ok = saveR(f, 'GROUNDER-PLAN-2.md', remade);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
  });
  it('SV15 (task-528): only cite lines changed: the successor is saved and the moved ids are printed', () => {
    const f = laneBoard();
    expect(saveR(f, 'GROUNDER.md', laneG(), { laneDir: LD3 }).status).toBe(0);
    fs.writeFileSync(path.join(f.board, 'src/a.ts'), `// a line added above\n${fs.readFileSync(path.join(f.board, 'src/a.ts'), 'utf8')}`);
    git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'the cited line moved');
    const r = saveR(f, 'GROUNDER-2.md', laneG({ line: 3 }), { laneDir: LD3 });
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).toContain('cite moved since GROUNDER.md: out-code-review#1 src/a.ts:2 -> src/a.ts:3');
  });
  it('BN-S1: a successor with another Lane header is refused', () => {
    const f = laneBoard();
    expect(saveR(f, 'GROUNDER.md', laneG(), { laneDir: LD3 }).status).toBe(0);
    const r = saveR(f, 'GROUNDER-2.md', laneG({ lane: 'BL-T2' }), { laneDir: LD3 });
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(/GROUNDER-2\.md: the Lane header "BL-T2" is not the Lane header of GROUNDER\.md \("BL-T1"\)/);
  });
  const changePlan = (f: Fx) => { withSpec137(f.board); backlog(f.board, ['task', 'edit', f.task, '--append-plan', `step 3: one more step after the review\n${ktBlock()}`]); git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'plan changed'); };
  it('NR-S: --new-round reads the Plan line of the latest grounder file: a GROUNDER-PLAN-2.md stamped to the changed plan makes it "unchanged"', async () => {
    const f = prepFixture({ evidence: true });
    changePlan(f);
    const clc = await import(path.join(ROOT, 'scripts/hooks/check-lane-close.mjs')) as { planHash: (t: string) => string };
    fs.writeFileSync(path.join(dirOf(f), 'GROUNDER-PLAN-2.md'), gp(f).replace(/^(\s*Plan:\s*\S+\s+sha256:)[0-9a-f]{12}(\s*)$/m, `$1${clc.planHash(fs.readFileSync(taskFile(f), 'utf8'))}$2`));
    git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'a successor');
    refusal(review(f, ['--new-round']), /unchanged/);
  });
  it('NR-S2: --new-round keeps GROUNDER-PLAN-2.md and FOLD-CHECK-2.md as -r1-2 copies and removes the numbered originals; the base is kept as -r1', () => {
    const f = prepFixture({ evidence: true });
    changePlan(f);
    const base = gp(f);
    fs.writeFileSync(path.join(dirOf(f), 'GROUNDER-PLAN-2.md'), `${base}\n`);
    fs.copyFileSync(path.join(dirOf(f), 'FOLD-CHECK.md'), path.join(dirOf(f), 'FOLD-CHECK-2.md'));
    git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'successors');
    const r = review(f, ['--new-round']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(names(f, /^(GROUNDER-PLAN|FOLD-CHECK)/)).toEqual(['FOLD-CHECK-r1-2.md', 'FOLD-CHECK.md', 'GROUNDER-PLAN-r1-2.md', 'GROUNDER-PLAN-r1.md', 'GROUNDER-PLAN.md']);
    expect(fs.readFileSync(path.join(dirOf(f), 'GROUNDER-PLAN-r1.md'), 'utf8')).toBe(base);
    expect(fs.readFileSync(path.join(dirOf(f), 'GROUNDER-PLAN-r1-2.md'), 'utf8')).toBe(`${base}\n`);
  });
  it('RM5: post reads GROUNDER-PLAN-2.md: its unruled CONFIRMED id is refused; a stale CONFIRMED id in the base is not asked', () => {
    const f = prepFixture({ evidence: true });
    stripRound(f);
    const clean = gp(f);
    confirmSeat(f, 'integration', 'LOW');
    const confirmed = gp(f);
    fs.writeFileSync(path.join(dirOf(f), 'GROUNDER-PLAN.md'), clean);
    fs.writeFileSync(path.join(dirOf(f), 'GROUNDER-PLAN-2.md'), confirmed);
    const r = prep(f, 'post');
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(/int#1 is CONFIRMED/);
    fs.writeFileSync(path.join(dirOf(f), 'GROUNDER-PLAN.md'), confirmed);
    fs.writeFileSync(path.join(dirOf(f), 'GROUNDER-PLAN-2.md'), clean.replace(/^(Seat: integration \S+ sha256:)[0-9a-f]{12}$/m, `$1${sha12(fs.readFileSync(path.join(dirOf(f), 'seat-integration-1.md'), 'utf8'))}`).replace(/^int#1 REJECTED \S+ "[^"]*"/m, `int#1 REJECTED docs/reports/reviews/${f.task}/seat-integration-1.md:2 "int#1 LOW: a real finding"`));
    const ok = prep(f, 'post');
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
  });
});

// task-528 A (grounder Sonnet-Route-P519 section 4; PLAN-528-v3 section 3.5): plan-prep refresh, after a fold, writes the clean cite moves of a ruled plan into its own record
// REFRESH-PLAN-<n>.md (never a grounder's file), commits it through the real hooks and runs the launch dry run; a gone, doubled or changed quote and a changed rule list are named as owed
describe('task-528 A: plan-prep refresh re-points the cites the diff maps', () => {
  const Q = ['the quote on line two of the source file', 'the quote on line three of the source file', 'the quote on line four of the source file'];
  const SRC = (pre: string[] = [], swap: Record<number, string> = {}) => [...pre, 'export const one = 1;', ...Q.map((q, k) => swap[k] ?? `export const q${k} = "${q}";`), ''].join('\n');
  const gpPath = (f: Fx) => path.join(dirOf(f), 'GROUNDER-PLAN.md');
  const headOf = (f: Fx) => git(f.board, 'rev-parse', 'HEAD').stdout.trim();
  const recs = (f: Fx) => names(f, /^REFRESH-PLAN-\d+\.md$/);
  const rec = (f: Fx, n: number) => fs.readFileSync(path.join(dirOf(f), `REFRESH-PLAN-${n}.md`), 'utf8');
  const refresh = (f: Fx, extra: string[] = []) => prep(f, 'refresh', extra);
  /** the evidence board with int#1 citing src/a.ts:2 and rea#1 citing src/a.ts:3, ruled at the ground commit, the commit that adds GROUNDER-PLAN.md and holds src/a.ts */
  const cited = () => {
    const f = prepFixture({ evidence: true });
    const g = fs.readFileSync(gpPath(f), 'utf8').replace(/^int#1 REJECTED \S+ "[^"]*"/m, `int#1 REJECTED src/a.ts:2 "${Q[0]}"`).replace(/^rea#1 REJECTED \S+ "[^"]*"/m, `rea#1 REJECTED src/a.ts:3 "${Q[1]}"`);
    git(f.board, 'rm', '-q', `docs/reports/reviews/${f.task}/GROUNDER-PLAN.md`); git(f.board, 'commit', '-q', '-m', 'grounder file out');
    fs.mkdirSync(path.join(f.board, 'src'), { recursive: true }); fs.writeFileSync(path.join(f.board, 'src/a.ts'), SRC());
    fs.writeFileSync(gpPath(f), g); git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'ground');
    return f;
  };
  const fold = (f: Fx, text = SRC(['// a line the fold added', '// another line the fold added']), more: () => void = () => {}) => { fs.writeFileSync(path.join(f.board, 'src/a.ts'), text); more(); git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'a fold'); };
  const PP = 'docs/specs/00-architecture/plan-protocol.md';

  it('RF6: the launch gate passes: nothing to refresh, no record, and the launch dry run\'s exit is passed on', () => {
    const f = cited();
    const r = refresh(f);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).toMatch(/plan-prep refresh: nothing to refresh/);
    expect(r.stdout).toMatch(/plan gate ok/);
    expect(recs(f)).toEqual([]);
  });
  it('RF1 (red today: exit 2): lines inserted above two cited lines; refresh commits REFRESH-PLAN-1.md alone, the launch dry run passes, GROUNDER-PLAN.md is unchanged', () => {
    const f = cited(); fold(f);
    const g0 = fs.readFileSync(gpPath(f), 'utf8'); const h0 = headOf(f);
    const r = refresh(f);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(recs(f)).toEqual(['REFRESH-PLAN-1.md']);
    expect(git(f.board, 'rev-parse', 'HEAD^').stdout.trim()).toBe(h0);
    expect(git(f.board, 'show', '--name-only', '--format=%s', 'HEAD').stdout.trim().split('\n')).toEqual([`docs(08_agents): plan review refresh for ${f.task} after the board moved to ${h0.slice(0, 9)}`, '', `docs/reports/reviews/${f.task}/REFRESH-PLAN-1.md`]);
    expect(fs.readFileSync(gpPath(f), 'utf8')).toBe(g0);
    const t = rec(f, 1);
    expect(t).toMatch(/^Refreshed by: rule-lists\.mjs plan-prep refresh \(a tool; it rules nothing\)$/m);
    expect(t).toMatch(/^Grounder file: GROUNDER-PLAN\.md sha256:[0-9a-f]{12}$/m);
    expect(t).toMatch(/^Moved: int#1 src\/a\.ts:2 -> 4 quote sha256:[0-9a-f]{12}$/m);
    expect(t).toMatch(/^Moved: rea#1 src\/a\.ts:3 -> 5 quote sha256:[0-9a-f]{12}$/m);
    expect(t.trim().split('\n').pop()).toMatch(new RegExp(`^Plan: ${f.task} sha256:[0-9a-f]{12}$`));
    expect(r.stdout).toMatch(/plan gate ok/);
    expect(status(f)).toBe('');
  });
  it('RF11: an unchanged second run writes no new record', () => {
    const f = cited(); fold(f);
    expect(refresh(f).status).toBe(0);
    const h = headOf(f);
    const r = refresh(f);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).toMatch(/nothing to refresh/);
    expect(recs(f)).toEqual(['REFRESH-PLAN-1.md']);
    expect(headOf(f)).toBe(h);
  });
  it('RF2 and RF12: a second fold moves the same quotes again: REFRESH-PLAN-2.md holds the new to-lines with the grounder\'s own from-lines, and the gate passes', () => {
    const f = cited(); fold(f);
    expect(refresh(f).status).toBe(0);
    fold(f, SRC(['// a line the fold added', '// another line the fold added', '// a third line of the second fold']));
    const r = refresh(f);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(recs(f)).toEqual(['REFRESH-PLAN-1.md', 'REFRESH-PLAN-2.md']);
    expect(rec(f, 2)).toMatch(/^Moved: int#1 src\/a\.ts:2 -> 5 /m);
    expect(rec(f, 2)).toMatch(/^Moved: rea#1 src\/a\.ts:3 -> 6 /m);
    expect(r.stdout).toMatch(/plan gate ok/);
  });
  it('RF3 and RF9: a gone quote beside a clean move: the move is committed and exit 3 names the id; the rerun prints the refusal again, writes nothing and exits 3', () => {
    const f = cited(); fold(f, SRC(['// a line the fold added'], { 1: 'export const q1 = "a text that replaced the quote";' }));
    const r = refresh(f);
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(recs(f)).toEqual(['REFRESH-PLAN-1.md']);
    expect(git(f.board, 'cat-file', '-e', `HEAD:docs/reports/reviews/${f.task}/REFRESH-PLAN-1.md`).status).toBe(0);
    expect(rec(f, 1)).toMatch(/^Moved: int#1 src\/a\.ts:2 -> 3 /m);
    expect(rec(f, 1)).not.toMatch(/rea#1/);
    expect(r.stderr).toMatch(/plan-prep refresh: owed: rea#1 \(gone: /);
    expect(r.stderr).toMatch(/GROUNDER-PLAN-2\.md/);
    const h = headOf(f);
    const again = refresh(f);
    expect(again.status, again.stdout + again.stderr).toBe(3);
    expect(again.stdout).toMatch(/REFRESH-PLAN-1\.md already holds these moves; nothing written/);
    expect(again.stderr).toMatch(/plan-prep refresh: owed: rea#1 \(gone: /);
    expect(headOf(f)).toBe(h);
    expect(recs(f)).toEqual(['REFRESH-PLAN-1.md']);
  });
  it('RF4: a card changed after the ruling is refused, naming both hashes; nothing written', () => {
    const f = cited(); fold(f);
    backlog(f.board, ['task', 'edit', f.task, '-d', 'a description changed after the ruling']);
    const r = refresh(f);
    refusal(r, /the card changed after the ruling: the last Plan line of \S+GROUNDER-PLAN\.md is sha256:[0-9a-f]{12} and the card on disk is sha256:[0-9a-f]{12}.*--new-round/);
    expect(recs(f)).toEqual([]);
  });
  it('RF5: a changed rule list beside a clean move: the record is committed and exit 3 names the list and --remake', () => {
    const f = cited();
    expect(names(f, /^in-plan-compliance-plan-protocol(-p\d+)?\.txt$/).length).toBeGreaterThan(0);
    fold(f, undefined, () => fs.appendFileSync(path.join(f.board, PP), '\nA new rule the fold added to the plan protocol.\n'));
    const r = refresh(f);
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(recs(f)).toEqual(['REFRESH-PLAN-1.md']);
    expect(r.stderr).toMatch(/lens plan-compliance-plan-protocol \(the rule list text changed\)/);
    expect(r.stderr).toMatch(/plan-prep refresh --remake/);
  });
  it('RF7: a whitespace-only rewrap of a rule list re-makes nothing and the gate passes', () => {
    const f = cited();
    const ls = fs.readFileSync(path.join(f.board, PP), 'utf8').split('\n');
    const k = ls.findIndex((l) => !l.startsWith('#') && / [a-z]/.test(l) && l.length > 40); // a prose line, never a heading; its words are rewrapped at the first space before a lower-case word
    const at = ls[k]!.search(/ [a-z]/);
    ls[k] = `${ls[k]!.slice(0, at)}\n${ls[k]!.slice(at + 1)}`;
    fs.writeFileSync(path.join(f.board, PP), ls.join('\n'));
    git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'a rewrap');
    const r = refresh(f);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).toMatch(/nothing to refresh/);
    expect(recs(f)).toEqual([]);
  });
  it('RF10: a record the board job committed between the add and the commit is kept after the refused commit', () => {
    const f = cited(); fold(f);
    const hook = path.join(f.board, '.git/hooks/pre-commit');
    fs.writeFileSync(hook, '#!/bin/sh\nf=$(git diff --cached --name-only | grep REFRESH-PLAN | head -1)\n[ -z "$f" ] && exit 0\nT="$(mktemp -d)/idx"\nGIT_INDEX_FILE="$T" git read-tree HEAD\nGIT_INDEX_FILE="$T" git add -- "$f"\nt=$(GIT_INDEX_FILE="$T" git write-tree)\nc=$(git commit-tree "$t" -p HEAD -m "board edits")\ngit update-ref HEAD "$c"\necho "hook: refused after the board job"\nexit 1\n');
    fs.chmodSync(hook, 0o755);
    const r = refresh(f);
    expect(r.status, r.stdout + r.stderr).toBe(1);
    expect(r.stdout + r.stderr).toMatch(/hook: refused after the board job/);
    expect(recs(f)).toEqual(['REFRESH-PLAN-1.md']);
    expect(git(f.board, 'cat-file', '-e', `HEAD:docs/reports/reviews/${f.task}/REFRESH-PLAN-1.md`).status).toBe(0);
    expect(git(f.board, 'log', '-1', '--format=%s').stdout.trim()).toBe('board edits');
  });
  it('RF13: two refresh runs for one card at once leave one record per distinct move set and no .tmp file', async () => {
    const f = cited(); fold(f);
    const env: NodeJS.ProcessEnv = { ...(Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_'))) as NodeJS.ProcessEnv), ...ID, DEEPSEEK_API_KEY: 'dummy', DOTENV_CONFIG_PATH: DUMMY_ENV };
    const argv = [RL, 'plan-prep', 'refresh', '--task', f.task, '--lane', 'BL-T1', '--board', f.board, '--backlog-bin', backlogBin(), '--launch-args', JSON.stringify(f.args.slice(6))];
    const one = () => new Promise<number | null>((resolve) => { const c = spawn('node', argv, { env }); c.on('close', (code) => resolve(code)); });
    const codes = await Promise.all([one(), one()]);
    expect(codes).toContain(0);
    expect(recs(f)).toEqual(['REFRESH-PLAN-1.md']);
    expect(fs.readdirSync(dirOf(f)).filter((n) => /\.tmp$/.test(n))).toEqual([]);
  });
  it('RF14: a dirty or uncommitted GROUNDER-PLAN-2.md is refused at step 3, naming it; nothing written', () => {
    const f = cited(); fold(f);
    fs.copyFileSync(gpPath(f), path.join(dirOf(f), 'GROUNDER-PLAN-2.md'));
    refusal(refresh(f), /GROUNDER-PLAN-2\.md is not committed unmodified at HEAD/);
    git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'successor');
    fs.appendFileSync(path.join(dirOf(f), 'GROUNDER-PLAN-2.md'), '\n');
    refusal(refresh(f), /GROUNDER-PLAN-2\.md is not committed unmodified at HEAD/);
    expect(recs(f)).toEqual([]);
  });
});

// task-528 D4 (PLAN-528-v3 section 4): plan-prep (every phase, dry runs excepted) and save-report refuse while a fold's merge or run lock is live, by the lock rule takeLock uses (foldLockState)
describe('task-528 D4: plan-prep and save-report refuse during a live fold (RF8)', () => {
  const lockOf = (f: Fx) => path.join(f.board, '.git/backlog-fold.lock');
  const pidStart = (pid: number) => run('ps', ['-o', 'lstart=', '-p', String(pid)]).stdout.trim();
  const saveR = (f: Fx, env: Record<string, string> = {}) => run('node', [RL, 'save-report', '--task', f.task, '--name', 'seat-integration-2.md', '--root', f.board], { input: '# integration seat\n', env: { ...ID, HOME: homeDir(), ...env } });
  const all = (f: Fx, env: Record<string, string> = {}) => [prep(f, 'review', ['--review-bin', STUB], env), prep(f, 'post', [], env), prep(f, 'commit', [], env), prep(f, 'refresh', [], env)];
  const HELD = /^plan-prep: refused: a fold run holds the lock \S+backlog-fold\.lock \(\d+ s old/;
  it('RF8: an empty young lock is held for review, post, commit, refresh and save-report; so is MERGE_HEAD; nothing written', () => {
    const f = prepFixture({ evidence: true });
    fs.writeFileSync(lockOf(f), '');
    for (const r of all(f)) refusal(r, HELD);
    const s = saveR(f);
    expect(s.status, s.stdout + s.stderr).toBe(3);
    expect(s.stderr).toMatch(/^save-report: a fold run holds the lock \S+backlog-fold\.lock/);
    fs.rmSync(lockOf(f));
    fs.writeFileSync(path.join(f.board, '.git/MERGE_HEAD'), `${git(f.board, 'rev-parse', 'HEAD').stdout.trim()}\n`);
    for (const r of all(f)) refusal(r, /a merge is in progress on \S+ \(\S+MERGE_HEAD exists\)/);
    expect(saveR(f).stderr).toMatch(/^save-report: a merge is in progress/);
    expect(names(f, /^seat-integration-2\.md$/)).toEqual([]);
    expect(status(f)).toBe('');
  });
  it('RF8: a recycled pid and a dead pid are not held (control: commit passes); a live foreign pid is held; a live pid whose ps prints nothing is held, naming the unread start time', () => {
    const f = prepFixture({ evidence: true });
    fs.writeFileSync(lockOf(f), `${process.pid} Mon Jan  1 00:00:00 2001\n`);
    const rc = prep(f, 'commit');
    expect(rc.status, rc.stdout + rc.stderr).toBe(0);
    const dead = spawnSync('node', ['-e', '0']).pid;
    fs.writeFileSync(lockOf(f), `${dead} Mon Jan  1 00:00:00 2001\n`);
    const dc = prep(f, 'commit');
    expect(dc.status, dc.stdout + dc.stderr).toBe(0);
    fs.writeFileSync(lockOf(f), `${process.pid} ${pidStart(process.pid)}\n`);
    refusal(prep(f, 'commit'), new RegExp(`a fold run holds the lock \\S+ \\(\\d+ s old, pid ${process.pid}\\), retry in a minute`));
    const bin = tmp('ps-stub'); fs.writeFileSync(path.join(bin, 'ps'), '#!/bin/sh\nexit 0\n'); fs.chmodSync(path.join(bin, 'ps'), 0o755);
    const PATHX = { PATH: `${bin}:${process.env.PATH ?? ''}` };
    for (const r of all(f, PATHX)) refusal(r, new RegExp(`the start time of pid ${process.pid} could not be read`));
    expect(saveR(f, PATHX).stderr).toMatch(new RegExp(`the start time of pid ${process.pid} could not be read`));
  });
  it('RF8: a dry run is not refused by the lock (it writes nothing)', () => {
    const f = prepFixture({ evidence: true });
    fs.writeFileSync(lockOf(f), '');
    const r = prep(f, 'commit', ['--dry-run']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
  });
});

// task-528 A, commit 4 (PLAN-528-v3 section 3.3): plan-prep refresh --remake re-makes only the rule list lenses whose text changed, all or nothing
describe('task-528 A: plan-prep refresh --remake', () => {
  const PP = 'docs/specs/00-architecture/plan-protocol.md';
  const INC = 'backlog/docs/increments/doc-1 - Increment-F-requirements.md';
  // a review stub whose output passes the launch gate: the REVIEW header carries the input's sha256 and the prompt hash the gate recomputes (lensPromptHash on the template, the input and the context sections)
  const GOOD = (() => {
    const p = path.join(tmp('stub-good'), 'review-good.mjs');
    fs.writeFileSync(p, `import fs from 'node:fs'; import crypto from 'node:crypto'; import path from 'node:path'; import { createRequire } from 'node:module';
const ROOT = ${JSON.stringify(ROOT)};
const rl = await import('file://' + ROOT + '/scripts/analysis/rule-lists.mjs');
const rt = createRequire(ROOT + '/x.js')(ROOT + '/scripts/lib/review-template.js');
const a = process.argv; const file = a[3]; const tpl = a[a.indexOf('--template') + 1]; const ctx = a[a.indexOf('--context') + 1];
if (process.env.STUB_LOG) fs.appendFileSync(process.env.STUB_LOG, path.basename(file) + '\\n');
if (process.env.STUB_FAIL && path.basename(file).includes(process.env.STUB_FAIL)) { console.error('stub: failing on ' + file); process.exit(1); }
const inputText = fs.readFileSync(file, 'utf8');
const context = rt.extractSections(fs.readFileSync(ctx, 'utf8'), rt.CONTEXT_SECTIONS);
console.log('REVIEW template=' + path.basename(tpl) + ' model=stub at=2026-12-08T00:00:00.000Z file_sha256=' + crypto.createHash('sha256').update(inputText).digest('hex') + ' prompt_sha256=' + rl.lensPromptHash({ templateText: fs.readFileSync(tpl, 'utf8'), inputText, context }));
console.log('MET - c - d - e');
console.log('VERDICT: PASS on stub');
`);
    return p;
  })();
  const remake = (f: Fx, extra: string[] = [], env: Record<string, string> = {}) => prep(f, 'refresh', ['--remake', '--review-bin', GOOD, ...extra], env);
  const snap = (f: Fx) => Object.fromEntries(fs.readdirSync(dirOf(f)).sort().map((n) => { const p = path.join(dirOf(f), n); return [n, fs.statSync(p).isFile() ? crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex') : 'dir']; }));
  const foldLists = (f: Fx, files: string[]) => { for (const x of files) fs.appendFileSync(path.join(f.board, x), '\nA new rule the fold added to this list.\n'); git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'a fold that changes rule lists'); };
  const LENS = (id: string) => new RegExp(`^(in-)?plan-compliance-${id}(-p\\d+)?\\.txt$`);
  const temps = (f: Fx) => fs.readdirSync(dirOf(f)).filter((n) => n.startsWith('.remake-'));

  it('RM1: --remake re-makes only the changed list\'s files and names the owed GROUNDER-PLAN-2.md; with a good -2 saved through save-report and committed, the gate passes', () => {
    const f = prepFixture({ evidence: true });
    foldLists(f, [PP]);
    const before = snap(f);
    const log = path.join(f.base, 'good.log'); fs.writeFileSync(log, '');
    const r = remake(f, [], { STUB_LOG: log });
    expect(r.status, r.stdout + r.stderr).toBe(3);
    const calls = fs.readFileSync(log, 'utf8').split('\n').filter(Boolean);
    expect(calls.length).toBeGreaterThan(0);
    for (const c of calls) expect(c).toMatch(/plan-compliance-plan-protocol(-p\d+)?\.txt$/);
    const after = snap(f);
    const changedNames = Object.keys(after).filter((n) => after[n] !== before[n]);
    expect(changedNames.length).toBeGreaterThan(0);
    for (const n of changedNames) expect(n).toMatch(LENS('plan-protocol'));
    expect(Object.keys(after).sort()).toEqual(Object.keys(before).sort());
    expect(temps(f)).toEqual([]);
    expect(r.stdout).toMatch(/plan-prep refresh --remake: re-made plan-compliance-plan-protocol/);
    expect(r.stderr).toMatch(/one separate grounder rules every finding of the re-made lens .*GROUNDER-PLAN-2\.md through save-report/);
    // the orchestrator commits the re-made files, the grounder saves GROUNDER-PLAN-2.md (the Ruled lines of the re-made outputs), and the launch gate passes
    git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 're-made lens');
    let g = fs.readFileSync(path.join(dirOf(f), 'GROUNDER-PLAN.md'), 'utf8');
    for (const n of changedNames.filter((x) => x.startsWith('plan-'))) {
      const t = fs.readFileSync(path.join(dirOf(f), n), 'utf8');
      g = g.replace(new RegExp(`^Ruled: ${n.replace(/[.]/g, '\\.')} sha256:[0-9a-f]{12} findings:\\d+$`, 'm'), `Ruled: ${n} sha256:${crypto.createHash('sha256').update(t).digest('hex').slice(0, 12)} findings:0`);
    }
    const s = run('node', [RL, 'save-report', '--task', f.task, '--name', 'GROUNDER-PLAN-2.md', '--root', f.board], { input: g, env: { ...ID, HOME: homeDir() } });
    expect(s.status, s.stdout + s.stderr).toBe(0);
    git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'the grounder ruling of the re-made lens');
    const ok = prep(f, 'refresh');
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    expect(ok.stdout).toMatch(/nothing to refresh/);
    expect(ok.stdout).toMatch(/plan gate ok/);
  });
  it('RM2: no changed list: "nothing to re-make", no review call, nothing written', () => {
    const f = prepFixture({ evidence: true });
    const before = snap(f);
    const log = path.join(f.base, 'good.log'); fs.writeFileSync(log, '');
    const r = remake(f, [], { STUB_LOG: log });
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).toMatch(/plan-prep refresh --remake: nothing to re-make/);
    expect(fs.readFileSync(log, 'utf8')).toBe('');
    expect(snap(f)).toEqual(before);
    expect(status(f)).toBe('');
  });
  it('RM3: a joined-form plan review is refused for --remake, naming --new-round; nothing written', () => {
    const f = prepFixture({ evidence: true });
    fs.writeFileSync(path.join(dirOf(f), 'in-plan-compliance-rules.txt'), 'a joined-form input\n');
    git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'a joined-form input');
    foldLists(f, [PP]);
    const before = snap(f);
    refusal(remake(f), /--remake: the plan review of task-\d+ is in the joined form \(in-plan-compliance-rules\*\).*--new-round/);
    expect(snap(f)).toEqual(before);
  });
  it('RM4: the second of two review calls fails: the folder is byte-identical, the refusal says so, exit 3', () => {
    const f = prepFixture({ evidence: true });
    expect(names(f, LENS('inc-F')).length).toBeGreaterThan(0);
    foldLists(f, [PP, INC]);
    const before = snap(f);
    const r = remake(f, [], { STUB_FAIL: 'inc-F' });
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(/--remake: 1 review call\(s\) failed: \S+inc-F\S* \(exit 1: stub: failing on/);
    expect(r.stderr).toMatch(/the folder is unchanged/);
    expect(snap(f)).toEqual(before);
    expect(temps(f)).toEqual([]);
  });
  it('RM7: a rename fails (a directory at an output name): the files already moved are renamed back, exit 3', () => {
    const f = prepFixture({ evidence: true });
    foldLists(f, [PP]);
    const out0 = names(f, LENS('plan-protocol')).filter((n) => n.startsWith('plan-'))[0]!;
    fs.rmSync(path.join(dirOf(f), out0)); fs.mkdirSync(path.join(dirOf(f), out0)); fs.writeFileSync(path.join(dirOf(f), out0, 'x'), 'x\n');
    const before = snap(f);
    const r = remake(f);
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(new RegExp(`--remake: renaming the re-made files in failed at ${out0.replace(/[.]/g, '\\.')} \\(E[A-Z]+`));
    expect(r.stderr).toMatch(/every file already moved was renamed back; the folder is unchanged/);
    expect(snap(f)).toEqual(before);
    expect(temps(f)).toEqual([]);
  });
  const REAL = '430df22e1';
  const hasReal = run('git', ['cat-file', '-e', `${REAL}^{commit}`], { cwd: ROOT }).status === 0;
  it.skipIf(!hasReal)('RM6: read-only real history: the surface-136 list at 430df22e1 differs from task-485\'s committed input; at the commit that added that input it does not', async () => {
    const rl = await import(RL) as { changedLists: (a: { lists: { id: string; file: string }[]; names: string[]; readIn: (n: string) => string | null; root: string }) => { lens: string; why: string }[] };
    const at = (ref: string, p: string) => { const x = run('git', ['show', `${ref}:${p}`], { cwd: ROOT }); return x.status === 0 ? x.stdout : null; };
    const ev = 'docs/reports/reviews/task-485';
    const names485 = run('git', ['ls-tree', '--name-only', REAL, `${ev}/`], { cwd: ROOT }).stdout.split('\n').filter(Boolean).map((x) => path.posix.basename(x));
    const table = JSON.parse(at(REAL, 'scripts/analysis/rule-lists.json') as string) as { lists: Record<string, { file: string }> };
    const l = { id: 'surface-136', ...table.lists['surface-136']! };
    const rootAt = (ref: string) => { const d = tmp('rm6'); fs.mkdirSync(path.dirname(path.join(d, l.file)), { recursive: true }); fs.writeFileSync(path.join(d, l.file), at(ref, l.file) as string); return d; };
    const readIn = (n: string) => at(REAL, `${ev}/${n}`);
    expect(rl.changedLists({ lists: [l], names: names485, readIn, root: rootAt(REAL) })).toEqual([{ lens: 'plan-compliance-surface-136', why: 'the rule list text changed' }]);
    const added = run('git', ['log', '--diff-filter=A', '--format=%H', '-1', REAL, '--', `${ev}/in-plan-compliance-surface-136.txt`], { cwd: ROOT }).stdout.trim();
    expect(added).toMatch(/^[0-9a-f]{40}$/);
    expect(rl.changedLists({ lists: [l], names: names485, readIn, root: rootAt(added) })).toEqual([]);
  });
});

// task-528 commit 6 (PLAN-528-v3 section 4 E3): before the plan gate's line the launch prints "push: <verdict>" (backlog-fold.mjs pushState) and the waiting cards' state from
// ~/Buildo-scratch/backlog-pilot/BOARD-STATUS-FOLD.txt, both on stdout; a missing or unparseable file prints no waiting-cards line, and no refusal is added
describe('task-528 E3: the launch prints the push check and the waiting cards before the plan gate', () => {
  const withStatus = (text: string | null) => { const h = homeDir(); if (text !== null) { const d = path.join(h, 'Buildo-scratch/backlog-pilot'); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'BOARD-STATUS-FOLD.txt'), text); } return h; };
  const dry = (f: Fx, h: string) => run('node', [SCRIPT, ...f.args, '--dry-run'], { env: { ...ID, HOME: h } });
  const headOf = (f: Fx) => git(f.board, 'rev-parse', 'HEAD').stdout.trim();
  const at = (out: string, re: RegExp) => out.split('\n').findIndex((l) => re.test(l));
  it('LE3a: the push line, then "waiting cards: <time>, <k> refused", then the plan gate line; exit 0', () => {
    const f = fixture(); const h = headOf(f);
    const r = dry(f, withStatus(`board ${h} at 2026-12-08T21:00:00.000Z push clear\nhead after refresh ${h}\ntask-7 L1 gate ok refresh: nothing\ntask-8 L2 refused 2: a refusal refresh: owed: int#1\n`));
    expect(r.status, r.stdout + r.stderr).toBe(0);
    const p = at(r.stdout, /^push: clear$/); const w = at(r.stdout, /^waiting cards: 2026-12-08T21:00:00\.000Z, 1 refused$/); const g = at(r.stdout, /^plan gate ok: /);
    expect(p, r.stdout).toBeGreaterThanOrEqual(0);
    expect(w).toBeGreaterThan(p);
    expect(g).toBeGreaterThan(w);
    expect(r.stderr).not.toMatch(/push:|waiting cards/);
  });
  it('LE3b: the file\'s "head after refresh" is not the board HEAD: "waiting cards: board moved since <sha9>"', () => {
    const f = fixture(); const old = 'a'.repeat(40);
    const r = dry(f, withStatus(`board ${old} at 2026-12-08T21:00:00.000Z push clear\nhead after refresh ${old}\n`));
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(r.stdout).toMatch(new RegExp(`^waiting cards: board moved since ${'a'.repeat(9)}$`, 'm'));
  });
  it('LE3c: a missing file and an unparseable file print no waiting-cards line and add no refusal; the push line is still printed', () => {
    for (const text of [null, 'not a status file\n']) {
      const f = fixture();
      const r = dry(f, withStatus(text));
      expect(r.status, r.stdout + r.stderr).toBe(0);
      expect(r.stdout).toMatch(/^push: clear$/m);
      expect(r.stdout).not.toMatch(/^waiting cards:/m);
      expect(r.stdout).toMatch(/^plan gate ok: /m);
    }
  });
});

// task-538 T4 (RR-1054, RR-1059; plan PLAN-538-v2 section 2): the launch dry run and the launch run brief.mjs on the launch's own spec BEFORE the take.
// A refusal that does not depend on the real ticket takes nothing and makes no worktree; one that does comes after the take with the undo text (D16 / T9 above).
describe('task-538 T4: the brief step runs before the take', () => {
  const callsOf = (f: Fx) => { const p = path.join(f.pt, 'calls.log'); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8').trim().split('\n').filter(Boolean) : []; };
  const BEFORE = /^backlog-lane: refused: before the take: brief\.mjs refused this launch's brief: REFUSED: generated brief carries a forbidden whole name \(1\); fix the spec text\. Remedy: fix the card text or the --spec it names .*nothing was taken$/;
  const nothingTaken = (f: Fx) => {
    expect(statusOf(f)).toBe('LATER');
    expect(fs.existsSync(f.wt)).toBe(false);
    expect(git(f.board, 'show-ref', '--verify', '--quiet', 'refs/heads/wf2/t1').status).not.toBe(0);
    expect(fs.existsSync(path.join(f.base, 'lane-dir'))).toBe(false);
  };
  it('BL-T4a: a card whose title holds the refused word: the dry run exits 3 with the one line, and no take line is printed', () => {
    const f = fixture({ title: `Launch me ${REFUSE_WORD}` });
    const r = lane(f, ['--dry-run']);
    refused(r, BEFORE);
    expect(r.stdout).not.toMatch(/task edit task-\d+ -s RUNNING/);
    expect(callsOf(f)).toEqual(['stdout /dev/stdin']);
    nothingTaken(f);
  });
  it('BL-T4b: a live launch of that card exits 3; the card is still LATER, with no worktree, branch or lane folder', () => {
    const f = fixture({ title: `Launch me ${REFUSE_WORD}` });
    refused(lane(f, ['--no-launchd']), BEFORE);
    nothingTaken(f);
  });
  it('BL-T4c: a clean card: the brief is called twice (stdin with no out before the take, then --out); AGENT-MODEL second to last, BRIEF-FILE last', () => {
    const f = fixture();
    const r = lane(f, ['--no-launchd']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(callsOf(f)).toEqual(['stdout /dev/stdin', `out ${path.join(f.base, 'lane-dir/task.json')}`]);
    const lines = r.stdout.trim().split('\n');
    expect(lines[lines.length - 2]).toMatch(/^AGENT-MODEL: opus \(RR-0385/);
    expect(lines[lines.length - 1]).toMatch(/^BRIEF-FILE: \S+ sha256=[0-9a-f]{64}$/);
    expect(statusOf(f)).toBe('RUNNING');
  });
  it('BL-T4d: a --spec whose goal holds the word is refused before the take (dry run and live)', () => {
    const f = fixture();
    const spec = path.join(f.base, 'mine.json');
    fs.writeFileSync(spec, JSON.stringify({ lane: 'BL-T1', goal: `g ${REFUSE_WORD}`, outputs: ['o'], writeScope: [f.base], groups: ['F'] }));
    refused(lane(f, ['--dry-run', '--spec', spec]), BEFORE);
    refused(lane(f, ['--no-launchd', '--spec', spec]), BEFORE);
    nothingTaken(f);
  });
  it('BL-T4f: a --spec file that does not parse is refused before the take, exit 3, nothing taken', () => {
    const f = fixture();
    const spec = path.join(f.base, 'bad.json');
    fs.writeFileSync(spec, '{ not json');
    refused(lane(f, ['--no-launchd', '--spec', spec]), /^backlog-lane: refused: before the take: --spec .*bad\.json does not parse: .*nothing was taken$/);
    expect(callsOf(f)).toEqual([]);
    nothingTaken(f);
  });
});

// task-541 (RR-1085 "CArd 2 plan stage tools"; RR-0570 "add it."): plan-prep review refuses an unexplained reader, a plan without the failure-path block, a quote not in its source and a
// new table without its grants line; READERS-PLAN.md is written for the seats and the grounder
describe('task-541 PR1 to PR3: plan-prep review and the plan-stage checks', () => {
  const withReader = (f: Fx) => {
    fs.mkdirSync(path.join(f.board, 'scripts/analysis'), { recursive: true }); fs.mkdirSync(path.join(f.board, 'src/tests'), { recursive: true });
    fs.writeFileSync(path.join(f.board, 'scripts/analysis/thing.mjs'), 'export const thing = 1;\n');
    fs.writeFileSync(path.join(f.board, 'src/tests/thing.logic.test.ts'), "import { thing } from '../../scripts/analysis/thing.mjs';\nvoid thing;\n");
    git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', 'a module and its test');
  };
  it('PR1 (AC#3): a test importer not on the Files line is refused naming it; with a not-changed line the review passes and READERS-PLAN.md is in the evidence folder; --dry-run writes nothing', () => {
    const f = prepFixture();
    withReader(f);
    refusal(review(f), /1 reader\(s\) of the Files line .*src\/tests\/thing\.logic\.test\.ts:1 test/);
    expect(fs.existsSync(dirOf(f))).toBe(false);
    backlog(f.board, ['task', 'edit', f.task, '--plan', `step 1\nsrc/tests/thing.logic.test.ts: not changed, it only imports the module and asserts nothing new\n${ktBlock()}`]);
    const before = status(f);
    const dry = prep(f, 'review', ['--dry-run']);
    expect(dry.status, dry.stdout + dry.stderr).toBe(0);
    expect(status(f)).toBe(before);
    expect(fs.existsSync(dirOf(f))).toBe(false);
    const ok = review(f);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    const rp = fs.readFileSync(path.join(dirOf(f), 'READERS-PLAN.md'), 'utf8');
    expect(rp).toContain('src/tests/thing.logic.test.ts:1  scripts/analysis/thing.mjs  imports it');
    const g = prepFixture(); withReader(g);
    backlog(g.board, ['task', 'edit', g.task, '--plan', `step 1\nsrc/tests/thing.logic.test.ts: not changed, too short\n${ktBlock()}`]);
    refusal(review(g), /src\/tests\/thing\.logic\.test\.ts:1 test/); // a reason under 30 characters explains nothing
  });
  it('PR1b: a plan whose Files line names a new file reaches the readers check without a crash', () => {
    const f = prepFixture({ files: 'scripts/analysis/brand-new-tool.mjs' });
    const r = review(f);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(fs.readFileSync(path.join(dirOf(f), 'READERS-PLAN.md'), 'utf8')).toContain('scripts/analysis/brand-new-tool.mjs: absent at HEAD');
  });
  it('PR2 (AC#4): a plan without the failure-path block, and one with a case missing, are each refused at review', () => {
    const one = (block: string) => { const f = prepFixture({ plan: null }); backlog(f.board, ['task', 'edit', f.task, '--plan', `step 1\n${block}`]); return review(f); };
    refusal(one(ktBlock({ cases: false })), /the plan has no failure-path block/);
    refusal(one(ktBlock({ cases: 'row absent' })), /case "row absent" has no line/);
    refusal(one(ktBlock().replace('Ids claimed: none', '')), /no "Ids claimed:" line/);
  });
  it('PR3 (AC#5, AC#7): a Ruling quote not in its source is refused; a new-migration plan with no Table line is refused, with it the database check passes', () => {
    const f = prepFixture({ plan: null });
    backlog(f.board, ['task', 'edit', f.task, '--plan', `step 1\nRuling: RR-0900 "words nobody said"\n${ktBlock()}`]);
    refusal(review(f, [], { HOME: homeDir() }), /marked quote\(s\) not found.*RR-0900/);
    const m = prepFixture({ files: 'migrations/999_new_table.sql' });
    refusal(review(m), /the database line of the plan: the plan has neither a Table line nor a Database line \(the Files line names the new migration migrations\/999_new_table\.sql\)/);
    backlog(m.board, ['task', 'edit', m.task, '--plan', `step 1\nTable new_table: REVOKE ALL ON new_table FROM anon, authenticated; ENABLE ROW LEVEL SECURITY\n${ktBlock()}`]);
    const ok = prep(m, 'review', ['--dry-run']);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
  });
});

// task-541 P4 (RR-1085): the launch dry run and plan-prep refresh refuse a plan claiming an id whose ledger owner names neither the lane nor, as its first task id, the card, or a migration number
// already on the board; HOME holds a fixture ledger (the real ledger is never read), and its bytes are unchanged after every case
describe('task-541 PR4: the claimed ids at the launch and at refresh', () => {
  const ledger = (h: string) => { const d = path.join(h, 'Buildo-scratch/ids'); const out: Record<string, string> = {}; if (!fs.existsSync(d)) return out; for (const n of fs.readdirSync(d, { recursive: true }).map(String)) { const q = path.join(d, n); if (fs.statSync(q).isFile()) out[n] = fs.readFileSync(q, 'utf8'); } return out; };
  const own = (h: string, folder: string, text: string) => { fs.mkdirSync(path.join(h, 'Buildo-scratch/ids', folder), { recursive: true }); fs.writeFileSync(path.join(h, 'Buildo-scratch/ids', folder, 'owner'), text); };
  /** the plan claims these ids (one Ids claimed line), the grounder and fold-check Plan lines re-stamped and committed, as a re-grounded plan would be */
  const claim = async (f: Fx, ids: string) => {
    const now = planText(f).replace(/^\n+|\n+$/g, '');
    backlog(f.board, ['task', 'edit', f.task, '--plan', /^Ids claimed:.*$/m.test(now) ? now.replace(/^Ids claimed:.*$/m, `Ids claimed: ${ids}`) : `${now}\nIds claimed: ${ids}`]);
    const m = await import(path.join(ROOT, 'scripts/hooks/check-lane-close.mjs')) as { planHash: (t: string) => string };
    const h = m.planHash(fs.readFileSync(taskFile(f), 'utf8'));
    for (const n of ['GROUNDER-PLAN.md', 'FOLD-CHECK.md']) { const q = path.join(dirOf(f), n); fs.writeFileSync(q, fs.readFileSync(q, 'utf8').replace(/^(\s*Plan:\s*\S+\s+sha256:)[0-9a-f]{12}(\s*)$/gm, `$1${h}$2`)); }
    git(f.board, 'add', '-A'); git(f.board, 'commit', '-q', '-m', `the plan claims ${ids}`);
  };
  const dryRun = (f: Fx, h: string) => run('node', [SCRIPT, ...f.args, '--dry-run'], { env: { ...ID, HOME: h } });
  it('PR4 (AC#6): another lane\'s MF-900 and a migration already on the board refuse the launch dry run and refresh naming the id; an owner naming the lane passes; the ledger is unchanged', async () => {
    const f = prepFixture({ evidence: true });
    const h = homeDir();
    own(h, 'MF-900', 'lane: mcother 2026-12-11 another card\n');
    own(h, 'mig-950', 'wf2/BL-T1 2026-12-11 the new table\n');
    const before = ledger(h);
    await claim(f, 'MF-900');
    const r = dryRun(f, h);
    expect(r.status, r.stdout + r.stderr).toBe(3);
    expect(r.stderr).toMatch(/^backlog-lane: refused: plan gate: ids: MF-900: the owner file of ~\/Buildo-scratch\/ids\/MF-900\/ names neither the lane BL-T1/m);
    const rf = prep(f, 'refresh', [], { HOME: h });
    expect(rf.status, rf.stdout + rf.stderr).toBe(3);
    expect(rf.stderr).toMatch(/plan-prep refresh: the launch gate also refuses: ids: MF-900: /);
    own(h, 'MF-900', 'lane: BL-T1 2026-12-11 this card\n');
    const ok = dryRun(f, h);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    own(h, 'MF-900', 'lane: mcother 2026-12-11 another card\n'); // back to the fixture bytes
    fs.mkdirSync(path.join(f.board, 'migrations'), { recursive: true }); fs.writeFileSync(path.join(f.board, 'migrations/950_new_table.sql'), 'select 1;\n');
    await claim(f, 'migration 950');
    const mg = dryRun(f, h);
    expect(mg.status, mg.stdout + mg.stderr).toBe(3);
    expect(mg.stderr).toContain('ids: migration 950: migration 950 is already on the board: migrations/950_new_table.sql');
    expect(ledger(h)).toEqual(before);
  }, 120000);
});

// task-547 (TOOLS.LIGHT; RR-1126, RR-1127; Spec 137 7.1): a marked build card launches with no plan evidence; an off-list entry is refused at the plan gate
describe('task-547 D1: the launch of a card marked Path: light', () => {
  it('D1: a marked card passes --dry-run with no plan evidence and prints the light gate line; with an off-list entry it exits 3 with "plan gate:"', () => {
    const f = fixture({ files: 'mobile/src/constants/reportPage.ts', type: 'build', noEvidence: true, light: true });
    const ok = lane(f, ['--dry-run']);
    expect(ok.status, ok.stdout + ok.stderr).toBe(0);
    expect(ok.stdout).toContain('plan gate ok: 0 lists, 0 findings, Plan light path, no plan stage');
    expect(statusOf(f)).toBe('LATER');
    const bad = fixture({ files: 'mobile/src/constants/reportPage.ts, scripts/analysis/thing.mjs', type: 'build', noEvidence: true, light: true });
    refused(lane(bad, ['--dry-run']), /refused: plan gate: light: scripts\/analysis\/thing\.mjs is off light\.allow/);
    expect(statusOf(bad)).toBe('LATER');
  });
});
