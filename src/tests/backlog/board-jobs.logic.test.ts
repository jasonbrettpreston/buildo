// BL-R6 (task-305): the two board job scripts, run for real against temp repos (remote = a second temp repo). Plan v8.1 section 4.
import * as fs from 'node:fs';
import * as path from 'node:path';
import { describe, expect, it } from 'vitest';
import { ROOT, run, tmp } from './helpers';

const git = (cwd: string, ...a: string[]) => run('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...a], { cwd });
const commitFile = (cwd: string, rel: string, text: string) => { fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true }); fs.writeFileSync(path.join(cwd, rel), text); git(cwd, 'add', rel); git(cwd, 'commit', '-q', '-m', `add ${rel}`); };
const head = (cwd: string) => git(cwd, 'rev-parse', 'HEAD').stdout.trim();

function pair() {
  const remote = tmp('remote'), local = path.join(tmp('local'), 'board');
  git(remote, 'init', '-q', '-b', 'wf1/mb-rulings');
  commitFile(remote, 'backlog/tasks/task-1.md', 'one\n');
  git(remote, 'clone', '-q', remote, local);
  return { remote, local, status: path.join(tmp('status'), 'BOARD-STATUS-6421.txt') };
}
const job = (name: string, p: { local: string; status: string }) => run('zsh', ['-f', path.join(ROOT, 'scripts/board', name)], { env: { BOARD_ROOT: p.local, BOARD_STATUS_FILE: p.status } });

describe('board-commit.zsh', () => {
  it('commits nothing when backlog/ is unchanged, and one conforming commit when a backlog/ file changed', () => {
    const p = pair(), before = head(p.local);
    expect(job('board-commit.zsh', p).status).toBe(0);
    expect(head(p.local)).toBe(before);
    fs.writeFileSync(path.join(p.local, 'backlog/tasks/task-1.md'), 'one edited\n');
    expect(job('board-commit.zsh', p).status).toBe(0);
    expect(git(p.local, 'rev-list', '--count', `${before}..HEAD`).stdout.trim()).toBe('1');
    const msg = path.join(tmp('msg'), 'MSG'); fs.writeFileSync(msg, git(p.local, 'log', '-1', '--format=%B').stdout);
    expect(git(p.local, 'log', '-1', '--format=%s').stdout.trim()).toMatch(/^docs\(137_mcqueue\): board edits \d{4}-\d\d-\d\d \d\d:\d\d$/);
    expect(run('bash', [path.join(ROOT, 'scripts/hooks/validate-commit-msg.sh'), msg]).status).toBe(0);
  });
});

describe('board-ff.zsh', () => {
  it('fast-forwards to the remote tip and writes ff', () => {
    const p = pair();
    commitFile(p.remote, 'backlog/tasks/task-2.md', 'two\n');
    expect(job('board-ff.zsh', p).status).toBe(0);
    expect(head(p.local)).toBe(head(p.remote));
    expect(fs.readFileSync(p.status, 'utf8')).toMatch(/^6421: [0-9a-f]{7,} ff \d{4}-\d\d-\d\d/);
  });
  it('writes WARN and leaves HEAD unchanged when the local branch has its own commit', () => {
    const p = pair();
    commitFile(p.local, 'backlog/tasks/task-9.md', 'mine\n');
    commitFile(p.remote, 'backlog/tasks/task-2.md', 'two\n');
    const before = head(p.local);
    expect(job('board-ff.zsh', p).status).toBe(0);
    expect(head(p.local)).toBe(before);
    expect(fs.readFileSync(p.status, 'utf8')).toMatch(/^6421: [0-9a-f]{7,} WARN /);
  });
});

// task-478 (RR-0565): a refused board commit names the refusing task and reason in its WARN line of .board/board-commit.log (the check-lane-close lines, else the last lines of the output)
describe('board-commit.zsh: a refused commit (task-478)', () => {
  const refusing = (hookBody: string) => {
    const p = pair(), before = head(p.local);
    const hooks = tmp('hooks');
    fs.writeFileSync(path.join(hooks, 'commit-msg'), `#!/bin/sh\n${hookBody}\nexit 1\n`, { mode: 0o755 });
    git(p.local, 'config', 'core.hooksPath', hooks);
    fs.writeFileSync(path.join(p.local, 'backlog/tasks/task-1.md'), 'one edited\n');
    expect(job('board-commit.zsh', p).status).toBe(0);
    expect(head(p.local)).toBe(before);
    expect(git(p.local, 'status', '--porcelain', '--', 'backlog').stdout.trim()).not.toBe('');
    const log = fs.readFileSync(path.join(p.local, '.board/board-commit.log'), 'utf8').trimEnd().split('\n');
    return log[log.length - 1] as string;
  };
  it('T10: the WARN line holds the check-lane-close line, not the first three lines of hook noise', () => {
    const last = refusing("for n in 1 2 3 4; do echo \"GATE OK noise $n\"; done\necho 'check-lane-close: task-9: the reason' >&2\necho trailing");
    expect(last).toMatch(/ WARN commit refused: check-lane-close: task-9: the reason$/);
    expect(last).not.toContain('GATE OK');
  });
  it('T11: with no check-lane-close line, the WARN line holds the last lines of the output', () => {
    const last = refusing("for n in 1 2 3 4; do echo \"GATE OK noise $n\"; done\necho 'hook-x: refused: the why' >&2");
    expect(last).toMatch(/ WARN commit refused: .*hook-x: refused: the why$/);
    expect(last).not.toContain('GATE OK noise 1');
  });
});

// task-478 (RR-0568, operator "4. yes add it - approved"): board-ff.zsh's merge-skipped WARN carries the last refusal the board commit job logged; nothing when there is none
describe('board-ff.zsh: the status line carries the last refused board commit (task-478)', () => {
  it('T13: after a refused board commit the status line names check-lane-close and the refusing task', () => {
    const p = pair();
    const hooks = tmp('hooks');
    fs.writeFileSync(path.join(hooks, 'commit-msg'), "#!/bin/sh\necho 'GATE OK noise'\necho 'check-lane-close: task-9: the reason' >&2\nexit 1\n", { mode: 0o755 });
    git(p.local, 'config', 'core.hooksPath', hooks);
    fs.writeFileSync(path.join(p.local, 'backlog/tasks/task-1.md'), 'one edited\n');
    expect(job('board-commit.zsh', p).status).toBe(0);
    expect(job('board-ff.zsh', p).status).toBe(0);
    const st = fs.readFileSync(p.status, 'utf8');
    expect(st).toMatch(/^6421: [0-9a-f]{7,} WARN uncommitted backlog\/ changes; merge skipped; last refusal: WARN commit refused: check-lane-close: task-9: the reason \d{4}-\d\d-\d\d /);
    expect(st.trim().split('\n')).toHaveLength(1);
  });
  it('T13 twin: with no refusal logged (no log at all) the status line is as today', () => {
    const p = pair();
    fs.writeFileSync(path.join(p.local, 'backlog/tasks/task-1.md'), 'one edited\n');
    expect(job('board-ff.zsh', p).status).toBe(0);
    const st = fs.readFileSync(p.status, 'utf8');
    expect(st).toMatch(/^6421: [0-9a-f]{7,} WARN uncommitted backlog\/ changes; merge skipped \d{4}-\d\d-\d\d /);
    expect(st).not.toContain('last refusal');
  });
});

// task-498 C4 (D12, built unconditionally: board-commit.zsh:4 "Never pushes, never merges"): the board job skips its run while a merge is in progress (a fold between its merge and its commit)
describe('board-commit.zsh: a merge in progress (task-498 D12)', () => {
  const inMerge = () => {
    const p = pair(), before = head(p.local);
    fs.writeFileSync(path.join(p.local, '.git/MERGE_HEAD'), `${before}\n`);
    fs.writeFileSync(path.join(p.local, 'backlog/tasks/task-1.md'), 'one edited during a fold\n');
    return { p, before };
  };
  it('J1: with MERGE_HEAD present and backlog/ dirty, the job commits nothing and logs WARN', () => {
    const { p, before } = inMerge();
    expect(job('board-commit.zsh', p).status).toBe(0);
    expect(head(p.local)).toBe(before);
    expect(fs.readFileSync(path.join(p.local, '.board/board-commit.log'), 'utf8')).toMatch(/WARN a merge is in progress \(a fold\); board edits left for the next run/);
    expect(git(p.local, 'diff', '--cached', '--name-only').stdout.trim()).toBe('');
  });
  it('J1b: the same with no index.lock: the skip does not rest on the lock', () => {
    const { p, before } = inMerge();
    expect(fs.existsSync(path.join(p.local, '.git/index.lock'))).toBe(false);
    expect(job('board-commit.zsh', p).status).toBe(0);
    expect(head(p.local)).toBe(before);
    expect(fs.readFileSync(path.join(p.local, '.board/board-commit.log'), 'utf8')).not.toMatch(/index\.lock present/);
  });
});
