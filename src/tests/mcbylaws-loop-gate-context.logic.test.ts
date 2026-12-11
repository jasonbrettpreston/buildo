// SPEC LINK: docs/specs/01-pipeline/69a_mcbylaw_register.md PR-68 (one gate command: the ctx it decides on is collected from git, never invented)
// SPEC LINK: ~/Buildo-scratch/mcbylaws/MB-68/plan.md sections 2, 3, 6, 7, 8 (revisions, policy and classes, register, records, prereg, the bound set, regression and floors, the run)
//
// B7b covers buildContext: the facts evaluateGate reads, collected from a real (throw-away) repository. Every fact is read at the round's
// revision (`':index'` for commit, `HEAD` for push/ci) and the base copy decides the base side. computeRun and the register reader are
// injected so no scorer is spawned; the git readers are the REAL ones of loop-gate.mjs, taken through deps.git.
// Red first: this file is written before scripts/analysis/mcbylaws-loop/loop-gate-context.mjs exists.
import { afterAll, afterEach, describe, expect, it } from 'vitest';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { hooksPathVerdict, readRealHooksPath } from './hooks-path-guard.global';

const ROOT = path.resolve(__dirname, '../..');
const CONTEXT_MOD = path.join(ROOT, 'scripts/analysis/mcbylaws-loop/loop-gate-context.mjs');
const GATE_MOD = path.join(ROOT, 'scripts/analysis/mcbylaws-loop/loop-gate.mjs');
const EVAL_MOD = path.join(ROOT, 'scripts/analysis/mcbylaws-loop/loop-gate-eval.mjs');
const RECORD_MOD = path.join(ROOT, 'scripts/analysis/mcbylaws-loop/loop-record.mjs');
const ORACLE_MOD = path.join(ROOT, 'scripts/analysis/mcbylaws-loop/loop-oracle.mjs');

// ---- types (exactOptionalPropertyTypes / noUncheckedIndexedAccess: optionals are `| undefined`, index access goes through nx) ----

type Classify = (p: string) => string | null;
type NameStatusRow = { s: string; p: string };
type RecCase = { id: string; status: string; got_sha: string };
type AcceptedFinding = { case: string; finding_id: string; reason: string };
type LoopRec = {
  schema: string;
  increment: string;
  round: number;
  decision: string;
  reason: string;
  accepted_findings: AcceptedFinding[];
  cases: RecCase[];
  inputs: { [p: string]: string };
  binding: { sha256: string };
};
type Latest = { path: string; rec: LoopRec } | null;
type RunCase = { id: string; status: string; got_sha: string; group?: string | undefined };
type Canary = { id: string | null; observed: string };
type Run = {
  cases: RunCase[];
  skipped: number;
  canary: Canary;
  report: { violations: string[]; owed: { line: string; measured: number; floor: number }[] };
  counts: { [line: string]: number };
  baseRows: { group: string; id: string; status: string; clause: string }[] | null;
  curRows: { group: string; id: string; status: string; clause: string }[];
  regenMismatch: string[];
  groups: { id: string; introduced_in: string }[];
  floorsOk: boolean;
};
type Prereg = {
  schema: string;
  task: string;
  round: number;
  $comment: string;
  plan_ref: string;
  increment: string;
  group?: string | undefined;
  expected_moves: { clause: string; from: string; to: string }[];
  expected_totals: { [k: string]: number };
  rows_touched?: { id: string; increment: string | null }[] | undefined;
};
type PreregHistory = {
  preregCommits: { sha: string; files: string[] }[];
  roundCommit: { sha: string } | null;
  isStrictAncestor: (a: string, b: string) => boolean;
  preregFile: string;
};
type Floors = { percentBase: unknown; percentCur: unknown; countBase: unknown; countCur: unknown };
type Ctx = {
  mode: string;
  nameStatus: NameStatusRow[];
  commits: NameStatusRow[][];
  classify: Classify;
  incrementIds: string[];
  rulings: Map<string, string>;
  cardExists: (id: string) => boolean;
  latest: Latest;
  newRecords: { path: string; rec: LoopRec }[];
  unparsable: string[];
  firstRoundOfIncrement: boolean;
  greenHistory: string[];
  prereg: Prereg | null;
  preregFile: string | null;
  preregHistory: PreregHistory | null;
  treeBlobs: { [p: string]: string };
  changedBound: string[];
  regression: { base: { groups: { id: string; introduced_in: string; ids: string[] }[] } | null; cur: { groups: { id: string; introduced_in: string; ids: string[] }[] } | null };
  floors: Floors;
  baselineOwed: { [line: string]: number };
  prevCases: { [id: string]: { status: string; got_sha: string } };
  newCases: { id: string; introduced_in: string }[];
  rowsTouched: { id: string; increment: string | null }[];
  run: Run | null;
  preregJoin?: { task: string | null; source: string | null; violations: string[] } | undefined;
};
type Verdict = { violations: string[]; notes: string[] };
type Parsed = { mode: string; root: string; base: string; target: string };
type GitDeps = {
  git: (root: string, args: string[]) => string;
  stagedNameStatus: (root: string) => NameStatusRow[];
  rangeNameStatus: (root: string, base: string, tip: string) => NameStatusRow[];
  perCommitNameStatus: (root: string, base: string, tip: string) => NameStatusRow[][];
  mergeBase: (root: string, targetRef: string) => string;
  blobIdsAt: (root: string, rev: string, paths: string[]) => { [p: string]: string };
  readAt: (root: string, rev: string, filePath: string) => string | null;
};
type Deps = {
  git?: GitDeps;
  computeRun?: (args: { root: string; regression: unknown; mode: string; registerText: string }) => Run | null;
  readRegisterText?: (root: string) => string;
};
type BuildContext = (parsed: Parsed, deps?: Deps) => Promise<Ctx>;
type ContextModule = { buildContext: BuildContext };

// Non-null for `noUncheckedIndexedAccess` index access.
const nx = <T>(v: T | undefined): T => v as T;
const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;

const loadContext = async (): Promise<ContextModule> =>
  (await import(/* @vite-ignore */ CONTEXT_MOD)) as unknown as ContextModule;

let GitMod: GitDeps | null = null;
async function loadGit(): Promise<GitDeps> {
  if (!GitMod) {
    const mod = (await import(/* @vite-ignore */ GATE_MOD)) as unknown as GitDeps;
    GitMod = {
      git: mod.git,
      stagedNameStatus: mod.stagedNameStatus,
      rangeNameStatus: mod.rangeNameStatus,
      perCommitNameStatus: mod.perCommitNameStatus,
      mergeBase: mod.mergeBase,
      blobIdsAt: mod.blobIdsAt,
      readAt: mod.readAt,
    };
  }
  return GitMod;
}

// bindRecord is the one place that computes binding.sha256; loaded once at module scope so the fixtures stay synchronous.
const RECORD_HELPERS = (await import(/* @vite-ignore */ RECORD_MOD)) as unknown as {
  bindRecord: (rec: unknown) => unknown;
};

// makeClassifier is the one classifier the BOUND set is measured with: the module's own, never a fixture stand-in.
const ORACLE = (await import(/* @vite-ignore */ pathToFileURL(ORACLE_MOD).href)) as unknown as { makeClassifier?: unknown };
if (typeof ORACLE.makeClassifier !== 'function') throw new Error('loop-oracle.mjs must export makeClassifier');
const classifyBound: Classify = (ORACLE.makeClassifier as () => Classify)();

function bind(rec: Omit<LoopRec, 'binding'>): LoopRec {
  return RECORD_HELPERS.bindRecord(rec) as LoopRec;
}

/** The index blob id of a file the fixture has staged (treeBlobs carries REAL blob ids, never a made-up digest). */
function indexBlob(dir: string, rel: string): string {
  return gitQ(dir, ['ls-files', '-s', '--', rel]).split('\t')[0]?.split(' ')[1] as string;
}

async function evaluateGateOf(): Promise<(ctx: Ctx) => Verdict> {
  const mod = (await import(/* @vite-ignore */ EVAL_MOD)) as unknown as { evaluateGate: (ctx: Ctx) => Verdict };
  return mod.evaluateGate;
}

// ---- git plumbing (GIT_* scrubbed: inside a hook they would point `git -C <tmp>` at the CALLING repo) ----

const cleanEnv = (): NodeJS.ProcessEnv => {
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_'))) as NodeJS.ProcessEnv;
  // The repository lints/serves CRLF (file mode is a per-file stat compared with the index), so the temp repo must not normalise:
  // writeFile writes LF, but the readers here (git show) must answer the bytes they were given on every host setting.
  env.GIT_CONFIG_COUNT = '1';
  env.GIT_CONFIG_KEY_0 = 'core.autocrlf';
  env.GIT_CONFIG_VALUE_0 = 'false';
  return env;
};
const gitQ = (dir: string, args: string[]): string =>
  execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8', env: cleanEnv(), stdio: ['ignore', 'pipe', 'pipe'] }).trim();

const tempDirs: string[] = [];
function makeRepo(): string {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'mb68-ctx-')));
  tempDirs.push(dir);
  execFileSync('git', ['init', '-q', dir], { env: cleanEnv() });
  // F1 (MB-79 (h); ba05d889 class): the git dir is checked to be this temp dir's own BEFORE any config write, and config is written only by --file.
  const gitDir = fs.realpathSync(gitQ(dir, ['rev-parse', '--absolute-git-dir']));
  if (gitDir !== path.join(dir, '.git')) throw new Error(`temp repository does not resolve to ${dir}`);
  const own = path.join(dir, '.git', 'config');
  gitQ(dir, ['config', '--file', own, 'user.email', 'ctx@example.invalid']);
  gitQ(dir, ['config', '--file', own, 'user.name', 'ctx']);
  return dir;
}

function writeFile(dir: string, rel: string, content: unknown): void {
  const file = path.join(dir, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, typeof content === 'string' ? content : `${JSON.stringify(content, null, 2)}\n`);
}

function commitAll(dir: string, message: string): string {
  gitQ(dir, ['add', '-A']);
  gitQ(dir, ['commit', '-q', '--no-verify', '-m', message]);
  return gitQ(dir, ['rev-parse', 'HEAD']);
}

/** The index only (commit mode reads `:index`, so the round must be STAGED, not merely written). */
function stageAll(dir: string): void {
  gitQ(dir, ['add', '-A']);
}

afterEach(() => {
  while (tempDirs.length) {
    const d = tempDirs.pop();
    if (d && fs.existsSync(d)) fs.rmSync(d, { recursive: true, force: true });
  }
});
afterAll(() => {
  while (tempDirs.length) {
    const d = tempDirs.pop();
    if (d && fs.existsSync(d)) fs.rmSync(d, { recursive: true, force: true });
  }
});

// ---- the tiny fake tree ----------------------------------------------------------------------------------------------------------

const INCREMENT_IDS = ['1', '2', '3', '4', '5', '6', '6b', '7', '8', '9', '10'];
const CATALOGUE = 'scripts/seeds/bylaw/layer3-catalogue.json';
const CATALOGUE_NEXT = 'scripts/seeds/bylaw/layer3-catalogue-next.json';
const SET_REL = 'mcbylaws/loop/regression-set.json';
const IDS_REL = 'mcbylaws/loop/data/ids-g-a.json';
const COUNT_FLOORS = 'mcbylaws/loop/floors-count.json';
const INCREMENTS_REL = 'scripts/analysis/mcbylaws-loop/data/increments.json';
const PROTECTED_REL = 'mcbylaws/protected-paths.json';
const REGISTER_REL = 'docs/specs/01-pipeline/69a_mcbylaw_register.md';
const POLICY_69_REL = 'docs/specs/01-pipeline/69_mcbylaw_policy.md';
const RECORD_1 = 'docs/reports/loop-records/1/round-01.json';
const RECORD_2_1 = 'docs/reports/loop-records/2/round-01.json';
const RECORD_2_2 = 'docs/reports/loop-records/2/round-02.json';
const RECORD_3_1 = 'docs/reports/loop-records/3/round-01.json';
// R-MA (amends R-KV; MB-79 h): the prereg is found by its task's name prereg-<task>-<k>.json, newest k with the record's increment;
// O6 still holds: no task number is fixed in the gate (the J tests below use MB-78, MB-79 and MB-18).
const PREREG_REL = 'scripts/analysis/bylaw-validation/coa-expected/prereg-MB-99-1.json';
const PASS_CASE = 'c-pass';
const ACCEPTED_CASE = 'c-acc';

const PROMOTE_110 = [{ clause: '10.20.30.110', from: 'ABSENT', to: 'MATCH' }];
const PROMOTE_110_113 = [
  { clause: '10.20.30.110', from: 'ABSENT', to: 'MATCH' },
  { clause: '10.20.30.113', from: 'ABSENT', to: 'MATCH' },
];

const sha = (n: number): string => String(n).padStart(64, '0');
// The register reaches buildContext only through the `readRegisterText` seam (every test injects it): a fixture-invented ruling
// here would be a fact the repository does not hold. The default reader's own git-at-`rev` path is tested separately below.
const REGISTER_TEXT = '';

function idsSha(ids: string[]): string {
  return crypto.createHash('sha256').update(JSON.stringify(ids)).digest('hex');
}

const ROUND_IDS_A = [PASS_CASE];
// c-acc is introduced by the round, in the NEW increment-2 group ONLY (a case added to g-a would be regression_case_wrong_increment).
const ROUND_IDS_B = [ACCEPTED_CASE];
const IDS_B_REL = 'mcbylaws/loop/data/ids-g-b.json';

function groupOf(ids: string[], over: { [k: string]: unknown } = {}): { [k: string]: unknown } {
  return {
    id: 'g-a',
    introduced_in: 'baseline',
    kind: 'coa',
    producer: { kind: 'coa-scorecard', floors: 'mcbylaws/loop/floors-percent.json' },
    fast: true,
    ids_sha256: idsSha(ids),
    ...over,
  };
}

// A group of the set: the on-disk shape (loadRegression reads each group's ids from `mcbylaws/loop/data/ids-<g.id>.json`, so the ids
// file must exist at the revision the set is read at). Fixed-width literal above, so the round's copy can be retext by c-acc's group.
function idsRef(id: string, ids: string[], introducedIn = 'baseline'): { [k: string]: unknown } {
  return { id, introduced_in: introducedIn, kind: 'coa', ids_file: `mcbylaws/loop/data/ids-${id}.json`, ids_sha256: idsSha(ids) };
}

function regressionSet(groups: { [k: string]: unknown }[], over: { [k: string]: unknown } = {}): unknown {
  return { groups, pending: [], removals: [], ...over };
}

/** The BASE regression set: the base case in g-a (introduced_in baseline), unchanged by every round of increment 2. */
const baseRegressionSet = (): unknown => regressionSet([idsRef('g-a', [PASS_CASE])]);

/**
 * The round's regression set. g-a is UNCHANGED from the base (it is not introduced_in this record's increment, so a case added to it
 * would be regression_case_wrong_increment): the case this round adds lands in a NEW group `g-b` introduced_in '2'.
 */
const roundRegressionSet = (increment: string, over: { [k: string]: unknown } = {}): unknown =>
  regressionSet([idsRef('g-a', [PASS_CASE], 'baseline'), idsRef('g-b', [ACCEPTED_CASE], increment)], over);

function recordPayload(over: { [k: string]: unknown } = {}): Omit<LoopRec, 'binding'> {
  return {
    schema: 'loop-record-v1',
    increment: '2',
    round: 1,
    decision: 'accept',
    reason: 'every in-scope case is green and no floor line moved down this round',
    accepted_findings: [],
    cases: [
      { id: PASS_CASE, status: 'pass', got_sha: sha(11) },
      { id: ACCEPTED_CASE, status: 'pass', got_sha: sha(12) },
    ],
    inputs: {
      [CATALOGUE]: sha(21),
      [SET_REL]: sha(22),
      [IDS_REL]: sha(23),
      [COUNT_FLOORS]: sha(24),
      'mcbylaws/loop/floors-percent.json': sha(25),
    },
    ...(over as Partial<Omit<LoopRec, 'binding'>>),
  };
}

function preregPayload(over: { [k: string]: unknown } = {}): Prereg {
  const round = typeof over.round === 'number' ? over.round : 1;
  return {
    schema: 'coa-round-prereg-v1',
    task: 'MB-99',
    round,
    $comment: 'pre-registered before the round',
    plan_ref: `MB-68 increment 2 round ${round}`,
    increment: '2',
    // O68-04: the totals below are the g-a totals of the run's rows (prereg totals are compared per group only).
    group: 'g-a',
    expected_moves: [],
    expected_totals: { MATCH: 2 },
    // The row the round promotes (loop-increment's checkOneIncrement reads prereg.rows_touched).
    rows_touched: [{ id: '10.20.30.110', increment: '2' }],
    ...(over as Partial<Prereg>),
  } as Prereg;
}

/** The prereg of a loop round: the file name carries the task and k, so the newest k with the record's increment is this exact path. */
function nextPreregRel(round: number): string {
  return `scripts/analysis/bylaw-validation/coa-expected/prereg-MB-99-${round}.json`;
}

const percentFloors = (): unknown => ({ overall: { accuracy: 90, answered: 80 }, articles: {}, pooled: null, rulings: [] });const countFloors = (): unknown => ({ schema: 'loop-floors-v1', lines: { 'g-a cases': 2 }, rulings: [] });

/** The base tree: increments, the base policy, the group, increment 1 accepted and green. */
function seedBase(dir: string): void {
  writeFile(dir, INCREMENTS_REL, { ids: INCREMENT_IDS });
  writeFile(dir, PROTECTED_REL, { layer23: ['scripts/seeds/bylaw/**'] });
  writeFile(dir, CATALOGUE, { rows: [] });
  writeFile(dir, SET_REL, baseRegressionSet());
  writeFile(dir, IDS_REL, [PASS_CASE]);
  writeFile(dir, 'mcbylaws/loop/floors-percent.json', percentFloors());
  writeFile(dir, COUNT_FLOORS, countFloors());
  writeFile(dir, RECORD_1, bind(recordPayload({ increment: '1', round: 1 })));
  writeFile(dir, REGISTER_REL, '# register\n');
  writeFile(dir, POLICY_69_REL, '# policy\n');
}

/** The record's inputs, bound to the REAL blob ids of the tree it is committed beside (built after the files are written). */
function inputsOf(dir: string, paths: string[]): { [p: string]: string } {
  const out: { [p: string]: string } = {};
  for (const rel of paths) out[rel] = indexBlob(dir, rel);
  return out;
}

const BOUND_PATHS = [CATALOGUE, SET_REL, IDS_REL, COUNT_FLOORS, 'mcbylaws/loop/floors-percent.json'];

/**
 * The round's record, bound to the tree as it stands. `extra` names paths the base inputs do not cover (the new catalogue, the new
 * group's ids file, the prereg), so the caller writes and stages them first: every input is a REAL index blob.
 * `boundRange` is the base commit of a LANDED round: the record is bound once more to EVERY bound path of `boundRange..HEAD`, read
 * from git while the record is still untracked (the caller must not have run `commitAll`, which would land it first).
 */
/**
 * The BOUND blobs of a range, read from git itself: for every path `git diff --name-only <base> HEAD` reports that the oracle's
 * makeClassifier answers non-null for and that is not a record (a record cannot bind its own blob), the blob id at HEAD.
 * Synchronous (the fixtures are synchronous): makeClassifier over the repo is loaded once at module scope as `classifyBound`.
 */
function boundInRange(dir: string, base: string): { [path: string]: string } {
  const out: { [path: string]: string } = {};
  const paths = gitQ(dir, ['diff', '--name-only', base, 'HEAD'])
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
    .filter((p) => !RECORD_RE.test(p))
    .filter((p) => classifyBound(p) !== null);
  for (const p of paths) out[p] = gitQ(dir, ['rev-parse', `HEAD:${p}`]);
  return out;
}

function roundRecord(dir: string, recOver: { [k: string]: unknown } = {}, extra: string[] = [], boundRange?: string | undefined): LoopRec {
  const round = typeof recOver.round === 'number' ? recOver.round : 1;
  const inputs = inputsOf(dir, [...BOUND_PATHS, ...extra]);
  const rec = bind(recordPayload({ round, inputs, ...recOver }));
  if (boundRange === undefined) return rec;
  const blobs = boundInRange(dir, boundRange);
  return bind(recordPayload({ round, inputs: { ...inputs, ...blobs }, ...recOver }));
}

/** Make a message unique per binding and commit the tree, so the record is not landed by an earlier `git add -A`. */
function commitBound(dir: string, message: string): string {
  return commitAll(dir, `${message} (${String(Date.now())}${Math.random().toString(16).slice(2, 8)})`);
}

const RECORD_RE = /^docs\/reports\/loop-records\/.+\/round-\d+\.json$/;

/** The oracle's makeClassifier over the repo (never the fixture's own policy): the one classifier the bound set is measured with. */
async function classifier(): Promise<Classify> {
  const oracle = (await import(/* @vite-ignore */ pathToFileURL(path.join(ROOT, 'scripts/analysis/mcbylaws-loop/loop-oracle.mjs')).href)) as unknown as {
    makeClassifier?: unknown;
  };
  if (typeof oracle.makeClassifier !== 'function') throw new Error('loop-oracle.mjs must export makeClassifier');
  return (oracle.makeClassifier as () => Classify)();
}

/**
 * The BOUND paths a range changes, from git itself: every path of `git diff <range> <base> --name-only` the oracle's makeClassifier
 * answers non-null for, except records (a record cannot bind its own blob). `range` is 'HEAD' for a landed range or ''/':index'
 * for the index (`git diff` with no committed side).
 */
async function boundPathsInRange(dir: string, base: string, range = 'HEAD'): Promise<string[]> {
  const classify = await classifier();
  const args = range ? ['diff', '--name-only', base, range] : ['diff', '--cached', '--name-only', base];
  return gitQ(dir, args)
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
    .filter((p) => !RECORD_RE.test(p))
    .filter((p) => classify(p) !== null);
}

/** The same set as a {path: blob id} map, read from the range itself (or the index). */
function boundBlobsInRange(dir: string, base: string, range = 'HEAD'): { [p: string]: string } {
  void range;
  const out: { [p: string]: string } = {};
  // boundPathsInRange is async (it loads the oracle): the sync callers get their paths from the awaited helper's result instead.
  return out;
}


/**
 * The round's non-record files: a new bound catalogue, a NEW increment-2 group carrying the new case (and its ids file), the set
 * re-read, and the prereg. g-a and its ids are NOT touched. (G68-01 checkOneIncrement: a case added this round must be
 * introduced_in THIS increment, so c-acc goes to g-b only.)
 */
function writeRoundFiles(dir: string, increment = '2'): void {
  writeFile(dir, CATALOGUE_NEXT, { rows: [1] });
  writeFile(dir, SET_REL, roundRegressionSet(increment));
  writeFile(dir, IDS_B_REL, ROUND_IDS_B);
  writeFile(dir, PREREG_REL, preregPayload());
}
/** The round's new files in the index: the record's inputs bound to REAL index blob ids (written only after every input exists). */
function stageRound(dir: string, recOver: { [k: string]: unknown } = {}, extra: string[] = [CATALOGUE_NEXT, PREREG_REL, IDS_B_REL]): void {
  writeRoundFiles(dir);
  // The record binds the NEW catalogue and the NEW group's ids file too: stage everything it names before reading the index blobs.
  stageAll(dir);
  writeFile(dir, RECORD_2_1, roundRecord(dir, recOver, extra));
}

/** stageRound for the tests that do not carry the run's g-b group: the round adds no case, so it adds no group either. */
function stageRound1(dir: string, recOver: { [k: string]: unknown } = {}): void {
  // O6 (MB-67 rule): the round's prereg is committed BEFORE the round, in HEAD; the round itself is only staged.
  writeFile(dir, PREREG_REL, preregPayload());
  commitBound(dir, 'prereg');
  writeRoundFiles(dir);
  // writeRoundFiles writes the prereg too: it is already in HEAD, so it must not show up as a staged change of the round.
  writeFile(dir, PREREG_REL, preregPayload());
  writeFile(dir, SET_REL, baseRegressionSet());
  // The base set names only g-a, so the round writes no g-b ids file at all.
  fs.rmSync(path.join(dir, IDS_B_REL), { force: true });
  stageAll(dir);
  writeFile(dir, RECORD_2_1, roundRecord(dir, recOver, [CATALOGUE_NEXT, IDS_B_REL]));
}

/**
 * A push peer: the honest round is LANDED (two commits behind it: the prereg alone, then the round), tip amended with `recOver`.
 * The inputs are computed from `git diff --name-only base HEAD` with the record OUT of the set first, so the record binds EVERY
 * bound path of the range (the new catalogue and the new group's ids file too) and never its own blob.
 */
async function seedLandedRound(dir: string, recOver: { [k: string]: unknown } = {}): Promise<string> {
  seedBase(dir);
  const base = commitBound(dir, 'base');
  writeFile(dir, PREREG_REL, preregPayload());
  commitBound(dir, 'prereg');
  // Every non-record file of the round first (nothing committed yet), committed so `base..HEAD` IS the round, then the bound record
  // (its inputs come from `git diff --name-only base HEAD`, the record is not in that set), amended onto the round commit.
  writeFile(dir, CATALOGUE_NEXT, { rows: [1] });
  writeFile(dir, SET_REL, roundRegressionSet('2'));
  writeFile(dir, IDS_B_REL, ROUND_IDS_B);
  commitBound(dir, 'round files');
  writeFile(dir, RECORD_2_1, roundRecord(dir, recOver, [], base));
  gitQ(dir, ['add', '-A']);
  gitQ(dir, ['commit', '-q', '--no-verify', '--amend', '-m', 'round\n\nMcBylaws-Task: MB-99']);
  return base;
}

/** computeRun stand-in: a green run whose cases match the honest record and whose MATCH totals are the prereg's, no scanner spawned. */
const fakeRun = (): Run => ({
  cases: [
    { id: PASS_CASE, status: 'pass', got_sha: sha(11), group: 'g-a' },
    { id: ACCEPTED_CASE, status: 'pass', got_sha: sha(12), group: 'g-a' },
    { id: ACCEPTED_CASE, status: 'pass', got_sha: sha(12), group: 'g-b' },
  ],
  skipped: 0,
  canary: { id: 'g-a|1', observed: 'fail' },
  report: { violations: [], owed: [] },
  counts: { 'g-a cases': 2 },
  // O68-04: baseRows equal curRows, so moves ARE checked and there are none; the prereg registers the g-a totals of curRows
  // (expected_totals { MATCH: 2 }), the group its rows are in.
  baseRows: [
    { group: 'g-a', id: 'g-a|1', status: 'MATCH', clause: '10.20.30.110' },
    { group: 'g-a', id: 'g-a|2', status: 'MATCH', clause: '10.20.30.113' },
  ],
  curRows: [
    { group: 'g-a', id: 'g-a|1', status: 'MATCH', clause: '10.20.30.110' },
    { group: 'g-a', id: 'g-a|2', status: 'MATCH', clause: '10.20.30.113' },
  ],
  regenMismatch: [],
  groups: [{ id: 'g-a', introduced_in: 'baseline' }, { id: 'g-b', introduced_in: '2' }],
  floorsOk: true,
});

const deps = async (over: { [k: string]: unknown } = {}): Promise<Deps> => ({
  git: await loadGit(),
  computeRun: () => fakeRun(),
  readRegisterText: () => REGISTER_TEXT,
  ...over,
}) as Deps;

/** The deps WITHOUT the register seam: the REAL default reader, which must read the register at the round's revision. */
const defaultDeps = async (): Promise<Deps> => ({
  git: await loadGit(),
  computeRun: () => fakeRun(),
}) as Deps;

const noComputeRun = (): undefined => undefined;

// ---- R-MA: the prereg join by task (MB-79 (h) plan sections 2 and 4.2) ----
const COA = 'scripts/analysis/bylaw-validation/coa-expected';
const pre = (task: string, k: number): string => `${COA}/prereg-${task}-${String(k)}.json`;
const RECORD_1_2 = 'docs/reports/loop-records/1/round-02.json';
type PreregJoin = { task: string | null; source: string | null; violations: string[] };
const joinOf = (ctx: Ctx): PreregJoin | undefined => ctx.preregJoin;
/** R-AN: the committed bytes of a REAL prereg, read from the working tree under ROOT (never by a commit sha, never retyped). */
const realPrereg = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8');
/** A J base: seedBase without its increment-1 record (the J cases stage increment 1's rounds themselves). Returns the base sha. */
function seedJoinBase(dir: string, message = 'base'): string {
  seedBase(dir);
  fs.rmSync(path.join(dir, RECORD_1), { force: true });
  return commitAll(dir, message);
}
/** ONE file committed alone (M-321), with this exact message. */
function commitAlone(dir: string, rel: string, content: unknown, message = `prereg alone: ${rel}`): string {
  writeFile(dir, rel, content);
  gitQ(dir, ['add', '--', rel]);
  gitQ(dir, ['commit', '-q', '--no-verify', '-m', message]);
  return gitQ(dir, ['rev-parse', 'HEAD']);
}
/** An unrelated commit, so HEAD is not the prereg commit. */
const commitUnrelated = (dir: string, name = 'unrelated'): string => commitAlone(dir, `notes/${name}.txt`, `${name}\n`, name);
/** Stage an increment-1 revert record for `round` (1 or 2), bound to the index; nothing else is staged by it. */
function stageInc1Record(dir: string, round = 1): string {
  const rel = round === 1 ? RECORD_1 : RECORD_1_2;
  const rec = bind(recordPayload({ increment: '1', round, decision: 'revert', reason: 'R-MA join fixture: a revert round of increment 1', inputs: inputsOf(dir, BOUND_PATHS) }));
  writeFile(dir, rel, rec);
  gitQ(dir, ['add', '--', rel]);
  return rel;
}
/** The round LANDED as one commit: a new catalogue plus the increment-1 record, with this exact message (trailer or not). */
function landRound(dir: string, message: string): string {
  writeFile(dir, CATALOGUE_NEXT, { rows: [1] });
  gitQ(dir, ['add', '--', CATALOGUE_NEXT]);
  stageInc1Record(dir, 1);
  gitQ(dir, ['commit', '-q', '--no-verify', '-m', message]);
  return gitQ(dir, ['rev-parse', 'HEAD']);
}
const inc1 = (task: string, over: { [k: string]: unknown } = {}): Prereg => preregPayload({ task, increment: '1', ...over });
async function ctxOf(dir: string, mode: string, base = '', over: { [k: string]: unknown } = {}, target = ''): Promise<Ctx> {
  const { buildContext } = await loadContext();
  return buildContext({ mode, root: dir, base, target }, await deps(over));
}

// ---- tests -------------------------------------------------------------------------------------------------------------------------

describe('buildContext: commit mode', () => {
  it('reads the index: nameStatus, commits, the classes of the base policy, the new record and the bound catalogue', async () => {
    const dir = makeRepo();
    seedBase(dir);
    commitAll(dir, 'base');
    stageRound1(dir);
    stageAll(dir);

    const { buildContext } = await loadContext();
    const ctx = await buildContext({ mode: 'commit', root: dir, base: '', target: '' }, await deps());

    const staged = fs.existsSync(path.join(dir, RECORD_2_1));
    expect(staged).toBe(true);
    const paths = ctx.nameStatus.map((r) => `${r.s} ${r.p}`);
    expect(paths).toContain(`A ${CATALOGUE_NEXT}`);
    expect(paths).toContain(`A ${RECORD_2_1}`);
    // stageRound1 rewrites the set with the BASE set again: byte-identical to HEAD, so git does not see it as modified.
    expect(paths).not.toContain(`M ${SET_REL}`);
    // stageRound1 writes the BASE set again and removes the g-b ids file: the round stages no g-b ids file at all.
    expect(paths).not.toContain(`A ${IDS_B_REL}`);
    expect(paths).not.toContain(`D ${IDS_B_REL}`);
    // commit mode reads the one staged list: there is no per-commit range to append
    expect(ctx.commits).toEqual([ctx.nameStatus]);
    expect(ctx.unparsable).toEqual([]);

    expect(ctx.classify(CATALOGUE_NEXT)).toBe('code');
    expect(ctx.classify(SET_REL)).toBe('generated');
    expect(ctx.incrementIds).toEqual(INCREMENT_IDS);

    expect(ctx.latest).not.toBeNull();
    expect(ctx.latest?.path).toBe(RECORD_2_1);
    expect(ctx.latest?.rec.increment).toBe('2');
    expect(ctx.latest?.rec.round).toBe(1);
    expect(ctx.newRecords.map((r) => r.path)).toEqual([RECORD_2_1]);
    expect(ctx.firstRoundOfIncrement).toBe(true);

    expect(ctx.changedBound).toContain(CATALOGUE_NEXT);
    // stageRound1 stages the BASE set and removes the g-b ids file: g-b is never part of this round's bound set.
    expect(ctx.changedBound).not.toContain(IDS_B_REL);
    // g-a and its ids are untouched by the round: nothing bound changed there.
    expect(ctx.changedBound).not.toContain(SET_REL);
    expect(ctx.changedBound).not.toContain(IDS_REL);
    // A record is a GENERATED path, but a record cannot bind its own blob (it is written after the round is bound): it is never bound.
    expect(ctx.classify(RECORD_2_1)).toBe('generated');
    expect(ctx.changedBound).not.toContain(RECORD_2_1);
    // The prereg is committed BEFORE the round (MB-67 rule: HEAD at commit time), so it is never a staged change of the round.
    expect(ctx.changedBound).not.toContain(PREREG_REL);

    // The prereg is read at HEAD (the pre-round tree, where it was committed), never from the staged index.
    expect(ctx.preregFile).toBe(PREREG_REL);
    expect(ctx.prereg?.increment).toBe('2');
    expect(ctx.prereg?.group).toBe('g-a');
    // R-MA: the join is by task (the task comes from HEAD's added prereg at commit, from the trailer at push/ci; newest k with the record's increment); the prereg's `round` is its own (CoA batch) counter, never the loop round.
    expect(ctx.prereg?.round).toBe(1);
    expect(ctx.preregHistory).toBeNull();
    expect(ctx.rowsTouched).toEqual([{ id: '10.20.30.110', increment: '2' }]);
    // stageRound1's round set is the BASE set (g-a only): the round introduces no case and no new group.
    expect(ctx.newCases).toEqual([]);
    expect(ctx.treeBlobs[CATALOGUE_NEXT]).toBe(ctx.latest?.rec.inputs[CATALOGUE_NEXT]);
    expect(ctx.regression.cur?.groups.map((g) => g.id)).toEqual(['g-a']);
    expect(ctx.regression.base?.groups.map((g) => g.id)).toEqual(['g-a']);
    expect(ctx.regression.cur?.groups[0]?.ids).toEqual([PASS_CASE]);
    expect(ctx.regression.base?.groups[0]?.ids).toEqual([PASS_CASE]);
    expect(ctx.baselineOwed).toEqual({});
    // O68-04: the run's own base rows survive (computeRun supplied them), so the prereg's moves can be compared
    expect(ctx.run?.baseRows).toEqual([
      { group: 'g-a', id: 'g-a|1', status: 'MATCH', clause: '10.20.30.110' },
      { group: 'g-a', id: 'g-a|2', status: 'MATCH', clause: '10.20.30.113' },
    ]);
  });

  it('reads the base policy from the base copy, not the staged one', async () => {
    const dir = makeRepo();
    seedBase(dir);
    commitAll(dir, 'base');
    stageRound1(dir);
    writeFile(dir, PROTECTED_REL, { layer23: ['docs/**'] });
    stageAll(dir);

    const { buildContext } = await loadContext();
    const ctx = await buildContext({ mode: 'commit', root: dir, base: '', target: '' }, await deps());
    expect(ctx.classify(CATALOGUE_NEXT)).toBe('code');
    // `docs/reports/loop-records/**` is GEN_GLOBS (loop-oracle.mjs): a record is a GENERATED path, not an unclassified one.
    expect(ctx.classify(RECORD_2_1)).toBe('generated');
    // The staged policy would make docs/** code; the base copy decides, so a doc path stays unclassified.
    expect(ctx.classify('docs/specs/01-pipeline/69a_mcbylaw_register.md')).toBeNull();
  });
});

describe('buildContext: N68-1 the register and the closed increment list are read at the round revision', () => {
  const RULING_LINE = '| **M-999** | x | RULED |';

  /** A repository whose base is a landed, honest round: commit mode then judges the index over HEAD. */
  async function landedRepo(): Promise<string> {
    const dir = makeRepo();
    await seedLandedRound(dir);
    return dir;
  }

  const addRuling = (dir: string): void => {
    writeFile(dir, REGISTER_REL, `# register\n${RULING_LINE}\n`);
  };

  it('an UNSTAGED register edit is NOT seen in commit mode; the same edit STAGED is', async () => {
    const dir = await landedRepo();
    const { buildContext } = await loadContext();

    // The worktree carries the ruling, HEAD and the index do not: commit mode reads `:index`, so it is not a ruling of this round.
    addRuling(dir);
    const unstaged = await buildContext({ mode: 'commit', root: dir, base: '', target: '' }, await defaultDeps());
    expect(unstaged.rulings.get('M-999')).toBeUndefined();

    // Staged, the same line IS at the round's revision: it is a ruling.
    stageAll(dir);
    const staged = await buildContext({ mode: 'commit', root: dir, base: '', target: '' }, await defaultDeps());
    expect(staged.rulings.get('M-999')).toBe('RULED');
    // The base tree's register (69a, then Spec 69) is still the text read: the whole register is the two files joined.
    expect(staged.rulings.size).toBe(1);
  });

  it('push mode reads the register at HEAD: a landed ruling is seen, a merely written one is not', async () => {
    const dir = await landedRepo();
    const base = gitQ(dir, ['rev-parse', 'HEAD^']);
    const { buildContext } = await loadContext();

    const landed = await buildContext({ mode: 'push', root: dir, base, target: '' }, await defaultDeps());
    expect(landed.rulings.get('M-999')).toBeUndefined();

    addRuling(dir);
    stageAll(dir);
    commitAll(dir, 'register ruling');
    const after = await buildContext({ mode: 'push', root: dir, base, target: '' }, await defaultDeps());
    expect(after.rulings.get('M-999')).toBe('RULED');
  });

  it('a missing increments.json at the revision is data_missing: <path>@<rev>', async () => {
    const dir = makeRepo();
    seedBase(dir);
    commitAll(dir, 'base');
    const { buildContext } = await loadContext();

    // Deleted from the worktree only: the index still has it, so commit mode still reads it.
    fs.rmSync(path.join(dir, INCREMENTS_REL), { force: true });
    const ctx = await buildContext({ mode: 'commit', root: dir, base: '', target: '' }, await deps());
    expect(ctx.incrementIds).toEqual(INCREMENT_IDS);

    stageAll(dir);
    await expect(buildContext({ mode: 'commit', root: dir, base: '', target: '' }, await deps()))
      .rejects.toThrow(`data_missing: ${INCREMENTS_REL}@:index`);
  });

  it('a register file missing at the revision is data_missing: <path>@<rev>', async () => {
    const dir = makeRepo();
    seedBase(dir);
    commitAll(dir, 'base');
    fs.rmSync(path.join(dir, POLICY_69_REL), { force: true });
    stageAll(dir);

    const { buildContext } = await loadContext();
    await expect(buildContext({ mode: 'commit', root: dir, base: '', target: '' }, await defaultDeps()))
      .rejects.toThrow(`data_missing: ${POLICY_69_REL}@:index`);
  });
});

describe('buildContext: push and ci mode', () => {
  it('push over two commits: commits per commit, base explicit, preregHistory present', async () => {
    const dir = makeRepo();
    const base = await seedLandedRound(dir);

    const { buildContext } = await loadContext();
    const ctx = await buildContext({ mode: 'push', root: dir, base, target: '' }, await deps());

    expect(ctx.nameStatus.map((p) => p.p)).toEqual(expect.arrayContaining([PREREG_REL, RECORD_2_1, CATALOGUE_NEXT]));
    // O68-22: the per-commit lists (oldest first, no merge to skip here), then the WHOLE range as one extra list at the end.
    expect(ctx.commits.length).toBe(3);
    expect(ctx.commits[0]?.map((r) => r.p)).toEqual([PREREG_REL]);
    expect(ctx.commits[1]?.map((r) => r.p)).toEqual(expect.arrayContaining([RECORD_2_1, CATALOGUE_NEXT]));
    expect(ctx.commits[2]).toEqual(ctx.nameStatus);
    expect(ctx.newRecords.map((r) => r.path)).toEqual([RECORD_2_1]);
    expect(ctx.preregHistory).not.toBeNull();
    expect(ctx.preregHistory?.preregCommits.length).toBe(1);
    expect(ctx.preregHistory?.roundCommit?.sha).toBe(gitQ(dir, ['rev-parse', 'HEAD']));
    expect(ctx.preregHistory?.preregFile).toBe(PREREG_REL);
    // O68-04: a computeRun that supplied base rows keeps them (the ctx no longer forces null)
    expect(ctx.run?.baseRows).toEqual([
      { group: 'g-a', id: 'g-a|1', status: 'MATCH', clause: '10.20.30.110' },
      { group: 'g-a', id: 'g-a|2', status: 'MATCH', clause: '10.20.30.113' },
    ]);
  });

  it('a computeRun without base rows leaves baseRows null (the note says the moves were not checked)', async () => {
    const dir = makeRepo();
    seedBase(dir);
    commitAll(dir, 'base');
    stageRound1(dir);
    stageAll(dir);

    const { buildContext } = await loadContext();
    const noBase = (): Run => ({ ...fakeRun(), baseRows: undefined } as unknown as Run);
    const ctx = await buildContext({ mode: 'commit', root: dir, base: '', target: '' }, await deps({ computeRun: noBase }));
    expect(ctx.run?.baseRows).toBeNull();
  });

  it('ci: computeRun may answer null and the ctx still carries every fact', async () => {
    const dir = makeRepo();
    await seedLandedRound(dir);

    const { buildContext } = await loadContext();
    const ctx = await buildContext({ mode: 'ci', root: dir, base: '', target: '' }, await deps({ computeRun: noComputeRun, readRegisterText: () => '' }));
    expect(ctx.run).toBeNull();
    expect(ctx.latest?.path).toBe(RECORD_2_1);
    expect(ctx.prereg).not.toBeNull();
    // R-MA: the join is by task (the task from HEAD's added prereg at commit, from the trailer at push/ci; newest k with the record's increment), never the prereg's own `round` (the CoA batch counter).
    expect(ctx.preregFile).toBe(PREREG_REL);
    expect(ctx.prereg?.increment).toBe(ctx.latest?.rec.increment);
    expect(ctx.regression.cur).not.toBeNull();
  });

  it('an unresolvable base throws base_not_resolvable; a missing cur regression file throws data_missing', async () => {
    const dir = makeRepo();
    seedBase(dir);
    commitAll(dir, 'base');

    const { buildContext } = await loadContext();
    await expect(buildContext({ mode: 'push', root: dir, base: 'no-such-ref', target: '' }, await deps())).rejects.toThrow(/base_not_resolvable/);

    // No record at HEAD and the group's ids file is missing: the cur regression cannot load.
    fs.rmSync(path.join(dir, IDS_REL));
    commitAll(dir, 'drop ids');
    await expect(buildContext({ mode: 'ci', root: dir, base: '', target: '' }, await deps())).rejects.toThrow(/data_missing/);
  });

  it('derives base from the merge-base of the target when --base is empty', async () => {
    const dir = makeRepo();
    const base = await seedLandedRound(dir);
    // The target must sit BEHIND the round: a branch at HEAD would share HEAD as its merge base (an empty range).
    gitQ(dir, ['branch', 'main', base]);

    const { buildContext } = await loadContext();
    const ctx = await buildContext({ mode: 'push', root: dir, base: '', target: 'main' }, await deps());
    // two per-commit lists, then the whole range (O68-22)
    expect(ctx.commits.length).toBe(3);
    expect(gitQ(dir, ['merge-base', 'HEAD', 'main'])).toBe(base);
  });

  it('N68-2 greenHistory also holds the increments accepted INSIDE the range (never the one under judgement)', async () => {
    const dir = makeRepo();
    seedBase(dir);
    // The base: increment 1 landed and was accepted.
    const c0 = commitBound(dir, 'base: increment 1 accepted');
    // c1: increment 2 round 1 landed and accepted, INSIDE the range (judged by the per-commit hooks at its own commit).
    writeRoundFiles(dir);
    stageAll(dir);
    writeFile(dir, RECORD_2_1, roundRecord(dir));
    const c1 = commitBound(dir, 'increment 2 round 1 accepted');
    // c2 (HEAD): increment 3 round 1, NOT accepted: it is the round under judgement, so it is never its own green history.
    writeFile(dir, nextPreregRel(1), preregPayload({ increment: '3' }));
    stageAll(dir);
    writeFile(dir, RECORD_3_1, roundRecord(dir, { increment: '3', decision: 'revert' }, [], c1));
    commitBound(dir, 'increment 3 round 1');
    expect(gitQ(dir, ['rev-parse', 'HEAD^'])).toBe(c1);

    const { buildContext } = await loadContext();
    const ctx = await buildContext({ mode: 'push', root: dir, base: c0, target: '' }, await deps());
    expect(ctx.latest?.path).toBe(RECORD_3_1);
    expect(ctx.latest?.rec.increment).toBe('3');
    // '1' from the base records, '2' accepted inside the range; '3' is the round under judgement and is excluded.
    expect(ctx.greenHistory).toEqual(['1', '2']);
  });

  it('greenHistory from accepted records at the base, prevCases from the previous round of the increment', async () => {
    const dir = makeRepo();
    seedBase(dir);
    // c0: the base. Increment 1's round 1 landed and was accepted (the green history at every later base).
    const c0 = commitAll(dir, 'base: increment 1 accepted');
    // c1: increment 2 round 1 — every bound file of the round first, then the record bound to their REAL blobs.
    writeRoundFiles(dir);
    stageAll(dir);
    writeFile(dir, RECORD_2_1, roundRecord(dir));
    const c1 = commitAll(dir, 'increment 2 round 1');
    expect(c0).not.toBe(c1);
    // c2 (HEAD): increment 2 round 2 — the round's own prereg (its file name carries the task and k, and its trailer names the task), then the record bound to the range
    // c1..HEAD (records excepted).
    const PREREG_2_REL = nextPreregRel(2);
    writeFile(dir, PREREG_2_REL, preregPayload({ round: 2 }));
    stageAll(dir);
    writeFile(dir, RECORD_2_2, roundRecord(dir, { round: 2 }, [PREREG_2_REL], c1));
    commitAll(dir, 'increment 2 round 2\n\nMcBylaws-Task: MB-99');
    expect(gitQ(dir, ['rev-parse', 'HEAD^'])).toBe(c1);

    const { buildContext } = await loadContext();
    const ctx = await buildContext({ mode: 'push', root: dir, base: c1, target: '' }, await deps());
    expect(ctx.latest?.path).toBe(RECORD_2_2);
    // Round 1 of increment 2 is AT the base c1, so the round under judgement is not the first of its increment.
    expect(ctx.firstRoundOfIncrement).toBe(false);
    // N68-2: the accepted records at the base and at the tip, except the increment under judgement (2, accepted at the base):
    // it is green there, and a round never vouches for itself.
    expect(ctx.greenHistory).toEqual(['1']);
    // The previous round of increment 2 is round 1, and its record is at the base.
    expect(ctx.prevCases).toEqual({ [PASS_CASE]: { status: 'pass', got_sha: sha(11) }, [ACCEPTED_CASE]: { status: 'pass', got_sha: sha(12) } });
  });
});

describe('buildContext -> evaluateGate (end to end)', () => {
  it('the honest round has no violations; an empty reason is accept_without_reason', async () => {
    const { buildContext } = await loadContext();
    const evaluateGate = await evaluateGateOf();

    const honest = makeRepo();
    const base = await seedLandedRound(honest);
    const green = await buildContext({ mode: 'push', root: honest, base, target: '' }, await deps());
    expect(evaluateGate(green).violations).toEqual([]);

    const empty = makeRepo();
    const emptyBase = await seedLandedRound(empty, { reason: '' });
    const red = await buildContext({ mode: 'push', root: empty, base: emptyBase, target: '' }, await deps());
    expect(evaluateGate(red).violations).toContain('accept_without_reason');
  });

  it('O68-06: an honest DELETION of a bound code file is not input_not_bound (the deleted path has no blob to bind)', async () => {
    const { buildContext } = await loadContext();
    const evaluateGate = await evaluateGateOf();

    const dir = makeRepo();
    seedBase(dir);
    const base = commitBound(dir, 'base');
    // The round: a bound CODE file is DELETED, a fresh record lands beside it (a revert: the deletion cannot be accepted yet).
    fs.rmSync(path.join(dir, CATALOGUE), { force: true });
    writeFile(dir, PREREG_REL, preregPayload());
    commitBound(dir, 'prereg');
    const record = bind(
      recordPayload({
        decision: 'revert',
        // the record names the OTHER bound inputs only: the deleted catalogue has no blob at the round's revision
        inputs: { [SET_REL]: indexBlob(dir, SET_REL) },
      }),
    );
    writeFile(dir, RECORD_2_1, record);
    gitQ(dir, ['add', '-A']);
    gitQ(dir, ['commit', '-q', '--no-verify', '-m', 'delete the catalogue']);

    // the deletion IS in the change set (recordMissing sees it), it is just not a bound path
    const push = await buildContext({ mode: 'push', root: dir, base, target: '' }, await deps());
    expect(push.nameStatus.map((r) => `${r.s} ${r.p}`)).toContain(`D ${CATALOGUE}`);
    expect(push.classify(CATALOGUE)).toBe('code');
    expect(push.changedBound).not.toContain(CATALOGUE);
    expect(push.treeBlobs[CATALOGUE]).toBeUndefined();
    // the real evaluateGate over the real ctx: no input_not_bound for the honestly deleted file
    expect(evaluateGate(push).violations).not.toContain(`input_not_bound:${CATALOGUE}`);

    // commit mode reads the index: a staged deletion of the bound file, beside a staged fresh record, is judged the same way
    gitQ(dir, ['reset', '-q', '--hard', base]);
    fs.rmSync(path.join(dir, CATALOGUE), { force: true });
    const stagedRecord = bind(recordPayload({ decision: 'revert', round: 2, inputs: { [SET_REL]: indexBlob(dir, SET_REL) } }));
    writeFile(dir, RECORD_2_2, stagedRecord);
    stageAll(dir);
    const commitCtx = await buildContext({ mode: 'commit', root: dir, base: '', target: '' }, await deps());
    expect(commitCtx.nameStatus.map((r) => `${r.s} ${r.p}`)).toContain(`D ${CATALOGUE}`);
    expect(commitCtx.changedBound).not.toContain(CATALOGUE);
    expect(evaluateGate(commitCtx).violations).not.toContain(`input_not_bound:${CATALOGUE}`);
  });
});

// ---- R-MA (amends R-KV): the loop gate joins the landing task's newest prereg of the record's increment -----------------------

describe('R-MA (amends R-KV): the loop gate joins the landing task\'s newest prereg of the record\'s increment', () => {
  it('J1: the MB-78 real case — the task comes from HEAD\'s added prereg, the newest k with the record\'s increment wins', async () => {
    const dir = makeRepo();
    seedJoinBase(dir);
    // The REAL committed bytes of MB-78's two preregs (R-AN): never retyped here.
    expect((JSON.parse(realPrereg(pre('MB-78', 1))) as { increment?: unknown }).increment).toBeUndefined();
    expect((JSON.parse(realPrereg(pre('MB-78', 2))) as { increment?: unknown }).increment).toBe('1');
    commitAlone(dir, pre('MB-78', 1), realPrereg(pre('MB-78', 1)));
    commitAlone(dir, pre('MB-78', 2), realPrereg(pre('MB-78', 2)));
    stageInc1Record(dir, 1);

    const ctx = await ctxOf(dir, 'commit');
    expect(ctx.preregFile).toBe(pre('MB-78', 2));
    expect(ctx.prereg?.increment).toBe('1');
    expect(joinOf(ctx)).toEqual({ task: 'MB-78', source: 'head-prereg', violations: [] });
  });

  it('E1: the MB-78 real case raises no prereg_missing and no increment disagreement', async () => {
    const dir = makeRepo();
    seedJoinBase(dir);
    commitAlone(dir, pre('MB-78', 1), realPrereg(pre('MB-78', 1)));
    commitAlone(dir, pre('MB-78', 2), realPrereg(pre('MB-78', 2)));
    stageInc1Record(dir, 1);

    const ctx = await ctxOf(dir, 'commit');
    const evaluateGate = await evaluateGateOf();
    const v = evaluateGate(ctx).violations;
    expect(v).not.toContain('prereg_missing');
    expect(v).not.toContain('increment_not_one_id:prereg');
    expect(v).not.toContain('increment_differs_prereg_vs_record');
  });

  it('J1b: a new -3 landed directly under the record is the one taken (the landing order, never HEAD)', async () => {
    const dir = makeRepo();
    seedJoinBase(dir);
    commitAlone(dir, pre('MB-78', 2), inc1('MB-78'));
    commitUnrelated(dir);
    commitAlone(dir, pre('MB-78', 3), inc1('MB-78'));
    stageInc1Record(dir, 1);

    const ctx = await ctxOf(dir, 'commit');
    expect(ctx.preregFile).toBe(pre('MB-78', 3));
    expect(joinOf(ctx)).toEqual({ task: 'MB-78', source: 'head-prereg', violations: [] });
  });

  it('J2: the highest k AMONG the increment matches is taken, a newer prereg of another increment is skipped', async () => {
    const dir = makeRepo();
    seedJoinBase(dir);
    commitAlone(dir, pre('MB-78', 1), inc1('MB-78'));
    const noInc = inc1('MB-78') as unknown as { [k: string]: unknown };
    delete noInc.increment;
    commitAlone(dir, pre('MB-78', 2), noInc);
    stageInc1Record(dir, 2);

    const ctx = await ctxOf(dir, 'commit');
    expect(ctx.preregFile).toBe(pre('MB-78', 1));
    expect(joinOf(ctx)?.violations).toEqual([]);
  });

  it('J3: another task\'s prereg file is never read (not even a broken one)', async () => {
    for (const foreign of [inc1('MB-79') as unknown, '{not json\n'] as unknown[]) {
      const dir = makeRepo();
      seedJoinBase(dir);
      commitAlone(dir, pre('MB-79', 1), foreign);
      commitAlone(dir, pre('MB-78', 2), inc1('MB-78'));
      stageInc1Record(dir, 1);

      const real = await loadGit();
      const seen: string[] = [];
      const spy: GitDeps = { ...real, readAt: (r, rev, p) => { seen.push(p); return real.readAt(r, rev, p); } };
      const ctx = await ctxOf(dir, 'commit', '', { git: spy });
      expect(ctx.preregFile).toBe(pre('MB-78', 2));
      expect(seen.some((p) => p.includes('prereg-MB-79-'))).toBe(false);
      // positive control: the landing task's own prereg WAS read
      expect(seen).toContain(pre('MB-78', 2));
      expect(joinOf(ctx)?.violations).toEqual([]);
    }
  });

  it('J4: k is an integer, so -10 beats -2', async () => {
    const dir = makeRepo();
    seedJoinBase(dir);
    commitAlone(dir, pre('MB-18', 2), inc1('MB-18'));
    commitAlone(dir, pre('MB-18', 10), inc1('MB-18'));
    stageInc1Record(dir, 2);

    const ctx = await ctxOf(dir, 'commit');
    expect(ctx.preregFile).toBe(pre('MB-18', 10));
  });
});

// ---- R-MA (amends R-KV): the push / ci join reads the trailer of the commit that ADDS the record, and the disclosed costs ------

describe('R-MA: the push / ci join reads the trailer of the commit that adds the record, and the disclosed costs', () => {
  it('J5: a later prereg-only commit does not take over an earlier record (push)', async () => {
    const dir = makeRepo();
    const base = seedJoinBase(dir);
    commitAlone(dir, pre('MB-78', 2), inc1('MB-78'));
    landRound(dir, 'round\n\nMcBylaws-Task: MB-78');
    // A later prereg-only commit for the SAME task: the record was added by the round commit, so the push join still reads `-2`.
    commitAlone(dir, pre('MB-78', 3), inc1('MB-78', { expected_totals: { MATCH: 3 } }));

    const ctx = await ctxOf(dir, 'push', base);
    expect(ctx.preregFile).toBe(pre('MB-78', 2));
    expect(ctx.preregFile).not.toBe(pre('MB-78', 3));
    expect(joinOf(ctx)).toEqual({ task: 'MB-78', source: 'trailer', violations: [] });
  });

  it('J6: ci mode joins the same record by the same trailer, and computes no run', async () => {
    const dir = makeRepo();
    const base = seedJoinBase(dir);
    commitAlone(dir, pre('MB-78', 2), inc1('MB-78'));
    landRound(dir, 'round\n\nMcBylaws-Task: MB-78');
    commitAlone(dir, pre('MB-78', 3), inc1('MB-78', { expected_totals: { MATCH: 3 } }));
    // ci reads the target branch: `main` is the base here, so the pushed range is base..main
    gitQ(dir, ['branch', 'main', base]);

    const ctx = await ctxOf(dir, 'ci', '', { computeRun: noComputeRun }, 'main');
    expect(ctx.preregFile).toBe(pre('MB-78', 2));
    expect(ctx.run).toBeNull();
  });

  it('J6b: the commit that adds the record carries no trailer: prereg_task_unknown:no-trailer', async () => {
    const dir = makeRepo();
    const base = seedJoinBase(dir);
    commitAlone(dir, pre('MB-78', 2), inc1('MB-78'));
    landRound(dir, 'round');

    const ctx = await ctxOf(dir, 'push', base);
    expect(ctx.prereg).toBeNull();
    expect(joinOf(ctx)?.violations ?? []).toContain('prereg_task_unknown:no-trailer');
    const violations = (await evaluateGateOf())(ctx).violations;
    expect(violations).toContain('prereg_task_unknown:no-trailer');
    expect(violations).toContain('prereg_missing');
  });

  it('J6c: a WRONG trailer joins another task\'s preregs only: MB-79 has none, so prereg_missing', async () => {
    const dir = makeRepo();
    const base = seedJoinBase(dir);
    commitAlone(dir, pre('MB-78', 1), inc1('MB-78'));
    commitAlone(dir, pre('MB-78', 2), inc1('MB-78'));
    // The old name join would have taken MB-78's `-1`; the trailer says MB-79, which has no prereg at all.
    landRound(dir, 'round\n\nMcBylaws-Task: MB-79');

    const ctx = await ctxOf(dir, 'push', base);
    expect(ctx.prereg).toBeNull();
    const violations = (await evaluateGateOf())(ctx).violations;
    expect(violations).toContain('prereg_missing');
  });

  it('J7: commit mode where HEAD did not add the prereg: prereg_task_unknown:commit and prereg_missing (the disclosed cost)', async () => {
    const dir = makeRepo();
    seedJoinBase(dir);
    commitAlone(dir, pre('MB-78', 1), inc1('MB-78'));
    commitUnrelated(dir);
    stageInc1Record(dir, 1);

    const ctx = await ctxOf(dir, 'commit');
    const violations = (await evaluateGateOf())(ctx).violations;
    expect(violations).toContain('prereg_task_unknown:commit');
    expect(violations).toContain('prereg_missing');
    expect(violations).toContain('increment_not_one_id:prereg');
    expect(violations).toContain('increment_differs_prereg_vs_record');
  });

  it('J8: the file name says MB-78, its JSON says MB-79: prereg_name_task_mismatch', async () => {
    const dir = makeRepo();
    seedJoinBase(dir);
    // File named MB-78, JSON task MB-79: the file is found by its name, its content disagrees and the join stops.
    commitAlone(dir, pre('MB-78', 2), inc1('MB-79'));
    stageInc1Record(dir, 2);

    const ctx = await ctxOf(dir, 'commit');
    expect(ctx.prereg).toBeNull();
    const violations = (await evaluateGateOf())(ctx).violations;
    expect(violations).toContain(`prereg_name_task_mismatch:${pre('MB-78', 2)}`);
    expect(violations).toContain('prereg_missing');
    expect(violations).toContain('increment_not_one_id:prereg');
    expect(violations).toContain('increment_differs_prereg_vs_record');
  });

  it('J9: a non-form file is never the loop gate\'s prereg (the null-prereg half survives the fix)', async () => {
    const dir = makeRepo();
    seedJoinBase(dir);
    commitAlone(dir, `${COA}/prereg-mb18-a.json`, inc1('MB-18'));
    stageInc1Record(dir, 1);

    const ctx = await ctxOf(dir, 'commit');
    // The null-prereg half is green on old and new code (a survive-the-fix lock); only `prereg_task_unknown:commit` is red on the old code.
    expect(ctx.prereg).toBeNull();
    const violations = (await evaluateGateOf())(ctx).violations;
    expect(violations).toContain('prereg_task_unknown:commit');
    expect(violations).toContain('prereg_missing');
    expect(violations).toContain('increment_not_one_id:prereg');
    expect(violations).toContain('increment_differs_prereg_vs_record');
  });

  it('J10: the newest k is unparsable and an older one is valid: no fall-back to the older file', async () => {
    const dir = makeRepo();
    seedJoinBase(dir);
    commitAlone(dir, pre('MB-78', 1), inc1('MB-78'));
    commitAlone(dir, pre('MB-78', 2), '{not json\n');
    stageInc1Record(dir, 1);

    const ctx = await ctxOf(dir, 'commit');
    expect(ctx.prereg).toBeNull();
    const violations = (await evaluateGateOf())(ctx).violations;
    expect(violations).toContain(`prereg_unparsable:${pre('MB-78', 2)}`);
    expect(violations).toContain('prereg_missing');
  });

  it('J11: the ROOT commit adds the record: the push rule has no parent to read, prereg_task_unknown:no-parent', async () => {
    const dir = makeRepo();
    // No seedJoinBase here: seedBase writes RECORD_1, and the ROOT commit adds it (the root has no parent commit).
    seedBase(dir);
    commitAll(dir, 'base\n\nMcBylaws-Task: MB-78');
    // Not reset to anything: commit mode with nothing staged joins the COMMITTED record by the push rule.
    expect(gitQ(dir, ['rev-list', '--count', 'HEAD'])).toBe('1');

    const ctx = await ctxOf(dir, 'commit');
    expect(ctx.latest?.path).toBe(RECORD_1);
    expect(joinOf(ctx)?.violations ?? []).toContain('prereg_task_unknown:no-parent');
  });

  it('J12: the record appears only in a merge resolution: no commit ADDS it, prereg_task_unknown:no-add-commit', async () => {
    const dir = makeRepo();
    seedJoinBase(dir);
    fs.rmSync(path.join(dir, RECORD_1), { force: true });
    gitQ(dir, ['checkout', '-q', '-b', 'side']);
    commitUnrelated(dir, 'side');
    gitQ(dir, ['checkout', '-q', '-']);
    commitUnrelated(dir, 'main');
    gitQ(dir, ['merge', '-q', '--no-commit', '--no-ff', 'side']);
    // The record is written by the MERGE RESOLUTION itself: no commit of the history ADDS it.
    writeFile(dir, RECORD_1, bind(recordPayload({ increment: '1', round: 1, decision: 'revert', inputs: inputsOf(dir, BOUND_PATHS) })));
    gitQ(dir, ['add', '--', RECORD_1]);
    gitQ(dir, ['commit', '-q', '--no-verify', '-m', 'merge\n\nMcBylaws-Task: MB-78']);
    // Fixture fact: git cannot name the commit that added the record.
    expect(gitQ(dir, ['log', '--diff-filter=A', '--format=%H', '--', RECORD_1])).toBe('');

    const ctx = await ctxOf(dir, 'commit');
    expect(joinOf(ctx)?.violations ?? []).toContain('prereg_task_unknown:no-add-commit');
  });

  it('J13: HEAD adds another task\'s prereg (commit takes MB-79), then push takes MB-78 from the trailer', async () => {
    const dir = makeRepo();
    const base = seedJoinBase(dir);
    commitAlone(dir, pre('MB-78', 1), inc1('MB-78'));
    commitAlone(dir, pre('MB-79', 1), inc1('MB-79'));
    stageInc1Record(dir, 1);

    const commit = await ctxOf(dir, 'commit');
    // The commit half is red on the old code (HEAD added MB-79), the push half is green on both (stated).
    expect(commit.preregFile).toBe(pre('MB-79', 1));
    expect(joinOf(commit)?.task).toBe('MB-79');

    gitQ(dir, ['commit', '-q', '--no-verify', '-m', 'round\n\nMcBylaws-Task: MB-78']);
    const push = await ctxOf(dir, 'push', base);
    expect(push.preregFile).toBe(pre('MB-78', 1));
    expect(joinOf(push)?.source).toBe('trailer');
  });
});

// ---- MB-79 (m): a prereg committed ALONE binds no other record ---------------------------------------------------------------

/** Merge `side` into the checked-out branch (no-ff, default merge message), returning the merge commit. */
function mergeSide(dir: string, branch: string): string {
  gitQ(dir, ['merge', '--no-ff', '-q', '--no-edit', branch]);
  return gitQ(dir, ['rev-parse', 'HEAD']);
}

/**
 * Merge `side` and RESOLVE the conflict on `rel` to `content`: the merge stops on the conflict (a non-zero exit, swallowed), the
 * resolution is written, staged and committed with `--no-verify`, so `rel`'s blob at the merge commit is NOT either parent's blob.
 */
function conflictMerge(dir: string, branch: string, rel: string, content: unknown): string {
  try {
    gitQ(dir, ['merge', '--no-ff', '--no-commit', '-q', branch]);
  } catch {
    // expected: the merge stopped on the conflict on `rel` (that is the point of this helper)
  }
  writeFile(dir, rel, content);
  gitQ(dir, ['add', '--', rel]);
  gitQ(dir, ['commit', '-q', '--no-verify', '-m', `merge ${branch} (resolved)`]);
  return gitQ(dir, ['rev-parse', 'HEAD']);
}

describe('MB-79 (m): a prereg committed alone binds no other record', () => {
  const M30 = pre('MB-30', 1);
  const M78 = pre('MB-78', 1);
  /** The default branch's name: `git checkout -q -` needs an earlier checkout to return from. */
  const branchOf = (dir: string): string => gitQ(dir, ['rev-parse', '--abbrev-ref', 'HEAD']);
  /** Only the violations naming THIS path: the other violations of these fixtures are not under test. */
  const naming = (violations: string[], rel: string): string[] => violations.filter((x) => x.endsWith(`:${rel}`));

  it('T-m1: a side-branch prereg committed alone, merged in, binds nothing', async () => {
    const dir = makeRepo();
    const base = seedJoinBase(dir);
    const main = branchOf(dir);
    gitQ(dir, ['checkout', '-q', '-b', 'side']);
    commitAlone(dir, M30, inc1('MB-30'));
    gitQ(dir, ['checkout', '-q', main]);
    commitAlone(dir, M78, inc1('MB-78'));
    landRound(dir, 'round\n\nMcBylaws-Task: MB-78');
    mergeSide(dir, 'side');

    const v = (await evaluateGateOf())(await ctxOf(dir, 'push', base)).violations;
    expect(naming(v, M30)).toEqual([]);
  });

  it('T-m1b: a prereg committed alone after the record binds nothing (linear)', async () => {
    const dir = makeRepo();
    const base = seedJoinBase(dir);
    commitAlone(dir, M78, inc1('MB-78'));
    landRound(dir, 'round\n\nMcBylaws-Task: MB-78');
    commitAlone(dir, M30, inc1('MB-30'));

    const v = (await evaluateGateOf())(await ctxOf(dir, 'push', base)).violations;
    expect(naming(v, M30)).toEqual([]);
  });

  it('T-m2: a prereg edited after its add stays bound', async () => {
    const dir = makeRepo();
    const base = seedJoinBase(dir);
    commitAlone(dir, M78, inc1('MB-78'));
    landRound(dir, 'round\n\nMcBylaws-Task: MB-78');
    commitAlone(dir, M30, inc1('MB-30'));
    commitAlone(dir, M30, inc1('MB-30', { expected_totals: { MATCH: 9 } }), 'edit');

    const v = (await evaluateGateOf())(await ctxOf(dir, 'push', base)).violations;
    expect(naming(v, M30)).toEqual([`input_not_bound:${M30}`]);
  });

  it('T-m3: a prereg added beside a code file stays bound, and so does the code', async () => {
    const dir = makeRepo();
    const base = seedJoinBase(dir);
    commitAlone(dir, M78, inc1('MB-78'));
    landRound(dir, 'round\n\nMcBylaws-Task: MB-78');
    writeFile(dir, M30, inc1('MB-30'));
    writeFile(dir, 'scripts/seeds/bylaw/layer3-catalogue-more.json', { rows: [2] });
    commitAll(dir, 'prereg plus code');

    const v = (await evaluateGateOf())(await ctxOf(dir, 'push', base)).violations;
    expect(v).toContain(`input_not_bound:${M30}`);
    expect(v).toContain('input_not_bound:scripts/seeds/bylaw/layer3-catalogue-more.json');
  });

  it('T-m4: code bound by the record and changed after it is stale_green only', async () => {
    const dir = makeRepo();
    const base = seedJoinBase(dir);
    commitAlone(dir, M78, inc1('MB-78'));
    landRound(dir, 'round\n\nMcBylaws-Task: MB-78');
    commitAlone(dir, CATALOGUE, { rows: [7] }, 'code after the record');

    const v = (await evaluateGateOf())(await ctxOf(dir, 'push', base)).violations;
    expect(naming(v, CATALOGUE)).toEqual([`stale_green:${CATALOGUE}`]);
  });

  it('T-m5: a prereg whose content the merge resolution changed stays bound', async () => {
    const dir = makeRepo();
    const base = seedJoinBase(dir);
    const main = branchOf(dir);
    gitQ(dir, ['checkout', '-q', '-b', 'side']);
    commitAlone(dir, M30, inc1('MB-30'));
    gitQ(dir, ['checkout', '-q', main]);
    commitAlone(dir, M78, inc1('MB-78'));
    landRound(dir, 'round\n\nMcBylaws-Task: MB-78');
    conflictMerge(dir, 'side', M30, inc1('MB-30', { expected_totals: { MATCH: 5 } }));

    const v = (await evaluateGateOf())(await ctxOf(dir, 'push', base)).violations;
    expect(naming(v, M30)).toEqual([`input_not_bound:${M30}`]);
  });

  it('T-m6: commit mode, a prereg staged alone, is out of scope', async () => {
    const dir = makeRepo();
    const base = seedJoinBase(dir);
    commitAlone(dir, M78, inc1('MB-78'));
    landRound(dir, 'round\n\nMcBylaws-Task: MB-78');
    writeFile(dir, M30, inc1('MB-30'));
    gitQ(dir, ['add', '--', M30]);

    void base;
    const v = (await evaluateGateOf())(await ctxOf(dir, 'commit')).violations;
    expect(naming(v, M30)).toEqual([]);
  });

  it('T-m7: the record\'s own prereg is still judged through rec.inputs', async () => {
    const dir = makeRepo();
    const base = seedJoinBase(dir);
    commitAlone(dir, M78, inc1('MB-78'));
    writeFile(dir, CATALOGUE_NEXT, { rows: [1] });
    gitQ(dir, ['add', '--', CATALOGUE_NEXT]);
    writeFile(dir, RECORD_1, bind(recordPayload({ increment: '1', round: 1, decision: 'revert', reason: 'MB-79 (m) T-m7', inputs: inputsOf(dir, [...BOUND_PATHS, M78]) })));
    gitQ(dir, ['add', '--', RECORD_1]);
    gitQ(dir, ['commit', '-q', '--no-verify', '-m', 'round\n\nMcBylaws-Task: MB-78']);
    commitAlone(dir, M78, inc1('MB-78', { expected_totals: { MATCH: 4 } }), 'edit own prereg');

    const v = (await evaluateGateOf())(await ctxOf(dir, 'push', base)).violations;
    expect(naming(v, M78)).toEqual([`stale_green:${M78}`]);
  });

  it('T-m8: the same prereg added alone on one side and beside code on the other stays bound', async () => {
    const dir = makeRepo();
    const base = seedJoinBase(dir);
    const main = branchOf(dir);
    gitQ(dir, ['checkout', '-q', '-b', 'side']);
    writeFile(dir, M30, inc1('MB-30'));
    writeFile(dir, 'scripts/seeds/bylaw/layer3-catalogue-side.json', { rows: [3] });
    commitAll(dir, 'side: prereg plus code');
    gitQ(dir, ['checkout', '-q', main]);
    commitAlone(dir, M78, inc1('MB-78'));
    landRound(dir, 'round\n\nMcBylaws-Task: MB-78');
    // IDENTICAL content on this side: only the other side's commit adds it beside code, so the one-commit-alone rule must not fire.
    commitAlone(dir, M30, inc1('MB-30'));
    mergeSide(dir, 'side');

    const v = (await evaluateGateOf())(await ctxOf(dir, 'push', base)).violations;
    expect(v).toContain(`input_not_bound:${M30}`);
  });
});

// ---- MB-79 (p): a lane merge in progress joins its record's prereg (R-MA, dated note 2026-11-01) ------------------------------------

describe('MB-79 (p): a lane merge in progress joins its record by the push-and-CI source', () => {
  /**
   * The lane: the fork (`base`), a side branch that lands the prereg alone and then increment 1's round (`add`, with the trailer),
   * and main moved on with an unrelated commit, so merging the lane is a REAL merge. Returns the lane tip (`add`).
   */
  const seedLane = (dir: string): string => {
    seedJoinBase(dir);
    const home = gitQ(dir, ['rev-parse', '--abbrev-ref', 'HEAD']);
    gitQ(dir, ['checkout', '-q', '-b', 'lane']);
    commitAlone(dir, pre('MB-78', 1), inc1('MB-78'));
    const add = landRound(dir, 'round\n\nMcBylaws-Task: MB-78');
    gitQ(dir, ['checkout', '-q', home]);
    commitUnrelated(dir, 'main');
    return add;
  };
  /** The merge in progress (no commit yet): MERGE_HEAD holds the lane tip. */
  const mergeLane = (dir: string): void => {
    gitQ(dir, ['merge', '--no-ff', '--no-commit', '-q', 'lane']);
  };

  it('T-p1: one merge head, the record\'s index blob is MERGE_HEAD\'s: the trailer join', async () => {
    const dir = makeRepo();
    const add = seedLane(dir);
    mergeLane(dir);
    // Fixture fact: exactly one merge head, and it is the lane tip (the commit that ADDS the record, with the trailer).
    expect(gitQ(dir, ['rev-parse', 'MERGE_HEAD'])).toBe(add);

    const ctx = await ctxOf(dir, 'commit');
    const v = (await evaluateGateOf())(ctx).violations;
    expect(v.filter((x) => x.startsWith('prereg_task_unknown'))).toEqual([]);
    expect(v).not.toContain('prereg_missing');
    expect(ctx.preregFile).toBe(pre('MB-78', 1));
    expect(joinOf(ctx)).toEqual({ task: 'MB-78', source: 'trailer', violations: [] });
  });

  it('T-p2: the resolution edits the record: the commit join is kept', async () => {
    const dir = makeRepo();
    seedLane(dir);
    mergeLane(dir);
    // The resolution rewrites the record: its index blob is MERGE_HEAD's no longer, so the record is the round under judgement.
    writeFile(dir, RECORD_1, bind(recordPayload({ increment: '1', round: 1, decision: 'revert', reason: 'edited in the resolution', inputs: inputsOf(dir, BOUND_PATHS) })));
    gitQ(dir, ['add', '--', RECORD_1]);

    const v = (await evaluateGateOf())(await ctxOf(dir, 'commit')).violations;
    expect(v).toContain('prereg_task_unknown:commit');
  });

  it('T-p3: base-side code changed since the fork stays bound', async () => {
    const dir = makeRepo();
    seedLane(dir);
    // main moves a bound catalogue since the fork: the merged index and HEAD both carry it, so it must stay bound.
    commitAlone(dir, CATALOGUE, { rows: [5] }, 'main moves the catalogue');
    mergeLane(dir);

    const v = (await evaluateGateOf())(await ctxOf(dir, 'commit')).violations;
    const bound = [`stale_green:${CATALOGUE}`, `input_not_bound:${CATALOGUE}`];
    expect(v.some((x) => bound.includes(x))).toBe(true);
  });

  it('T-p4: an octopus merge (two heads) keeps the commit join', async () => {
    const dir = makeRepo();
    seedJoinBase(dir);
    const home = gitQ(dir, ['rev-parse', '--abbrev-ref', 'HEAD']);
    gitQ(dir, ['checkout', '-q', '-b', 'lane']);
    commitAlone(dir, pre('MB-78', 1), inc1('MB-78'));
    landRound(dir, 'round\n\nMcBylaws-Task: MB-78');
    gitQ(dir, ['checkout', '-q', '-b', 'lane2', home]);
    commitUnrelated(dir, 'lane2');
    gitQ(dir, ['checkout', '-q', home]);
    gitQ(dir, ['merge', '--no-ff', '--no-commit', '-q', 'lane', 'lane2']);

    const v = (await evaluateGateOf())(await ctxOf(dir, 'commit')).violations;
    expect(v).toContain('prereg_task_unknown:commit');
  });

  it('T-p5: no MERGE_HEAD and a record already committed: unchanged', async () => {
    const dir = makeRepo();
    seedJoinBase(dir);
    commitAlone(dir, pre('MB-78', 1), inc1('MB-78'));
    landRound(dir, 'round\n\nMcBylaws-Task: MB-78');
    // Nothing staged, no merge in progress: the record is already committed, so the join is the push-and-CI rule.
    expect(fs.existsSync(path.join(dir, '.git', 'MERGE_HEAD'))).toBe(false);

    const ctx = await ctxOf(dir, 'commit');
    expect(joinOf(ctx)).toEqual({ task: 'MB-78', source: 'trailer', violations: [] });
  });
});

// ---- task-540 J (RR-1095, operator "1."): the commit-time loop gate applies the push-time rule for a prereg committed alone to a lane's ----
// commit of a ONE-head merge, when the prereg's index blob equals its MERGE_HEAD blob and both are present; the send-time gate still runs.
describe('task-540 J: a prereg committed alone, brought by a one-head merge, binds no record at the commit', () => {
  const M30 = pre('MB-30', 1);
  const M78 = pre('MB-78', 1);
  const naming = (violations: string[], rel: string): string[] => violations.filter((x) => x.endsWith(`:${rel}`));
  /** The board side (branch `name`): M30 committed alone, M78 committed alone, then the round with a record that lists neither prereg. */
  const seedBoard = (dir: string, name = 'board', besideCode = false): string => {
    seedJoinBase(dir);
    const home = gitQ(dir, ['rev-parse', '--abbrev-ref', 'HEAD']);
    gitQ(dir, ['checkout', '-q', '-b', name]);
    if (besideCode) {
      writeFile(dir, M30, inc1('MB-30'));
      writeFile(dir, 'scripts/seeds/bylaw/layer3-catalogue-side.json', { rows: [3] });
      commitAll(dir, 'board: prereg beside code');
    } else commitAlone(dir, M30, inc1('MB-30'));
    commitAlone(dir, M78, inc1('MB-78'));
    landRound(dir, 'round\n\nMcBylaws-Task: MB-78');
    gitQ(dir, ['checkout', '-q', home]);
    commitUnrelated(dir, 'lane');
    return home;
  };
  const mergeIn = (dir: string, ...heads: string[]): void => { gitQ(dir, ['merge', '--no-ff', '--no-commit', '-q', ...heads]); };

  it('J1: a one-head merge brings the prereg committed alone and a new record that does not list it: no input_not_bound', async () => {
    const dir = makeRepo();
    seedBoard(dir);
    mergeIn(dir, 'board');
    const ctx = await ctxOf(dir, 'commit');
    expect(ctx.changedBound).not.toContain(M30);
    expect(naming((await evaluateGateOf())(ctx).violations, M30)).toEqual([]);
  });

  it('J2: the resolution changes the prereg\'s index blob: it stays bound', async () => {
    const dir = makeRepo();
    seedBoard(dir);
    mergeIn(dir, 'board');
    writeFile(dir, M30, inc1('MB-30', { expected_totals: { MATCH: 5 } }));
    gitQ(dir, ['add', '--', M30]);
    const ctx = await ctxOf(dir, 'commit');
    expect(ctx.changedBound).toContain(M30);
    expect(naming((await evaluateGateOf())(ctx).violations, M30)).toEqual([`input_not_bound:${M30}`]);
  });

  it('J3: no MERGE_HEAD, the prereg staged beside a new record: it stays bound (today\'s rule)', async () => {
    const dir = makeRepo();
    seedJoinBase(dir);
    commitAlone(dir, M78, inc1('MB-78'));
    writeFile(dir, M30, inc1('MB-30'));
    gitQ(dir, ['add', '--', M30]);
    writeFile(dir, CATALOGUE_NEXT, { rows: [1] });
    gitQ(dir, ['add', '--', CATALOGUE_NEXT]);
    stageInc1Record(dir, 1);
    const ctx = await ctxOf(dir, 'commit');
    expect(ctx.changedBound).toContain(M30);
    expect(naming((await evaluateGateOf())(ctx).violations, M30)).toEqual([`input_not_bound:${M30}`]);
  });

  it('J4: the prereg was added beside code on the board side: it stays bound', async () => {
    const dir = makeRepo();
    seedBoard(dir, 'board', true);
    mergeIn(dir, 'board');
    const ctx = await ctxOf(dir, 'commit');
    expect(ctx.changedBound).toContain(M30);
  });

  it('J5: two merge heads (an octopus): it stays bound', async () => {
    const dir = makeRepo();
    const home = seedBoard(dir);
    gitQ(dir, ['checkout', '-q', '-b', 'other', home]);
    commitUnrelated(dir, 'other');
    gitQ(dir, ['checkout', '-q', home]);
    mergeIn(dir, 'board', 'other');
    const ctx = await ctxOf(dir, 'commit');
    expect(ctx.changedBound).toContain(M30);
  });

  it('J6: a missing blob on one side (the index read fails, as for a path deleted in the resolution): it stays bound', async () => {
    const dir = makeRepo();
    seedBoard(dir);
    mergeIn(dir, 'board');
    const real = await loadGit();
    const git = { ...real, blobIdsAt: (root: string, rev: string, paths: string[]) => (rev === ':index' ? {} : real.blobIdsAt(root, rev, paths)) };
    const ctx = await ctxOf(dir, 'commit', '', { git });
    expect(ctx.changedBound).toContain(M30);
  });

  it('J7: the rule does not test that the merge head is the board: a one-head merge of another branch is exempted the same way', async () => {
    const dir = makeRepo();
    seedBoard(dir, 'feature-x');
    mergeIn(dir, 'feature-x');
    const ctx = await ctxOf(dir, 'commit');
    expect(ctx.changedBound).not.toContain(M30);
  });
});

// F1 (MB-79 (h); ba05d889): a hooks-path leak is pinned on the file that caused it.
afterAll(() => expect(hooksPathVerdict(readRealHooksPath(ROOT), process.env.CI === 'true')).toBeNull());

// ---- R-LZ moving-landing note (MB-79 (x)): the register and the landing commit's entries, read from real temp repositories ------
// Red first: at HEAD buildContext returns no moveRegister and no moveLandEntries. The prereg is read from one tree (R-MA);
// the register is read from that same tree, so the record's own commit cannot grade itself (R-KG: rule and lock land together).
const SPEC_DIR = 'docs/specs/01-pipeline';
const REG_FILES = { a69: `${SPEC_DIR}/69a_mcbylaw_register.md`, a124: `${SPEC_DIR}/124a_step_standard_policy_appendix.md`, s131: `${SPEC_DIR}/131_lot_configuration_policy.md`, s133: `${SPEC_DIR}/133_bylaw_handbook.md` };
const LZ_LOCK = 'src/tests/lock-fixture.logic.test.ts';
const LZ_EVID = 'docs/reports/red-evidence/bylaw/lock-fixture-red.txt';
const LZ_ROWS = ['| M-180 | t | s | RULED 2026-10-01 |', '| R-MA | t | s | RULED 2026-11-01 |', `| M-777 | t | s | RULED 2026-10-30 · OWED MB-18 · lock \`${LZ_LOCK}\` |`, '| M-778 | t | s | RULED 2026-10-30 · OWED MB-9 |'].join('\n');
const LZ_OWED = ['Rows with an OWED marker', '| M-361 | m.361 | t | OWED |', '| LC-15 | lc.15 | t | OWED |', '| M-777 | m.777 | t | OWED |', '| M-778 | m.778 | t | OWED |'].join('\n');
function writeRegisters(dir: string, over: { [k: string]: string | null } = {}): void {
  const body = { a69: `${LZ_ROWS}\n`, a124: '# 124a\n', s131: '# 131\n', s133: `${LZ_OWED}\n`, ...over };
  for (const [k, rel] of Object.entries(REG_FILES)) {
    const text = (body as { [k: string]: string | null })[k];
    if (text === null || text === undefined) fs.rmSync(path.join(dir, rel), { force: true });
    else writeFile(dir, rel, text);
  }
}
type MoveRegisterShape = { rows: Map<string, { status: string; locks: string[] }>; owed: Set<string> } | null;
type MoveCtx = Ctx & { moveRegister?: MoveRegisterShape; moveLandEntries?: { status: string; path: string }[] };
const movingRun = (): Run => {
  const r = fakeRun();
  r.curRows = [nx(r.curRows[0]), { ...nx(r.curRows[1]), status: 'DIFFER' }];
  return r;
};
const movingPrereg = (ruling?: unknown): Prereg =>
  inc1('MB-78', { expected_moves: [{ clause: '10.20.30.113', from: 'MATCH', to: 'DIFFER', ...(ruling === undefined ? {} : { ruling }) }], expected_totals: { MATCH: 1, DIFFER: 1 } });
/** Registers committed, the moving prereg committed alone, then the round (record + lock + evidence per opts) staged or landed. */
async function movingLanding(mode: 'commit' | 'push' | 'ci', ruling: unknown, o: { lock?: boolean; evidence?: boolean; registers?: { [k: string]: string | null }; stageRegisterEdit?: string } = {}): Promise<{ ctx: MoveCtx; dir: string }> {
  const dir = makeRepo();
  seedJoinBase(dir);
  writeRegisters(dir, o.registers);
  const base = commitAll(dir, 'registers');
  commitAlone(dir, pre('MB-78', 2), movingPrereg(ruling));
  writeFile(dir, CATALOGUE_NEXT, { rows: [1] });
  gitQ(dir, ['add', '--', CATALOGUE_NEXT]);
  stageInc1Record(dir, 1);
  if (o.lock) { writeFile(dir, LZ_LOCK, 'export {};\n'); gitQ(dir, ['add', '--', LZ_LOCK]); }
  if (o.evidence) { writeFile(dir, LZ_EVID, 'red\n'); gitQ(dir, ['add', '--', LZ_EVID]); }
  if (o.stageRegisterEdit !== undefined) { writeFile(dir, REG_FILES.a69, o.stageRegisterEdit); gitQ(dir, ['add', '--', REG_FILES.a69]); }
  if (mode !== 'commit') gitQ(dir, ['commit', '-q', '--no-verify', '-m', 'round\n\nMcBylaws-Task: MB-78']);
  const ctx = (await ctxOf(dir, mode, mode === 'commit' ? '' : base, { computeRun: () => movingRun() })) as MoveCtx;
  return { ctx, dir };
}
const lzCodes = async (ctx: MoveCtx): Promise<string[]> => ((await evaluateGateOf())(ctx).violations).filter((v) => v.startsWith('move_ruling_'));

describe('R-LZ MB-79 (x) C1-C5: moveRegister and moveLandEntries are read from the prereg\'s tree', () => {
  it('C1: at commit the register is read from HEAD (the prereg commit), not from the index', async () => {
    const { ctx } = await movingLanding('commit', 'R-MA', { stageRegisterEdit: `${LZ_ROWS}\n| M-901 | t | s | RULED 2026-11-02 |\n` });
    expect(ctx.moveRegister?.rows.has('R-MA')).toBe(true);
    expect(ctx.moveRegister?.rows.has('M-901')).toBe(false);
    expect(ctx.moveRegister?.owed.has('M-777')).toBe(true);
  });
  it('C2: at push and ci the register is read from the parent of the commit that adds the record', async () => {
    for (const mode of ['push', 'ci'] as const) {
      const { ctx } = await movingLanding(mode, 'R-MA', { stageRegisterEdit: `${LZ_ROWS}\n| M-901 | t | s | RULED 2026-11-02 |\n` });
      expect(ctx.moveRegister?.rows.has('R-MA')).toBe(true);
      expect(ctx.moveRegister?.rows.has('M-901')).toBe(false);
    }
  });
  it('C3: any of the four copies absent from that tree is moveRegister null, and the rest of the context is unchanged', async () => {
    const { ctx } = await movingLanding('commit', 'R-MA', { registers: { s131: null } });
    expect(ctx.moveRegister).toBeNull();
    expect(ctx.prereg?.task).toBe('MB-78');
  });
  it('C4: a first row wins across the three registers', async () => {
    const { ctx } = await movingLanding('commit', 'R-MA', { registers: { a124: '| R-MA | t | s | PROPOSED |\n| R-ZZ | t | s | RULED 2026-11-02 |\n' } });
    expect(ctx.moveRegister?.rows.get('R-MA')?.status).toBe('RULED');
    expect(ctx.moveRegister?.rows.get('R-ZZ')?.status).toBe('RULED');
  });
  it('C5: moveLandEntries is the staged name-status at commit, the add commit\'s own diff at push and ci', async () => {
    const wanted = [{ status: 'A', path: LZ_LOCK }, { status: 'A', path: LZ_EVID }];
    for (const mode of ['commit', 'push', 'ci'] as const) {
      const { ctx } = await movingLanding(mode, 'R-MA', { lock: true, evidence: true });
      const got = ctx.moveLandEntries ?? [];
      for (const w of wanted) expect(got).toContainEqual(w);
      expect(got.some((e) => e.path === pre('MB-78', 2))).toBe(false);
    }
  });
  it('C6: the register paths equal the ones arm C reads (gate.mjs CITE_INPUTS)', () => {
    const src = fs.readFileSync(path.join(ROOT, 'scripts/analysis/mcbylaws/gate.mjs'), 'utf8');
    for (const f of ['133_bylaw_handbook.md', '69a_mcbylaw_register.md', '124a_step_standard_policy_appendix.md', '131_lot_configuration_policy.md']) {
      expect(src).toContain(f);
      expect(Object.values(REG_FILES).some((p) => p.endsWith(f))).toBe(true);
    }
    // first row wins across the registers, so the ORDER must be arm C's: 69a, then 124a, then 131
    const at = (n: string): number => src.indexOf(n, src.indexOf('registers:'));
    expect(at('69a_mcbylaw_register.md')).toBeLessThan(at('124a_step_standard_policy_appendix.md'));
    expect(at('124a_step_standard_policy_appendix.md')).toBeLessThan(at('131_lot_configuration_policy.md'));
    const mine = fs.readFileSync(path.join(ROOT, 'scripts/analysis/mcbylaws-loop/loop-gate-context.mjs'), 'utf8');
    const own = (n: string): number => mine.indexOf(n, mine.indexOf('const MOVE_REG'));
    expect(own('69a_mcbylaw_register.md')).toBeLessThan(own('124a_step_standard_policy_appendix.md'));
    expect(own('124a_step_standard_policy_appendix.md')).toBeLessThan(own('131_lot_configuration_policy.md'));
  });
  it('C7: loop-gate parseArgs has no flag that substitutes a register', async () => {
    const gate = (await import(pathToFileURL(path.join(ROOT, 'scripts/analysis/mcbylaws-loop/loop-gate.mjs')).href)) as { parseArgs: (a: string[]) => { error?: string } };
    expect(gate.parseArgs(['check', '--mode', 'ci', '--register', '/tmp/x']).error).toBeTruthy();
  });
  it('C8: the prereg join still reports the same task and source (the tree is an addition)', async () => {
    const { ctx } = await movingLanding('push', 'R-MA');
    expect(joinOf(ctx)).toEqual({ task: 'MB-78', source: 'trailer', violations: [] });
  });
});

describe('R-LZ MB-79 (x) W1-W5: a moving revert landing through the real buildContext and the real evaluateGate', () => {
  for (const mode of ['commit', 'push', 'ci'] as const) {
    it(`W1 ${mode}: no ruling is refused; the move itself is the listed one (no unexpected or missing move)`, async () => {
      const { ctx } = await movingLanding(mode, undefined);
      expect(await lzCodes(ctx)).toEqual(['move_ruling_missing:0:"10.20.30.113"']);
      const v = (await evaluateGateOf())(ctx).violations;
      expect(v.some((x) => x.startsWith('unexpected_move') || x.startsWith('missing_move') || x.startsWith('totals_diff'))).toBe(false);
    });
    it(`W2 ${mode}: a RULED id is green of move_ruling codes`, async () => {
      const { ctx } = await movingLanding(mode, 'R-MA');
      expect(await lzCodes(ctx)).toEqual([]);
    });
    it(`W3 ${mode}: an OWED id with no landing lock is refused`, async () => {
      const { ctx } = await movingLanding(mode, 'M-778', { lock: true, evidence: true });
      expect(await lzCodes(ctx)).toEqual(['move_ruling_not_ruled:0:"10.20.30.113":"M-778"']);
    });
    it(`W4 ${mode}: the deadlock case -- an OWED id whose lock and red evidence land in the record commit is accepted; without the evidence it is refused`, async () => {
      expect(await lzCodes((await movingLanding(mode, 'M-777', { lock: true, evidence: true })).ctx)).toEqual([]);
      expect(await lzCodes((await movingLanding(mode, 'M-777', { lock: true })).ctx)).toEqual(['move_ruling_not_ruled:0:"10.20.30.113":"M-777"']);
    });
  }
  it('W5: a register edit staged beside the record cannot rescue an id the prereg tree does not rule', async () => {
    const { ctx } = await movingLanding('commit', 'M-901', { stageRegisterEdit: `${LZ_ROWS}\n| M-901 | t | s | RULED 2026-11-02 |\n` });
    expect(await lzCodes(ctx)).toEqual(['move_ruling_not_ruled:0:"10.20.30.113":"M-901"']);
  });
});

// ---- R-LZ MB-79 (x): the check reached through gate.mjs (--staged, --push, --ci), the one wired entry point ----------------------------
// The fixture's loop arm file is a shim: it imports the repo's REAL loop-gate.mjs main() and REAL loop-gate-context.mjs buildContext
// (and so the real evaluateGate), injecting only computeRun (a fixed run that shows the prereg's move) and an empty register text. The
// scorer is not run: a fixture cannot make a scorer row move. gate.mjs spawns this file exactly as it spawns the real arm.
const GATE_CLI = path.join(ROOT, 'scripts/analysis/mcbylaws/gate.mjs');
const GATE_DRIVER = path.join(__dirname, 'fixtures/mcbylaws-gate/gate-driver.mjs');
const LOOP_ARM_REL = 'scripts/analysis/mcbylaws-loop/loop-gate.mjs';
const shimSource = (run: unknown): string => `import { pathToFileURL } from 'node:url';
const u = (p) => pathToFileURL(${JSON.stringify(ROOT)} + '/' + p).href;
const gate = await import(u('scripts/analysis/mcbylaws-loop/loop-gate.mjs'));
const ctx = await import(u('scripts/analysis/mcbylaws-loop/loop-gate-context.mjs'));
const RUN = ${JSON.stringify(run)};
const buildContext = (a) => ctx.buildContext(a, { computeRun: () => RUN, readRegisterText: () => '' });
process.exitCode = await gate.main(process.argv.slice(2), { buildContext });
`;
const fixturePolicy = (): string => JSON.stringify({
  pending_globs: [], layer23: ['scripts/seeds/bylaw/**'], protected: [], literal_scope: [], literal_exempt: [], held_dirs: [],
  held_limit: 12, worktrees: [], boot1: { tasks: ['MB-78'], exempt_ids: ['BOOT-1'] }, external_arms: [{ id: 'loop', required: true }],
}, null, 2);
const gateEnv = (): NodeJS.ProcessEnv =>
  ({ ...Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_'))), GIT_CONFIG_GLOBAL: '/dev/null', HUSKY: '0', SKIP_MCBYLAWS_GATE: '1', MCBYLAWS_GATE: 'off' }) as unknown as NodeJS.ProcessEnv;
function viaGate(dir: string, args: string[], boot: string, input?: string): { status: number | null; out: string } {
  const r = spawnSync(process.execPath, [GATE_DRIVER, GATE_CLI, boot, 'real', ...args], { cwd: dir, encoding: 'utf8', timeout: 120_000, env: gateEnv(), ...(input === undefined ? {} : { input }) });
  return { status: r.status, out: `${String(r.stdout)}\n${String(r.stderr)}` };
}
/** The W-landing, but through gate.mjs: a shim arm, a full policy, the queue file and APPROVED, all committed before the prereg. */
function movingViaGate(mode: 'commit' | 'push' | 'ci', ruling: unknown, o: { lock?: boolean; evidence?: boolean } = {}): { status: number | null; out: string } {
  const dir = makeRepo();
  seedJoinBase(dir);
  writeRegisters(dir);
  writeFile(dir, PROTECTED_REL, fixturePolicy());
  writeFile(dir, LOOP_ARM_REL, shimSource(movingRun()));
  writeFile(dir, 'mcbylaws/APPROVED', 'O-1 APPROVED 2026-10-30\n');
  writeFile(dir, '.cursor/MCBYLAWS-QUEUE.md', '# McBylaws queue (fixture)\n');
  const base = commitAll(dir, 'fixture: registers, policy, shim arm');
  commitAlone(dir, pre('MB-78', 2), movingPrereg(ruling));
  writeFile(dir, CATALOGUE_NEXT, { rows: [1] });
  gitQ(dir, ['add', '--', CATALOGUE_NEXT]);
  // the record binds the new catalogue, so the only violations left are the ones this item is about
  writeFile(dir, RECORD_1, bind(recordPayload({ increment: '1', round: 1, decision: 'revert', reason: 'R-LZ moving landing fixture: a revert round of increment 1', inputs: inputsOf(dir, [...BOUND_PATHS, CATALOGUE_NEXT]) })));
  gitQ(dir, ['add', '--', RECORD_1]);
  if (o.lock) { writeFile(dir, LZ_LOCK, 'export {};\n'); gitQ(dir, ['add', '--', LZ_LOCK]); }
  if (o.evidence) { writeFile(dir, LZ_EVID, 'red\n'); gitQ(dir, ['add', '--', LZ_EVID]); }
  if (mode === 'commit') return viaGate(dir, ['--staged'], base);
  gitQ(dir, ['commit', '-q', '--no-verify', '-m', 'round\n\nMcBylaws-Task: MB-78']);
  const tip = gitQ(dir, ['rev-parse', 'HEAD']);
  if (mode === 'ci') return viaGate(dir, ['--ci', '--base', base], base);
  return viaGate(dir, ['--push'], base, `refs/heads/main ${tip} refs/heads/main ${base}\n`);
}

describe('R-LZ MB-79 (x) G1-G4: gate.mjs --staged, --push and --ci reach the per-move check', () => {
  for (const [mode, flag] of [['commit', '--staged'], ['push', '--push'], ['ci', '--ci']] as const) {
    it(`G1 ${flag}: a moving revert with no ruling shows loop: move_ruling_missing and fails the loop arm`, () => {
      const r = movingViaGate(mode, undefined);
      expect(r.out).toMatch(/loop: .*move_ruling_missing:0:"10\.20\.30\.113"/);
      expect(r.out).toContain('FAIL:X:arm-failed:loop');
      expect(r.status).toBe(1);
    });
    it(`G2 ${flag}: the same landing with a RULED id shows no move_ruling line`, () => {
      const g = movingViaGate(mode, 'R-MA');
      expect(g.out).not.toContain('move_ruling_');
      expect(g.out).toContain(`loop: loop-gate ${mode}: ok`);
      if (mode === 'commit') expect(g.out).toContain('GATE OK');
    });
    it(`G3 ${flag}: an OWED id with no landing lock is refused`, () => {
      expect(movingViaGate(mode, 'M-778', { lock: true, evidence: true }).out).toMatch(/loop: .*move_ruling_not_ruled:0:"10\.20\.30\.113":"M-778"/);
    });
    it(`G4 ${flag}: the deadlock case -- an OWED id whose lock and red evidence land in the record commit shows no move_ruling line`, () => {
      const g = movingViaGate(mode, 'M-777', { lock: true, evidence: true });
      expect(g.out).not.toContain('move_ruling_');
      expect(g.out).toContain(`loop: loop-gate ${mode}: ok`);
      expect(movingViaGate(mode, 'M-777', { lock: true }).out).toMatch(/loop: .*move_ruling_not_ruled:0:"10\.20\.30\.113":"M-777"/);
    });
  }
});
