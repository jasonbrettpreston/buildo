// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-48 (Spec 136 §fe.48: scratch mocks are design inputs only),
//            docs/specs/02-web-admin/mcadopt-standard.md section 1 (only the engine core, its numbers and the pre-built sections code enter the repo)
//
// task-562 C4 (MF-150 · McFrontend queue · lane mcadoptengine; PLAN-562-v4 section 3.7; card item 6, AC #13). The FE-48 lock. mockProblems is pure over
// the git ls-files list, a reader and the port record (mobile/src/constants/engine-port-record.json); its data lists sit at the top of this file and
// never inline in the checks. One rule: barred patterns, markers and hashes always win; portedTo (the files the record says the port went to) never
// exempts anything. Check 1, paths: every tracked path (whole tree, no folder excluded) against BARRED_PATHS. Check 2, hashes: every tracked file
// whose byte size equals a recorded mock size is hashed and fails if it equals a recorded sha256 (no text is searched for hashes). Check 3, markers:
// tracked text files under mobile/, src/ and scripts/ are searched for BARRED_MARKERS, less MARKER_EXCLUDED; docs/ and backlog/ are not scanned
// (plans and review reports must quote the words). portedTo: each listed path must be tracked, under mobile/src, not barred and free of markers. A
// missing record fails closed. This file holds the one written copy of the marker list and is excluded from its own scan by name, as data. The lock
// does not pin the pre-built sections out: buildSections.ts is the record's portedTo for the sections roles. The row stays OWED until the operator
// flips it (FE-48 on FLIP_PENDING of register-locks-resolve.infra.test.ts). No DB, no network.
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const RECORD = 'mobile/src/constants/engine-port-record.json';
const SELF = 'src/tests/surfaces/scratch-mocks-not-in-repo.logic.test.ts';
/** Mock page and engine files, the mock style sheet, the mock report page, the trial data files. */
export const BARRED_PATHS: readonly RegExp[] = [
  /(^|\/)v\d+-(app|scene|gal|bp|states|look|template|engine|motion|parts|settings|nh|ab|ad|rb)\.(js|html|css)$/,
  /(^|\/)v\d+\.css$/,
  /(^|\/)report-phone-v\d+\.html$/,
  /(^|\/)trial-[ab]-[^/]*\.json$/,
  /(^|\/)lane-l2h0\.json$/,
];
/** Mock-only strings. */
export const BARRED_MARKERS: readonly string[] = ['ADOPT INTO:', '/*V29LANE*/', 'V33T', 'V29P', 'V23LA', 'MKLA', 'MKBP', 'Concept data file', 'parts trial', 'window.V2'];
/** Not marker-scanned: this file (the one written copy of the list) and the prereg records, which quote rulings. A path equal to an entry or under an entry ending in /. */
export const MARKER_EXCLUDED: readonly string[] = [SELF, 'scripts/analysis/bylaw-validation/coa-expected/'];
/** The trees marker-scanned. */
export const MARKER_TREES: readonly string[] = ['mobile/', 'src/', 'scripts/'];
const TEXT_RE = /\.(ts|tsx|js|mjs|cjs|jsx|json|md|css|html|sh|sql|ya?ml|txt)$/;

export type RecordFile = { role: string; bytes: number; sha256: string; portedTo: string[] };
export type PortRecord = { files: RecordFile[] } | null;
export type Reader = { size: (p: string) => number; bytes: (p: string) => Buffer };

const excluded = (p: string): boolean => MARKER_EXCLUDED.some((e) => (e.endsWith('/') ? p.startsWith(e) : p === e));
const scanned = (p: string): boolean => MARKER_TREES.some((t) => p.startsWith(t)) && TEXT_RE.test(p) && !excluded(p);
const markersIn = (text: string): string[] => BARRED_MARKERS.filter((m) => text.includes(m));

/** Every problem of the tree: barred paths, files equal to a pinned mock, mock markers in the code trees, and bad portedTo entries. */
export function mockProblems(files: readonly string[], read: Reader, record: PortRecord): string[] {
  const out: string[] = [];
  if (!record || !Array.isArray(record.files) || record.files.length === 0) return [`no port record: ${RECORD} is missing or empty (the lock fails closed)`];
  const tracked = new Set(files);
  for (const p of files) if (BARRED_PATHS.some((re) => re.test(p))) out.push(`${p}: a mock file name`);
  const sizes = new Map<number, string[]>();
  for (const f of record.files) sizes.set(f.bytes, [...(sizes.get(f.bytes) ?? []), f.sha256]);
  for (const p of files) {
    const want = sizes.get(read.size(p));
    if (want && want.includes(createHash('sha256').update(read.bytes(p)).digest('hex'))) out.push(`${p}: equal to a pinned mock file`);
  }
  for (const p of files) {
    if (!scanned(p)) continue;
    for (const m of markersIn(read.bytes(p).toString('utf8'))) out.push(`${p}: holds the mock marker ${m}`);
  }
  for (const f of record.files) {
    for (const p of f.portedTo) {
      if (!tracked.has(p)) out.push(`portedTo ${p} (${f.role}): not tracked`);
      else {
        if (!p.startsWith('mobile/src/')) out.push(`portedTo ${p} (${f.role}): not under mobile/src`);
        if (BARRED_PATHS.some((re) => re.test(p))) out.push(`portedTo ${p} (${f.role}): a mock file name`);
        if (!excluded(p)) for (const m of markersIn(read.bytes(p).toString('utf8'))) out.push(`portedTo ${p} (${f.role}): holds the mock marker ${m}`);
      }
    }
  }
  return [...new Set(out)];
}

/** The environment less every GIT_ variable: a commit hook sets GIT_INDEX_FILE (and may set GIT_DIR), which would point a git call in another folder at
 *  this worktree's index; every git call here is run on its own folder alone. */
const gitFreeEnv = (): NodeJS.ProcessEnv => Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_'))) as NodeJS.ProcessEnv;
/** The tracked files of a repo (the lock's real ls-files code). */
export function trackedFiles(cwd: string): string[] {
  return execFileSync('git', ['ls-files', '-z'], { cwd, env: gitFreeEnv(), maxBuffer: 256 * 1024 * 1024 }).toString('utf8').split('\0').filter(Boolean);
}
const readerAt = (cwd: string): Reader => ({
  size: (p) => { try { return fs.statSync(path.join(cwd, p)).size; } catch { return -1; } },
  bytes: (p) => fs.readFileSync(path.join(cwd, p)),
});
const recordAt = (cwd: string): PortRecord => { try { return JSON.parse(fs.readFileSync(path.join(cwd, RECORD), 'utf8')) as PortRecord; } catch { return null; } };

const temps: string[] = [];
afterAll(() => { for (const d of temps) fs.rmSync(d, { recursive: true, force: true }); });
/** A temporary git repo holding the given files, all added (the mcbylaws-gate.logic.test.ts pattern: no global config, no hooks, no inherited GIT_ variables). */
function tempRepo(files: Record<string, string | Buffer>): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fe48-lock-'));
  temps.push(dir);
  const g = (args: string[]) => {
    const r = spawnSync('git', ['-c', 'core.hooksPath=/dev/null', '-c', 'init.defaultBranch=main', ...args], {
      cwd: dir, encoding: 'utf8', env: { ...gitFreeEnv(), GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1', GIT_CEILING_DIRECTORIES: path.dirname(dir) },
    });
    if (r.status !== 0) throw new Error(`git ${args.join(' ')}: ${r.stderr}`);
  };
  g(['init', '-q']);
  for (const [p, body] of Object.entries(files)) { fs.mkdirSync(path.dirname(path.join(dir, p)), { recursive: true }); fs.writeFileSync(path.join(dir, p), body); }
  g(['add', '-A']);
  return dir;
}

describe('FE-48: scratch mocks are not in the repo (T4, task-562 C4)', () => {
  const realRecord = recordAt(ROOT);
  const sectionsPath = 'mobile/src/lib/buildSections.ts';
  const sectionsText = fs.readFileSync(path.join(ROOT, sectionsPath), 'utf8');
  /** A small record naming the sections file only, for the temp repos. */
  const tinyRecord = (portedTo: string[], extra: RecordFile[] = []): string =>
    JSON.stringify({ files: [{ role: 'sections', bytes: 16487, sha256: 'ab'.repeat(32), portedTo }, ...extra] });

  it('green: the real tree, with the pre-built sections tracked and named in the port record, has no problem', () => {
    const files = trackedFiles(ROOT);
    expect(files).toContain(sectionsPath);
    expect(realRecord?.files.some((f) => f.portedTo.includes(sectionsPath))).toBe(true);
    expect(mockProblems(files, readerAt(ROOT), realRecord)).toEqual([]);
  });

  it('green: a marker inside the excluded records folder is not a problem', () => {
    const dir = tempRepo({ [RECORD]: tinyRecord([sectionsPath]), [sectionsPath]: sectionsText, 'scripts/analysis/bylaw-validation/coa-expected/prereg-X.json': `{"q":"${BARRED_MARKERS[0]}"}` });
    expect(mockProblems(trackedFiles(dir), readerAt(dir), recordAt(dir))).toEqual([]);
  });

  it('(a) a mock page file under mobile/src/lib in a temporary repo, listed by the real ls-files code, is red', () => {
    const dir = tempRepo({ [RECORD]: tinyRecord([sectionsPath]), [sectionsPath]: sectionsText, 'mobile/src/lib/v29-engine.js': 'var x = 1;\n' });
    expect(mockProblems(trackedFiles(dir), readerAt(dir), recordAt(dir))).toEqual(['mobile/src/lib/v29-engine.js: a mock file name']);
  });

  it('(b) the same file also listed in portedTo is still red (portedTo never exempts)', () => {
    const planted = 'mobile/src/lib/v29-engine.js';
    const dir = tempRepo({ [RECORD]: tinyRecord([sectionsPath, planted]), [sectionsPath]: sectionsText, [planted]: 'var x = 1;\n' });
    expect(mockProblems(trackedFiles(dir), readerAt(dir), recordAt(dir))).toEqual([`${planted}: a mock file name`, `portedTo ${planted} (sections): a mock file name`]);
  });

  it('(c) a marker in a copy of the buildSections.ts text is red, in the code tree and as portedTo', () => {
    const m = BARRED_MARKERS[2]!;
    const dir = tempRepo({ [RECORD]: tinyRecord([sectionsPath]), [sectionsPath]: `${sectionsText}\n// ${m}\n` });
    expect(mockProblems(trackedFiles(dir), readerAt(dir), recordAt(dir))).toEqual([`${sectionsPath}: holds the mock marker ${m}`, `portedTo ${sectionsPath} (sections): holds the mock marker ${m}`]);
  });

  it('(d) a trial data file name anywhere in the tree is red', () => {
    const dir = tempRepo({ [RECORD]: tinyRecord([sectionsPath]), [sectionsPath]: sectionsText, 'docs/notes/trial-a-city.json': '{}' });
    expect(mockProblems(trackedFiles(dir), readerAt(dir), recordAt(dir))).toEqual(['docs/notes/trial-a-city.json: a mock file name']);
  });

  it('(e) a file whose bytes hash to a recorded sha256 is red, whatever its name and folder', () => {
    const body = Buffer.from('a planted copy of a mock file\n');
    const sha = createHash('sha256').update(body).digest('hex');
    const dir = tempRepo({ [RECORD]: tinyRecord([sectionsPath], [{ role: 'engine', bytes: body.length, sha256: sha, portedTo: [] }]), [sectionsPath]: sectionsText, 'docs/any/name.txt': body });
    expect(mockProblems(trackedFiles(dir), readerAt(dir), recordAt(dir))).toEqual(['docs/any/name.txt: equal to a pinned mock file']);
  });

  it('(f) a missing record fails closed', () => {
    const dir = tempRepo({ [sectionsPath]: sectionsText });
    expect(mockProblems(trackedFiles(dir), readerAt(dir), recordAt(dir))).toEqual([`no port record: ${RECORD} is missing or empty (the lock fails closed)`]);
  });

  it('portedTo: an untracked path and a path outside mobile/src are red', () => {
    const dir = tempRepo({ [RECORD]: tinyRecord([sectionsPath, 'mobile/src/lib/absent.ts', 'docs/a.md']), [sectionsPath]: sectionsText, 'docs/a.md': 'x\n' });
    expect(mockProblems(trackedFiles(dir), readerAt(dir), recordAt(dir))).toEqual(['portedTo mobile/src/lib/absent.ts (sections): not tracked', 'portedTo docs/a.md (sections): not under mobile/src']);
  });
});
