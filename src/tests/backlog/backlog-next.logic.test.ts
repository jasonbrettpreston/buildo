// SPEC LINK: Spec 137 §4 rule 7 (137_mcqueue.md:98) and rule 12 (:115); plan v8.1 section 3 "Also kept" backlog-next.mjs (RR-0205, RR-0212).
// Test 7 of 11: scripts/analysis/backlog-next.mjs --root <dir> --today <date> lists LATER/WAITS tasks that are not drafts, whose dependencies are DONE
// (a MERGED dependency counts when its `merged-into:` target is DONE; FROZEN blocks), whose `when:` ids are DONE; due and overdue listed in their own sections.
import { describe, expect, it } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { backlog, makeProject, mk, ROOT, run, script, tmp } from './helpers';

function fixture() {
  const d = makeProject();
  const done = mk(d, 'Done dependency', ['-s', 'DONE']);
  const open = mk(d, 'Open dependency', ['-s', 'LATER']);
  const frozen = mk(d, 'Frozen dependency', ['-s', 'FROZEN']);
  const mergedTarget = mk(d, 'Merge target done', ['-s', 'DONE']);
  const mergedOpenTarget = mk(d, 'Merge target open', ['-s', 'LATER']);
  const merged = mk(d, 'Merged away', ['-s', 'MERGED', '-d', `merged-into: ${mergedTarget}`]);
  const mergedOpen = mk(d, 'Merged into open', ['-s', 'MERGED', '-d', `merged-into: ${mergedOpenTarget}`]);
  const ready = mk(d, 'READY has DONE dep', ['-s', 'LATER', '--depends-on', done]);
  const blockedOpen = mk(d, 'BLOCKED open dep', ['-s', 'LATER', '--depends-on', open]);
  const blockedFrozen = mk(d, 'BLOCKED frozen dep', ['-s', 'WAITS', '--depends-on', frozen]);
  const viaMerged = mk(d, 'READY via merged target DONE', ['-s', 'WAITS', '--depends-on', merged]);
  const viaMergedOpen = mk(d, 'BLOCKED via merged target open', ['-s', 'WAITS', '--depends-on', mergedOpen]);
  const whenUnmet = mk(d, 'BLOCKED when unmet', ['-s', 'LATER', '-d', `when: ${open} DONE`]);
  const whenMet = mk(d, 'READY when met', ['-s', 'LATER', '-d', `when: ${done} DONE`]);
  const draft = backlog(d, ['task', 'create', 'DRAFT never ready', '--draft', '--plain']).stdout.match(/DRAFT-\d+/)![0];
  const overdue = mk(d, 'OVERDUE item', ['-s', 'LATER', '--due-date', '2026-11-18']);
  const dueSoon = mk(d, 'DUE soon item', ['-s', 'LATER', '--due-date', '2026-11-22']);
  const running = mk(d, 'RUNNING is not offered', ['-s', 'RUNNING']);
  return { d, ids: { done, open, frozen, merged, ready, blockedOpen, blockedFrozen, viaMerged, viaMergedOpen, whenUnmet, whenMet, draft, overdue, dueSoon, running } };
}
// BL-R3 note: task-1 is a prefix of task-11, so the negative assertions match whole ids (a plain toContain cannot tell them apart).
const idRe = (id: string) => new RegExp(`(?<![\\w-])${id}(?!\\d)`);
const next = (d: string) => script('scripts/analysis/backlog-next.mjs', ['--root', d, '--today', '2026-11-20']);
const section = (out: string, head: RegExp) => { const m = new RegExp(`^${head.source}[^\\n]*\\n([\\s\\S]*?)(?=^[A-Z][A-Z -]+:|$(?![\\s\\S]))`, 'm').exec(out); return m?.[1] ?? ''; };

describe('backlog-next (test 7)', () => {
  it('offers a LATER task whose dependencies are all DONE', () => {
    const { d, ids } = fixture();
    const r = next(d);
    expect(r.status, r.stderr).toBe(0);
    expect(section(r.stdout, /READY/)).toContain(ids.ready);
  });

  it('keeps out a task with an open dependency and a task with a FROZEN dependency', () => {
    const { d, ids } = fixture();
    const r = next(d);
    expect(r.status, r.stderr).toBe(0);
    const ready = section(r.stdout, /READY/);
    expect(ready).not.toMatch(idRe(ids.blockedOpen));
    expect(ready).not.toMatch(idRe(ids.blockedFrozen));
    expect(ready.length).toBeGreaterThan(0);
  });

  it('keeps out drafts, DONE, RUNNING and MERGED tasks themselves', () => {
    const { d, ids } = fixture();
    const r = next(d);
    expect(r.status, r.stderr).toBe(0);
    const ready = section(r.stdout, /READY/);
    expect(ready.length).toBeGreaterThan(0);
    for (const x of [ids.draft, ids.done, ids.running, ids.merged]) expect(ready).not.toMatch(idRe(x));
  });

  it('treats a MERGED dependency as satisfied only when its merged-into target is DONE', () => {
    const { d, ids } = fixture();
    const r = next(d);
    expect(r.status, r.stderr).toBe(0);
    const ready = section(r.stdout, /READY/);
    expect(ready).toContain(ids.viaMerged);
    expect(ready).not.toMatch(idRe(ids.viaMergedOpen));
  });

  it('applies the when: <ids> DONE line: unmet is out, met is in', () => {
    const { d, ids } = fixture();
    const r = next(d);
    expect(r.status, r.stderr).toBe(0);
    const ready = section(r.stdout, /READY/);
    expect(ready).toContain(ids.whenMet);
    expect(ready).not.toMatch(idRe(ids.whenUnmet));
  });

  it('lists overdue and due-within-7-days tasks in their own sections (today 2026-11-20)', () => {
    const { d, ids } = fixture();
    const r = next(d);
    expect(r.status, r.stderr).toBe(0);
    expect(section(r.stdout, /OVERDUE/)).toContain(ids.overdue);
    expect(section(r.stdout, /DUE/)).toContain(ids.dueSoon);
    expect(section(r.stdout, /DUE/)).not.toMatch(idRe(ids.overdue));
  });
});

// task-498 C5 (RR-0754): backlog-next.mjs --lanes prints, per LANE-* label, the running card and its stage and whether the next card's plan passes the launch gate; the default output is unchanged.
describe('task-498 C5: backlog-next --lanes (next card ready)', () => {
  const ID = { GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t' };
  const g = (cwd: string, ...a: string[]) => run('git', ['-c', 'commit.gpgsign=false', ...a], { cwd, env: ID });
  const board = (o: { worktree?: boolean; next?: boolean } = {}) => {
    const d = makeProject();
    const base = tmp('next-lanes');
    const running = mk(d, 'Running card', ['-s', 'RUNNING', '-a', '@lane-r1', '-l', 'LANE-A', '--type', 'build']);
    const wt = path.join(base, 'wt-r1');
    backlog(d, ['task', 'edit', running, '--append-notes', `2026-12-04 taken on the board at lane launch (lane r1, worktree ${wt}, branch wf2/r1), RR-0240`]);
    const next = o.next === false ? null : mk(d, 'Next card', ['-s', 'LATER', '-l', 'LANE-A', '--type', 'build']);
    g(d, 'add', '-A'); g(d, 'commit', '-q', '-m', 'cards');
    if (o.worktree !== false) {
      g(d, 'worktree', 'add', '-q', '-b', 'wf2/r1', wt, 'HEAD');
      const ld = path.join(wt, 'docs/reports/lanes/2026-12-04/r1'); fs.mkdirSync(ld, { recursive: true });
      fs.writeFileSync(path.join(ld, 'TASK'), `${running}\n`); fs.writeFileSync(path.join(ld, 'out-code-review.txt'), 'x\n');
      g(wt, 'add', '-A'); g(wt, 'commit', '-q', '-m', 'lane work');
    }
    return { d, running, next };
  };
  // task-538 T5: HOME is a temp folder, so no case reads the real lock files; the label lines stay first, so NX1, NX3 and NX5 compare the first line
  const lanes = (d: string, home: string = tmp('next-home')) => run('node', [path.join(ROOT, 'scripts/analysis/backlog-next.mjs'), '--root', d, '--today', '2026-11-20', '--lanes'], { env: { HOME: home } });
  const firstLine = (r: { stdout: string }) => r.stdout.trim().split('\n')[0];
  it('NX1: a running lane in output review with a next card that has no plan evidence prints the NO line', () => {
    const { d, running, next } = board();
    const r = lanes(d);
    expect(r.status, r.stderr).toBe(0);
    expect(firstLine(r)).toBe(`LANE-A: ${running} output review; next ${next}: NO reviewed plan; start its plan review now (RR-0754)`);
  });
  it('NX3: a RUNNING card with no worktree is not a running card', () => {
    const { d, next } = board({ worktree: false });
    expect(firstLine(lanes(d))).toBe(`LANE-A: no running card; next ${next}: NO reviewed plan; start its plan review now (RR-0754)`);
  });
  it('NX5: a label with a running card and no LATER or WAITS card prints "no next card of this label"', () => {
    const { d, running } = board({ next: false });
    expect(firstLine(lanes(d))).toBe(`LANE-A: ${running} output review; no next card of this label`);
  });
  it('NX4: the default output is the same with live lanes present and without them (the lane lines never reach it)', () => {
    const a = board(); const b = board({ worktree: false });
    const ra = next(a.d); const rb = next(b.d);
    expect(ra.status, ra.stderr).toBe(0);
    expect(ra.stdout).toBe(rb.stdout);
    expect(ra.stdout).not.toMatch(/LANE-A|NO reviewed plan/);
    expect(ra.stdout).toMatch(/^READY: \d+\n/);
  });
});

// task-538 T5, tool half only (RR-1054, RR-1059; plan PLAN-538-v2 section 5): after the label lines, --lanes prints each waiting plan's gate state, the running lanes, the RUNNING
// cards with no live lane, the push line and the SUITE.lock and test-stack dblock holders. It refuses nothing; the exit code and the default output are unchanged (NX4).
describe('task-538 T5: backlog-next --lanes prints the waiting plans, live lanes, the push line and the lock holders', () => {
  const ID = { GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t' };
  const g = (cwd: string, ...a: string[]) => run('git', ['-c', 'commit.gpgsign=false', ...a], { cwd, env: ID });
  const board = (o: { worktree?: boolean; grounder?: boolean } = {}) => {
    const d = makeProject();
    const base = tmp('next-t5');
    const running = mk(d, 'Running card', ['-s', 'RUNNING', '-a', '@lane-r1', '-l', 'LANE-A', '--type', 'build']);
    const wt = path.join(base, 'wt-r1');
    backlog(d, ['task', 'edit', running, '--append-notes', `2026-12-04 taken on the board at lane launch (lane r1, worktree ${wt}, branch wf2/r1), RR-0240`]);
    const next = mk(d, 'Next card', ['-s', 'LATER', '-l', 'LANE-A', '--type', 'build']);
    if (o.grounder) { const ev = path.join(d, 'docs/reports/reviews', next); fs.mkdirSync(ev, { recursive: true }); fs.writeFileSync(path.join(ev, 'GROUNDER-PLAN.md'), 'Grounder: G\nLane: r9\nPlan: x sha256:000000000000\n'); }
    g(d, 'add', '-A'); g(d, 'commit', '-q', '-m', 'cards');
    if (o.worktree !== false) {
      g(d, 'worktree', 'add', '-q', '-b', 'wf2/r1', wt, 'HEAD');
      const ld = path.join(wt, 'docs/reports/lanes/2026-12-04/r1'); fs.mkdirSync(ld, { recursive: true });
      fs.writeFileSync(path.join(ld, 'TASK'), `${running}\n`); fs.writeFileSync(path.join(ld, 'out-code-review.txt'), 'x\n');
      g(wt, 'add', '-A'); g(wt, 'commit', '-q', '-m', 'lane work');
    }
    return { d, running, next, wt };
  };
  const lanes = (d: string, home: string = tmp('next-home')) => run('node', [path.join(ROOT, 'scripts/analysis/backlog-next.mjs'), '--root', d, '--today', '2026-11-20', '--lanes'], { env: { HOME: home } });
  const lines = (r: { stdout: string }) => r.stdout.trim().split('\n');
  it('NX6: a RUNNING card with no worktree prints the no-live-lane line; a live lane prints its running line', () => {
    const a = board({ worktree: false });
    const ra = lanes(a.d);
    expect(ra.status, ra.stderr).toBe(0);
    expect(lines(ra)).toContain(`running ${a.running}: RUNNING with no live lane (no worktree on its branch, or its tip is already in the board)`);
    const b = board();
    const rb = lanes(b.d);
    expect(lines(rb)).toContain(`running ${b.running} r1 output review (${fs.realpathSync(b.wt)})`); // git worktree list prints the real path (/private/var on macOS)
    expect(rb.stdout).not.toContain('RUNNING with no live lane');
  });
  it('NX7: the push line: a lane whose work is records only is clear', () => {
    const r = lanes(board().d);
    expect(lines(r)).toContain('push: clear');
  });
  it('NX8: SUITE.lock and the test-stack dblock: free, a lock file, a lock directory and a held dblock each print their holder', () => {
    const b = board();
    const free = tmp('next-home');
    expect(lines(lanes(b.d, free))).toEqual(expect.arrayContaining(['SUITE.lock: free', 'test-stack dblock: free']));
    const h1 = tmp('next-home'); fs.mkdirSync(path.join(h1, 'Buildo-scratch'), { recursive: true });
    fs.writeFileSync(path.join(h1, 'Buildo-scratch/SUITE.lock'), 'owner push-station suite abc123 /wt 2026-12-10T10:00:00Z\n');
    expect(lines(lanes(b.d, h1))).toContain('SUITE.lock: held: owner push-station suite abc123 /wt 2026-12-10T10:00:00Z');
    const h2 = tmp('next-home'); fs.mkdirSync(path.join(h2, 'Buildo-scratch/SUITE.lock'), { recursive: true });
    fs.writeFileSync(path.join(h2, 'Buildo-scratch/SUITE.lock/owner-MB1'), 'job MB1 night 7\nmore\n');
    fs.mkdirSync(path.join(h2, 'Buildo-scratch/dblock-teststack/HELD'), { recursive: true });
    fs.writeFileSync(path.join(h2, 'Buildo-scratch/dblock-teststack/HELD/owner'), 'MB1 c2\n');
    const r2 = lines(lanes(b.d, h2));
    expect(r2).toContain('SUITE.lock: held: owner-MB1: job MB1 night 7');
    expect(r2).toContain('test-stack dblock: held: owner: MB1 c2');
  });
  it('NX9: a waiting card with a GROUNDER-PLAN prints its gate line', () => {
    const b = board({ grounder: true });
    const r = lanes(b.d);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toMatch(new RegExp(`^waiting ${b.next} \\(r9\\): NO reviewed plan: \\S.*$`, 'm'));
  });
});
