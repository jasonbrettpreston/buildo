// SPEC LINK: docs/specs/01-pipeline/124_step_standard_policy.md R-AG
//
// WF2 "conversion simplification" item 5 — the pre-commit hook tests the INDEX:
// `scripts/hooks/check-partial-staging.sh` blocks a commit whose staged files
// also carry unstaged edits (every later hook check reads the working tree, so
// it would test content that is not being committed — the 2026-09-27 "green
// hook, broken committed blob"). Behavioural, in a throwaway repo, both
// directions. Per tasks/lessons.md 2026-09-21 the child env is an ALLOWLIST
// (no GIT_* from the session) and every mutating git call is guarded to run
// only inside the temp repo this test created.

import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const REPO_ROOT = path.resolve(__dirname, '..', '..');
const SCRIPT = path.join(REPO_ROOT, 'scripts/hooks/check-partial-staging.sh');
// task-538: the pre-commit checks live in the one list .husky/pre-commit-checks.sh, which .husky/pre-commit sources.
const PRE_COMMIT_LIST_PATH = path.join(REPO_ROOT, '.husky/pre-commit-checks.sh');
const PRE_COMMIT_CHECKS = fs.existsSync(PRE_COMMIT_LIST_PATH) ? fs.readFileSync(PRE_COMMIT_LIST_PATH, 'utf8') : '';

const ENV_ALLOW = ['PATH', 'Path', 'SystemRoot', 'SYSTEMROOT', 'ComSpec', 'TEMP', 'TMP', 'HOME', 'USERPROFILE', 'APPDATA', 'LOCALAPPDATA'];
function childEnv(home: string): NodeJS.ProcessEnv {
  const env: Record<string, string | undefined> = {};
  for (const k of ENV_ALLOW) if (process.env[k] !== undefined) env[k] = process.env[k];
  env.HOME = home;
  env.GIT_CONFIG_NOSYSTEM = '1';
  env.GIT_AUTHOR_NAME = 'partial-staging-test';
  env.GIT_AUTHOR_EMAIL = 'test@example.invalid';
  env.GIT_COMMITTER_NAME = 'partial-staging-test';
  env.GIT_COMMITTER_EMAIL = 'test@example.invalid';
  return env as NodeJS.ProcessEnv;
}

let repo = '';
let env = {} as NodeJS.ProcessEnv;
function git(...args: string[]) {
  const real = fs.realpathSync(repo);
  if (!real.startsWith(fs.realpathSync(os.tmpdir())) || real === fs.realpathSync(REPO_ROOT)) {
    throw new Error(`refusing git ${args.join(' ')} outside the throwaway repo (${real})`);
  }
  const r = spawnSync('git', args, { cwd: repo, env, encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`git ${args.join(' ')} failed: ${r.stderr}`);
  return r.stdout;
}
function runCheck() {
  return spawnSync('sh', [SCRIPT], { cwd: repo, env, encoding: 'utf8' });
}
function write(rel: string, text: string) {
  fs.writeFileSync(path.join(repo, rel), text);
}

beforeAll(() => {
  repo = fs.mkdtempSync(path.join(os.tmpdir(), 'partial-staging-'));
  env = childEnv(repo);
  git('init', '-q');
  git('config', 'core.autocrlf', 'false');
  write('a.txt', 'one\n');
  write('b file.txt', 'one\n');
  git('add', '-A');
  git('commit', '-q', '-m', 'seed');
});
afterAll(() => {
  if (repo && repo.startsWith(os.tmpdir())) fs.rmSync(repo, { recursive: true, force: true });
});

describe('pre-commit tests the index — partial staging is blocked', () => {
  it('GREEN: a fully staged file passes; an unstaged edit to an UNSTAGED file is not this check\'s business', () => {
    write('a.txt', 'two\n');
    git('add', 'a.txt');
    write('b file.txt', 'two\n');
    const r = runCheck();
    expect(r.status).toBe(0);
    git('checkout', '--', 'b file.txt');
    git('reset', '-q');
    git('checkout', '--', 'a.txt');
  });

  it('RED: a staged file that ALSO has unstaged edits blocks, naming the file (spaces intact)', () => {
    write('b file.txt', 'staged\n');
    git('add', 'b file.txt');
    write('b file.txt', 'staged\nand-unstaged\n');
    const r = runCheck();
    expect(r.status).toBe(1);
    expect(r.stdout).toContain('BLOCKED');
    expect(r.stdout).toContain('  b file.txt');
  });

  it('the pre-commit check list runs this check FIRST, before any check that reads the working tree', () => {
    const code = PRE_COMMIT_CHECKS.split('\n').filter((l) => !l.trim().startsWith('#') && l.trim() !== '');
    expect(code[0]).toMatch(/^bash scripts\/hooks\/check-partial-staging\.sh && \\$/);
  });
});

// WF2 hygiene H2 — GitHub warns at 50 MB and rejects at 100 MB; three 92 MB
// before-image files reached history. The same staged-content preamble that
// runs first in `.husky/pre-commit` refuses a staged blob over the 50 MB cap
// and names the ignore rule. Behavioural, in the same throwaway repo.
describe('pre-commit refuses a staged blob over 50 MB', () => {
  it('RED: a 51 MB staged blob blocks, naming the file, the cap and .gitignore', () => {
    git('reset', '-q');
    git('checkout', '--', '.');
    write('big.bin', Buffer.alloc(51 * 1024 * 1024).toString('latin1'));
    git('add', 'big.bin');
    const r = runCheck();
    expect(r.status).toBe(1);
    expect(r.stdout).toContain('big.bin');
    expect(r.stdout).toContain('50 MB');
    expect(r.stdout).toContain('.gitignore');
    git('reset', '-q');
    fs.rmSync(path.join(repo, 'big.bin'), { force: true });
  });

  it('GREEN: a small (1 KB) staged file passes the size cap', () => {
    git('reset', '-q');
    write('small.bin', Buffer.alloc(1024).toString('latin1'));
    git('add', 'small.bin');
    const r = runCheck();
    expect(r.status).toBe(0);
    git('reset', '-q');
    fs.rmSync(path.join(repo, 'small.bin'), { force: true });
  });

  it('EDGE: a staged path with a space (51 MB) is named intact', () => {
    write('big file.bin', Buffer.alloc(51 * 1024 * 1024).toString('latin1'));
    git('add', 'big file.bin');
    const r = runCheck();
    expect(r.status).toBe(1);
    expect(r.stdout).toContain('  big file.bin (');
    git('reset', '-q');
    fs.rmSync(path.join(repo, 'big file.bin'), { force: true });
  });
});

// task-509 C4 (plan section 3; the card's gap lines of 2026-12-05): git prints a staged name holding a non-ASCII character quoted
// ("task-1\302\267B.md") unless core.quotepath is false, so the size read failed ('(size unreadable)', a refusal) and the partial-staging
// read matched nothing (a pass). Both reads now run with core.quotepath=false (the form of check-task-files.mjs); the child env has no
// global git config, so git's default (quotepath on) is what these cases meet.
describe('task-509 C4: a staged name with a non-ASCII character', () => {
  const NAME = 'task-1·B.md';
  it('P1: a staged 1 KB task-1·B.md passes (it was refused as size unreadable)', () => {
    git('reset', '-q');
    write(NAME, 'x'.repeat(1024));
    git('add', NAME);
    const r = runCheck();
    expect(r.status, r.stdout).toBe(0);
    expect(r.stdout).not.toContain('size unreadable');
    git('reset', '-q');
    fs.rmSync(path.join(repo, NAME), { force: true });
  });

  it('P2: a staged task-1·B.md with unstaged edits is blocked, named intact (it passed)', () => {
    git('reset', '-q');
    write(NAME, 'staged\n');
    git('add', NAME);
    write(NAME, 'staged\nand-unstaged\n');
    const r = runCheck();
    expect(r.status, r.stdout).toBe(1);
    expect(r.stdout).toContain('BLOCKED');
    expect(r.stdout).toContain(`  ${NAME}`);
    git('reset', '-q');
    fs.rmSync(path.join(repo, NAME), { force: true });
  });
});

// WF2 hygiene H6 — husky's own install unconditionally runs
// `git config core.hooksPath .husky/_`, which REVERTS the tracked-`.husky`
// setup (`node scripts/hooks/install-hooks.mjs`, run by `prepare` and
// `npm run worktree:setup`) and silently reopens the hookless-worktree hole.
// RED on the old sentence, which read: "After `npm ci --ignore-scripts`, run
// `npx husky` in the worktree and confirm `ls .husky/_/pre-commit` before the
// first commit." — it mentions `npx husky` with no `NEVER` on the line.
describe('docs never instruct npx husky (H6)', () => {
  it('every line mentioning `npx husky` in tasks/lessons.md also says NEVER', () => {
    const lines = fs.readFileSync(path.join(REPO_ROOT, 'tasks/lessons.md'), 'utf8').split('\n');
    const offenders = lines.filter((l) => l.includes('npx husky') && !l.includes('NEVER'));
    expect(offenders).toEqual([]);
  });
});
