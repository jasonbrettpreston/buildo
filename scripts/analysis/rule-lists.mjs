#!/usr/bin/env node
// COMPLY.2 (task-366): the path to rule-list table reader. DATA (scripts/analysis/rule-lists.json), not code, decides which rule lists govern a task.
// Used by scripts/analysis/backlog-lane.mjs (attach at launch), scripts/hooks/check-lane-close.mjs (require at close) and this file's own CLI:
//   validate [--table f] [--root dir]                      every list file exists, every section selector names exactly one heading, every glob matches a tracked path
//   resolve --files "<Files line>" [--type t] [--letter L]   the lists a Files line attaches (JSON); exit 3 with one line when refused
//   lens-input [--list id | --list rules --lists a,b,c] --material f --out prefix [--template f] [--max n]   (task-423: --list rules joins the named lists whole, in table order, into one packed input set)
//                                                           the compliance lens input: the list FIRST, then the material; split by the list's own headings when list +
//                                                           material would pass the review tool bound; never trims; exit 1 when it cannot fit. V2.WHOLE (task-410): when the material is
//                                                           a git diff that leaves no room for a list part, the TOOL splits it at FILE boundaries into chunks (each chunk against every list
//                                                           part, stamped chunk c of m with its path list); one file alone over the room is refused naming it. No --list: the same chunks for
//                                                           a non-compliance lens template (an empty list part)
//   check-tasks [--table f] [--root dir]                    every open task of backlog/tasks: resolves (with the every_task and milestone lists verified) or is listed by id as not yet resolvable, with the reason
//   page [--write|--check] [--table f] [--root dir]          the generated page docs/reports/generated/rule-lists-by-kind.md: per kind of work the documents and part counts
//   findings --dir d                                        the finding ids of the lens outputs in d (<file stem>#<ordinal among BUG and DEFER lines>)
//   plan-prep <review|post|commit|refresh> --task task-N --lane <name> [--board dir] [--dry-run] [refresh: --remake]   task-418 (LAUNCH.PREP): the MECHANICAL steps before a build launch (see planPrep below); it rules nothing; refresh (task-528 A): after a fold, the clean cite moves of a ruled plan in the tool's own record REFRESH-PLAN-<n>.md (refreshPhase); --remake (commit 4) re-makes only the rule list lenses whose text changed, all or nothing (remakeLenses)
//   save-report --task task-N --name <file> [--lane-dir d] [--root dir] [--from f]   task-498 C2 (RR-0744): a seat or grounder session's text saved once, checked by the close check first
//   quote (--ruling RR-NNNN | --mock <file>) --find "<text>"   task-541 P3: each line of the source holding the text exactly (<file>:<n>: <line>), and the ready plan line for one match; exit 3 when none; writes nothing
// Rules: Spec 08 section 7 rule 4 and section 5.3 (08_agents.md), 00_engineering_standards.md section 14, operator 2026-11-20 (see the table's $comment); PLAN-PROTOCOL.md:3 simple.
// Reused, not rebuilt: the glob matcher of scripts/analysis/mcbylaws/paths.mjs, the path maps of mcbylaws/protected-paths.json (globs_from), the Files grammar of check-task-files.mjs.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { args, asList, home, parseFM, readItems, REPO, sha256 } from './backlog-lib.mjs';
import { globToRegExp, matchesAny } from './mcbylaws/paths.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const DEFAULT_TABLE = path.join(HERE, 'rule-lists.json');
const BOUND = 120000; // scripts/deepseek-review.js MAX_PROMPT_CHARS
const RESERVE = 800; // stamp, header and separator of one lens input file
// task-483 item 5c (fold F9; Spec 08 note 2026-12-02): what to do with one file over the room, the tail of both refusals below; a file is never cut inside
const OVER_ROOM = "report it to the orchestrator: a generated file may get an exempt row by the operator's ruling; a hand-written file is reviewed whole by raising DEEPSEEK_REVIEW_MAX_CHARS for that round by the operator's ruling naming the task, the file and the number, passed as the pair --max-chars N --ruling RR-NNNN to the review tool and plan-prep review (ceiling 200000, RR-0716; never cut inside a file; Spec 08 note 2026-12-02)";
/** The text a lens sees when no --context is given (the review tool's own placeholder). */
const NO_CONTEXT = '(no pasted context provided)';
const MARKER = '\n=== MATERIAL UNDER REVIEW (everything below this line) ===\n';
/** V2.WHOLE (task-410): the one diff command the brief, the lens input and the close check share (every flag pinned, so the text is the same on every machine). */
// --text and --full-index (V2.WHOLE fix round): a .gitattributes line `*.ts -diff` makes git print "Binary files differ" for code; --text prints the text whatever the attributes say, --full-index fixes the index line length
export const DIFF_ARGS = ['--no-ext-diff', '--no-textconv', '--text', '--full-index', '--diff-algorithm=myers', '--indent-heuristic', '--inter-hunk-context=0', '--no-color', '--no-renames', '--src-prefix=a/', '--dst-prefix=b/', '-U3'];
/** A git diff cut at its file headers: [{path, text}] in order, or null when the text is not a diff (does not start at a header). Content lines carry a prefix, so a file whose own text says "diff --git" is never cut. */
export function splitDiff(text) {
  const at = [...text.matchAll(/^diff --git /gm)].map((m) => m.index);
  if (at.length === 0 || at[0] !== 0) return null;
  return at.map((s, i) => {
    const seg = text.slice(s, at[i + 1] ?? text.length);
    const rest = seg.split('\n', 1)[0].slice('diff --git a/'.length);
    const p = rest.slice(0, (rest.length - 3) / 2);
    if (!seg.startsWith('diff --git a/') || `${p} b/${p}` !== rest) throw new Error(`cannot read the path in the diff file header "${seg.split('\n', 1)[0].slice(0, 160)}": git quotes names with non-ASCII characters, quotes or tabs and prints rename headers; make the diff with the command in the brief (git -c core.quotepath=false diff with DIFF_ARGS, which has --no-renames) and rename a file whose name has a quote or a tab`);
    return { path: p, text: seg };
  });
}
export const diffPaths = (text) => (splitDiff(text) ?? []).map((s) => s.path);

export const readTable = (file = DEFAULT_TABLE) => JSON.parse(fs.readFileSync(file, 'utf8'));
/** The environment of a git call that must read the repository its cwd names: every GIT_* variable removed (a commit hook exports GIT_DIR, GIT_INDEX_FILE and GIT_WORK_TREE, which would make a call in another directory answer from the calling repository; precedent: scripts/analysis/mcbylaws-loop/loop-gate.mjs, src/tests/backlog/helpers.ts). */
export const gitFreeEnv = () => Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_')));
/**
 * task-493 F3 (RR-0712 item 2): the dirty paths of a `git status --porcelain` text, the one filter of plan-prep and the launcher (exported for task-498's fold command). A line is dropped only when its
 * path is under backlog/, is a node_modules link, is under evDir (the task's own evidence folder, plan-prep), or is an UNTRACKED entry (??) under docs/reports/reviews/task-N/ of a card other than
 * `own` (another card's review files left by its own run). A modified, staged, renamed or deleted entry in any review folder still counts, so no guard is eased.
 */
export function dirtyOutside(porcelainText, { evDir = null, own = null } = {}) {
  return String(porcelainText).split('\n').filter(Boolean).map((l) => ({ st: l.slice(0, 2), p: l.slice(3).replace(/^.* -> /, '').replace(/^"(.*)"$/, '$1') }))
    .filter(({ st, p }) => !p.startsWith('backlog/') && !/(^|\/)node_modules\/?$/.test(p) && !(evDir && p.startsWith(`${evDir}/`))
      && !(st === '??' && /^docs\/reports\/reviews\/task-\d+\//.test(p) && !(own && p.startsWith(`${own}/`))))
    .map(({ p }) => p);
}
/**
 * task-493 D7 (RR-0711, F7): the known traps for planners, one repo text: Spec 137 section 7.6. Returns {text, line, items} or null when the file or the section is missing (callers fail closed).
 * line = "Known traps: Spec 137 §7.6 sha256:<first 12 hex of the sha256 of the section text, whitespace squashed>", so every plan cites the version it was checked against.
 */
export const KNOWN_TRAPS_SPEC = 'docs/specs/00-architecture/137_mcqueue.md';
export function knownTraps(root) {
  const f = path.join(root, KNOWN_TRAPS_SPEC);
  if (!fs.existsSync(f)) return null;
  const text = fs.readFileSync(f, 'utf8');
  const head = '### 7.6 Known traps for planners';
  const i = text.indexOf(head);
  if (i < 0) return null;
  const rest = text.slice(i + head.length);
  const j = rest.search(/\n#{1,3} /);
  const sec = head + (j < 0 ? rest : rest.slice(0, j));
  const items = sec.split('\n').filter((l) => /^\d+\. /.test(l));
  if (items.length === 0) return null;
  // task-541 P2: the failure cases of the 7.6 note, one line "- failure case: <name>[, <gloss>]" each; the name is the text before the first comma
  const cases = sec.split('\n').map((l) => /^- failure case: (.+)$/.exec(l)?.[1]).filter(Boolean).map((x) => x.split(',')[0].trim());
  return { text: sec.trimEnd(), line: `Known traps: Spec 137 §7.6 sha256:${sha256(sec.replace(/\s+/g, ' ').trim()).slice(0, 12)}`, items, cases };
}
/**
 * task-541 P2 (RR-1085): the refusal of a plan field without the failure-path block of Spec 137 section 7.6, one line per case: "<case>: applies, <where in the plan>" or
 * "<case>: not applicable, <reason of 30 or more characters>" (the case name matched without regard to case); null when fine. A board whose 7.6 lists no case refuses (fail closed).
 * The block checks that each case has a line; it does not find a case the plan missed.
 */
export function failurePathsError(planField, kt, taskId) {
  const cases = kt?.cases ?? [];
  if (cases.length === 0) return `${taskId}: the board's Spec 137 section 7.6 lists no failure case ("- failure case: <name>" lines), so the failure-path block cannot be checked (fail closed)`;
  const want = `expected one line per failure case of Spec 137 section 7.6: "<case>: applies, <where in the plan>" or "<case>: not applicable, <reason of 30 or more characters>", for each of: ${cases.join('; ')}`;
  const seen = new Set();
  const problems = [];
  for (const x of String(planField).split('\n').map((l) => l.trim())) {
    const m = /^[-*]?\s*([^:]+?):\s*(applies|not applicable),\s*(.*)$/.exec(x);
    if (!m) continue;
    const c = cases.find((k) => k.toLowerCase() === m[1].trim().toLowerCase());
    if (!c) continue;
    if (seen.has(c)) problems.push(`case "${c}" has two lines`);
    seen.add(c);
    const why = m[3].replace(/\s+/g, ' ').trim();
    if (m[2] === 'applies' && why === '') problems.push(`case "${c}": applies names no place in the plan`);
    if (m[2] === 'not applicable' && why.length < 30) problems.push(`case "${c}": the reason is ${why.length} characters (30 or more are needed)`);
  }
  if (seen.size === 0) return `${taskId}: the plan has no failure-path block; ${want}`;
  for (const c of cases) if (!seen.has(c)) problems.push(`case "${c}" has no line`);
  return problems.length ? `${taskId}: the failure-path block of the plan: ${problems.join('; ')}; ${want}` : null;
}
/** The trimmed lines of a plan field outside its fenced blocks, with their fence state ([{text, fenced}]). */
const planLines = (planField) => {
  let fence = false;
  return String(planField).split('\n').map((raw) => {
    if (/^\s{0,3}(?:`{3,}|~{3,})/.test(raw)) { fence = !fence; return { text: raw.trim(), fenced: true }; }
    return { text: raw.trim(), fenced: fence };
  });
};
/** task-541 P3 (RR-1085): the rulings log under HOME (process.env.HOME only; a missing HOME is a refusal, never a fallback). */
export const RULINGS_LOG = 'Buildo-scratch/queues-20261113/MORNING-DECISIONS.md';
/** The marked quotes of a plan field: one per line, at the start of a trimmed line (an optional "- " bullet), outside fenced blocks; a source or id in angle brackets, or RR-NNNN itself, is a template and skipped. */
export function markedQuotes(planField) {
  const out = [];
  for (const { text, fenced } of planLines(planField)) {
    if (fenced) continue;
    const t = text.replace(/^- /, '');
    const m = /^(Mock|Ruling):\s+(\S+)\s+"(.*)"\s*$/.exec(t);
    if (!m) continue;
    if (m[2].startsWith('<') || m[2] === 'RR-NNNN') continue;
    out.push({ kind: m[1], source: m[2], text: m[3], line: text });
  }
  return out;
}
/** The lines of the RR-NNNN section of the rulings log text ([{n, text}] with the log's line numbers), or null when the log has no "## RR-NNNN" heading. */
function rulingSection(logText, id) {
  const lines = logText.split('\n');
  const at = lines.findIndex((l) => new RegExp(`^## ${id}(?!\\d)`).test(l));
  if (at < 0) return null;
  const out = [];
  for (let i = at; i < lines.length; i += 1) { if (i > at && lines[i].startsWith('## ')) break; out.push({ n: i + 1, text: lines[i] }); }
  return out;
}
const MOCK_FORM = `quote it as Mock: ~/${RULINGS_LOG} "<text>"`;
/**
 * task-541 P3: the refusals of the marked quotes of a plan field ([] when every quote is found): a Mock quote passes only when its file (repo-relative, or ~/ under home) is readable and one of
 * its lines contains the text exactly; a Ruling quote only when the RR-NNNN section of the rulings log exists and one of its lines contains the text exactly. No whitespace is squashed.
 * An unreadable source refuses (fail closed). Unmarked quotes are not checked (the stated limit).
 */
export function quoteErrors({ planField, root, home }) {
  const errs = [];
  const qs = markedQuotes(planField);
  if (qs.length === 0) return errs;
  const cache = new Map();
  const read = (abs) => { if (!cache.has(abs)) { try { cache.set(abs, fs.readFileSync(abs, 'utf8')); } catch { cache.set(abs, null); } } return cache.get(abs); };
  for (const q of qs) {
    const name = `${q.kind}: ${q.source} "${q.text.length > 60 ? `${q.text.slice(0, 60)}...` : q.text}"`;
    if (q.text === '') { errs.push(`the quote ${name} is empty`); continue; }
    const needsHome = q.kind === 'Ruling' || q.source.startsWith('~/');
    if (needsHome && !home) { errs.push(`the quote ${name}: HOME is not set, the source cannot be read`); continue; }
    if (q.kind === 'Ruling') {
      if (!/^RR-\d{4,}$/.test(q.source)) { errs.push(`the quote ${name}: ${q.source} is not a ruling id of the form RR-NNNN`); continue; }
      const log = read(path.join(home, RULINGS_LOG));
      if (log === null) { errs.push(`the quote ${name}: the rulings log ~/${RULINGS_LOG} cannot be read`); continue; }
      const sec = rulingSection(log, q.source);
      if (!sec) { errs.push(`the quote ${name}: ${q.source} has no heading: ${MOCK_FORM}`); continue; }
      if (!sec.some((l) => l.text.includes(q.text))) errs.push(`the quote ${name} is not on any line of the ${q.source} section of ~/${RULINGS_LOG} (copy it with node scripts/analysis/rule-lists.mjs quote --ruling ${q.source} --find "<text>")`);
      continue;
    }
    const abs = q.source.startsWith('~/') ? path.join(home, q.source.slice(2)) : path.join(root, q.source);
    const text = read(abs);
    if (text === null) { errs.push(`the quote ${name}: the mock file ${q.source} cannot be read`); continue; }
    if (!text.split('\n').some((l) => l.includes(q.text))) errs.push(`the quote ${name} is not on any line of ${q.source} (copy it with node scripts/analysis/rule-lists.mjs quote --mock ${q.source} --find "<text>")`);
  }
  return errs;
}
/**
 * task-541 P5: the refusals of the database line ([] when fine). It applies when the Files line names a migrations/*.sql path absent at the board HEAD (headHas) or a fenced block of the
 * plan holds CREATE TABLE; then the plan carries one line per table 'Table <name>: REVOKE ALL ON <name> FROM anon, authenticated; ENABLE ROW LEVEL SECURITY' (the REVOKE for that name and
 * the words ENABLE ROW LEVEL SECURITY, case-insensitive, whitespace squashed; the Spec 114 default), or 'Database: adds no table, <reason of 30 or more characters>'. Every table named
 * after CREATE TABLE in a fenced block needs its own Table line. Stated limit: a table added by a migration neither on the Files line nor written as CREATE TABLE in the plan is not seen.
 */
export function databaseErrors({ planField, entries, headHas }) {
  const newMig = (entries ?? []).filter((e) => /^migrations\/[^/]+\.sql$/.test(e) && !headHas(e));
  const lines = planLines(planField);
  const created = [...new Set(lines.filter((l) => l.fenced).flatMap((l) => [...l.text.matchAll(/\bcreate\s+table\s+(?:if\s+not\s+exists\s+)?([A-Za-z_][\w.]*)/gi)].map((m) => m[1])))];
  if (newMig.length === 0 && created.length === 0) return [];
  const why = newMig.length ? `the Files line names the new migration ${newMig.join(', ')}` : `a fenced block of the plan creates ${created.join(', ')}`;
  const form = "'Table <name>: REVOKE ALL ON <name> FROM anon, authenticated; ENABLE ROW LEVEL SECURITY' (one line per table; Spec 114 default, docs/specs/00-architecture/114_rls_policy_catalog.md) or 'Database: adds no table, <reason of 30 or more characters>'";
  const outside = lines.filter((l) => !l.fenced).map((l) => l.text.replace(/^[-*]\s*/, ''));
  const tables = outside.map((t) => /^Table\s+([^\s:]+):\s*(.*)$/.exec(t)).filter(Boolean);
  const none = outside.map((t) => /^Database:\s*adds no table,\s*(.*)$/.exec(t)).filter(Boolean);
  const errs = [];
  for (const m of tables) {
    const name = m[1].toLowerCase();
    const body = m[2].replace(/\s+/g, ' ').toLowerCase();
    if (!body.includes(`revoke all on ${name} from anon, authenticated`)) errs.push(`the line "Table ${m[1]}: ..." has no REVOKE ALL ON ${m[1]} FROM anon, authenticated`);
    if (!body.includes('enable row level security')) errs.push(`the line "Table ${m[1]}: ..." has no ENABLE ROW LEVEL SECURITY`);
  }
  for (const c of created) if (!tables.some((m) => m[1].toLowerCase() === c.toLowerCase())) errs.push(`the table ${c} (CREATE TABLE in a fenced block) has no Table line`);
  if (tables.length === 0 && created.length === 0) {
    if (none.length === 0) errs.push(`the plan has neither a Table line nor a Database line`);
    for (const m of none) { const r = m[1].replace(/\s+/g, ' ').trim(); if (r.length < 30) errs.push(`the Database line's reason is ${r.length} characters (30 or more are needed)`); }
  }
  return errs.map((e) => `${e} (${why}): ${form}`);
}
/**
 * task-541 P4 (RR-1085): the claimed ids of a plan field: the trimmed lines outside fenced blocks that begin "Ids claimed:" (a bullet, bold or backticked line never begins so).
 * "Ids claimed: none" or a comma list of MF-N, FE-N, MB-N and "migration N". Returns {lines, ids: [{kind, n, id, folder}], error}; error names no line, two lines or a token it cannot read.
 */
export function idsClaimed(planField) {
  const found = planLines(planField).filter((l) => !l.fenced && l.text.startsWith('Ids claimed:')).map((l) => l.text.slice('Ids claimed:'.length).trim());
  const form = '"Ids claimed: none" or "Ids claimed: MF-141, FE-70, MB-122, migration 347" (the MF, FE and MB ids and migration numbers the plan claims; Spec 137 section 7.1)';
  if (found.length === 0) return { lines: 0, ids: [], error: `the plan has no "Ids claimed:" line; expected ${form}` };
  if (found.length > 1) return { lines: found.length, ids: [], error: `the plan has ${found.length} "Ids claimed:" lines; expected one: ${form}` };
  if (found[0] === 'none') return { lines: 1, ids: [], error: null };
  const ids = [];
  for (const tok of found[0].split(',').map((x) => x.trim())) {
    const k = /^(MF|FE|MB)-(\d+)$/.exec(tok);
    const g = /^migration (\d+)$/.exec(tok);
    if (k) ids.push({ kind: k[1], n: Number(k[2]), id: tok, folder: `${k[1]}-${Number(k[2])}` });
    else if (g) ids.push({ kind: 'mig', n: Number(g[1]), id: tok, folder: `mig-${Number(g[1])}` });
    else return { lines: 1, ids: [], error: `the "Ids claimed:" token "${tok}" cannot be read; expected ${form}` };
  }
  return { lines: 1, ids, error: null };
}
/** task-493 F7 (a): the refusal of a plan field that lacks the exact known-traps line or a block with one line per trap 1..N ("n: applies, <where>" or "n: not applicable, <reason of 30+>"); null when fine. */
export function knownTrapsError(planField, kt, taskId) {
  const lines = String(planField).split('\n').map((x) => x.trim());
  if (!lines.includes(kt.line)) return `${taskId}: the plan lacks the known-traps line "${kt.line}" (print it, with the traps, by node scripts/analysis/backlog-brief.mjs --task ${taskId} --lane <lane> --planner; Spec 137 section 7.6)`;
  const N = kt.items.length;
  const want = `expected one line per trap 1..${N}: "1: applies, <where in the plan>" or "1: not applicable, <reason of 30 or more characters>", and so on through ${N}`;
  const seen = new Map();
  const problems = [];
  for (const x of lines) {
    const m = /^[-*]?\s*(\d+):\s*(applies|not applicable),\s*(.*)$/.exec(x);
    if (!m) continue;
    const n = Number(m[1]);
    if (n < 1 || n > N) { problems.push(`line "${x.slice(0, 40)}" names a trap outside 1..${N}`); continue; }
    if (seen.has(n)) problems.push(`trap ${n} has two lines`);
    seen.set(n, true);
    const why = m[3].replace(/\s+/g, ' ').trim();
    if (m[2] === 'applies' && why === '') problems.push(`trap ${n}: applies names no place in the plan`);
    if (m[2] === 'not applicable' && why.length < 30) problems.push(`trap ${n}: the reason is ${why.length} characters (30 or more are needed)`);
  }
  for (let n = 1; n <= N; n += 1) if (!seen.has(n)) problems.push(`trap ${n} has no line`);
  return problems.length ? `${taskId}: the Known traps block of the plan: ${problems.slice(0, 4).join('; ')}${problems.length > 4 ? '; ...' : ''}; ${want}` : null;
}
/** task-493 F4 (RR-0712 item 3): the refusal of a card whose type is not build or fix while its Files line names a src/, scripts/, mobile/ or migrations/ path (null when fine). */
export function codeTypeError(taskId, type, body) {
  const t = String(type ?? '').toLowerCase();
  if (t === 'build' || t === 'fix') return null;
  const code = (filesEntries(`Files: ${filesText(body)}`) ?? []).filter((e) => /^(src|scripts|mobile|migrations)\//.test(e));
  if (code.length === 0) return null;
  return `${taskId} is type ${t || '(none)'}: a card that names code files must be type build or fix: backlog task edit ${taskId} --type build (code path ${code[0]}; a card with another type gets no plan review, no launch gate and no output lens set)`;
}
/**
 * task-493 D5 (F6; RR-0710, RR-0712 item 6, RR-0716): the review size bound, the one copy of the rule (scripts/deepseek-review.js enforces it on every call; plan-prep review passes it to its spawns).
 * A bound above the default 120000 needs both the value (--max-chars N, or DEEPSEEK_REVIEW_MAX_CHARS) and a ruling id (--ruling RR-NNNN, or DEEPSEEK_REVIEW_RULING); the value is a positive integer
 * not above 200000. The id is recorded, not verified (rulings sit in MORNING-DECISIONS.md outside the repo; decisionExists reads backlog/decisions only). Returns {max, ruling, raised, line, error}.
 */
export const BOUND_CEILING = 200000;
export function sizeBound({ flagMax, flagRuling, env = {} } = {}) {
  const pick = (f, e) => (f !== undefined && f !== true && f !== '' ? String(f) : e !== undefined && e !== '' ? String(e) : undefined);
  const rawMax = pick(flagMax, env.DEEPSEEK_REVIEW_MAX_CHARS);
  const ruling = pick(flagRuling, env.DEEPSEEK_REVIEW_RULING);
  const err = (m) => ({ max: BOUND, ruling: null, raised: false, line: `Size bound: ${BOUND} (default)`, error: m });
  if (flagMax === true || flagRuling === true) return err('--max-chars and --ruling each take a value: --max-chars N --ruling RR-NNNN');
  if (ruling !== undefined && !/^RR-\d{4}$/.test(ruling)) return err(`the ruling id ${ruling} is not of the form RR-NNNN (pass --max-chars N --ruling RR-NNNN)`);
  if (rawMax === undefined) return { max: BOUND, ruling: ruling ?? null, raised: false, line: `Size bound: ${BOUND} (default)`, error: null };
  if (!/^\d+$/.test(rawMax) || Number(rawMax) <= 0) return err(`the size bound ${rawMax} is not a positive integer (pass --max-chars N --ruling RR-NNNN)`);
  const max = Number(rawMax);
  if (max > BOUND_CEILING) return err(`the size bound ${max} is over the ${BOUND_CEILING} ceiling (RR-0716)`);
  if (max > BOUND && ruling === undefined) return err(`a size bound above ${BOUND} (here ${max}) needs --max-chars N --ruling RR-NNNN, so the raise is on record (RR-0710); DEEPSEEK_REVIEW_MAX_CHARS set without DEEPSEEK_REVIEW_RULING is refused`);
  const raised = max > BOUND;
  return { max, ruling: ruling ?? null, raised, line: raised ? `Size bound: ${max} (${ruling})` : max < BOUND ? `Size bound: ${max} (lowered)` : `Size bound: ${max} (default)`, error: null };
}
export function trackedFiles(root) {
  const r = spawnSync('git', ['-c', 'core.quotepath=false', 'ls-files', '-z'], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 28, env: gitFreeEnv() });
  if (r.status !== 0) throw new Error(`git ls-files failed in ${root}: ${String(r.stderr).trim().split('\n')[0]}`);
  return r.stdout.split('\0').filter(Boolean);
}

/** The globs of a row: literal, or read from an existing path map (globs_from). Throws when a map key is missing or empty. */
export function rowGlobs(row, root) {
  if (Array.isArray(row.globs)) return row.globs;
  const { file, key } = row.globs_from ?? {};
  if (!file || !key) throw new Error(`row ${row.id}: needs globs or globs_from {file, key}`);
  const v = JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'))[key];
  if (!Array.isArray(v) || v.length === 0) throw new Error(`row ${row.id}: globs_from ${file} key ${key} is not a non-empty glob list`);
  return v;
}

// ---- sections: fence aware headings; a section runs to the next heading of the same or a higher level ----
export function headings(text) {
  const out = []; let fence = null; let off = 0;
  text.split('\n').forEach((raw, i) => {
    const ln = raw.replace(/\r$/, ''); // some specs are CRLF; offsets still count the \r
    // CommonMark fences: an opener is 3+ backticks or tildes (a backtick opener's info string has no backtick, so inline text in triple backticks is not one); a closer is the same character only
    const open = /^\s{0,3}(`{3,}|~{3,})(.*)$/.exec(ln);
    if (fence) { if (new RegExp('^\\s{0,3}' + (fence[0] === '`' ? '`' : '~') + '{' + fence.length + ',}\\s*$').test(ln)) fence = null; }
    else if (open && !(open[1][0] === '`' && open[2].includes('`'))) fence = open[1];
    else {
      const m = /^(#{1,6})\s+(.*)$/.exec(ln);
      if (m) out.push({ level: m[1].length, title: m[2].replace(/^[^\p{L}\p{N}]+/u, '').trim(), offset: off, line: i + 1 });
    }
    off += raw.length + 1;
  });
  return out;
}
/** The section whose heading starts with `selector` (after leading emoji and punctuation); throws unless exactly one heading matches. */
export function sectionText(text, selector) {
  const hs = headings(text);
  const hit = hs.filter((h) => h.title.startsWith(selector));
  if (hit.length === 0) throw new Error(`selector "${selector}" matches no heading`);
  if (hit.length > 1) throw new Error(`selector "${selector}" matches ${hit.length} headings (lines ${hit.map((h) => h.line).join(', ')})`);
  const h = hit[0];
  const next = hs.find((x) => x.offset > h.offset && x.level <= h.level);
  return `${text.slice(h.offset, next ? next.offset : text.length).trimEnd()}\n`;
}
/** The text blocks of a list: the whole file, or one block per section selector. Throws when the file or a selector is not there. */
export function listBlocks(list, root, id = '?') {
  // task-423: a joined list (joinLists) is its member lists in order, each whole; the label names the member
  if (Array.isArray(list.members)) return list.members.flatMap((m) => listBlocks(m, root, m.id).map((b) => ({ label: `${m.id}: ${b.label}`, text: b.text })));
  const f = path.join(root, list.file);
  if (!fs.existsSync(f)) throw new Error(`list ${id}: file ${list.file} is missing`);
  const text = fs.readFileSync(f, 'utf8');
  if (list.whole) return [{ label: 'whole file', text: text.endsWith('\n') ? text : `${text}\n` }];
  if (!Array.isArray(list.sections) || list.sections.length === 0) throw new Error(`list ${id}: needs whole or sections`);
  return list.sections.map((s) => { try { return { label: s, text: sectionText(text, s) }; } catch (e) { throw new Error(`list ${id} (${list.file}): ${e.message}`); } });
}

/** The id of the virtual list that joins the resolved lists (task-423); a table list may not use it. */
export const JOINED_ID = 'rules';
/** task-438 (FINAL.3, RR-0385 item 2, decision-170): the seat of a rule list. A list whose file is the engineering standards goes to the engineering seat (lens-engineering.md), every other list, and the joined list, to compliance. */
export const ENG_FILE = 'docs/specs/00_engineering_standards.md';
export const seatOf = (l) => (l.file === ENG_FILE ? 'engineering' : 'compliance');
/**
 * task-423 (PROTOCOL.SIMPLE, adjustment 1): a copy of the table with one extra list `rules`: the given lists joined WHOLE, in table order, nothing cut. The existing code (listBlocks, partsFor, renderLensInput,
 * the close check's whole-list recompute) reads it like any table list, so the lists are packed by size and one compliance call set covers all of them. Throws when an id is not in the table.
 */
export function joinLists(table, ids) {
  const want = new Set(ids);
  for (const id of want) if (id === JOINED_ID || !table.lists?.[id]) throw new Error(`cannot join: list ${id} is not in the table`);
  const sorted = Object.keys(table.lists).filter((k) => want.has(k));
  return { ...table, lists: { ...table.lists, [JOINED_ID]: { file: `the ${sorted.length} resolved lists (${sorted.join(', ')})`, generated_by: 'joined', whole: true, members: sorted.map((id) => ({ id, ...table.lists[id] })) } } };
}

// ---- validation ----
export function validateTable(table, root) {
  const bad = [];
  let tracked = [];
  try { tracked = trackedFiles(root); } catch (e) { return [e.message]; }
  const any = (g) => { const re = globToRegExp(g); return tracked.some((t) => re.test(t)); };
  if (!table.lists || typeof table.lists !== 'object') bad.push('lists: missing');
  for (const [id, l] of Object.entries(table.lists ?? {})) {
    if (!l || typeof l !== 'object') { bad.push(`list ${id}: not an object`); continue; } // T10 (task-453): a null list is a problem line, not a TypeError
    if (id === JOINED_ID) { bad.push(`list ${id}: the id "${JOINED_ID}" is the joined list of lens-input --list ${JOINED_ID} (task-423); name the list otherwise`); continue; }
    if (typeof l.generated_by !== 'string' || !l.generated_by) bad.push(`list ${id}: generated_by missing (a generator path or "hand-written")`);
    if (Boolean(l.whole) === Array.isArray(l.sections)) bad.push(`list ${id}: needs exactly one of whole or sections`);
    try { listBlocks(l, root, id); } catch (e) { bad.push(e.message); }
  }
  if (!Array.isArray(table.rows)) bad.push('rows: missing');
  const seen = new Set();
  for (const [ri, row] of (Array.isArray(table.rows) ? table.rows : []).entries()) {
    if (!row || typeof row !== 'object') { bad.push(`rows[${ri}]: not an object`); continue; } // T10 (task-453)
    if (seen.has(row.id)) bad.push(`row ${row.id}: duplicate id`); seen.add(row.id);
    for (const l of row.lists ?? []) if (!table.lists?.[l]) bad.push(`row ${row.id}: list ${l} is not defined`);
    if (!row.why) bad.push(`row ${row.id}: why missing`);
    if (row.not !== undefined && !(Array.isArray(row.not) && row.not.every((s) => typeof s === 'string' && s))) bad.push(`row ${row.id}: not must be a list of globs`);
    if (row.imports_from !== undefined && !(Array.isArray(row.imports_from) && row.imports_from.every((s) => typeof s === 'string' && s))) bad.push(`row ${row.id}: imports_from must be a list of paths`);
    let globs = [];
    try { globs = rowGlobs(row, root); } catch (e) { bad.push(e.message); continue; }
    if (Array.isArray(row.globs)) for (const g of globs) { if (!any(g)) bad.push(`row ${row.id}: glob ${g} matches no tracked path`); }
    else if (!tracked.some((t) => matchesAny(globs, t))) bad.push(`row ${row.id}: globs_from ${row.globs_from.key} matches no tracked path`);
  }
  for (const g of table.exempt ?? []) if (!any(g)) bad.push(`exempt glob ${g} matches no tracked path`);
  if (table.light !== undefined) for (const k of ['allow', 'not', 'records']) for (const g of Array.isArray(table.light?.[k]) ? table.light[k] : []) if (!any(g)) bad.push(`light.${k} glob ${g} matches no tracked path (task-547)`); // task-547: skipped when the table has no light key
  const d = table.no_files_default;
  if (d && !(table.rows ?? []).some((r) => r.id === d.row)) bad.push(`no_files_default: row ${d.row} is not defined`);
  for (const [k, id] of Object.entries(table.increment_docs ?? {})) if (!table.lists?.[id]) bad.push(`increment_docs ${k}: list ${id} is not defined`);
  // V2.LIST (task-406): the always-attached lists cannot be switched off by leaving the keys out
  if (!Array.isArray(table.every_task) || table.every_task.length === 0) bad.push('every_task: missing or empty (the lists every task gets: the plan protocol)');
  else for (const id of table.every_task) if (!table.lists?.[id]) bad.push(`every_task: list ${id} is not defined`);
  // task-453 (RR-0440, RR-0450, RR-0452): output_off, when present, is a list of list ids (a typo fails closed, it never switches a list off silently)
  // task-460 (RR-0457, RR-0458, RR-0459): it may name any defined list (own keys of lists), not only every_task ids
  if (table.output_off !== undefined) { if (!Array.isArray(table.output_off)) bad.push('output_off: must be a list of list ids'); else for (const id of table.output_off) if (!Object.hasOwn(table.lists ?? {}, id)) bad.push(`output_off: list ${id} is not defined`); }
  for (const k of Object.keys(table.increment_docs ?? {})) {
    const m = table.milestone_docs?.[k];
    if (!Array.isArray(m) || m.length === 0) bad.push(`milestone_docs: increment letter ${k} has no milestone list`);
    else for (const id of m) if (!table.lists?.[id]) bad.push(`milestone_docs ${k}: list ${id} is not defined`);
  }
  for (const k of table.kinds ?? []) {
    if (!k.id || !k.label || !k.files) bad.push(`kinds: ${k.id ?? '?'} needs id, label and files`);
    else { try { const r = resolveTask({ table, root, body: `Files: ${k.files}`, type: k.type ?? 'build', letter: k.letter, tracked }); if (r.error) bad.push(`kinds ${k.id}: ${r.error}`); else { const miss = verifyResolved(table, r, k.letter, k.type ?? 'build'); if (miss.length) bad.push(`kinds ${k.id}: ${miss.join('; ')}`); } } catch (e) { bad.push(`kinds ${k.id}: ${String(e.message).split('\n')[0]}`); } }
  }
  return bad;
}

// ---- resolution ----
/** The Files line of a task body: the entries after the first `Files:` (start of a line, or inline), or null when there is none. */
export function filesEntries(body) {
  const m = /(?:^|\s)Files:[ \t]*(.*)$/m.exec(String(body));
  const e = m ? m[1].split(',').map((s) => s.trim().replace(/^\.\//, '')).filter(Boolean) : [];
  return e.length ? e : null;
}
/** The raw text of the first `Files:` line (what the launch brief and the lens set read), '' when there is none. */
export const filesText = (body) => /(?:^|\s)Files:[ \t]*(.*)$/m.exec(String(body))?.[1] ?? '';

// ---- task-547 (TOOLS.LIGHT; RR-1115, RR-1120, RR-1121, RR-1126, RR-1128, RR-1130; Spec 137 7.1): the one light path. One function, lightErrors, judges the changed paths of a card
// marked "Path: light" at launch (backlog-lane.mjs through the plan gate, dry run included), at each commit that stages code (check-task-files.mjs) and at close (check-lane-close.mjs).
/** True when the Description section of a card (the first DESCRIPTION BEGIN to END block) holds the line "Path: light"; a card without the section is unmarked. */
export function isLight(text) {
  const m = /<!-- SECTION:DESCRIPTION:BEGIN -->([\s\S]*?)<!-- SECTION:DESCRIPTION:END -->/.exec(String(text ?? ''));
  return Boolean(m) && /^Path:[ \t]*light[ \t]*$/m.test(m[1]);
}
/** The `git diff --name-status --no-renames` text as [{status, path}] (status: the first letter of the git status column). */
export const parseNameStatus = (stdout) => String(stdout ?? '').split('\n').filter((l) => l.includes('\t')).map((l) => { const [s, ...p] = l.split('\t'); return { status: s.trim().charAt(0), path: p.join('\t') }; }).filter((c) => c.path);
/** The launch view of a Files line: [{status, path}] per entry; `listed(entry)` gives the tracked paths of the entry (git ls-files). A `*` or `?` is 'glob'; a trailing slash or a listing other than exactly [entry] is 'dir'; an empty listing is 'A' (not tracked); otherwise 'M'. */
export function filesChanges(entries, listed) {
  return (entries ?? []).map((e0) => {
    const e = String(e0).replace(/^\.\//, '');
    if (/[*?]/.test(e)) return { status: 'glob', path: e };
    if (e.endsWith('/')) return { status: 'dir', path: e };
    const l = (listed(e) ?? []).filter(Boolean);
    return { status: l.length === 0 ? 'A' : l.length === 1 && l[0] === e ? 'M' : 'dir', path: e };
  });
}
/** The four report paths of the words guard (RR-1130): page-text.json (the authored input), report-presentation.json and report-v2.decl.json (seed-report-v2.mjs --write), the landing sample (report-page-capture.ts). */
export const LIGHT_WORDS = { T: 'scripts/surfaces/_schema/report-v2-seed/page-text.json', P: 'scripts/surfaces/_schema/report-presentation.json', D: 'scripts/surfaces/_schema/report-v2.decl.json', S: 'scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json' };
const LIGHT_FULL = 'the card goes to the full path (Spec 137 7.1)';
const WORDS_KEY = /legal|sponsored|not_evaluated|pending/;
/**
 * The refusals of a light card's changed paths ([] when it qualifies). `changes`: [{status, path}] (status M, A, D, glob or dir); `light`: the table's light key; `read` ({before(p), after(p)},
 * text or null): when given and a report words path or a *.content.json changed, wordsOnly runs too (the commit and the close pass it; the launch does not). Fails closed on a missing key.
 */
export function lightErrors({ changes, light, read = null }) {
  if (!light || typeof light !== 'object' || !Array.isArray(light.allow) || !Array.isArray(light.records)) return ['light: the rule-list table has no light.allow or light.records list (scripts/analysis/rule-lists.json): a light card is refused (fail closed)'];
  const not = Array.isArray(light.not) ? light.not : [];
  const errors = [];
  for (const { status, path: p } of changes ?? []) {
    if (matchesAny(light.records, p)) continue;
    if (status === 'glob' || status === 'dir') errors.push(`light: the Files entry ${p} is a ${status === 'glob' ? 'glob' : 'directory'}: every entry of a light card is an exact file; ${LIGHT_FULL}`);
    else if (!matchesAny(light.allow, p)) errors.push(`light: ${p} is off light.allow (scripts/analysis/rule-lists.json); ${LIGHT_FULL}`);
    else if (matchesAny(not, p)) errors.push(`light: ${p} is on light.not (sign-in, payments, legal text, account deletion or a shared guard); ${LIGHT_FULL}`);
    else if (status !== 'M') errors.push(`light: ${p} has status ${status === 'A' ? 'A (a new file)' : status}: a light card only modifies existing files; ${LIGHT_FULL}`);
  }
  const paths = (changes ?? []).map((c) => c.path);
  if (read && paths.some((p) => Object.values(LIGHT_WORDS).includes(p) || /\.content\.json$/.test(p))) errors.push(...wordsOnly(read, paths));
  return errors;
}
/**
 * The words guard of a light card (RR-1130 as the grounder ruled): a words-only edit of an existing report text. `read.before(p)` and `read.after(p)` give the text or null (absent); `paths`
 * the changed paths (each *.content.json among them is judged). page-text.json: only `texts` may change ($comment ignored), the same key set, each changed value a non-empty string, no
 * changed key matching legal, sponsored, not_evaluated or pending, the same {token}s; a content.json: no such key added, removed or changed; report-presentation.json equals before outside
 * `page` and its `page` equals the page-text.json texts; report-v2.decl.json equals before outside provenance.inputs_sha256_16, which moves only with page-text.json; the landing sample
 * changes only with page-text.json. Digits are not compared (the station digit audit holds them). Unparseable JSON is refused.
 */
export function wordsOnly(read, paths = []) {
  const errors = [];
  const say = (m) => errors.push(`words: ${m}; ${LIGHT_FULL}`);
  const get = (p) => { try { return { b: read.before(p) ?? null, a: read.after(p) ?? null }; } catch (e) { say(`${p} cannot be read (${String(e?.message ?? e).split('\n')[0]}) (fail closed)`); return null; } };
  const parse = (p, text, side) => { if (text === null) return null; try { return JSON.parse(text); } catch { say(`${p} (${side}) is not valid JSON`); return undefined; } };
  const obj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
  const without = (o, k) => { const c = { ...o }; delete c[k]; return c; };
  const same = (x, y) => JSON.stringify(x) === JSON.stringify(y);
  const tokens = (s) => (String(s).match(/\{[^}]+\}/g) ?? []).sort().join(' ');
  const { T, P, D, S } = LIGHT_WORDS;
  const t = get(T); if (!t) return errors;
  const tChanged = t.b !== t.a;
  let tAfter = null; // the texts of page-text.json after, when readable
  {
    const b = parse(T, t.b, 'before'); const a = parse(T, t.a, 'after');
    if (b !== undefined && a !== undefined) {
      if (tChanged && (b === null || a === null)) say(`${T} is ${b === null ? 'added' : 'removed'}: only the words of an existing report text may change`);
      else if (a !== null && (!obj(a) || !obj(a.texts))) say(`${T} has no texts object`);
      else if (a !== null) {
        tAfter = a.texts;
        if (tChanged) {
          if (!obj(b) || !obj(b.texts)) say(`${T} (before) has no texts object`);
          else {
            if (!same(without(without(b, '$comment'), 'texts'), without(without(a, '$comment'), 'texts'))) say(`${T}: a member other than texts and $comment changed`);
            const kb = Object.keys(b.texts); const ka = Object.keys(a.texts);
            const added = ka.filter((k) => !Object.hasOwn(b.texts, k)); const removed = kb.filter((k) => !Object.hasOwn(a.texts, k));
            if (added.length || removed.length) say(`${T}: the key set of texts changed (${[...added.map((k) => `added ${k}`), ...removed.map((k) => `removed ${k}`)].slice(0, 6).join(', ')}): a new, split or removed report text is full path (RR-1115)`);
            for (const k of ka.filter((x) => Object.hasOwn(b.texts, x) && b.texts[x] !== a.texts[x])) {
              const v = a.texts[k];
              if (typeof v !== 'string' || !/\S/.test(v)) say(`${T}: texts.${k} is not a non-empty string`);
              else if (WORDS_KEY.test(k)) say(`${T}: texts.${k} changed: a legal, sponsored, not_evaluated or pending text is full path`);
              else if (tokens(b.texts[k]) !== tokens(v)) say(`${T}: texts.${k} changed its {tokens} (${tokens(b.texts[k]) || 'none'} to ${tokens(v) || 'none'})`);
            }
          }
        }
      }
    }
  }
  for (const p of [...new Set(paths)].filter((x) => /\.content\.json$/.test(x))) {
    const c = get(p); if (!c || c.b === c.a) continue;
    const b = parse(p, c.b, 'before'); const a = parse(p, c.a, 'after');
    if (b === undefined || a === undefined) continue;
    const bo = obj(b) ? b : {}; const ao = obj(a) ? a : {};
    const hit = [...new Set([...Object.keys(bo), ...Object.keys(ao)])].filter((k) => !k.startsWith('$') && WORDS_KEY.test(k) && !same(bo[k], ao[k]));
    if (hit.length) say(`${p}: the key(s) ${hit.slice(0, 4).join(', ')} added, removed or changed: a legal, sponsored, not_evaluated or pending text is full path`);
  }
  const pr = get(P);
  if (pr && (pr.b !== pr.a || tChanged)) {
    const b = parse(P, pr.b, 'before'); const a = parse(P, pr.a, 'after');
    if (b !== undefined && a !== undefined) {
      if (!obj(b) || !obj(a)) say(`${P} is missing or not an object`);
      else {
        if (!same(without(b, 'page'), without(a, 'page'))) say(`${P} changed outside page: only page, the generated copy of page-text.json texts, may change (RR-1129, RR-1115)`);
        if (tAfter !== null && !same(a.page, tAfter)) say(`${P}: page is not equal to the texts of ${T} (regenerate with seed-report-v2.mjs --write; a presentation edit without page-text.json is refused)`);
      }
    }
  }
  const de = get(D);
  if (de && de.b !== de.a) {
    const b = parse(D, de.b, 'before'); const a = parse(D, de.a, 'after');
    if (b !== undefined && a !== undefined) {
      const strip = (o) => (obj(o) && obj(o.provenance) ? { ...o, provenance: without(o.provenance, 'inputs_sha256_16') } : o);
      if (!obj(b) || !obj(a)) say(`${D} is missing or not an object`);
      else {
        if (!same(strip(b), strip(a))) say(`${D} changed beyond provenance.inputs_sha256_16`);
        if (!tChanged && b.provenance?.inputs_sha256_16 !== a.provenance?.inputs_sha256_16) say(`${D}: provenance.inputs_sha256_16 moved without ${T}`);
      }
    }
  }
  const sa = get(S);
  if (sa && sa.b !== sa.a && !tChanged) say(`${S} changed without ${T}`);
  return errors;
}
/**
 * The lens set a task type calls for (Spec 08 section 7 rule 4, 08_agents.md:334; task-358): the compliance lens is separate (once per rule list).
 * Plan and output lenses other than compliance, by task type and by the Files line. Shared by the launch brief and the close check.
 * task-460 (RR-0457, RR-0458, RR-0459 MORNING-DECISIONS.md:2377): the output set of a build or fix task is the code review (no ux, no error-paths; no security, RR-0464 :2402, the grounder reads the sensitive files instead); the plan set is unchanged.
 * task-470 (RR-0511 MORNING-DECISIONS.md:2654): the generic plan review (plan-review-deepseek) is off (switch back: put the string back first in plan); security fires on sign-in, money and personal-data
 * words in the Files entries outside docs/ and the test roots (switch back: the task-445 sec line).
 */
// task-470: the test roots, one list (the close check's test-only skip reads it; a protected path, so a lane cannot widen it)
export const TEST_ROOT = /^(?:src\/tests|mobile\/__tests__|scripts\/tests|tests|supabase\/tests)\//;
const SEC_WORDS = /entitlement|auth(?!ored)|stripe|metered|admin|pii|subscri|paywall|checkout|login|signin|signup|password|session|jwt|profile|api\/notifications|api\/onboarding|lib\/supabase|tool-gate|leads\/(?:save|view|feed|detail|flight-board)|lib\/leads\/lead-(?:detail|inspect)-query|parcels\/(?:lookup|lot-size)|(?:api|lib)\/sync/i;
export function lensSet({ type, files }) {
  const code = ['build', 'fix'].includes(String(type ?? '').toLowerCase());
  const surface = /\bmobile\/|src\/app\/|src\/components\/|surfaces\//.test(files);
  const sec = (filesEntries(`Files: ${files}`) ?? []).filter((e) => !/^docs\//.test(e) && !TEST_ROOT.test(e)).some((e) => SEC_WORDS.test(e)); // task-470 (RR-0511): security items only; was task-445 (RR-0391): the six words on the whole line or an entry under src/app/api or src/lib
  return {
    code,
    plan: [...(code && surface ? ['ux'] : []), ...(code ? ['error-paths'] : []), ...(code && sec ? ['security'] : [])],
    out: [...(code ? ['code-review'] : [])],
  };
}
/** The line a grounder restates for every lens output it ruled on: name, sha256 (12 hex) and BUG/DEFER count. */
export const ruledLine = (name, text) => `Ruled: ${name} sha256:${sha256(Buffer.from(text)).slice(0, 12)} findings:${findingsIn([{ name, text }]).length}`;

/** The group letter of a milestone's title ("... [S]" gives "S"), read from backlog/milestones of `root`. */
export function milestoneLetter(root, milestone) {
  const dir = path.join(root, 'backlog/milestones');
  if (!milestone || !fs.existsSync(dir)) return undefined;
  const title = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => parseFM(fs.readFileSync(path.join(dir, f), 'utf8')).fm).find((fm) => String(fm.id) === String(milestone))?.title;
  return /\[([^\]]+)\]\s*$/.exec(String(title ?? ''))?.[1];
}
function candidates(entry, tracked) {
  const e = entry.replace(/^\.\//, '').replace(/\/+$/, '');
  const out = new Set();
  if (!e) return [];
  if (/[*?]/.test(e)) {
    const re = globToRegExp(e);
    for (const t of tracked) if (re.test(t)) out.add(t);
    out.add(e.replace(/\*+/g, 'x').replace(/\?/g, 'x'));
  } else {
    out.add(e); out.add(`${e}/x`);
    for (const t of tracked) if (t === e || t.startsWith(`${e}/`)) out.add(t);
  }
  return [...out];
}
// The module paths a file imports, resolved to repo paths ('@/x' is src/x; a relative path against the file's directory; a bare package is skipped), comments removed. ANCHORED: a
// path matches when it IS the named directory or is under it ("scripts/lib/compute" does not match "scripts/lib/compute-old"); a comment or a string is not an import.
const resolveSpec = (file, spec) => (spec.startsWith('@/') ? `src/${spec.slice(2)}` : spec.startsWith('.') ? path.posix.normalize(path.posix.join(path.posix.dirname(file), spec)) : null);
const importsFrom = (root, file, imps) => {
  const p = path.join(root, file);
  if (!fs.existsSync(p) || !fs.statSync(p).isFile()) return false;
  const text = fs.readFileSync(p, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  for (const m of text.matchAll(/(?:\bfrom\s*|\brequire\s*\(\s*|\bimport\s*\(\s*|^\s*import\s*)['"]([^'"]+)['"]/gm)) {
    const r = resolveSpec(file, m[1]);
    if (r && imps.some((i) => r === i || r.startsWith(`${i}/`))) return true;
  }
  return false;
};
/** True when a changed path is covered by a Files entry (a path prefix on a directory boundary, or a glob), the grammar check-task-files.mjs reads. */
export const coveredBy = (entries, p) => (entries ?? []).some((e0) => { const e = e0.replace(/^\.\//, '').replace(/\/+$/, ''); return /[*?]/.test(e) ? globToRegExp(e).test(p) : p === e || p.startsWith(`${e}/`); });

/**
 * The lists a task attaches. `body`: the task text (the Files line is read from it); `type`: the task type; `letter`: the milestone group letter.
 * Returns {lists, exempt, unmatched} on success, {error} (one line) when refused: no Files line, an unmatched path, or no increment document.
 */
export function resolveTask({ table, root, body, type, letter, tracked }) {
  tracked ??= trackedFiles(root);
  const result = { lists: [], exempt: [], unmatched: [] };
  const byId = new Map();
  const add = (id, rowId, why) => {
    let l = byId.get(id);
    if (!l) {
      const d = table.lists[id];
      if (!d) throw new Error(`row ${rowId}: list ${id} is not defined in the table`);
      l = { id, file: d.file, ...(d.whole ? { whole: true } : { sections: d.sections }), generated_by: d.generated_by, ...(d.status ? { status: d.status } : {}), rows: [], why: [] };
      byId.set(id, l); result.lists.push(l);
    }
    if (!l.rows.includes(rowId)) { l.rows.push(rowId); l.why.push(why); }
  };
  const rows = table.rows.map((row) => ({ row, globs: rowGlobs(row, root) }));
  let entries = filesEntries(body);
  let rowHits = 0;
  if (!entries) {
    const d = table.no_files_default;
    const row = d && d.types.map((x) => x.toLowerCase()).includes(String(type ?? '').toLowerCase()) ? table.rows.find((r) => r.id === d.row) : null;
    if (!row) return { error: `refused: the task has no Files: line, so no rule lists can be attached (add "Files: path, dir/, glob" to the description; only a ${d ? d.types.join('/') : 'record-only'} task defaults to the queue lists)` };
    for (const l of row.lists) add(l, row.id, `${row.why} (no Files line: the record-only default)`);
    entries = [];
  }
  for (const entry of entries) {
    const cands = candidates(entry, tracked);
    const hit = rows.filter(({ row, globs }) => cands.some((c) => matchesAny(globs, c) && !matchesAny(row.not ?? [], c) && (!row.imports_from || importsFrom(root, c, row.imports_from))));
    if (hit.length) { rowHits += 1; for (const { row } of hit) for (const l of row.lists) add(l, row.id, row.why); continue; }
    if (cands.some((c) => matchesAny(table.exempt ?? [], c))) result.exempt.push(entry); else result.unmatched.push(entry);
  }
  if (result.unmatched.length) return { error: `refused: Files path(s) matched by no row of scripts/analysis/rule-lists.json: ${result.unmatched.join(', ')} (add a row to the board's table (a lane's own row applies only when its launch Files line names scripts/analysis/rule-lists.json: land the row on the board under its ruling and merge that named board commit), or fix the Files line); no silent "no rules apply"` };
  if (entries.length > 0 && rowHits === 0 && ['build', 'fix'].includes(String(type ?? '').toLowerCase())) return { error: `refused: the Files line of a ${type} task resolves to no rule list (only exempt paths: ${result.exempt.join(', ')}); a build or fix task must touch at least one governed path` };
  if (letter === undefined && ['build', 'fix'].includes(String(type ?? '').toLowerCase())) return { error: 'refused: the task has no milestone (a build or fix task needs one: its milestone objectives are attached to every review; set the milestone with the backlog CLI)' };
  for (const id of table.every_task ?? []) add(id, 'every-task', 'every task also gets the lists of every_task in scripts/analysis/rule-lists.json (the plan protocol; at the output review of a build or fix task the output_off lists are off)');
  if (letter !== undefined) {
    const id = table.increment_docs?.[letter];
    if (!id) return { error: `refused: no increment requirements document for milestone group [${letter}] in increment_docs of scripts/analysis/rule-lists.json` };
    add(id, 'increment', 'every task also gets the requirements document of its increment (the milestone group letter)');
    const ms = table.milestone_docs;
    if (ms !== undefined) {
      if (!Array.isArray(ms[letter]) || ms[letter].length === 0) return { error: `refused: no milestone objectives list for milestone group [${letter}] in milestone_docs of scripts/analysis/rule-lists.json` };
      for (const id of ms[letter]) add(id, 'milestone', 'every task also gets the objectives sections of its milestone (the milestone group letter)');
    }
  }
  // task-431 (RR-0385 item 7, decision-170; RR-0380 Q1, decision-165): a whole list and a sections list of the same file both resolved: the whole list is kept, the sections list dropped (each rule sent once)
  result.lists = result.lists.filter((l) => l.whole || !result.lists.some((w) => w.whole && w.file === l.file));
  return result;
}

/**
 * What a resolved set is missing: the every_task lists and the milestone lists of the letter (task-406). [] when complete; the table's own every_task key being empty is a problem too.
 * Shared by validate, check-tasks and the close check, so the always-attached lists cannot be skipped by one of them.
 */
export function verifyResolved(table, result, letter, type) {
  const have = new Set((result?.lists ?? []).map((l) => l.id));
  const out = [];
  if (!Array.isArray(table.every_task) || table.every_task.length === 0) out.push('the table has no every_task lists (the plan protocol must be attached to every task)');
  for (const id of table.every_task ?? []) if (!have.has(id)) out.push(`every_task list ${id} is not attached`);
  if (letter === undefined) { if (['build', 'fix'].includes(String(type ?? '').toLowerCase())) out.push('a build or fix task has no milestone: its milestone objectives cannot be attached'); }
  else if (!table.milestone_docs || typeof table.milestone_docs !== 'object') out.push('the table has no milestone_docs (the objectives of each milestone must be attached)');
  else if (!Array.isArray(table.milestone_docs[letter]) || table.milestone_docs[letter].length === 0) out.push(`milestone_docs has no entry for milestone group [${letter}]`);
  else for (const id of table.milestone_docs[letter]) if (!have.has(id)) out.push(`milestone list ${id} is not attached`);
  return out;
}
/** task-453 (RR-0440 MORNING-DECISIONS.md:2265, RR-0450 :2325, RR-0452 :2336): the lists an OUTPUT review of a build or fix task needs: the resolved lists minus the table's output_off (empty or missing: every list). Shared by the close check and the launch brief. */
export const outputLists = (table, lists) => lists.filter((l) => !(table?.output_off ?? []).includes(l.id));

// ---- finding ids (shared with scripts/hooks/check-lane-close.mjs) ----
/** A deliberately loose reading of a finding line (decoration, numbering, quotes, bold, a colon, any case). It must give the same count as the strict FINDING_LINE, else lines were altered. */
const FINDING_LOOSE = /^[\s>*_`"'\-\d.):]*\b(bug|defer)\b[\s*_`"':]*\s*(severity|crit|high|med|low|nit)/i;
export const looseFindingCount = (text) => text.split('\n').filter((ln) => FINDING_LOOSE.test(ln)).length;
export const FINDING_LINE = /^\s*[-*]?\s*(BUG|DEFER)\s+severity=/;
export const isLensOutput = (name) => /^(plan|out)-.+\.txt$/.test(name);
/** [{id, line}] for BUG and DEFER lines of lens outputs [{name, text}]; id = <file stem>#<1-based ordinal among BUG and DEFER lines of that file>. */
export function findingsIn(files) {
  const out = [];
  for (const { name, text } of files) {
    if (!isLensOutput(name)) continue;
    const stem = name.replace(/\.txt$/, '');
    let n = 0;
    for (const ln of text.split('\n')) if (FINDING_LINE.test(ln)) out.push({ id: `${stem}#${++n}`, line: ln.trim() });
  }
  return out;
}

// ---- lens input ----
/**
 * task-375 A6 (his :1546 "or split smaller"; the cut at rows and paragraphs is the orchestrator's reading): a block with no deeper heading is cut between table rows or blank-line
 * paragraphs and the pieces packed in order up to `max`. A row or paragraph that alone passes `max`, or a block with no row or blank line to cut at, is refused naming it (the old throw).
 * A row is judged without its neighbours and, mid-table, without its column header.
 */
function splitFlat(text, max, label, id) {
  const pieces = [];
  let cur = [];
  const flush = () => { if (cur.length) { pieces.push(cur.join('\n')); cur = []; } };
  const lines = text.split('\n');
  const head = /^#{1,6}\s/.test(lines[0]) ? 1 : 0; // the block's own heading line stays with the first piece (a part of only a heading would judge nothing)
  for (const [i, ln] of lines.entries()) {
    if (i < head) cur.push(ln);
    else if (/^\s*\|/.test(ln)) { if (!(head && pieces.length === 0 && cur.length === 1)) flush(); cur.push(ln); flush(); } else if (ln.trim() === '') { if (!(head && pieces.length === 0 && cur.length === 1)) flush(); } else cur.push(ln);
  }
  flush();
  const big = pieces.find((x) => x.length > max);
  if (big) throw Object.assign(new Error(`list ${id}: section "${label}" is ${text.length} characters and has no deeper heading, table row or blank line to split at that fits (a piece of ${big.length} characters; room for list text in one file: ${max})`), { room: true, size: big.length });
  const out = [];
  let acc = [];
  let len = 0;
  for (const x of pieces) {
    if (acc.length && len + x.length + 1 > max) { out.push(acc.join('\n')); acc = []; len = 0; }
    acc.push(x); len += x.length + 1;
  }
  if (acc.length) out.push(acc.join('\n'));
  return out;
}
function splitUnits(text, max, label, id) {
  if (text.length <= max) return [text];
  const subs = headings(text).filter((h) => h.offset > 0);
  if (subs.length === 0) return splitFlat(text, max, label, id);
  const level = Math.min(...subs.map((h) => h.level));
  const cuts = [0, ...subs.filter((h) => h.level === level).map((h) => h.offset), text.length];
  const out = [];
  for (let i = 0; i < cuts.length - 1; i++) {
    const chunk = text.slice(cuts[i], cuts[i + 1]);
    if (chunk.trim()) out.push(...splitUnits(chunk, max, `${label} > ${chunk.split('\n', 1)[0].trim().slice(0, 60)}`, id));
  }
  return out;
}
/** The text of one lens input file, exactly as lens-input writes it (the close check regenerates it from the stamped parts and compares). `list` null: no rule list. `paths` null: material that is not a diff. */
export function renderLensInput({ id, list, part, i, n, material, paths, c, m }) {
  const sel = list ? (list.whole ? 'whole file' : `sections ${list.sections.join('; ')}`) : '';
  const mark = paths ? ` chunk ${c} of ${m}` : '';
  const where = list?.members ? `${list.members.length} lists: ${list.members.map((m) => m.id).join(', ')}` : list ? `${list.file}, ${sel}` : '';
  const what = list ? `RULE LIST ${id} (${where}), part ${i} of ${n}. Judge the material under review against the rules in this part; the other parts of the same list are reviewed in their own runs.` : 'NO RULE LIST: the lens template alone judges the material under review.';
  const head = `${what}${paths ? ` The material is chunk ${c} of ${m} of the change, cut at file boundaries by lens-input; the other chunks are reviewed in their own runs. paths: ${JSON.stringify(paths)}` : ''}`;
  const stamp = `LIST ${list ? id : 'none'} sha256:${sha256(Buffer.from(part))} material sha256:${sha256(Buffer.from(material))} part ${i} of ${n}${mark}`;
  return `${stamp}\n${head}\n\n${part}${MARKER}${material}\n`;
}
/** The prompt hash the review tool writes in its REVIEW header: sha256 of JSON [system, user] for a lens template, the input file as {{PLAN}} and the context as {{SPECS}} (today the tool's placeholder string; a task that passes a real context file passes its text here). */
export function lensPromptHash({ templateText, inputText, context = NO_CONTEXT }) {
  const rt = createRequire(import.meta.url)(path.join(REPO, 'scripts/lib/review-template.js'));
  const split = rt.splitTemplate(templateText);
  const system = split.systemInstruction ?? "You are a focused reviewer. Follow the prompt's output format strictly.";
  const user = rt.substitutePlaceholders(split.userTemplate, { plan: inputText, specs: context, dataContext: '(no live-DB context provided)' });
  return sha256(Buffer.from(JSON.stringify([system, user])));
}

/**
 * The lens input files for one list: [{suffix, text}]. The list part comes first, whole; the material follows. Throws when a part cannot fit (never trims).
 * V2.WHOLE (task-410): when the material leaves no room for a list part and is a git diff, the TOOL cuts it at file boundaries into chunks (packed in diff order, each at most the room
 * left beside the list part); every chunk goes against every list part, files are -p1..-pN chunk by chunk (N = chunks x list parts), and each input is stamped "chunk c of m" with
 * its path list. One file alone over the room is refused naming the file and its size. A diff is always stamped (chunk 1 of 1 when it fits), so the close check reads paths from the stamp.
 * `list` null (a non-compliance lens template): the same chunks with an empty list part, id "none"; such an input is always named -pN, even when it is the only file (task-419).
 */
export function buildLensInputs({ id, list, root, material, templateFile, context = NO_CONTEXT, max = Number(process.env.DEEPSEEK_REVIEW_MAX_CHARS) || BOUND }) {
  const rt = createRequire(import.meta.url)(path.join(REPO, 'scripts/lib/review-template.js'));
  const split = rt.splitTemplate(fs.readFileSync(templateFile, 'utf8'));
  const sys = (split.systemInstruction ?? "You are a focused reviewer. Follow the prompt's output format strictly.").length;
  const k = (split.userTemplate.match(/\{\{PLAN\}\}/g) ?? []).length || 1;
  const fixed = sys + rt.substitutePlaceholders(split.userTemplate, { plan: '', specs: context, dataContext: '(no live-DB context provided)' }).length;
  const avail = Math.floor((max - fixed - 200) / k);
  const room = (msg, size) => Object.assign(new Error(msg), { room: true, size });
  const partsFor = (unitMax) => {
    if (!list) return [''];
    const units = listBlocks(list, root, id).flatMap((b) => splitUnits(b.text, unitMax, b.label, id));
    const parts = [];
    let cur = [];
    let len = 0;
    for (const u of units) {
      if (cur.length && len + u.length + 1 > unitMax) { parts.push(cur.join('\n')); cur = []; len = 0; }
      cur.push(u); len += u.length + 1;
    }
    if (cur.length) parts.push(cur.join('\n'));
    return parts;
  };
  const segs = splitDiff(material);
  let chunks = [{ text: material, paths: segs ? segs.map((s) => s.path) : null }];
  let parts;
  try {
    const unitMax = avail - material.length - RESERVE;
    if (unitMax < (list ? 200 : 0)) throw room(`material is ${material.length} characters; with the lens template (${fixed} fixed characters, the plan placeholder used ${k}x) at most ${avail} characters fit one file, leaving ${unitMax} for the list: split the material (a list is never trimmed)`);
    parts = partsFor(unitMax);
    // F13: the room test above is an estimate; when the FINAL prompt (stamp, head with the path list, marker) of the widest part would pass the bound, the material is chunked too
    const widest = parts.reduce((x, y) => (y.length > x.length ? y : x), '');
    const finalLen = sys + rt.substitutePlaceholders(split.userTemplate, { plan: renderLensInput({ id, list, part: widest, i: parts.length, n: parts.length, material, paths: segs ? chunks[0].paths : null, c: 1, m: 1 }), specs: context, dataContext: '(no live-DB context provided)' }).length;
    if (finalLen > max) throw room(`the input with the rendered head would be ${finalLen} characters, over the ${max} bound`, widest.length);
  } catch (e) {
    if (!e.room || !segs) throw e;
    // the material is a diff: cut it at file boundaries. The list part gets half the room (more when one of its blocks cannot be split), never so much that the largest file cannot ride beside it.
    const big = segs.reduce((x, y) => (y.text.length > x.text.length ? y : x));
    let listRoom = list ? Math.max(0, Math.min(Math.floor(avail / 2), avail - RESERVE - big.text.length)) : 0;
    for (;;) {
      if (avail - RESERVE - listRoom < big.text.length) throw new Error(`file ${big.path} is ${big.text.length} characters of diff and cannot be split inside a file: at most ${avail - RESERVE - listRoom} fit one input beside the rule list part of ${listRoom} (bound ${max}); ${OVER_ROOM}`);
      try { parts = partsFor(listRoom); break; } catch (x) { if (!x.room || !(x.size > listRoom)) throw x; listRoom = x.size; }
    }
    // the room of a chunk is MEASURED (V2.WHOLE fix round): the stamp, the head with the chunk's own path list and the marker are rendered for the longest list part and counted, so a long path list cannot push an input over the bound
    const longest = parts.reduce((x, y) => (y.length > x.length ? y : x), '');
    const promptOf = (paths, text) => sys + rt.substitutePlaceholders(split.userTemplate, { plan: renderLensInput({ id, list, part: longest, i: 99999, n: 99999, material: text, paths, c: 99999, m: 99999 }), specs: context, dataContext: '(no live-DB context provided)' }).length;
    chunks = [];
    for (const s of segs) {
      const last = chunks[chunks.length - 1];
      if (last && promptOf([...last.paths, s.path], last.text + s.text) <= max) { last.text += s.text; last.paths.push(s.path); continue; }
      const alone = promptOf([s.path], s.text);
      if (alone > max) throw new Error(`file ${s.path} is ${s.text.length} characters of diff and cannot be split inside a file: with the rule list part (${longest.length} characters), the stamp and the head the input would be ${alone} characters, over the ${max} bound; ${OVER_ROOM}`);
      chunks.push({ text: s.text, paths: [s.path] });
    }
  }
  const files = [];
  chunks.forEach((ch, ci) => parts.forEach((p, i) => {
    const text = renderLensInput({ id, list, part: p, i: i + 1, n: parts.length, material: ch.text, paths: ch.paths, c: ci + 1, m: chunks.length });
    const prompt = sys + rt.substitutePlaceholders(split.userTemplate, { plan: text, specs: context, dataContext: '(no live-DB context provided)' }).length;
    if (prompt > max) throw new Error(`list ${id}: part ${i + 1} would be ${prompt} characters, over the ${max} bound`);
    const n = ci * parts.length + i + 1;
    // task-419: a rule-list input that is one file keeps the unsuffixed name; a no-list input is always -pN (the close check reads an unsuffixed out-<lens>.txt as a review of the raw diff)
    files.push({ suffix: list && files.length === 0 && chunks.length * parts.length === 1 ? '' : `-p${n}`, text });
  }));
  return files;
}

/**
 * Read a lens input file back: {id, listSha, materialSha, part, parts, listPart, material} or null when it is not one. The close check recomputes the hashes from the text,
 * and checks that the parts of a list together carry the WHOLE list (whitespace aside), so a list cannot be shortened or softened and re-stamped.
 */
export function parseLensInput(text) {
  const m = /^LIST (\S+) sha256:([0-9a-f]{64}) material sha256:([0-9a-f]{64}) part (\d+) of (\d+)(?: chunk (\d+) of (\d+))?\n/.exec(text);
  if (!m) return null;
  const l1 = text.indexOf('\n', text.indexOf('\n') + 1);
  const mi = text.indexOf(MARKER);
  if (l1 < 0 || mi < 0) return null;
  const listPart = text.slice(l1 + 2, mi);
  const material = text.slice(mi + MARKER.length).replace(/\n$/, '');
  const pm = / paths: (\[.*\])$/.exec(text.slice(0, l1));
  let paths = null;
  try { paths = pm ? JSON.parse(pm[1]) : null; } catch { paths = null; }
  return { id: m[1], listSha: m[2], materialSha: m[3], part: Number(m[4]), parts: Number(m[5]), chunk: m[6] === undefined ? undefined : Number(m[6]), chunks: m[7] === undefined ? undefined : Number(m[7]), paths, listPart, material, ok: sha256(Buffer.from(listPart)) === m[2] && sha256(Buffer.from(material)) === m[3] };
}
/** The text of a whole list as the helper reads it (all blocks), for the whole-list comparison. */
export const wholeListText = (list, root, id) => listBlocks(list, root, id).map((b) => b.text).join('');

// ---- task-433 (INPUTS.5, RR-0378 step 6): the rule ids of the sent list part that appear nowhere in a review output ----
/**
 * A report for the grounder, never a gate. ids = the bold ids that start a list line of the list part of a lens input (fe.01, core.3, m.431), in order, unique; a document without such ids gives none.
 * missing = the ids that appear nowhere in the output text (a finding, a MET or REJECT line, or the Rules met line); an id is matched whole, its dot literal (fe.1 is not covered by fe.12).
 */
export function unmentionedRules(inputText, outputText) {
  const p = parseLensInput(inputText);
  if (!p) throw new Error('not a lens input');
  const ids = [...new Set([...p.listPart.matchAll(/^\s*[-*]\s+\*\*([a-z][a-z0-9-]*\.\d+)\*\*/gm)].map((m) => m[1]))];
  const missing = ids.filter((id) => !new RegExp(`(?<![\\w.-])${reEsc(id)}(?![\\w-]|\\.\\d)`).test(outputText));
  return { ids, missing, hasLine: /^Rules met:/m.test(outputText), list: p.id, part: p.part, parts: p.parts };
}

// ---- compliance references (task-375 B1, his :1541 "labelled means i need to know its a compliance document") ----
/**
 * The references a task carries for its resolved lists: one "compliance:<list id> <file>" per list, compared by the id token (the text before the first space). A file path with a comma is entered
 * as "compliance:<list id>" alone (backlog splits --add-ref at commas; ms-9 is the only such list). {add} the entries for lists the task does not carry yet; {remove} the compliance: entries of
 * lists that no longer resolve. `lists` [{id, file}]; `refs` the task's references.
 */
export function complianceRefs(lists, refs) {
  const idOf = (r) => /^compliance:(\S+)/.exec(String(r).trim())?.[1];
  const have = new Map((refs ?? []).filter((r) => idOf(r)).map((r) => [idOf(r), String(r).trim()]));
  const want = new Set(lists.map((l) => l.id));
  return {
    add: lists.filter((l) => !have.has(l.id)).map((l) => (String(l.file).includes(',') ? `compliance:${l.id}` : `compliance:${l.id} ${l.file}`)),
    remove: [...have].filter(([id]) => !want.has(id)).map(([, r]) => r),
  };
}

// ---- the check over every open task, and the generated page (task-406, V2.LIST) ----
/** Every open task (not finished, not DROPPED) of root's backlog/tasks: {resolve: [ids], notYet: [{id, cls, reason}], bad: [lines]}. A task with a Files line that resolves must carry the every_task and milestone lists. */
export function checkTasks({ table, root }) {
  const tracked = trackedFiles(root);
  const done = new Set([...(table.finished_statuses ?? ['BUILT', 'DONE', 'MERGED']), 'DROPPED'].map((s) => s.toUpperCase()));
  const out = { resolve: [], notYet: [], bad: [], refs: [] };
  for (const t of readItems(root)) {
    if (done.has(String(t.fm.status ?? '').toUpperCase())) continue;
    const letter = milestoneLetter(root, t.fm.milestone);
    let r;
    try { r = resolveTask({ table, root, body: t.body, type: String(t.fm.type ?? ''), letter, tracked }); } catch (e) { out.bad.push(`${t.id}: cannot resolve: ${String(e.message).split('\n')[0]}`); continue; }
    if (!r.error) {
      const miss = verifyResolved(table, r, letter, String(t.fm.type ?? ''));
      if (miss.length) out.bad.push(`${t.id}: resolves but ${miss.join('; ')}`);
      else {
        out.resolve.push(t.id);
        const c = complianceRefs(r.lists, asList(t.fm.references));
        if (c.add.length || c.remove.length) out.refs.push({ id: t.id, ...c }); // task-375 B1: the exact command that brings the task's compliance: references in step
      }
      continue;
    }
    const m = /matched by no row[^:]*: (.*?) \(add a row/.exec(r.error);
    if (m) out.notYet.push({ id: t.id, cls: 0, reason: `a Files path matches no row: ${m[1]}` });
    else if (/no Files: line/.test(r.error)) out.notYet.push({ id: t.id, cls: 2, reason: 'no Files line' });
    else out.notYet.push({ id: t.id, cls: 1, reason: r.error.replace(/^refused: /, '') });
  }
  out.notYet.sort((a, b) => a.cls - b.cls || numOf(a.id) - numOf(b.id));
  return out;
}
const numOf = (id) => Number(/(\d+)$/.exec(String(id))?.[1]);

const PAGE = 'docs/reports/generated/rule-lists-by-kind.md';
const NOMINAL = 30000; // characters of material per review (the plan context file of a task is about this size)
const fmtN = (n) => n.toLocaleString('en-US');
/** The generated page: per kind of work (table key kinds) the documents its compliance review receives, with lens-input part counts at a nominal material size (task-483 item 4: no characters column, so a rule line added inside a kept document does not move the page). */
export function renderPage({ table, root }) {
  const tracked = trackedFiles(root);
  const tmpl = path.join(REPO, '.claude/review-templates/lens-compliance.md');
  const o = [];
  o.push('<!-- GENERATED by scripts/analysis/rule-lists.mjs page --write from scripts/analysis/rule-lists.json and the documents it names. Do not edit; regenerate. -->', '');
  o.push('# What each kind of work receives: the compliance review documents', '');
  o.push('Every task gets the every_task lists (the plan protocol) and the objectives sections of its milestone; the rows add the specs that govern the touched paths; the output review of a build or fix task receives none of the lists (output_off, task-460). Parts are the lens-input files for one list at a material of ' + fmtN(NOMINAL) + ' characters (a list is split by its own headings, never trimmed, when list plus material pass the review tool bound). A missing document or section stops the page (page --check fails naming it); a list whose part count changes shows here as a changed row.', '');
  for (const k of table.kinds ?? []) {
    const r = resolveTask({ table, root, body: `Files: ${k.files}`, type: k.type ?? 'build', letter: k.letter, tracked });
    o.push(`## ${k.label}`, '');
    if (r.error) { o.push(`Not resolvable: ${r.error}`, ''); continue; }
    o.push(`Example Files line: \`${k.files}\`; type ${k.type ?? 'build'}; milestone group [${k.letter ?? 'none'}].`, '');
    o.push('| list | document | selection | parts |', '| --- | --- | --- | ---: |');
    let parts = 0;
    for (const l of r.lists) {
      const def = table.lists[l.id];
      listBlocks(def, root, l.id); // outside the try: a missing file or section throws and stops the page (task-483 item 4)
      let p;
      let err = '';
      try { p = buildLensInputs({ id: l.id, list: def, root, material: 'x'.repeat(NOMINAL), templateFile: tmpl }).length; } catch (e) { p = 0; err = String(e?.message ?? e).split('\n')[0].replace(/\|/g, '/'); } // T10 (task-453): the error text is kept and printed
      parts += p;
      o.push(`| ${l.id} | ${l.file} | ${def.whole ? 'whole file' : def.sections.join('; ')} | ${p || `does not fit${err ? `: ${err}` : ''}`} |`);
    }
    o.push(`| total | ${r.lists.length} lists | | ${parts} |`, '');
  }
  return o.join('\n') + '\n';
}

/** The lines of the findings command for a folder: a Ruled line per lens output, then "<id>\t<line>" per finding (the CLI prints them; plan-prep writes them to FINDINGS-PLAN.md). */
export function findingsReport(dir) {
  const files = fs.readdirSync(dir).filter(isLensOutput).sort().map((name) => ({ name, text: fs.readFileSync(path.join(dir, name), 'utf8') }));
  return [...files.map((f) => ruledLine(f.name, f.text)), ...findingsIn(files).map((f) => `${f.id}\t${f.line}`)];
}

// ---- plan-prep (task-418, LAUNCH.PREP; PLAN-418-v2 in the task): the MECHANICAL steps before a build launch, three phases of one subcommand ----
//   review  the plan context (backlog-brief.mjs), one lens input and one review call per resolved rule list (compliance), one call per plan lens, FINDINGS-PLAN.md
//   post    the references and the "Plan review round N" block on the task, read from the check's own text (outcomeErrors of check-lane-close.mjs)
//   commit  the evidence folder committed through the real hooks, then the launch dry run (the gate)
// It NEVER writes a ruling, a seat report, a grounder file, an outcome line or the Plan line, and it does not launch. Reused, not rebuilt: backlog-brief.mjs, lens-input, findingsReport, resolveTask,
// the exported functions of scripts/hooks/check-lane-close.mjs (a dynamic import: that file imports this one) and scripts/analysis/backlog-lane.mjs (run as the gate, unchanged).
// Every git call and every spawned tool gets gitFreeEnv() (a commit hook exports GIT_DIR, GIT_INDEX_FILE and GIT_WORK_TREE). Test-only seams: --review-bin <script> replaces scripts/deepseek-review.js,
// --launch-args '<json array>' adds arguments to the launch dry run (as backlog-lane's own --backlog-bin and --main seams).
class Stop extends Error { constructor(code, msg) { super(msg); this.code = code; } }
const shq = (s) => (/^[A-Za-z0-9_@%+=:,./-]+$/.test(s) ? s : `'${String(s).replace(/'/g, `'\\''`)}'`);
const cmdLine = (cwd, argv, env) => `cd ${shq(cwd)} && ${env ? `${Object.entries(env).map(([k, v]) => `${k}=${shq(v)}`).join(' ')} ` : ''}${argv.map(shq).join(' ')}`;
const first = (s, n = 8) => String(s).trim().split('\n').slice(0, n).join('\n');
const CALL_MS = (Number(process.env.DEEPSEEK_REVIEW_TIMEOUT_MS) || 900000) + 10000; // deepseek-review.js bounds a call at DEEPSEEK_REVIEW_TIMEOUT_MS, 900 s by default (TIMEOUT_MS); T10 (task-453)
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export async function planPrep(a) {
  const str = (k, d) => (a[k] && a[k] !== true ? String(a[k]) : d);
  const refuse = (m) => { throw new Stop(3, `refused: ${m}`); };
  const phase = a._?.[0];
  const taskId = str('task', '').toLowerCase();
  const lane = str('lane', '');
  if (!['review', 'post', 'commit', 'refresh'].includes(phase) || !/^task-\d+$/.test(taskId) || !lane) { process.stderr.write('plan-prep: usage: plan-prep <review|post|commit|refresh> --task task-N --lane <planned lane name> [--board <dir>] [--dry-run] [review or post: --new-round] [refresh: --remake] [review: --max-chars N --ruling RR-NNNN]\n'); return 2; }
  const dry = a['dry-run'] === true;
  // task-493 D5 (F6): the size bound of the review calls, checked before anything is read; a raise is passed to every spawn as the pair and recorded in FINDINGS-PLAN.md
  const bound = sizeBound({ flagMax: a['max-chars'], flagRuling: a.ruling, env: process.env });
  if (bound.error) { process.stderr.write(`plan-prep: refused: ${bound.error}\n`); return 2; }
  const board = path.resolve(home(str('board', '~/Buildo-wt-board')));
  const ev = `docs/reports/reviews/${taskId}`;
  const evAbs = path.join(board, ev);
  const env = gitFreeEnv();
  // round 1 fix (out-code-review-p1#1): any bound other than the default reaches the spawns (a lowered one too); the ruling id only when there is one (a null would become the string "null")
  // task-498 C2 (task-493 round 2 p1#1): with the flag given the bound always reaches the spawns, so an ambient value never overrides --max-chars
  if (bound.max !== BOUND || (a['max-chars'] !== undefined && a['max-chars'] !== true)) { env.DEEPSEEK_REVIEW_MAX_CHARS = String(bound.max); if (bound.ruling) env.DEEPSEEK_REVIEW_RULING = bound.ruling; }
  const git = (...g) => spawnSync('git', ['-c', 'core.quotepath=false', ...g], { cwd: board, encoding: 'utf8', maxBuffer: 1 << 26, env });
  const bin = path.resolve(home(str('backlog-bin', process.env.BACKLOG_BIN || [path.join(board, 'node_modules/.bin/backlog'), path.join(REPO, 'node_modules/.bin/backlog')].find((c) => fs.existsSync(c)) || path.join(REPO, 'node_modules/.bin/backlog'))));
  const say = (cwd, argv, e) => console.log(`$ ${cmdLine(cwd, argv, e)}`);
  const sh = (argv) => spawnSync(argv[0], argv.slice(1), { cwd: board, encoding: 'utf8', maxBuffer: 1 << 26, env, timeout: 120000 }); // T10 (task-453): a hung backlog call ends
  const rm = (re) => { if (fs.existsSync(evAbs)) for (const f of fs.readdirSync(evAbs)) if (re.test(f)) fs.rmSync(path.join(evAbs, f)); };
  try {
    if (!fs.existsSync(board) || git('rev-parse', '--git-dir').status !== 0) refuse(`board ${board} is not a git checkout`); if (!dry) { const lf = liveFoldError(board); if (lf) refuse(lf); } // task-528 D4: every phase refuses during a live fold, before any write or commit
    const t = readItems(board).find((x) => x.id === taskId);
    if (!t) refuse(`${taskId} not found under ${path.join(board, 'backlog/tasks')}`);
    const type = String(t.fm.type ?? '').toLowerCase();
    const planField = /<!-- SECTION:PLAN:BEGIN -->\n?([\s\S]*?)\n?<!-- SECTION:PLAN:END -->/.exec(t.body)?.[1] ?? '';
    // the files of the board outside backlog/ and the evidence folder that are dirty or staged (the node_modules links of a worktree are untracked and ignored: backlog-lane.mjs:84)
    const dirtyNow = () => {
      const st = git('status', '--porcelain', '--untracked-files=all');
      if (st.status !== 0) refuse(`git status failed on ${board}: ${first(st.stderr, 1)}`);
      return dirtyOutside(st.stdout, { evDir: ev }); // task-493 F3: the one filter (another card's untracked review files are not dirt)
    };
    const notDirty = () => { const d = dirtyNow(); if (d.length) refuse(`board checkout ${board} is dirty outside backlog/ and ${ev}/: ${d.slice(0, 5).join(', ')}${d.length > 5 ? ', ...' : ''}`); };
    // test-only seam: the launch dry run takes the fixture's own paths (--main, --panel-tools, ...) and NOTHING else. Only these flags, each with a plain value, are accepted: identity (--task, --lane, --board), --dry-run and every flag that launches or takes are refused, and the gate argv puts the identity and --dry-run last
    const LAUNCH_ARG_FLAGS = ['--main', '--panel-tools', '--backlog-bin', '--worktree', '--lane-dir', '--date'];
    const launchArgs = () => {
      let v;
      try { v = JSON.parse(str('launch-args', '[]')); } catch { throw new Stop(2, 'usage: --launch-args must be a JSON array of strings'); }
      if (!Array.isArray(v)) throw new Stop(2, 'usage: --launch-args must be a JSON array of strings');
      const out = v.map(String);
      for (let i = 0; i < out.length; i += 2) if (!LAUNCH_ARG_FLAGS.includes(out[i]) || out[i + 1] === undefined || out[i + 1].startsWith('--')) refuse(`--launch-args carries "${out[i]}": only ${LAUNCH_ARG_FLAGS.join(', ')}, each with a value, are accepted (the launch dry run never launches)`);
      return out;
    };

    // the outcome facts of the plan mode at the board HEAD (post and --new-round)
    const planFacts = (taskText) => {
      const headTasks = git('ls-tree', '--name-only', 'HEAD', 'backlog/tasks/').stdout.split('\n').filter(Boolean);
      const showHead = (p) => { const x = git('show', `HEAD:${p}`); return x.status === 0 ? x.stdout : null; };
      return {
        taskText: () => taskText,
        taskOf: (tid) => { const n = /\d+/.exec(tid)?.[0]; const f = headTasks.find((x) => new RegExp(`^backlog/tasks/task-0*${n}( -.*)?\\.md$`, 'i').test(x)); if (!f) return { exists: false, status: '', text: '' }; const x = showHead(f) ?? ''; return { exists: true, status: String(parseFM(x).fm.status ?? ''), text: x }; },
        decisionExists: (ref) => git('ls-tree', '--name-only', 'HEAD', 'backlog/decisions/').stdout.split('\n').some((x) => path.posix.basename(x).toLowerCase().startsWith(`${ref.toLowerCase()} -`) || path.posix.basename(x).includes(ref)),
      };
    };

    if (phase === 'review') return await reviewPhase();
    if (phase === 'post') return await postPhase();
    return phase === 'refresh' ? await refreshPhase({ taskId, lane, board, ev, evAbs, env, git, t, type, dry, refuse, notDirty, sh, say, launchArgs, runAsync, remake: a.remake === true, reviewBinFlag: str('review-bin', '') }) : commitPhase(); // task-528 A: the refresh phase's body follows the name rule block

    // ---- review ----
    async function reviewPhase() {
      const status = String(t.fm.status).toUpperCase();
      if (status !== 'LATER' && status !== 'WAITS') refuse(`task ${taskId} is not LATER or WAITS (status ${status}); only a waiting task is prepared`);
      if (type !== 'build' && type !== 'fix') refuse(codeTypeError(taskId, type, t.body) ?? `task ${taskId} is type ${type || '(none)'}: only build and fix tasks have a plan review (a card that names code files must be type build or fix: backlog task edit ${taskId} --type build)`); // task-493 F4
      const table = readTable(DEFAULT_TABLE);
      const letter = milestoneLetter(board, t.fm.milestone);
      let r;
      try { r = resolveTask({ table, root: board, body: t.body, type, letter }); } catch (e) { refuse(`${taskId}: cannot read the rule-list table or one of its path maps under ${board}: ${first(e.message, 1)}`); }
      if (r.error) refuse(`${taskId}: ${r.error.replace(/^refused: /, '')}`);
      const miss = verifyResolved(table, r, letter, type);
      if (miss.length) refuse(`${taskId}: the resolved rule lists are incomplete: ${miss.join('; ')}`);
      if (!planField.trim()) refuse(`${taskId}: the Implementation Plan field is empty (backlog task edit ${taskId} --plan ...): there is nothing to review`);
      // task-493 D7 (F7 a): the plan carries the known-traps line and block of Spec 137 section 7.6 as the board holds it; a board without the section is refused (fail closed)
      const kt = knownTraps(board);
      if (!kt) refuse(`${taskId}: the board holds no Spec 137 section 7.6 (Known traps for planners, ${KNOWN_TRAPS_SPEC}): the plan cannot be checked against the traps`);
      const kte = knownTrapsError(planField, kt, taskId);
      if (kte) refuse(kte);
      // task-541 (RR-1085): the failure-path block, the marked quotes, the database line and the ids line, checked at review only (like the traps) and bound by the Plan hash
      const fpe = failurePathsError(planField, kt, taskId);
      if (fpe) refuse(fpe);
      const qe = quoteErrors({ planField, root: board, home: process.env.HOME });
      if (qe.length) refuse(`${taskId}: ${qe.length} marked quote(s) not found in their source: ${qe.join('; ')} (Spec 137 section 7.6)`);
      const entries = filesEntries(t.body) ?? [];
      const de = databaseErrors({ planField, entries, headHas: (p) => git('cat-file', '-e', `HEAD:${p}`).status === 0 });
      if (de.length) refuse(`${taskId}: the database line of the plan: ${de.join('; ')} (Spec 137 section 7.6)`);
      const ic = idsClaimed(planField);
      if (ic.error) refuse(`${taskId}: ${ic.error}`);
      // task-541 P1 (RR-0570 "add it."): the readers list of the Files line at the board HEAD; a reader neither on the Files line nor named "<path>: not changed, <reason>" is refused
      const pr = await import('./plan-readers.mjs');
      const cites = [...new Set([...planField.matchAll(/([A-Za-z0-9_@.\-/[\]]+\.[A-Za-z0-9]+):(\d+)/g)].map((m) => `${m[1]}:${m[2]}`).filter((c) => coveredBy(entries, c.replace(/:\d+$/, ''))))];
      const readers = pr.readersOf({ root: board, rev: 'HEAD', entries, cites });
      const ur = pr.unexplainedReaders({ result: readers, entries, planField });
      if (ur.length) refuse(`${taskId}: ${ur.length} reader(s) of the Files line are neither on it nor named "<path>: not changed, <reason of 30 or more characters>" in the plan (a folder line "<folder>/: not changed, <reason>" covers tests, goldens and count or pin tests under it): ${ur.map((x) => `${x.at} ${x.group}`).join('; ')} (print the list with node scripts/analysis/plan-readers.mjs --task ${taskId}; Spec 137 section 7.1)`);
      notDirty();
      const old = fs.existsSync(evAbs) ? fs.readdirSync(evAbs).filter((f) => /^plan-.*\.txt$/.test(f)) : [];
      if (a['new-round'] === true) {
        if (!old.length) refuse(`--new-round: ${ev}/ holds no earlier plan-*.txt, so there is no earlier round to re-make (run the review without --new-round)`);
        await newRound();
      } else if (old.length) refuse(`${ev}/ already holds ${old.slice(0, 3).join(', ')}${old.length > 3 ? ', ...' : ''}: one review round per prep run (a second round re-makes every input and output, 08_agents.md:352); a changed plan is reviewed again with node scripts/analysis/rule-lists.mjs plan-prep review --task ${taskId} --lane ${lane} --new-round`);

      const rt = createRequire(import.meta.url)(path.join(REPO, 'scripts/lib/review-template.js'));
      const ctxRel = `${ev}/context-r${rt.contextRound(evAbs)}.md`;
      const { reviewBin, dotenv, denv } = reviewTools(str('review-bin', '')); // task-528 A (commit 4): the review binary, the dotenv preload and its env, one module-level copy
      const calls = reviewCalls({ board, ev, ctxRel, reviewBin, dotenv }); // the review call of one input and the lens-input call of one rule list, built once at module level
      // (plan-prep refresh --remake builds its calls from the same two functions, so a re-made lens is made exactly as this phase makes it)
      const reviewArgv = calls.reviewArgv;
      const lenses = lensSet({ type, files: filesText(t.body) }).plan.map((l) => ({ out: `plan-${l}.txt`, tpl: l === 'plan-review-deepseek' ? 'plan-review-deepseek.md' : `lens-${l}.md`, file: ctxRel }));
      const lists = type === 'build' ? r.lists : []; // a fix task needs the plan lens outputs only (check-lane-close.mjs:604); RR-0374: the per-document form is the default, the joined form is only accepted by the checks
      const briefArgv = ['node', path.join(HERE, 'backlog-brief.mjs'), '--task', taskId, '--lane', lane, '--root', board];
      const inputArgv = calls.inputArgv; // task-438: named and sized by the list's seat
      if (dry) {
        say(board, briefArgv);
        for (const l of lists) say(board, inputArgv(l));
        // the number of parts of a list is known only from the context the brief writes: the review command names the file as in-plan-<seat>-<id>[-pN].txt
        for (const l of lists) say(board, reviewArgv(`${ev}/in-plan-${seatOf(l)}-${l.id}[-pN].txt`, `lens-${seatOf(l)}.md`), denv);
        for (const l of lenses) say(board, reviewArgv(l.file, l.tpl), denv);
        return 0;
      }
      // task-541 P1: the readers list for the seats and the grounder, rewritten by each review run (the FINDINGS-PLAN.md precedent); never in --dry-run
      fs.mkdirSync(evAbs, { recursive: true });
      fs.writeFileSync(path.join(evAbs, 'READERS-PLAN.md'), pr.renderReaders(readers));
      const fail = (m) => { rm(/^(in-)?plan-.*\.txt$/); throw new Stop(1, m); };
      say(board, briefArgv);
      const b = sh(briefArgv);
      if (b.status !== 0 || !fs.existsSync(path.join(board, ctxRel))) throw new Stop(1, `the brief did not write ${ctxRel}: ${first(b.stderr || b.stdout, 2)}`);
      for (const l of lists) { say(board, inputArgv(l)); const x = sh(inputArgv(l)); if (x.status !== 0) fail(`lens-input failed for list ${l.id}: ${first(x.stderr || x.stdout, 3)}${/bound/.test(x.stderr || x.stdout) ? ' (a prompt over the bound is reviewed with plan-prep review --max-chars <n> --ruling RR-NNNN, RR-0710)' : ''}`); }
      const jobs = [];
      for (const l of lists) for (const f of fs.readdirSync(evAbs).filter((n) => new RegExp(`^in-plan-${seatOf(l)}-${reEsc(l.id)}(-p\\d+)?\\.txt$`).test(n)).sort()) jobs.push({ out: f.replace(/^in-/, ''), tpl: `lens-${seatOf(l)}.md`, file: `${ev}/${f}` });
      const nCompliance = jobs.filter((j) => j.tpl === 'lens-compliance.md').length;
      const nEngineering = jobs.length - nCompliance;
      jobs.push(...lenses);
      const started = jobs.map((j) => { const argv = reviewArgv(j.file, j.tpl); say(board, argv, denv); return runAsync(argv, denv).then((x) => ({ j, x })); });
      const done = await Promise.all(started);
      const failed = done.filter(({ x }) => x.status !== 0);
      if (failed.length) fail(`${failed.length} review call(s) failed: ${failed.map(({ j, x }) => `${j.file} (${x.signal ?? `exit ${x.status}`}: ${first(x.stderr || x.stdout, 2).replace(/\n/g, ' | ')})`).join('; ')}; nothing is kept, run the phase again${failed.some(({ x }) => /over the \d+ bound/.test(x.stderr || x.stdout)) ? ' (a prompt over the bound is reviewed with plan-prep review --max-chars <n> --ruling RR-NNNN, RR-0710)' : ''}`);
      for (const { j, x } of done) fs.writeFileSync(path.join(evAbs, j.out), x.stdout);
      // each output holds the REVIEW header of the template asked for in its first 15 lines (a dotenv banner may come first) and a VERDICT line (check-lane-close.mjs:57-70)
      const bad = done.map(({ j }) => ({ j, text: fs.readFileSync(path.join(evAbs, j.out), 'utf8') })).filter(({ j, text }) => !new RegExp(`^REVIEW template=${reEsc(j.tpl)} `, 'm').test(text.split('\n').slice(0, 15).join('\n')) || !/^VERDICT:/m.test(text));
      if (bad.length) fail(`${bad.length} output(s) lack the REVIEW header of their template in the first 15 lines or the VERDICT line: ${bad.map(({ j }) => `${ev}/${j.out}`).join(', ')}`);
      // task-498 C2 (orchestrator item 41, part i): the close check's own count of finding lines, run when the lens run ends, so a lens output holding the model's working notes never reaches the grounder
      const counted = (await import('../hooks/check-lane-close.mjs')).lensCountErrors(done.map(({ j }) => ({ name: j.out, text: fs.readFileSync(path.join(evAbs, j.out), 'utf8') })), taskId);
      if (counted.length) fail(`${counted.join('; ')}; nothing is kept, run the phase again (orchestrator item 41)`);
      const report = findingsReport(evAbs);
      fs.writeFileSync(path.join(evAbs, 'FINDINGS-PLAN.md'), `${bound.line}\n${report.join('\n')}\n`); // task-493 D5: the bound of the run, line 1
      console.log(`plan-prep review: ${done.length} outputs (${nCompliance} compliance, ${nEngineering} engineering, ${lenses.length} plan lens), ${report.filter((l) => l.includes('\t')).length} findings, bound ${bound.max}, ${ev}/FINDINGS-PLAN.md`);
      return 0;
    }
    // task-493 D3 with F5 (RR-0672): a round is re-made only on a changed plan whose earlier round is committed, grounded, posted and closed; its files stay in history, its grounder and triage files are kept as -r<N> copies
    async function newRound() {
      const clc = await import('../hooks/check-lane-close.mjs');
      const all = fs.readdirSync(evAbs).filter((f) => /^(in-)?plan-.*\.txt$/.test(f)).sort();
      for (const f of all) { const rel = `${ev}/${f}`; if (git('cat-file', '-e', `HEAD:${rel}`).status !== 0 || git('diff', '--quiet', 'HEAD', '--', rel).status !== 0) refuse(`--new-round: ${rel} is not committed unmodified at HEAD: commit the earlier round first (plan-prep commit), so it stays in history`); }
      const showHead = (rel) => { const x = git('show', `HEAD:${rel}`); return x.status === 0 ? x.stdout : null; };
      const gBase = showHead(`${ev}/GROUNDER-PLAN.md`); const g = gBase === null ? null : showHead(`${ev}/${latestRecord(git('ls-tree', '--name-only', 'HEAD', `${ev}/`).stdout.split('\n').filter(Boolean).map((x) => path.posix.basename(x)), 'GROUNDER-PLAN')}`); // task-528 B: the latest grounder file's Plan line
      const pl = g === null ? null : [...g.matchAll(/^\s*Plan:\s*(\S+)\s+sha256:([0-9a-f]{12})\s*$/gm)].pop();
      if (!pl) refuse(`--new-round: HEAD holds no ${ev}/GROUNDER-PLAN.md with a last Plan line: the earlier round was not grounded, so it is finished, not re-made`);
      const taskText = fs.readFileSync(t.file, 'utf8');
      if (pl[2] === clc.planHash(taskText)) refuse(`--new-round: the plan is unchanged since the earlier round was grounded (its Plan line sha256:${pl[2]} is the hash of the task now): there is nothing to review again`);
      const rounds = planField.split('\n').filter((l) => /^\s*Plan review round \d+:/.test(l));
      if (!rounds.length) refuse(`--new-round: the plan field holds no "Plan review round N:" line: the earlier round was not posted (plan-prep post), so it is not closed`);
      const N = Number(/Plan review round (\d+):/.exec(rounds[rounds.length - 1])[1]);
      const triage = showHead(`${ev}/TRIAGE-PLAN.md`);
      const files = all.filter((f) => f.startsWith('plan-')).map((name) => ({ name, text: showHead(`${ev}/${name}`) ?? '' }));
      const oc = clc.outcomeErrors({ verdicts: clc.parseVerdicts(g), triageText: triage ?? '', lensKinds: new Map(findingsIn(files).map((f) => [f.id, clc.lensKindOf(f.line)])), mode: 'plan', seats: clc.seatLines(g, showHead), seatRoot: `${ev}/`, selfTask: taskId, facts: planFacts(taskText) });
      if (oc.errors.length) refuse(`--new-round: the earlier round has an open outcome, so it may not be discarded: ${first(oc.errors[0], 1).slice(0, 240)}`);
      const at = git('rev-parse', '--short', 'HEAD').stdout.trim();
      if (dry) { console.log(`plan-prep review: would keep GROUNDER-PLAN.md as GROUNDER-PLAN-r${N}.md and remove ${all.length} files of the earlier round (in history at ${at})`); return; }
      fs.writeFileSync(path.join(evAbs, `GROUNDER-PLAN-r${N}.md`), gBase); for (const st of ['GROUNDER-PLAN', 'FOLD-CHECK']) for (const f of fs.readdirSync(evAbs).filter((x) => RECORD_RE(st).test(x))) fs.renameSync(path.join(evAbs, f), path.join(evAbs, f.replace(RECORD_RE(st), (_, k) => `${st}-r${N}-${k}.md`))); // task-528 B: numbered successors kept as -r<N>-<n>, a name the rule never reads
      if (triage !== null) fs.writeFileSync(path.join(evAbs, `TRIAGE-PLAN-r${N}.md`), triage);
      for (const f of all) fs.rmSync(path.join(evAbs, f));
      console.log(`plan-prep review: removed ${all.length} files of the earlier round (in history at ${at}); GROUNDER-PLAN.md${triage !== null ? ' and TRIAGE-PLAN.md' : ''} kept as -r${N} copies`);
    }
    function runAsync(argv, extra) {
      return new Promise((resolve) => {
        const c = spawn(argv[0], argv.slice(1), { cwd: board, env: { ...env, ...extra }, timeout: CALL_MS });
        let stdout = ''; let stderr = '';
        c.stdout.on('data', (d) => { stdout += d; }); c.stderr.on('data', (d) => { stderr += d; });
        c.on('error', (e) => resolve({ status: 1, signal: null, stdout, stderr: `${stderr}${e.message}` }));
        c.on('close', (status, signal) => resolve({ status: status ?? 1, signal, stdout, stderr }));
      });
    }

    // ---- post ----
    async function postPhase() {
      const clc = await import('../hooks/check-lane-close.mjs');
      const read = (rel) => { const p = path.join(board, rel); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null; };
      const g = read(`${ev}/${latestRecord(fs.existsSync(evAbs) ? fs.readdirSync(evAbs) : [], 'GROUNDER-PLAN')}`); // task-528 B: the latest grounder file
      if (g === null) refuse(`${ev}/GROUNDER-PLAN.md is absent (the separate grounder writes it before post)`);
      const taskText = fs.readFileSync(t.file, 'utf8');
      const entries = filesEntries(t.body) ?? [];
      const seats = clc.seatLines(g, read);
      const need = [...clc.PLAN_SEATS.always, ...(entries.some((e) => git('ls-files', '--', e).stdout.trim() !== '') ? clc.PLAN_SEATS.conditional : [])];
      const problems = [
        ...need.filter((n) => !seats.some((s) => s.name.toLowerCase() === n)).map((n) => `no "Seat: ${n} <repo path inside ${ev}/> sha256:<12 hex>" line in GROUNDER-PLAN.md`),
        ...seats.filter((s) => s.text === null).map((s) => `the seat file ${s.path} (Seat ${s.name}) is absent on disk`),
      ];
      const verdicts = clc.parseVerdicts(g);
      const triage = read(`${ev}/TRIAGE-PLAN.md`) ?? '';
      for (const [id, v] of verdicts) if ((v.word === 'CONFIRMED' || v.word === 'CONFLICT') && !new RegExp(`^\\s*(?:[-*]\\s+)?${reEsc(id)}\\s+\\S`, 'm').test(triage.replace(/[`*]/g, ''))) problems.push(`${id} is ${v.word} in GROUNDER-PLAN.md and has no line in TRIAGE-PLAN.md`);
      if (problems.length) refuse(problems.join('; '));
      const files = fs.readdirSync(evAbs).filter(isLensOutput).sort().map((name) => ({ name, text: fs.readFileSync(path.join(evAbs, name), 'utf8') }));
      const oc = clc.outcomeErrors({
        verdicts, triageText: triage, lensKinds: new Map(findingsIn(files).map((f) => [f.id, clc.lensKindOf(f.line)])), mode: 'plan', seats, seatRoot: `${ev}/`, selfTask: taskId,
        facts: planFacts(taskText),
        summary: { text: '', headText: '', grounderPath: `${ev}/GROUNDER-PLAN.md`, triagePath: `${ev}/TRIAGE-PLAN.md` }, // empty text: clean outcomes come back as the check's own "the block is:" message
      });
      const lacks = oc.errors.filter((e) => /^the task's Final Summary lacks/.test(e));
      const other = oc.errors.filter((e) => !lacks.includes(e));
      if (other.length) throw new Stop(1, `the fold is not finished (${other.length} outcome error(s)); the task is unchanged:\n${other.join('\n')}`);
      let block;
      if (oc.ids === 0) block = `Plan review round 1: 0 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder ${ev}/GROUNDER-PLAN.md; triage ${ev}/TRIAGE-PLAN.md`;
      else {
        const m = /the block is:\n([\s\S]*?)\n\(one command/.exec(lacks[0] ?? '');
        if (!m) refuse(`the check's message holds no block to read (${first(lacks[0] ?? '(no message)', 1)}); the task is unchanged`);
        block = m[1].replace(/^Review round/, 'Plan review round');
      }
      const lines = block.split('\n');
      if (!/^Plan review round 1: \d+ folded, \d+ task, \d+ ruling, \d+ wontfix, \d+ pile; grounder \S+; triage \S+$/.test(lines[0]) || !lines.slice(1).every((l) => /^\S+ (CRITICAL|HIGH|MED) (folded|task|ruling|wontfix|pile)(\s.*)?$/.test(l))) refuse(`the block read from the check is not in the expected form (the check's text changed?): ${lines[0].slice(0, 100)}; the task is unchanged`);
      const have = planField.split('\n').map((l) => l.trim());
      const rounds = have.filter((l) => /^Plan review round \d+:/.test(l));
      // task-498 C3b (RR-0762 D4 a; task-493 D4 with F5): post --new-round keeps every earlier round as history: its round line becomes "Superseded plan review round N: ..." and each of its
      // outcome lines is prefixed "Superseded round N ", then the new block is appended; no count reads a line that begins "Superseded" (the gate, this post and outcomeErrors)
      if (a['new-round'] === true && rounds.length) {
        const OUTCOME = /^\S+ (CRITICAL|HIGH|MED) (folded|task|ruling|wontfix|pile)(\s.*)?$/;
        let n = null;
        const kept = planField.split('\n').map((l) => {
          const t = l.trim();
          const rm = /^Plan review round (\d+):/.exec(t);
          if (rm) { n = rm[1]; return `Superseded plan review round ${n}:${t.slice(rm[0].length)}`; }
          if (n !== null && OUTCOME.test(t)) return `Superseded round ${n} ${t}`;
          return l;
        });
        const next = `${kept.join('\n').replace(/\s+$/, '')}\n\n${block}`;
        const refs = new Set(asList(parseFM(taskText).fm.references).map((x) => String(x).trim()));
        const addR = [...new Set([`${ev}/GROUNDER-PLAN.md`, ...(triage ? [`${ev}/TRIAGE-PLAN.md`] : []), ...seats.map((x) => x.path)])].filter((x) => !refs.has(x));
        const argv = [bin, 'task', 'edit', taskId, '--plan', next, ...addR.flatMap((x) => ['--add-ref', x])];
        say(board, argv.map((x) => (x === next ? '<plan field with the earlier round kept as Superseded lines, then the new block>' : x)));
        if (dry) return 0;
        const e = sh(argv);
        if (e.status !== 0) throw new Stop(1, `backlog task edit failed: ${first(e.stderr || e.stdout || e.error?.message, 3)}`);
        console.log(`plan-prep post: ${rounds.length} earlier round line(s) kept as Superseded lines, block and ${addR.length} reference(s) added to ${taskId}`);
        return 0;
      }
      const otherRound = rounds.find((l) => l !== lines[0]);
      if (otherRound) refuse(`the plan field already holds "${otherRound.slice(0, 90)}": a second round line moves the gate's N (one round line holds the latest counts); post the new round with plan-prep post --new-round, which keeps the earlier round as Superseded lines (RR-0762 D4 a)`);
      if (rounds.length && !lines.every((l) => have.includes(l))) refuse(`the plan field holds the round line but not every outcome line of the block; fix it by hand (${lines.filter((l) => !have.includes(l))[0].slice(0, 80)})`);
      const refs = new Set(asList(parseFM(taskText).fm.references).map((x) => String(x).trim()));
      const wantRefs = [...new Set([`${ev}/GROUNDER-PLAN.md`, ...(triage ? [`${ev}/TRIAGE-PLAN.md`] : []), ...seats.map((s) => s.path)])];
      const addRefs = wantRefs.filter((x) => !refs.has(x));
      if (rounds.length && addRefs.length === 0) { console.log('plan-prep post: nothing to post (the round block and every reference are on the task)'); return 0; }
      const argv = [bin, 'task', 'edit', taskId, ...(rounds.length ? [] : ['--append-plan', block]), ...addRefs.flatMap((x) => ['--add-ref', x])]; // one --add-ref per path: backlog splits a value at a comma
      say(board, argv);
      if (dry) return 0;
      const e = sh(argv);
      if (e.status !== 0) throw new Stop(1, `backlog task edit failed: ${first(e.stderr || e.stdout || e.error?.message, 3)}`);
      console.log(`plan-prep post: ${rounds.length ? '' : 'block and '}${addRefs.length} reference(s) added to ${taskId}`);
      return 0;
    }

    // ---- commit ----
    function commitPhase() {
      const lock = path.resolve(board, git('rev-parse', '--git-path', 'index.lock').stdout.trim() || '.git/index.lock');
      const locked = () => { if (fs.existsSync(lock)) refuse(`${lock} exists: the board commit job (every 600 s) or another git command holds the index; retry in a minute`); };
      locked();
      notDirty();
      if (!fs.existsSync(path.join(evAbs, latestRecord(fs.existsSync(evAbs) ? fs.readdirSync(evAbs) : [], 'GROUNDER-PLAN')))) refuse(`${ev}/GROUNDER-PLAN.md is absent: nothing to commit yet`);
      const changed = git('status', '--porcelain', '--untracked-files=all', '--', ev).stdout.trim() !== '';
      const addArgv = ['git', 'add', '--', ev];
      const commitArgv = ['git', 'commit', '-q', '-m', `docs(08_agents): plan review evidence for ${taskId}`, '--', ev];
      const gateArgv = ['node', path.join(HERE, 'backlog-lane.mjs'), ...launchArgs(), '--task', taskId, '--lane', lane, '--board', board, '--dry-run'];
      if (changed) { say(board, addArgv); say(board, commitArgv); } else console.log(`plan-prep commit: ${ev}/ is already committed`);
      say(board, gateArgv);
      if (dry) return 0;
      if (changed) {
        locked();
        const undo = () => git('restore', '--staged', '--', ev);
        const ad = git('add', '--', ev);
        if (ad.status !== 0) { undo(); throw new Stop(1, `git add failed: ${first(ad.stderr, 3)}`); }
        const cm = git(...commitArgv.slice(1)); // the real hooks run; no --no-verify
        if (cm.status !== 0) { undo(); throw new Stop(1, `the commit did not land and nothing is staged (git exit ${cm.status}):\n${first(`${cm.stdout}\n${cm.stderr}`, 12)}`); }
        console.log(`plan-prep commit: committed ${git('rev-parse', '--short', 'HEAD').stdout.trim()} (${ev}/)`);
      }
      const gx = sh(gateArgv);
      process.stdout.write(gx.stdout); process.stderr.write(gx.stderr);
      return gx.status ?? 1; // the gate's own exit code and text, passed through (3 with the expected Plan line, 0 with "plan gate ok")
    }
  } catch (e) {
    if (e instanceof Stop) { process.stderr.write(`plan-prep: ${e.message}\n`); return e.code; }
    throw e;
  }
}

// ---- save-report (task-498 C2, RR-0744 "add the new tooling task to the current tooling card"): a read-only seat or grounder session's final text, saved unchanged once and checked first ----
// The text (stdin, or --from <file>) is checked in memory by the close check's own functions (a dynamic import: that file imports this one), then written once through <name>.tmp and a hard link
// that fails when the name exists. A plan name (seat-<seat>-<n>.md, GROUNDER-PLAN.md, FOLD-CHECK.md) goes to <root>/docs/reports/reviews/<task>/ (root: the board by default); GROUNDER.md goes to
// <root>/<lane dir> (root: the lane worktree). Refused (exit 3, nothing written): empty text, an existing name, a station suite running in the root (its lock file names the root, compared by
// realpath; a lock of any other form is refused, fail closed), and every refusal line of the check. No override flag (RR-0672); the lock is read at the moment of saving (trap 8).
export const STATION_LOCK = () => path.join(os.homedir(), 'Buildo-scratch', 'SUITE.lock');
const LOCK_FORM = /^owner push-station suite ([0-9a-f]{7,40}) (\S+) (\S+)\s*$/; // ~/Buildo-scratch/push-station/station.sh:37 writes "owner push-station suite <short sha> <worktree> <time>"
/** The station-lock refusal for `root` (null when no lock, or a lock naming another worktree). */
export function stationLockError(root, lockPath = STATION_LOCK()) {
  let text;
  try { text = fs.readFileSync(lockPath, 'utf8'); } catch (e) { if (e.code === 'ENOENT') return null; return `the station lock ${lockPath} cannot be read (${e.code ?? e.message}): a save is refused while the station state is unknown (fail closed)`; }
  const m = LOCK_FORM.exec(text.trim());
  if (!m) return `the station lock ${lockPath} is not in the form the push station writes ("owner push-station suite <sha> <worktree> <time>"): ${JSON.stringify(text.trim().slice(0, 120))}; a save is refused while the station state is unknown (fail closed)`;
  const real = (p) => { try { return fs.realpathSync(p); } catch { return path.resolve(p); } };
  if (real(m[2]) !== real(root)) return null;
  return `a station run is in progress in ${root} (lock ${lockPath}, written ${m[3]}); save after it ends. If no station run is alive, the operator removes the stale lock; a session cannot (Spec 137 7.3, W1 B2)`;
}
// ---- task-528 B (grounder Sonnet-Rule-R79; RR-0945 item 2): numbered successor names, the one name rule ----
// A later grounder or fold-check file of the same kind is saved as <STEM>-<n>.md (n of 2 or more), only when <STEM>.md exists; every reader takes the highest number. -r1 copies and
// GROUNDER-A.md never count. The close, the launch gate, --outcomes, laneStage, plan-prep post, commit and --new-round, save-report and the grounder brief all read through these three.
export const RECORD_RE = (stem) => new RegExp(`^${reEsc(stem)}-([2-9]|[1-9]\\d+)\\.md$`);
const recordNumbers = (names, stem) => names.map((n) => RECORD_RE(stem).exec(n)).filter(Boolean).map((m) => Number(m[1])).sort((x, y) => x - y);
/** The name a reader reads: `<stem>.md` when it is absent or has no successor, else the successor with the highest number (-10 above -9). */
export function latestRecord(names, stem) {
  const ns = recordNumbers(names, stem);
  return names.includes(`${stem}.md`) && ns.length ? `${stem}-${ns[ns.length - 1]}.md` : `${stem}.md`;
}
/** The next free name: `<stem>.md` when it is absent, else `<stem>-<highest + 1>.md` (`<stem>-2.md` after the base alone). */
export function nextRecord(names, stem) {
  if (!names.includes(`${stem}.md`)) return `${stem}.md`;
  const ns = recordNumbers(names, stem);
  return `${stem}-${(ns.length ? ns[ns.length - 1] : 1) + 1}.md`;
}
const STEM_OF = /^(GROUNDER-PLAN|FOLD-CHECK|FIX-CHECK|GROUNDER)(?:-([2-9]|[1-9]\d+))?\.md$/; // task-540 B: + FIX-CHECK (the fix confirmation, lane folder)
/** save-report's successor check of `text` against the file it supersedes (`prev`): the verdict ids whose word changed while the lens file (Ruled sha) or seat (Seat sha) is the same, and the ids whose cite moved. A seat finding id (int#1) is mapped to its seat by `seatNameOf` (the seat report that holds the id). */
function successorDiff(prev, text, parseVerdicts, seatNameOf) {
  const ruledOf = (t) => new Map([...t.matchAll(/^\s*Ruled:\s*(\S+)\s+sha256:([0-9a-f]{12})\s+findings:\d+\s*$/gm)].map((m) => [m[1].replace(/\.txt$/, ''), m[2]]));
  const seatOf_ = (t) => new Map([...t.matchAll(/^\s*Seat:\s*(\S+)\s+\S+\s+sha256:([0-9a-f]{12})\s*$/gm)].map((m) => [m[1].toLowerCase(), m[2]]));
  const verdictsOf = (t) => new Map([...parseVerdicts(t)].map(([id, v]) => [id, { word: v.word, cite: `${v.file}:${v.line}` }]));
  const [r0, r1, s0, s1, v0, v1] = [ruledOf(prev), ruledOf(text), seatOf_(prev), seatOf_(text), verdictsOf(prev), verdictsOf(text)];
  const flipped = []; const moved = [];
  for (const [id, b] of v1) {
    const a = v0.get(id);
    if (!a) continue;
    const src = id.slice(0, id.lastIndexOf('#'));
    const seat = /^(plan|out)-/.test(src) ? null : String(seatNameOf(id) ?? '').toLowerCase();
    const same = seat === null ? r0.has(src) && r0.get(src) === r1.get(src) : Boolean(seat) && s0.has(seat) && s0.get(seat) === s1.get(seat);
    if (same && a.word !== b.word) flipped.push(`${id} (${a.word} -> ${b.word})`);
    if (a.cite !== b.cite) moved.push(`${id} ${a.cite} -> ${b.cite}`);
  }
  return { flipped, moved };
}
// ---- task-528 D4 (RR-0945 item 2; PLAN-528-v3 section 4): the one decision on the fold's run lock, read by takeLock (backlog-fold.mjs) and by plan-prep and save-report ----
/** Derived constant (no ruling gives it): the age after which a lock holding no pid is no longer held. Moved here from backlog-fold.mjs, which re-exports it. */
export const LOCK_STALE_MS = 60 * 1000;
const psStart = (pid) => spawnSync('ps', ['-o', 'lstart=', '-p', String(pid)], { encoding: 'utf8' }).stdout?.trim() ?? '';
const pidAlive = (pid) => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
/**
 * The state of the run lock file `lockPath` at `now`: { held, pid, age, unread }. Held: no pid and younger than LOCK_STALE_MS; a live pid (EPERM counts as alive) with no start time
 * written, or whose ps start time matches, or whose start time cannot be read now (unread: ps failed or printed nothing; never read as a recycled pid). Not held: absent, a dead pid,
 * a recycled pid (another start time), or no pid and older than LOCK_STALE_MS.
 */
export function foldLockState(lockPath, now = Date.now()) {
  let st;
  try { st = fs.statSync(lockPath); } catch { return { held: false, pid: null, age: null, unread: false }; }
  const age = `${Math.round((now - st.mtimeMs) / 1000)} s`;
  let text = '';
  try { text = fs.readFileSync(lockPath, 'utf8'); } catch { text = ''; }
  const m = /^(\d+)(?: (.+))?$/.exec(text.trim());
  if (!m) return { held: now - st.mtimeMs <= LOCK_STALE_MS, pid: null, age, unread: false };
  const pid = Number(m[1]);
  if (!pidAlive(pid)) return { held: false, pid, age, unread: false };
  if (m[2] === undefined) return { held: true, pid, age, unread: false };
  const s = psStart(pid);
  if (s === '') return { held: true, pid, age, unread: true };
  return { held: s === m[2].trim(), pid, age, unread: false };
}
/** The live-fold refusal of the checkout `root` (null when none): a merge in progress (MERGE_HEAD) or the fold's run lock <git dir>/backlog-fold.lock held (foldLockState). A git dir that cannot be read refuses (fail closed). */
export function liveFoldError(root, now = Date.now()) {
  const gp = (k) => { const x = spawnSync('git', ['rev-parse', '--git-path', k], { cwd: root, encoding: 'utf8', env: gitFreeEnv() }); return x.status === 0 && x.stdout.trim() ? path.resolve(root, x.stdout.trim()) : null; };
  const mh = gp('MERGE_HEAD'); const lp = gp('backlog-fold.lock');
  if (!mh || !lp) return `the git dir of ${root} cannot be read, so a live fold cannot be ruled out (fail closed)`;
  if (fs.existsSync(mh)) return `a merge is in progress on ${root} (${mh} exists): a fold may be landing, retry in a minute`;
  const s = foldLockState(lp, now);
  if (!s.held) return null;
  return `a fold run holds the lock ${lp} (${s.age} old${s.pid !== null ? `, pid ${s.pid}` : ''})${s.unread ? `; the start time of pid ${s.pid} could not be read` : ''}, retry in a minute`;
}

// ---- task-528 A (grounder Sonnet-Route-P519 section 4; PLAN-528-v3 sections 3.1 and 3.2): the one rule of a mechanical cite move, used by plan-prep refresh and re-proved by the launch gate ----
// A cite is re-pointed only when the quote (squashed, 20+ characters) was on the from-line at the ground commit (the commit that added the grounder file), git diff -U0 from that commit
// to the head maps the from-line to one line outside any changed hunk, the quote is on that line and on no other line of the file, and that line passes the boilerplate rule. Anything else
// is refused by class and named, for a separate grounder. The tool rules nothing: it never writes a verdict, reason, quote or any line of a grounder's file.
const squashWs = (s) => String(s).replace(/\s+/g, ' ').trim();
/** The 12-hex sha256 of a quote, squashed, as a REFRESH-PLAN record carries it. */
export const quoteSha = (quote) => sha256(Buffer.from(squashWs(quote))).slice(0, 12);
/** The commit that added `rel` (git log --diff-filter=A, the latest add) on `head`, or null. */
export function groundCommitOf(gitRun, rel, head = 'HEAD') {
  const x = gitRun('log', '--diff-filter=A', '--format=%H', head, '--', rel);
  return x.status === 0 ? (x.stdout.split('\n').find(Boolean) ?? null) : null;
}
/** One cite: { to, kept } when the quote is on line `from` at the head (kept) or moved cleanly to line `to`; else { cls, why } (cls: short, path, file gone, never, diff, gone, doubled, changed hunk, not on the mapped line, boilerplate). */
export function proveMove({ file, from, quote, ground, head = 'HEAD', gitRun, readRepo }) {
  const no = (cls, why) => ({ cls, why });
  const q = squashWs(quote);
  if (q.length < 20) return no('short', `the quote is under 20 characters`);
  if (path.isAbsolute(file) || file.split('/').includes('..')) return no('path', `${file} is not a repo-relative path`);
  const now = readRepo(file);
  if (now === null || now === undefined) return no('file gone', `${file} is not at the head`);
  const lines = now.split('\n');
  if (from >= 1 && from <= lines.length && squashWs(lines[from - 1]).includes(q)) return { to: from, kept: true };
  const hits = lines.map((x, k) => (squashWs(x).includes(q) ? k + 1 : 0)).filter(Boolean);
  const old = gitRun('show', `${ground}:${file}`);
  if (old.status !== 0) return no('never', `${file} is not in the ground commit ${String(ground).slice(0, 9)}`);
  const oldLines = old.stdout.split('\n');
  if (!(from >= 1 && from <= oldLines.length && squashWs(oldLines[from - 1]).includes(q))) return no('never', `the quote was not on ${file}:${from} at the ground commit ${String(ground).slice(0, 9)}`);
  const d = gitRun('diff', '-U0', '--no-ext-diff', '--no-textconv', '--no-color', '--no-renames', '--diff-algorithm=myers', ground, head, '--', file);
  if (d.status !== 0) return no('diff', `git diff ${String(ground).slice(0, 9)} ${head} -- ${file} failed`);
  const where = () => (hits.length ? ` (the quote is on line${hits.length > 1 ? 's' : ''} ${hits.slice(0, 5).join(', ')} at the head)` : ' (the quote is on no line at the head)');
  let shift = 0;
  for (const h of d.stdout.matchAll(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/gm)) {
    const a = Number(h[1]); const b = h[2] === undefined ? 1 : Number(h[2]); const n = h[4] === undefined ? 1 : Number(h[4]);
    if (b === 0) { if (from > a) shift += n; continue; }
    if (from >= a && from < a + b) return no(hits.length === 0 ? 'gone' : hits.length > 1 ? 'doubled' : 'changed hunk', `${file}:${from} is inside a changed hunk since the ground commit${where()}`);
    if (from >= a + b) shift += n - b;
  }
  const to = from + shift;
  if (hits.length === 0) return no('gone', `the quote is on no line of ${file} at the head`);
  if (hits.length > 1) return no('doubled', `the quote is on ${hits.length} lines of ${file} at the head${where()}`);
  if (hits[0] !== to) return no('not on the mapped line', `the diff maps ${file}:${from} to line ${to}${where()}`);
  const cited = squashWs(lines[to - 1]);
  if (lines.filter((x) => squashWs(x) === cited).length > 3) return no('boilerplate', `${file}:${to} occurs more than 3 times in the file`);
  return { to };
}
/** Every verdict of `verdicts` (parseVerdicts of a grounder file) through proveMove: { moved: [{ id, file, from, to, qsha }], refused: [{ id, cls, why }], kept: [id] }. */
export function repointCites({ verdicts, readRepo, gitRun, ground, head = 'HEAD' }) {
  const moved = []; const refused = []; const kept = [];
  for (const [id, v] of verdicts) {
    const r = proveMove({ file: v.file, from: v.line, quote: v.quote, ground, head, gitRun, readRepo });
    if (r.kept) kept.push(id);
    else if (r.to) moved.push({ id, file: v.file, from: v.line, to: r.to, qsha: quoteSha(v.quote) });
    else refused.push({ id, cls: r.cls, why: r.why });
  }
  return { moved, refused, kept };
}
// the tool's record docs/reports/reviews/<task>/REFRESH-PLAN-<n>.md (n = 1, 2, ...; written once); the gate reads the highest number
export const REFRESH_RE = /^REFRESH-PLAN-([1-9]\d*)\.md$/;
/** The highest REFRESH-PLAN-<n>.md of `names`, or null. */
export function latestRefresh(names) {
  const ns = names.map((n) => REFRESH_RE.exec(n)).filter(Boolean).map((m) => Number(m[1])).sort((x, y) => x - y);
  return ns.length ? `REFRESH-PLAN-${ns[ns.length - 1]}.md` : null;
}
export function renderRefresh({ board, gName, gSha, ground, moves, plan }) {
  return ['Refreshed by: rule-lists.mjs plan-prep refresh (a tool; it rules nothing)', `Board: ${board}`, `Grounder file: ${gName} sha256:${gSha}`, `Ground commit: ${ground}`, ...moves.map((m) => `Moved: ${m.id} ${m.file}:${m.from} -> ${m.to} quote sha256:${m.qsha}`), plan, ''].join('\n');
}
/** A record's fields: { gName, gSha, ground, moves, plan } (plan: the last Plan line), or null when a field is missing. */
export function parseRefresh(text) {
  const t = String(text ?? '');
  const gf = /^Grounder file: (\S+) sha256:([0-9a-f]{12})\s*$/m.exec(t);
  const gc = /^Ground commit: ([0-9a-f]{7,40})\s*$/m.exec(t);
  const pl = [...t.matchAll(/^\s*Plan:\s*(\S+)\s+sha256:([0-9a-f]{12})\s*$/gm)].pop();
  if (!gf || !gc || !pl) return null;
  const moves = [...t.matchAll(/^Moved: (\S+) (\S+):(\d+) -> (\d+) quote sha256:([0-9a-f]{12})\s*$/gm)].map((m) => ({ id: m[1], file: m[2], from: Number(m[3]), to: Number(m[4]), qsha: m[5] }));
  return { gName: gf[1], gSha: gf[2], ground: gc[1], moves, plan: `Plan: ${pl[1]} sha256:${pl[2]}` };
}
const moveKey = (r) => JSON.stringify([r.gName, r.gSha, r.ground, r.plan, r.moves.map((m) => `${m.id} ${m.file}:${m.from} -> ${m.to} ${m.qsha}`).sort()]);

// ---- task-528 A, commit 4 (PLAN-528-v3 section 3.3): the rule list lenses whose text changed, and their re-make ----
/** The review binary (the --review-bin test seam, else scripts/deepseek-review.js), the dotenv preload and its env: ONE copy, read by plan-prep review and plan-prep refresh --remake. */
export function reviewTools(flag) {
  const reviewBin = flag ? path.resolve(home(flag)) : 'scripts/deepseek-review.js';
  const dotenv = [path.join(os.homedir(), 'Buildo/node_modules/dotenv/config'), path.join(REPO, 'node_modules/dotenv/config')].find((c) => fs.existsSync(`${c}.js`)) ?? path.join(os.homedir(), 'Buildo/node_modules/dotenv/config');
  const denv = { DOTENV_CONFIG_PATH: process.env.DOTENV_CONFIG_PATH || path.join(os.homedir(), 'Buildo', '.env') };
  return { reviewBin, dotenv, denv };
}
/** The two argv of a plan review on the context ctxRel, ONE copy: reviewArgv(file, tpl) reviews one input on a template; inputArgv(l, out) writes rule list l's lens inputs under the prefix out (by default <ev>/in-plan-<seat>-<id>, named and sized by the list's seat, task-438). */
export function reviewCalls({ board, ev, ctxRel, reviewBin, dotenv }) {
  const rt = createRequire(import.meta.url)(path.join(REPO, 'scripts/lib/review-template.js'));
  return {
    reviewArgv: (file, tpl) => ['node', '-r', dotenv, reviewBin, 'review', file, '--template', `.claude/review-templates/${tpl}`, '--context', ctxRel, ...rt.CONTEXT_SECTIONS.flatMap((s) => ['--section', s])],
    inputArgv: (l, out = `${ev}/in-plan-${seatOf(l)}-${l.id}`) => ['node', path.join(HERE, 'rule-lists.mjs'), 'lens-input', '--root', board, '--list', l.id, '--context', ctxRel, '--material-from', ctxRel, '--out', out, '--template', path.join(REPO, `.claude/review-templates/lens-${seatOf(l)}.md`)],
  };
}
/**
 * The rule lists whose text changed since their committed plan inputs, by the launch gate's own test: the list parts of chunk 1 of the inputs, joined with whitespace removed, against the list now
 * (wholeListText under root), whitespace removed. A list with no input is newly resolved; a selector that now fails counts as changed. names: the folder's file names; readIn(name): an input's text.
 * Returns [{ lens, why }] (lens: plan-<seat>-<id>). A whitespace-only rewrap is not a change (RF7).
 */
export function changedLists({ lists, names, readIn, root }) {
  const changed = [];
  for (const l of lists) {
    const lens = `plan-${seatOf(l)}-${l.id}`;
    const ins = names.filter((n) => new RegExp(`^in-${reEsc(lens)}(-p\\d+)?\\.txt$`).test(n));
    if (!ins.length) { changed.push({ lens, why: 'newly resolved' }); continue; }
    let whole;
    try { whole = wholeListText(l, root, l.id); } catch (e) { changed.push({ lens, why: `the selector fails: ${first(e.message, 1)}` }); continue; }
    const parts = ins.map((n) => parseLensInput(readIn(n) ?? '')).filter((p) => p && (p.chunk ?? 1) === 1).sort((x, y) => x.part - y.part);
    if (parts.map((p) => p.listPart).join('').replace(/\s+/g, '') !== whole.replace(/\s+/g, '')) changed.push({ lens, why: 'the rule list text changed' });
  }
  return changed;
}
/**
 * plan-prep refresh --remake: re-make the lens of each changed list (ls, rule list objects), and only those, with reviewCalls on the newest committed context-rN.md. Every input and output is written
 * under a .remake-<pid>- temp name in the folder; they are renamed in only after every call has passed and every output holds its template's REVIEW header in its first 15 lines, a VERDICT line and
 * the close check's finding count (lensCountErrors). The renames run in a fixed order (per list, its inputs then its outputs, by name), each earlier file of the same name set aside first; a stale
 * part of the earlier set is set aside too, and the set-aside files are removed only after the last rename. On a rename error every step already taken is undone in reverse (renamed back); when an
 * undo fails the files not as they were are named. A failed call leaves the folder byte-identical. Every failure is exit 3. Returns the re-made names (null on a dry run). It commits nothing.
 */
async function remakeLenses({ ls, board, ev, evAbs, headNames, reviewBinFlag, runAsync, sh, say, dry, taskId }) {
  const ctxN = Math.max(0, ...headNames.map((n) => /^context-r(\d+)\.md$/.exec(n)).filter(Boolean).map((m) => Number(m[1])));
  if (!ctxN) throw new Stop(3, `refused: --remake: ${ev}/ holds no committed context-rN.md to re-make the lens on`);
  const ctxRel = `${ev}/context-r${ctxN}.md`;
  const { reviewBin, dotenv, denv } = reviewTools(reviewBinFlag);
  const calls = reviewCalls({ board, ev, ctxRel, reviewBin, dotenv });
  const tag = `.remake-${process.pid}-`;
  const lensOf = (l) => `plan-${seatOf(l)}-${l.id}`;
  if (dry) {
    for (const l of ls) { say(board, calls.inputArgv(l, `${ev}/${tag}in-${lensOf(l)}`)); say(board, calls.reviewArgv(`${ev}/${tag}in-${lensOf(l)}[-pN].txt`, `lens-${seatOf(l)}.md`), denv); }
    console.log(`plan-prep refresh --remake: would re-make ${ls.map(lensOf).join(', ')} on ${ctxRel}; nothing written`);
    return null;
  }
  const temps = () => fs.readdirSync(evAbs).filter((n) => n.startsWith(tag));
  const clean = () => { for (const n of temps()) fs.rmSync(path.join(evAbs, n), { recursive: true, force: true }); };
  const failed = (m) => { throw new Stop(3, `--remake: ${m}; nothing is kept, the folder is unchanged`); };
  let keep = false;
  try {
    for (const l of ls) {
      const argv = calls.inputArgv(l, `${ev}/${tag}in-${lensOf(l)}`);
      say(board, argv);
      const x = sh(argv);
      if (x.status !== 0) failed(`lens-input failed for list ${l.id}: ${first(x.stderr || x.stdout, 3).replace(/\n/g, ' | ')}`);
    }
    const jobs = [];
    for (const l of ls) for (const f of temps().filter((n) => new RegExp(`^${reEsc(tag)}in-${reEsc(lensOf(l))}(-p\\d+)?\\.txt$`).test(n)).sort()) jobs.push({ l, tmpIn: f, name: f.slice(tag.length + 3), tpl: `lens-${seatOf(l)}.md` });
    const done = await Promise.all(jobs.map((j) => { const argv = calls.reviewArgv(`${ev}/${j.tmpIn}`, j.tpl); say(board, argv, denv); return runAsync(argv, denv).then((x) => ({ j, x })); }));
    const bad = done.filter(({ x }) => x.status !== 0);
    if (bad.length) failed(`${bad.length} review call(s) failed: ${bad.map(({ j, x }) => `${j.tmpIn} (${x.signal ?? `exit ${x.status}`}: ${first(x.stderr || x.stdout, 2).replace(/\n/g, ' | ')})`).join('; ')}`);
    const nohdr = done.filter(({ j, x }) => !new RegExp(`^REVIEW template=${reEsc(j.tpl)} `, 'm').test(x.stdout.split('\n').slice(0, 15).join('\n')) || !/^VERDICT:/m.test(x.stdout));
    if (nohdr.length) failed(`${nohdr.length} output(s) lack the REVIEW header of their template in the first 15 lines or the VERDICT line: ${nohdr.map(({ j }) => j.name).join(', ')}`);
    const counted = (await import('../hooks/check-lane-close.mjs')).lensCountErrors(done.map(({ j, x }) => ({ name: j.name, text: x.stdout })), taskId);
    if (counted.length) failed(counted.join('; '));
    for (const { j, x } of done) fs.writeFileSync(path.join(evAbs, `${tag}${j.name}`), x.stdout);
    // the fixed order: per list, its inputs then its outputs, by name
    const moves = ls.flatMap((l) => { const mine = jobs.filter((j) => j.l === l); return [...mine.map((j) => ({ tmp: j.tmpIn, name: `in-${j.name}` })), ...mine.map((j) => ({ tmp: `${tag}${j.name}`, name: j.name }))]; });
    const isFile = (n) => fs.lstatSync(path.join(evAbs, n), { throwIfNoEntry: false })?.isFile() === true;
    const stale = fs.readdirSync(evAbs).filter((n) => ls.some((l) => new RegExp(`^(in-)?${reEsc(lensOf(l))}(-p\\d+)?\\.txt$`).test(n)) && !moves.some((m) => m.name === n) && isFile(n)).sort();
    const steps = [];
    const mv = (from, to) => { fs.renameSync(path.join(evAbs, from), path.join(evAbs, to)); steps.push({ from, to }); };
    let at = null;
    try {
      for (const m of moves) { at = m.name; if (isFile(m.name)) mv(m.name, `${tag}old-${m.name}`); mv(m.tmp, m.name); }
      for (const n of stale) { at = n; mv(n, `${tag}old-${n}`); }
    } catch (e) {
      const stuck = [];
      for (const s of steps.reverse()) { try { fs.renameSync(path.join(evAbs, s.to), path.join(evAbs, s.from)); } catch { stuck.push(s.from, s.to); } }
      const why = `renaming the re-made files in failed at ${at} (${e.code ?? first(e.message, 1)})`;
      if (stuck.length) { keep = true; throw new Stop(3, `--remake: ${why}, and renaming back failed too: the folder holds a mixed set; these files are not as they were: ${[...new Set(stuck)].join(', ')} (the earlier files are committed at HEAD under ${ev}/; the temp files ${tag}* are kept)`); }
      throw new Stop(3, `--remake: ${why}; every file already moved was renamed back; the folder is unchanged`);
    }
    for (const n of temps()) fs.rmSync(path.join(evAbs, n), { recursive: true, force: true }); // the set-aside earlier files
    console.log(`plan-prep refresh --remake: re-made ${ls.map(lensOf).join(', ')} on ${ctxRel}: ${moves.map((m) => m.name).join(', ')} (not committed)`);
    return moves.map((m) => m.name);
  } catch (e) { if (!keep) clean(); throw e; }
}

/**
 * plan-prep refresh (task-528 A, PLAN-528-v3 section 3.5), the body of planPrep's refresh phase: c carries planPrep's own readers (git, sh, say, refuse, notDirty, launchArgs) and facts.
 * Refuses on the index lock, the station lock or a dirty board; reads the latest grounder plan file committed unmodified at HEAD; refuses a card changed after the ruling. When the launch
 * gate passes there is nothing to refresh. Else the clean moves are written once to the next REFRESH-PLAN-<n>.md and committed through the real hooks (unless the latest record holds
 * the same move set for the same grounder file, ground commit and Plan line), every refused cite and changed rule list is named as owed, and the launch dry run runs. Exit 3 when owed.
 */
async function refreshPhase(c) {
  const { taskId, lane, board, ev, evAbs, env, git, t, type, dry, refuse, notDirty, sh, say, launchArgs, runAsync, remake = false, reviewBinFlag = '' } = c;
  env.GIT_OPTIONAL_LOCKS = '0'; // its git status and the launch dry run's never take index.lock, so a peer run's record commit is never refused by them
  const clc = await import('../hooks/check-lane-close.mjs');
  const lock = path.resolve(board, git('rev-parse', '--git-path', 'index.lock').stdout.trim() || '.git/index.lock');
  const locked = () => { if (fs.existsSync(lock)) refuse(`${lock} exists: the board commit job (every 600 s) or another git command holds the index; retry in a minute`); };
  locked();
  const stl = stationLockError(board);
  if (stl) refuse(stl);
  notDirty();
  const status = String(t.fm.status).toUpperCase();
  if (status !== 'LATER' && status !== 'WAITS') refuse(`task ${taskId} is not LATER or WAITS (status ${status}); only a waiting plan is refreshed`);
  if (type !== 'build' && type !== 'fix') refuse(`task ${taskId} is type ${type || '(none)'}: only a build or fix plan has a ruled plan review to refresh`);
  const headNames = git('ls-tree', '--name-only', 'HEAD', `${ev}/`).stdout.split('\n').filter(Boolean).map((x) => path.posix.basename(x));
  if (!headNames.includes('GROUNDER-PLAN.md')) refuse(`${ev}/GROUNDER-PLAN.md is not at HEAD: there is no ruled plan to refresh`);
  const gName = latestRecord(fs.existsSync(evAbs) ? fs.readdirSync(evAbs) : [], 'GROUNDER-PLAN');
  const rel = `${ev}/${gName}`;
  if (gName !== latestRecord(headNames, 'GROUNDER-PLAN') || git('cat-file', '-e', `HEAD:${rel}`).status !== 0 || git('diff', '--quiet', 'HEAD', '--', rel).status !== 0) refuse(`${rel} is not committed unmodified at HEAD (the launch gate reads ${ev}/${latestRecord(headNames, 'GROUNDER-PLAN')} at HEAD): commit it first, so a record is never bound to a text the gate does not read`);
  const gText = git('show', `HEAD:${rel}`).stdout;
  const want = clc.planHash(fs.readFileSync(t.file, 'utf8'));
  const pl = [...gText.matchAll(/^\s*Plan:\s*(\S+)\s+sha256:([0-9a-f]{12})\s*$/gm)].pop();
  if (!pl || pl[1] !== taskId || pl[2] !== want) refuse(`the card changed after the ruling: the last Plan line of ${rel} is ${pl ? `sha256:${pl[2]}` : '(none)'} and the card on disk is sha256:${want}; a tool never re-stamps a grounder's line: fold and run plan-prep review --new-round, or post with plan-prep post and have the grounder save GROUNDER-PLAN-<n>.md and FOLD-CHECK-<n>.md with the new Plan line`);
  const planLine = `Plan: ${taskId} sha256:${want}`;
  const gateArgv = ['node', path.join(HERE, 'backlog-lane.mjs'), ...launchArgs(), '--task', taskId, '--lane', lane, '--board', board, '--dry-run'];
  const launch = () => { say(board, gateArgv); const gx = sh(gateArgv); process.stdout.write(gx.stdout); process.stderr.write(gx.stderr); return gx.status ?? 1; };
  const joined = headNames.some((n) => n.startsWith(`in-plan-compliance-${JOINED_ID}`));
  if (remake && joined) refuse(`--remake: the plan review of ${taskId} is in the joined form (in-plan-compliance-${JOINED_ID}*): its lists are reviewed together, so a changed list is re-made by a new round (plan-prep review --task ${taskId} --lane ${lane} --new-round), not by --remake`);
  const NOTHING = 'plan-prep refresh --remake: nothing to re-make (no rule list text changed)';
  const gate0 = clc.planGateAt({ board, taskId, lane });
  if (!gate0.errors.length) { console.log('plan-prep refresh: nothing to refresh (the launch gate passes)'); if (remake) console.log(NOTHING); return launch(); }
  // the clean moves and the refused cites
  const ground = groundCommitOf(git, rel);
  if (!ground) refuse(`no commit at HEAD adds ${rel}: the ground commit cannot be read`);
  const showHead = (p) => { const x = git('show', `HEAD:${p}`); return x.status === 0 ? x.stdout : null; };
  const rp = repointCites({ verdicts: clc.parseVerdicts(gText), readRepo: showHead, gitRun: git, ground });
  // the rule lists whose text changed (the gate's own test: the committed parts joined, whitespace removed, against the list at HEAD); a fix plan carries no list lens
  const changed = [];
  let lists = [];
  if (type === 'build' && !joined) {
    let r = null;
    try { r = resolveTask({ table: readTable(DEFAULT_TABLE), root: board, body: t.body, type, letter: milestoneLetter(board, t.fm.milestone) }); } catch (e) { refuse(`${taskId}: cannot read the rule-list table or one of its path maps under ${board}: ${first(e.message, 1)}`); }
    lists = r?.lists ?? [];
    changed.push(...changedLists({ lists, names: headNames, readIn: (n) => showHead(`${ev}/${n}`), root: board })); // commit 4: one copy of the test, read by --remake too
  }
  // the record: written once and committed when there is a clean move and the latest record does not hold the same move set for the same grounder file, ground commit and Plan line
  const cur = { gName, gSha: sha256(Buffer.from(gText)).slice(0, 12), ground, plan: planLine, moves: rp.moved };
  const readRec = (n) => parseRefresh(fs.readFileSync(path.join(evAbs, n), 'utf8'));
  const latest0 = latestRefresh(fs.existsSync(evAbs) ? fs.readdirSync(evAbs) : []);
  if (rp.moved.length) {
    if (latest0 && readRec(latest0) && moveKey(readRec(latest0)) === moveKey(cur)) console.log(`plan-prep refresh: ${latest0} already holds these moves; nothing written`);
    else if (dry) console.log(`plan-prep refresh: would write and commit the next REFRESH-PLAN-<n>.md with ${rp.moved.length} move(s): ${rp.moved.map((m) => `${m.id} ${m.file}:${m.from} -> ${m.to}`).join('; ')}`);
    else {
      const text = renderRefresh({ ...cur, board: git('rev-parse', 'HEAD').stdout.trim() });
      const tmpF = path.join(evAbs, `.REFRESH-PLAN.${process.pid}.tmp`);
      let name = null; let done = false;
      try {
        fs.writeFileSync(tmpF, text);
        for (let k = 0; k < 20 && !name; k++) {
          const have = latestRefresh(fs.readdirSync(evAbs));
          if (have && readRec(have) && moveKey(readRec(have)) === moveKey(cur)) { name = have; done = true; break; } // a peer run won the number with the same move set
          const next = `REFRESH-PLAN-${have ? Number(REFRESH_RE.exec(have)[1]) + 1 : 1}.md`;
          try { fs.linkSync(tmpF, path.join(evAbs, next)); name = next; } catch (e) { if (e.code !== 'EEXIST') throw e; }
        }
      } finally { fs.rmSync(tmpF, { force: true }); }
      if (!name) throw new Stop(1, `no free REFRESH-PLAN-<n>.md name in ${ev}/ after 20 tries`);
      if (done) console.log(`plan-prep refresh: ${name} was written by another run with these moves; taken as done`);
      else {
        const recRel = `${ev}/${name}`;
        const msg = `docs(08_agents): plan review refresh for ${taskId} after the board moved to ${git('rev-parse', '--short=9', 'HEAD').stdout.trim()}`;
        const keepOrRemove = () => { git('restore', '--staged', '--', recRel); if (git('cat-file', '-e', `HEAD:${recRel}`).status !== 0) fs.rmSync(path.join(board, recRel), { force: true }); };
        if (fs.existsSync(lock)) { keepOrRemove(); refuse(`${lock} exists: the board commit job (every 600 s) or another git command holds the index; retry in a minute`); }
        say(board, ['git', 'add', '--', recRel]); say(board, ['git', 'commit', '-q', '-m', msg, '--', recRel]);
        const ad = git('add', '--', recRel);
        if (ad.status !== 0) { keepOrRemove(); throw new Stop(1, `git add failed: ${first(ad.stderr, 3)}`); }
        const cm = git('commit', '-q', '-m', msg, '--', recRel); // the real hooks run; no --no-verify
        if (cm.status !== 0) { keepOrRemove(); throw new Stop(1, `the record commit did not land (git exit ${cm.status}); ${git('cat-file', '-e', `HEAD:${recRel}`).status === 0 ? `${recRel} is at HEAD (another commit took it) and is kept` : `${recRel} is removed`}:\n${first(`${cm.stdout}\n${cm.stderr}`, 12)}`); }
        console.log(`plan-prep refresh: committed ${git('rev-parse', '--short', 'HEAD').stdout.trim()} ${recRel} (${rp.moved.length} cite(s) re-pointed)`);
      }
    }
  }
  // commit 4: --remake re-makes the changed lists' lenses, and only those, after the record (on demand; the fold's refresh step never passes it, Q1)
  let remade = null;
  if (remake) {
    if (!changed.length) console.log(NOTHING);
    else remade = await remakeLenses({ ls: changed.map((x) => lists.find((l) => `plan-${seatOf(l)}-${l.id}` === x.lens)).filter(Boolean), board, ev, evAbs, headNames, reviewBinFlag, runAsync, sh, say, dry, taskId });
  }
  // what is still owed after the record: the refused cites, the changed lists, and any other refusal of the gate, named
  const gate1 = dry ? gate0 : clc.planGateAt({ board, taskId, lane });
  const ours = (e) => rp.refused.some((x) => e.includes(`finding ${x.id}:`)) || (dry && rp.moved.some((x) => e.includes(`finding ${x.id}:`))) || changed.some((x) => e.includes(x.lens.replace(/^plan-(compliance|engineering)-/, '')));
  const other = gate1.errors.filter((e) => !ours(e));
  const owed = [...rp.refused.map((x) => `${x.id} (${x.cls}: ${x.why})`), ...changed.map((x) => `lens ${x.lens} (${x.why}${remade ? '; re-made, not committed' : ''})`)];
  const code = launch();
  if (owed.length || other.length) {
    const names0 = fs.existsSync(evAbs) ? fs.readdirSync(evAbs) : [];
    if (owed.length) process.stderr.write(`plan-prep refresh: owed: ${owed.join('; ')}; ${changed.length ? (remade ? `commit the re-made files (${remade.length}), then ` : 're-make the changed list lens with plan-prep refresh --remake, then ') : ''}one separate grounder rules ${changed.length ? 'every finding of the re-made lens and ' : ''}each owed id and saves the whole ruling as ${nextRecord(names0, 'GROUNDER-PLAN')} through save-report\n`);
    for (const e of other.slice(0, 5)) process.stderr.write(`plan-prep refresh: the launch gate also refuses: ${first(e, 1)}\n`);
    return 3;
  }
  return code;
}
async function saveReport(a) {
  const str = (k, d) => (a[k] && a[k] !== true ? String(a[k]) : d);
  const out = (m) => process.stdout.write(`${m}\n`);
  const no = (lines) => { for (const l of lines) process.stderr.write(`${l}\n`); process.stderr.write('save-report: refused; nothing written\n'); return 3; };
  const usage = 'usage: save-report --task task-N --name <seat-<seat>-<n>.md | GROUNDER-PLAN[-<n>].md | FOLD-CHECK[-<n>].md | GROUNDER[-<n>].md | FIX-CHECK[-<n>].md> [--lane-dir docs/reports/lanes/<date>/<lane>] [--root <checkout>] [--from <file>] [--dry-run: every check, nothing written] (the text on stdin by default)';
  const taskId = str('task', '').toLowerCase();
  const name = str('name', '');
  const seatM = /^seat-([a-z0-9]+(?:-[a-z0-9]+)*?)-(\d+)\.md$/.exec(name);
  const NAMES = { 'GROUNDER-PLAN.md': 'gplan', 'FOLD-CHECK.md': 'fold', 'GROUNDER.md': 'glane', 'FIX-CHECK.md': 'fixcheck' };
  const inLane = kindName => kindName === 'glane' || kindName === 'fixcheck'; // task-540 B: FIX-CHECK.md is saved in the lane folder, as GROUNDER.md
  const recM = STEM_OF.exec(name); // task-528 B: a numbered successor (GROUNDER-2.md, GROUNDER-PLAN-2.md, FOLD-CHECK-2.md) is of its base's kind
  const kind = seatM ? 'seat' : recM ? NAMES[`${recM[1]}.md`] : undefined; // round 1 fix p2#3: an own property only (toString is no name)
  const laneDir = str('lane-dir', '');
  if (!/^task-\d+$/.test(taskId) || !kind || inLane(kind) !== Boolean(laneDir) || (laneDir && (path.isAbsolute(laneDir) || !/^docs\/reports\/lanes\/\d{4}-\d{2}-\d{2}\/[A-Za-z0-9][A-Za-z0-9._-]*\/?$/.test(laneDir)))) { process.stderr.write(`save-report: ${usage}\n`); return 2; }
  // round 1 fix p2#1: a lane GROUNDER.md is saved in the lane worktree, so --root is required for it (the board default serves the plan names only)
  if (inLane(kind) && !str('root', '')) { process.stderr.write(`save-report: ${kind === 'glane' ? 'GROUNDER.md' : 'FIX-CHECK.md'} needs --root <lane worktree> (the board default is for the plan names); ${usage}\n`); return 2; }
  const root = path.resolve(home(str('root', '~/Buildo-wt-board')));
  if (!fs.existsSync(root)) return no([`save-report: the root ${root} does not exist`]);
  let text;
  try { text = a.from && a.from !== true ? fs.readFileSync(path.resolve(String(a.from)), 'utf8') : fs.readFileSync(0, 'utf8'); } catch (e) { return no([`save-report: the text cannot be read: ${e.message}`]); }
  if (text.trim() === '') return no(['save-report: the text is empty (nothing to save)']);
  const relDir = inLane(kind) ? laneDir.replace(/\/+$/, '') : `docs/reports/reviews/${taskId}`;
  const dir = path.join(root, relDir);
  const target = path.join(dir, name);
  const listed = () => (fs.existsSync(dir) ? fs.readdirSync(dir) : []);
  if (fs.existsSync(target)) return no([`save-report: ${relDir}/${name} already exists: a name is written once${recM ? `; save it as ${nextRecord(listed(), recM[1])}` : '; the next round takes the next number'} (Spec 137 7.6 trap 11)`]);
  // task-528 B: a successor only after its base, and only under the next number; it is checked against the file it supersedes (prev) below
  let prev = null;
  if (recM && recM[2]) {
    const have = listed();
    if (!have.includes(`${recM[1]}.md`)) return no([`save-report: ${relDir}/${name} is a numbered successor, but ${relDir}/${recM[1]}.md does not exist: the first file of a kind takes the base name (save it as ${recM[1]}.md)`]);
    const want = nextRecord(have, recM[1]);
    if (want !== name) return no([`save-report: ${relDir}/${name} is not the next number of ${recM[1]}: save it as ${want}`]);
    prev = latestRecord(have, recM[1]);
  }
  const lock = stationLockError(root);
  if (lock) return no([`save-report: ${lock}`]);
  const live = liveFoldError(root); // task-528 D4: no save while a fold's merge or run lock is live
  if (live) return no([`save-report: ${live}`]);
  // the close check's own functions, in the root (its git reads run in the working directory)
  process.chdir(root);
  const clc = await import('../hooks/check-lane-close.mjs');
  const g = (...x) => spawnSync('git', ['-c', 'core.quotepath=false', ...x], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26, env: gitFreeEnv() });
  const readRepo = (p) => { for (const ref of [`:${p}`, `HEAD:${p}`]) { const x = g('show', ref); if (x.status === 0) return x.stdout; } return null; }; // the close's reader: the index, then HEAD
  const readDisk = (p) => { try { return fs.readFileSync(path.join(root, p), 'utf8'); } catch { return null; } };
  const card = readItems(root).find((x) => x.id === taskId);
  if (!card) return no([`save-report: ${taskId} has no card under ${path.join(root, 'backlog/tasks')}`]);
  const cardText = fs.readFileSync(card.file, 'utf8');
  const assignees = asList(card.fm.assignee).map(String);
  const outputs = (re) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((n) => isLensOutput(n) && re.test(n)).sort().map((n) => ({ name: n, text: fs.readFileSync(path.join(dir, n), 'utf8') })) : []);
  const laneHeader = (t) => /^\s*Lane:\s*(.+?)\s*$/m.exec(String(t).split('\n').slice(0, 25).join('\n'))?.[1];
  const plan = `Plan: ${taskId} sha256:${clc.planHash(cardText)}`;
  let errors = [];
  let say = [];
  // task-540 G: the review form at the lane's launch commit L (absent: lens); a lane build or fix GROUNDER.md under the single form is checked by singleErrors (form and quotes; the range at the close)
  const singleLane = kind === 'glane' && ['build', 'fix'].includes(String(card.fm.type ?? '').toLowerCase()) && (() => {
    const boardRef = clc.BOARD_REFS.find((r) => g('rev-parse', '--verify', '--quiet', `${r}^{commit}`).status === 0);
    const bf = boardRef ? g('ls-tree', '--name-only', boardRef, 'backlog/tasks/').stdout.split('\n').find((n) => clc.isOwnTaskFile(taskId.replace(/^task-/, ''), n)) : null;
    const L = bf ? clc.launchCommitOf({ ref: boardRef, laneAssign: `@lane-${path.posix.basename(relDir)}`, file: bf }) : null;
    if (!L) return false;
    const P = 'scripts/hooks/check-lane-close.mjs';
    const ls = g('ls-tree', L, '--', P);
    return clc.reviewFormAt(ls, ls.status === 0 && ls.stdout.trim() ? g('show', `${L}:${P}`) : null) === 'single';
  })();
  if (singleLane) {
    const laneName = path.posix.basename(relDir);
    errors = clc.singleErrors({ g: text, label: name, laneName, assignees, id: taskId, readRepo, formAtL: 'single' }).errors;
    const ve = clc.validationErrors(text); if (ve) errors.push(ve);
    say = [`${name} checked in the single form for lane ${laneName}`];
  } else if (kind === 'seat') {
    errors = clc.seatReportErrors(text, { name: seatM[1], path: `${relDir}/${name}` });
    say = [`Seat: ${seatM[1]} ${relDir}/${name} sha256:${sha256(Buffer.from(text)).slice(0, 12)}`];
  } else if (kind === 'fixcheck') {
    // task-540 B: the close check's own form check of the fix confirmation (headers, a grounder that is not the lane, each Fixed quote on its line); the range facts are checked at the close
    const laneName = path.posix.basename(relDir);
    errors = clc.fixCheckFormErrors({ text, label: name, laneName, assignees, id: taskId, readRepo }).errors;
    say = [`${name} checked for lane ${laneName}`];
  } else if (kind === 'fold') {
    const lane = laneHeader(readDisk(`${relDir}/${latestRecord(listed(), 'GROUNDER-PLAN')}`) ?? ''); // task-528 B: the latest grounder plan file
    if (!lane) return no([`save-report: ${name} is saved after ${relDir}/GROUNDER-PLAN.md, whose Lane header names the lane the fold check may not be (none found)`]);
    errors = clc.foldCheckErrors(text, { line: plan, laneName: lane, assignees, id: taskId });
    say = [`${name} checked for lane ${lane}; ${plan}`];
  } else {
    const plans = kind === 'gplan';
    const lensFiles = outputs(plans ? /^plan-/ : /^(plan|out)-/);
    const seats = clc.seatLines(text, plans ? readDisk : readRepo);
    // round 1 fix p2#6: a Seat line whose file cannot be read is refused with the close check's own words (outcomeErrors), not left to pass with no findings
    const unread = seats.filter((s) => s.text === null || s.text === undefined).map((s) => `Seat ${s.name}: ${s.path} is not in the repo (the file the Seat line names must be committed)`);
    const laneName = plans ? (laneHeader(text) ?? '') : path.posix.basename(relDir);
    const ge = clc.grounderErrors({ g: text, label: name, lensFiles, findings: [...findingsIn(lensFiles), ...clc.seatFindings(seats, `${relDir}/`)], laneName, assignees, id: taskId, readRepo });
    errors = [...(lensFiles.length ? [] : [`${name}: no lens output (${plans ? 'plan-*.txt' : 'plan-*.txt or out-*.txt'}) in ${relDir}/: a grounder file rules the outputs of its folder (round 1 fix p2#2)`]), ...unread, ...ge.errors];
    if (plans) {
      const pl = [...text.matchAll(/^\s*Plan:\s*(\S+)\s+sha256:([0-9a-f]{12})\s*$/gm)].pop();
      if (!pl) errors.push(`${name}: no last "Plan: <task id> sha256:<12 hex>" line; expected: ${plan}`);
      else if (`Plan: ${pl[1]} sha256:${pl[2]}` !== plan) errors.push(`${name}: the Plan line "Plan: ${pl[1]} sha256:${pl[2]}" is not the hash of the task as it is now (the title or body was edited after the grounder ruled, so the plan must be grounded again); expected: ${plan}`);
    } else {
      // the Validation section when the launch commit L holds the contract (validationRequiredFor fails closed: no L is required)
      const boardRef = clc.BOARD_REFS.find((r) => g('rev-parse', '--verify', '--quiet', `${r}^{commit}`).status === 0);
      const bf = boardRef ? g('ls-tree', '--name-only', boardRef, 'backlog/tasks/').stdout.split('\n').find((n) => clc.isOwnTaskFile(taskId.replace(/^task-/, ''), n)) : null;
      const L = bf ? clc.launchCommitOf({ ref: boardRef, laneAssign: `@lane-${laneName}`, file: bf }) : null;
      const P = 'scripts/hooks/check-lane-close.mjs';
      const ls = L ? g('ls-tree', L, '--', P) : null;
      if (clc.validationRequiredFor(ls, ls && ls.status === 0 && ls.stdout.trim() ? g('show', `${L}:${P}`) : null)) { const ve = clc.validationErrors(text); if (ve) errors.push(ve); }
    }
    say = [...lensFiles.map((f) => ruledLine(f.name, f.text)), ...(plans ? [plan] : [])];
  }
  // task-528 B: a successor keeps its base's Lane header, and a verdict word on an unchanged lens output or seat report cannot change; the ids whose cite moved are printed
  if (prev) {
    const base = readDisk(`${relDir}/${recM[1]}.md`) ?? '';
    if (laneHeader(base) !== laneHeader(text)) errors.push(`${name}: the Lane header "${laneHeader(text) ?? '(none)'}" is not the Lane header of ${recM[1]}.md ("${laneHeader(base) ?? '(none)'}"); a successor carries its base's lane`);
    const ss = clc.seatLines(text, kind === 'glane' ? readRepo : readDisk);
    const d = successorDiff(readDisk(`${relDir}/${prev}`) ?? '', text, clc.parseVerdicts, (id) => ss.find((x) => typeof x.text === 'string' && new RegExp(`^\\s*(?:#+\\s+)?${reEsc(id)}\\s`, 'm').test(x.text))?.name ?? null);
    if (d.flipped.length) errors.push(`${name}: the verdict word changed for ${d.flipped.join(', ')}, whose lens output or seat report is the one ${prev} ruled on (the same Ruled or Seat sha): a verdict on an unchanged finding cannot change in a successor`);
    if (d.moved.length) say.push(`cite moved since ${prev}: ${d.moved.join('; ')}`);
  }
  if (errors.length) return no(errors);
  // task-540 E (RR-1084 item 1): --dry-run ran every check above and writes nothing
  if (a['dry-run'] === true) { out(`save-report: would save ${relDir}/${name}`); for (const l of say) out(l); return 0; }
  // write once: <name>.tmp, then a hard link onto the name (it fails when the name exists), then the temporary file removed; a partial file never sits under the final name
  fs.mkdirSync(dir, { recursive: true });
  const tmpFile = `${target}.${process.pid}.tmp`; // task-528 B: the temp name carries the pid, so two runs never share it
  try {
    fs.writeFileSync(tmpFile, text);
    fs.linkSync(tmpFile, target);
  } catch (e) {
    try { fs.rmSync(tmpFile, { force: true }); } catch { /* the refusal below names the state */ }
    return no([`save-report: ${relDir}/${name} was not written (${e.code ?? e.message})${e.code === 'EEXIST' ? `: the name appeared during the save; a name is written once${recM ? `; save it as ${nextRecord(listed(), recM[1])}` : ''}` : ''}`]);
  }
  fs.rmSync(tmpFile, { force: true });
  fs.rmSync(`${target}.tmp`, { force: true }); // the temp file of an earlier form, left by an interrupted run
  out(`save-report: saved ${relDir}/${name} (${Buffer.byteLength(text)} bytes); commit it before a station run on this checkout`);
  for (const l of say) out(l);
  return 0;
}
// ---- CLI ----
function cli() {
  const [cmd] = process.argv.slice(2);
  const a = args(process.argv.slice(3));
  const str = (k, d) => (a[k] && a[k] !== true ? String(a[k]) : d);
  const root = path.resolve(str('root', REPO));
  const tableFile = path.resolve(str('table', DEFAULT_TABLE));
  const die = (code, m) => { process.stderr.write(`rule-lists: ${m}\n`); process.exit(code); };
  let table;
  try { table = readTable(tableFile); } catch (e) { die(1, `cannot read ${tableFile}: ${e.message}`); }
  if (cmd === 'validate') {
    const bad = validateTable(table, root);
    if (bad.length) die(1, `${bad.length} problem(s):\n${bad.join('\n')}`);
    console.log(`rule-lists: ok ${Object.keys(table.lists).length} lists, ${table.rows.length} rows`);
  } else if (cmd === 'resolve') {
    const letter = a.letter && a.letter !== true ? String(a.letter) : undefined;
    let r;
    try { r = resolveTask({ table, root, body: `Files: ${str('files', '')}`, type: str('type', ''), letter }); } catch (e) { die(3, `cannot resolve: ${String(e.message).split('\n')[0]}`); }
    if (r.error) die(3, r.error);
    console.log(JSON.stringify(r, null, 2));
  } else if (cmd === 'lens-input') {
    const id = str('list', '');
    if (id === JOINED_ID) { // task-423: the joined list of the resolved lists named by --lists a,b,c (table order, each whole)
      const ids = str('lists', '').split(',').map((x) => x.trim()).filter(Boolean);
      if (!ids.length) die(2, `usage: lens-input --list ${JOINED_ID} --lists <id,id,...> (the resolved list ids to join)`);
      try { table = joinLists(table, ids); } catch (e) { die(1, e.message); }
    }
    const list = id ? table.lists[id] : null; // no --list: a non-compliance lens template, the chunks alone (V2.WHOLE)
    if (id && !list) die(1, `no list ${id} in ${tableFile}`);
    if (!id && !a.template) die(2, 'usage: lens-input needs --list <id>, or --template <lens file> alone to split the material for a non-compliance lens');
    // task-375 A4: the reviewer's context is the task, sized: the selected sections of the committed context file are counted in the room. --material-from <context-rN.md> cuts the plan phase material from it (and is its own context).
    const matFrom = str('material-from', ''); const ctxFile = str('context', matFrom);
    const matFile = str('material', ''); const outPrefix = str('out', '');
    if (!ctxFile) die(2, 'usage: lens-input needs --context <context-rN.md> (the reviewer context of the task; the selected sections are counted in the room); --material-from <context-rN.md> is its own context');
    if ((!matFile && !matFrom) || !outPrefix || (matFile && !fs.existsSync(matFile)) || !fs.existsSync(ctxFile) || (matFrom && !fs.existsSync(matFrom))) die(2, 'usage: lens-input [--list <id>] (--material <file> | --material-from <context-rN.md>) --context <context-rN.md> --out <prefix> [--template <lens file>] [--max <n>]');
    let context; let material;
    try {
      const rt = createRequire(import.meta.url)(path.join(REPO, 'scripts/lib/review-template.js'));
      context = rt.extractSections(fs.readFileSync(ctxFile, 'utf8'), rt.CONTEXT_SECTIONS);
      material = matFrom ? rt.extractSections(fs.readFileSync(matFrom, 'utf8'), rt.PLAN_SECTIONS) : fs.readFileSync(matFile, 'utf8');
    } catch (e) { die(1, e.message); }
    if (a.max !== undefined && !(Number.isFinite(Number(a.max)) && Number(a.max) > 0)) die(1, `--max must be a positive number (got ${a.max}); the bound has to be enforced`);
    let files;
    try { files = buildLensInputs({ id, list, root, material, context, templateFile: path.resolve(str('template', path.join(REPO, '.claude/review-templates/lens-compliance.md'))), ...(a.max ? { max: Number(a.max) } : {}) }); } catch (e) { die(1, e.message); }
    const dir = path.dirname(path.resolve(outPrefix)); const base = path.basename(outPrefix);
    fs.mkdirSync(dir, { recursive: true });
    for (const f of fs.readdirSync(dir)) if (f === `${base}.txt` || new RegExp(`^${base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-p\\d+\\.txt$`).test(f)) fs.rmSync(path.join(dir, f));
    for (const f of files) { const p = path.join(dir, `${base}${f.suffix}.txt`); fs.writeFileSync(p, f.text); console.log(p); }
  } else if (cmd === 'check-tasks') {
    let c;
    try { c = checkTasks({ table, root }); } catch (e) { die(1, e.message); }
    console.log(`check-tasks: open ${c.resolve.length + c.notYet.length + c.bad.length}: resolve ${c.resolve.length}, not yet resolvable ${c.notYet.length}${c.bad.length ? `, FAILED ${c.bad.length}` : ''}`);
    const heads = ['a Files path matches no row (a governance gap: add a row or fix the Files line)', 'other reason', 'no Files line (the author adds one before launch)'];
    for (let cls = 0; cls < 3; cls++) { const g = c.notYet.filter((x) => x.cls === cls); if (g.length) { console.log(`not yet resolvable, ${heads[cls]}: ${g.length}`); for (const x of g) console.log(`  ${x.id}: ${x.reason}`); } }
    if (c.refs.length) {
      const q1 = (x) => `'${String(x).replace(/'/g, "'\\''")}'`;
      console.log(`compliance references out of step with the resolved lists: ${c.refs.length} task(s); run each printed command (exit stays 0)`);
      for (const x of c.refs) console.log(`  backlog task edit ${x.id} ${[...x.add.map((e) => `--add-ref ${q1(e)}`), ...x.remove.map((e) => `--remove-ref ${q1(e)}`)].join(' ')}`);
    }
    if (c.bad.length) { for (const b of c.bad) console.log(`FAILED ${b}`); die(1, `${c.bad.length} open task(s) resolve without the every_task or milestone lists`); }
  } else if (cmd === 'page') {
    const file = path.join(root, PAGE);
    const want = renderPage({ table, root });
    if (a.write) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, want); console.log(`rule-lists: wrote ${PAGE}`); }
    else if (a.check) {
      const have = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
      if (have !== want) die(1, `${PAGE} is ${have === null ? 'missing' : 'out of date'}: regenerate with node scripts/analysis/rule-lists.mjs page --write (a document or the table changed)`);
      console.log(`rule-lists: ${PAGE} is current`);
    } else die(2, 'usage: page --write | --check');
  } else if (cmd === 'findings') {
    const dir = str('dir', '');
    if (!dir || !fs.existsSync(dir)) die(2, 'usage: findings --dir <lane report dir>');
    for (const l of findingsReport(dir)) console.log(l);
  } else if (cmd === 'unmentioned') {
    const out = str('out', '');
    if (!out) die(2, 'usage: unmentioned --out <review output file> [--in <its lens input, default in-<output name> beside it>]');
    const inp = str('in', path.join(path.dirname(out), `in-${path.basename(out)}`));
    let r;
    try { r = unmentionedRules(fs.readFileSync(inp, 'utf8'), fs.readFileSync(out, 'utf8')); } catch (e) { die(1, `unmentioned: ${e.message}`); }
    const name = path.basename(out);
    if (!r.ids.length) console.log(`${name}: the sent list part holds no name.N bullet rule ids (ids of another shape are not read), nothing to report`);
    else console.log(`${name}: list ${r.list} part ${r.part} of ${r.parts}: ${r.missing.length} of ${r.ids.length} rule ids are in no finding and not in the Rules met line: ${r.missing.length ? r.missing.join(', ') : 'none'}${r.hasLine ? '' : ' [no "Rules met:" line in the output]'}`);
  } else if (cmd === 'save-report') {
    saveReport(a).then((c) => process.exit(c), (e) => die(1, `save-report: ${e && e.stack ? e.stack.split('\n').slice(0, 3).join(' ') : e}`));
  } else if (cmd === 'plan-prep') {
    planPrep(a).then((c) => process.exit(c), (e) => die(1, `plan-prep: ${e && e.stack ? e.stack.split('\n').slice(0, 3).join(' ') : e}`));
  } else if (cmd === 'quote') {
    // task-541 P3: the copy tool of a mock value or ruling text: every line of the source holding the text exactly, as <file>:<n>: <line>, and the ready plan line for one match; it writes nothing
    const find = str('find', '');
    const ruling = str('ruling', ''); const mock = str('mock', '');
    if (!find || Boolean(ruling) === Boolean(mock)) die(2, 'usage: quote (--ruling RR-NNNN | --mock <file, repo-relative or ~/...>) --find "<text>"');
    const home = process.env.HOME;
    if (!home && (ruling || mock.startsWith('~/'))) die(3, 'quote: HOME is not set, the source cannot be read');
    let shown; let lines;
    if (ruling) {
      if (!/^RR-\d{4,}$/.test(ruling)) die(2, `quote: ${ruling} is not a ruling id of the form RR-NNNN`);
      let log;
      try { log = fs.readFileSync(path.join(home, RULINGS_LOG), 'utf8'); } catch { die(3, `quote: the rulings log ~/${RULINGS_LOG} cannot be read`); }
      const sec = rulingSection(log, ruling);
      if (!sec) die(3, `quote: ${ruling} has no heading: ${MOCK_FORM}`);
      shown = `~/${RULINGS_LOG}`; lines = sec;
    } else {
      let text;
      try { text = fs.readFileSync(mock.startsWith('~/') ? path.join(home, mock.slice(2)) : path.join(root, mock), 'utf8'); } catch { die(3, `quote: the mock file ${mock} cannot be read`); }
      shown = mock; lines = text.split('\n').map((t, i) => ({ n: i + 1, text: t }));
    }
    const hits = lines.filter((l) => l.text.includes(find));
    if (!hits.length) die(3, `quote: "${find}" is on no line of ${ruling ? `the ${ruling} section of ${shown}` : shown}`);
    for (const h of hits) console.log(`${shown}:${h.n}: ${h.text}`);
    if (hits.length === 1) console.log(`${ruling ? `Ruling: ${ruling}` : `Mock: ${mock}`} "${find}"`);
  } else die(2, 'usage: rule-lists.mjs validate | resolve | lens-input | check-tasks | page | findings | unmentioned | plan-prep | save-report | quote');
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) cli();
