// SPEC LINK: Spec 137 §7.1 (137_mcqueue.md, the readers list of plan-prep review; task-541 P1, RR-1085 "CArd 2 plan stage tools", RR-0570 "add it.").
// scripts/analysis/plan-readers.mjs: the readers of a Files line at one revision, by grep, in five groups (importer, test, snapshot or golden, count or pin, generated output),
// written only into docs/reports/reviews/<task>/ with --out. The module is reached by a spawn or a dynamic import inside each case, so a missing file fails at an assertion.
import { describe, expect, it } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { ROOT, run, tmp } from './helpers';

const TOOL = path.join(ROOT, 'scripts/analysis/plan-readers.mjs');
const ID = { GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t' };
const git = (cwd: string, ...a: string[]) => run('git', ['-c', 'commit.gpgsign=false', ...a], { cwd, env: ID });
const readers = (cwd: string, extra: string[]) => run('node', [TOOL, '--root', cwd, ...extra], { cwd });
/** the lines of one group section of the printed list */
const section = (text: string, group: string) => {
  const lines = text.split('\n');
  const i = lines.findIndex((l) => l.startsWith(`## ${group} (`));
  if (i < 0) return [] as string[];
  const out: string[] = [];
  for (const l of lines.slice(i + 1)) { if (l.startsWith('## ') || l.startsWith('Stated limit:')) break; if (l.trim()) out.push(l); }
  return out;
};
/** a fixture git repo with the given files committed */
function repo(files: Record<string, string>): string {
  const d = tmp('readers');
  git(d, 'init', '-q');
  for (const [p, t] of Object.entries(files)) { fs.mkdirSync(path.dirname(path.join(d, p)), { recursive: true }); fs.writeFileSync(path.join(d, p), t); }
  git(d, 'add', '-A'); git(d, 'commit', '-q', '-m', 'fixture');
  return d;
}
const BASE: Record<string, string> = {
  'src/lib/mod.ts': 'export const A = 1;\nexport const B = 2;\n',
  'src/lib/rel.ts': "import { A } from './mod';\nexport const C = A;\n",
  'src/app/alias.ts': "import { B } from '@/lib/mod';\nexport const D = B;\n",
  'src/tests/mod.logic.test.ts': "import { A } from '@/lib/mod';\nvoid A;\n",
  'src/tests/text.logic.test.ts': "import fs from 'node:fs';\nconst t = fs.readFileSync('src/lib/mod.ts', 'utf8');\nconst G = 'src/tests/fixtures/x';\nvoid t; void G;\n",
  'src/tests/fixtures/x/a.json': '{}\n',
  'src/tests/fixtures/x/b.json': '{}\n',
  'src/tests/__snapshots__/mod.logic.test.ts.snap': 'snap\n',
  'scripts/surfaces/report-checks.mjs': "export const GOLDEN_DIR = 'src/tests/fixtures/gold';\n",
  'src/tests/fixtures/gold/g.json': '{}\n',
  'scripts/analysis/rule-lists.mjs': "import { x } from './lib-x.mjs';\nvoid x;\n",
  'scripts/analysis/lib-x.mjs': 'export const x = 1;\n',
};

describe('task-541 P1: the readers list (scripts/analysis/plan-readers.mjs)', () => {
  it('R1: each reader lands in its group with file:line; a golden output names its writer; a writer\'s import closure names the writer\'s outputs; nothing is written', () => {
    const d = repo(BASE);
    const r = readers(d, ['--files', 'src/lib/mod.ts, src/tests/fixtures/gold/g.json, scripts/analysis/lib-x.mjs']);
    expect(r.status, r.stdout + r.stderr).toBe(0);
    expect(section(r.stdout, 'importer')).toEqual(expect.arrayContaining(['src/app/alias.ts:1  src/lib/mod.ts  imports it', 'src/lib/rel.ts:1  src/lib/mod.ts  imports it']));
    expect(section(r.stdout, 'test')).toContain('src/tests/mod.logic.test.ts:1  src/lib/mod.ts  imports it');
    expect(section(r.stdout, 'count or pin')).toContain('src/tests/text.logic.test.ts:2  src/lib/mod.ts  names it as a string');
    const gold = section(r.stdout, 'snapshot or golden');
    expect(gold).toContain('src/tests/fixtures/x/a.json  src/lib/mod.ts  read at src/tests/text.logic.test.ts:3');
    expect(gold).toContain('src/tests/fixtures/x/b.json  src/lib/mod.ts  read at src/tests/text.logic.test.ts:3');
    expect(gold).toContain('src/tests/__snapshots__/mod.logic.test.ts.snap  src/lib/mod.ts  snapshot of src/tests/mod.logic.test.ts');
    const gen = section(r.stdout, 'generated output');
    expect(gen).toContain('src/tests/fixtures/gold/g.json  src/tests/fixtures/gold/g.json  an output of scripts/surfaces/report-capture.ts: run npx tsx scripts/surfaces/report-capture.ts; check npx tsx scripts/surfaces/report-capture.ts --check');
    expect(gen).toContain('docs/reports/generated/rule-lists-by-kind.md  scripts/analysis/lib-x.mjs  written by scripts/analysis/rule-lists.mjs (run node scripts/analysis/rule-lists.mjs page --write; check none), which reaches it at scripts/analysis/rule-lists.mjs:1');
    expect(git(d, 'status', '--porcelain').stdout).toBe('');
  });
  it('R2: --out outside docs/reports/reviews/<task>/ is refused (exit 2) and writes nothing; inside it the file holds the printed text', () => {
    const d = repo(BASE);
    for (const out of ['READERS.md', 'docs/reports/reviews/READERS.md', 'docs/reports/reviews/task-9/sub/READERS.md', '../READERS.md']) {
      const r = readers(d, ['--files', 'src/lib/mod.ts', '--out', out]);
      expect(r.status, `${out}: ${r.stdout}${r.stderr}`).toBe(2);
      expect(r.stdout).toBe('');
      expect(git(d, 'status', '--porcelain').stdout).toBe('');
    }
    const ok = readers(d, ['--files', 'src/lib/mod.ts', '--out', 'docs/reports/reviews/task-9/READERS-PLAN.md']);
    expect(ok.status, ok.stderr).toBe(0);
    expect(fs.readFileSync(path.join(d, 'docs/reports/reviews/task-9/READERS-PLAN.md'), 'utf8')).toBe(ok.stdout);
  });
  it('R3 (AC#2, list contents only): the replay of task-485\'s Files line at 6a7d848e8 lists reportPage.ts:120 with its export, the golden test, the five props goldens, the colour pins and the failure test', () => {
    const at = '6a7d848e8';
    const ctx = run('git', ['show', `${at}:docs/reports/reviews/task-485/context-r1.md`], { cwd: ROOT }).stdout;
    const files = (ctx.split('\n')[58] ?? '').replace(/^Files: /, '');
    expect(files).toContain('mobile/src/constants/reportPage.ts');
    const r = run('node', [TOOL, '--root', ROOT, '--at', at, '--files', files, '--cite', 'mobile/src/constants/reportPage.ts:120']);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toContain("mobile/src/constants/reportPage.ts:120: picture: 'relative h-[240px] overflow-hidden rounded-[14px] bg-report-sky',");
    expect(r.stdout).toContain('  export: REPORT_PAGE_LAYOUT at line 36');
    expect(section(r.stdout, 'test')).toContain('mobile/__tests__/reportScreens.golden.test.ts:19  mobile/src/constants/reportPage.ts  imports it');
    expect(section(r.stdout, 'test')).toContain('src/tests/surfaces/report-failure.logic.test.ts:15  mobile/src/constants/reportPage.ts  imports it');
    const gold = section(r.stdout, 'snapshot or golden');
    for (const s of ['page_all_null', 'page_no_ad', 'page_not_evaluated', 'page_option_hidden', 'page_v21'])
      expect(gold.some((l) => l.startsWith(`src/tests/fixtures/report-page/props/${s}.mobile.json  `) && l.includes('read at mobile/__tests__/reportScreens.golden.test.ts:25')), s).toBe(true);
    const pins = section(r.stdout, 'count or pin');
    for (const n of [47, 82, 97]) expect(pins).toContain(`src/tests/surfaces/report-colours.logic.test.ts:${n}  mobile/src/constants/reportPage.ts  names it as a string`);
    // the stated limit: the grounder's other reader findings that no grep rule reaches (ReportPage.tsx:349, route.ts:141, .husky/pre-push-checks.sh:12, report-record.ts:31) are Files paths
    // or cites inside them, not readers of a Files path, so the list does not show them as readers
  });
  it('R4: a revision that lacks a pin route test does not throw; with the test present the pin row is listed', () => {
    const d = repo({ 'src/app/globals.css': 'a{}\n' });
    const r = readers(d, ['--files', 'src/app/globals.css']);
    expect(r.status, r.stderr).toBe(0);
    expect(section(r.stdout, 'count or pin')).toEqual([]);
    const e = repo({ 'src/app/globals.css': 'a{}\n', 'src/tests/surfaces/report-colours.logic.test.ts': 'export {};\n' });
    const x = readers(e, ['--files', 'src/app/globals.css']);
    expect(x.status, x.stderr).toBe(0);
    expect(section(x.stdout, 'count or pin').some((l) => /^src\/tests\/surfaces\/report-colours\.logic\.test\.ts \(pin row scripts\/hooks\/pin-tests\.mjs:\d+\)  src\/app\/globals\.css  pin row$/.test(l))).toBe(true);
  });
  it('R5: an absent Files path and a --cite of an absent path exit 0 with the absent lines and no stack trace', () => {
    const d = repo(BASE);
    const r = readers(d, ['--files', 'src/lib/new-file.ts, src/lib/mod.ts', '--cite', 'src/lib/gone.ts:3']);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toContain('src/lib/new-file.ts: absent at HEAD');
    expect(r.stdout).toContain('src/lib/gone.ts: absent at HEAD');
    expect(r.stderr).toBe('');
    const bad = readers(d, ['--files', 'src/lib/mod.ts', '--at', 'no-such-rev']);
    expect(bad.status, bad.stderr).toBe(0);
    expect(bad.stdout).toContain('src/lib/mod.ts: absent at no-such-rev');
  });
  it('R6: a comment, a docs/ mention and a stem-only mention are not listed; a spawn line and a readFileSync line are', () => {
    const d = repo({
      ...BASE,
      'scripts/notes.mjs': "// src/lib/mod.ts is read elsewhere\n/* src/lib/mod.ts */\nconst mod = 'mod';\nvoid mod;\n",
      'docs/notes.md': 'The file src/lib/mod.ts holds A.\n',
      'scripts/run.mjs': "import { spawnSync } from 'node:child_process';\nimport fs from 'node:fs';\nspawnSync('node', ['src/lib/mod.ts']);\nconst t = fs.readFileSync('src/lib/mod.ts', 'utf8');\nvoid t;\n",
    });
    const r = readers(d, ['--files', 'src/lib/mod.ts']);
    expect(r.status, r.stderr).toBe(0);
    const imp = section(r.stdout, 'importer');
    expect(imp).toContain('scripts/run.mjs:3  src/lib/mod.ts  reads as text');
    expect(imp).toContain('scripts/run.mjs:4  src/lib/mod.ts  reads as text');
    expect(r.stdout).not.toContain('scripts/notes.mjs');
    expect(r.stdout).not.toContain('docs/notes.md');
  });
  it('R7: readersOf with GIT_DIR and GIT_INDEX_FILE of another repo in the environment still reads the fixture repo', async () => {
    const d = repo(BASE);
    const other = repo({ 'x.txt': 'x\n' });
    const m = await import(TOOL) as { readersOf: (a: { root: string; entries: string[] }) => { groups: Record<string, { path: string }[]> } };
    const keep = { GIT_DIR: process.env.GIT_DIR, GIT_INDEX_FILE: process.env.GIT_INDEX_FILE };
    Object.assign(process.env, { GIT_DIR: path.join(other, '.git'), GIT_INDEX_FILE: path.join(other, '.git/index') });
    try {
      const r = m.readersOf({ root: d, entries: ['src/lib/mod.ts'] });
      expect(r.groups.importer?.map((x) => x.path)).toEqual(['src/app/alias.ts', 'src/lib/rel.ts']);
    } finally { for (const [k, v] of Object.entries(keep)) { if (v === undefined) delete process.env[k]; else process.env[k] = v; } }
  });
});
