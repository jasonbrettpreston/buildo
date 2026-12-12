#!/usr/bin/env node
// COMPLY.2 close check (task-366; Spec 08 section 7 rule 4 and section 5.3, 08_agents.md: "every DeepSeek finding is adjudicated by a tool-having grounder", rejections carry
// reasons; operator 2026-11-20, see scripts/analysis/rule-lists.json $comment; "If you can trick the gate - whats the point"). Wired as one line in .husky/commit-msg after
// check-task-files; argv[2] is the commit message file. It runs for EVERY staged task file (backlog/tasks/task-N - ....md) whose status moves, in the index, to a finished status
// (table finished_statuses: BUILT, DONE, MERGED), whatever the commit message or its Task: trailers say (a wrong trailer, no trailer or the board's auto-commit does not avoid it);
// a task already finished at HEAD whose staged copy differs only in the status (to another finished word), updated_date and the notes, in a commit that stages only backlog/ paths and
// whose HEAD is an ancestor of the board ref, is no move (task-478, RR-0565); the skip trusts that HEAD's finished status was closed.
// For each such task:
//  * who: a build, fix or check task must hold an @lane-<name> assignee in the commit, and may not have dropped it in the closing commit; another type with no lane assignee is exempt
//    unless the commit changes code (src, scripts, mobile, migrations);
//  * the lane report: docs/reports/lanes/<date>/<lane>/ holding a file TASK that names exactly this task id (a dir reused for another task does not count);
//  * Files against the diff: every path changed since the lane branch point (merge-base with the table's base_ref) or staged, outside docs/reports and backlog, is covered by the task's
//    Files line; a build or fix task whose Files resolve to no rule list is refused;
//  * every_task (V2.LIST, task-406): the table's every_task lists are attached to every task by the resolver, so each needs its compliance output like any list; a table with no every_task is refused;
//  * task-423: the compliance proof is ONE joined output set per stage (out-compliance-rules[-pN].txt, the resolved lists joined whole by joinLists) or the per-list set (a stage holding both is refused);
//  * task-438 (RR-0385 item 2): a list on the engineering standards file (rule-lists.mjs seatOf) is the engineering seat's: out-engineering-<list id>.txt on lens-engineering.md (joined: out-engineering-rules),
//    every other list the compliance seat's; the form is chosen per seat and per stage. The close applies the split when the range base holds lens-engineering.md (a lane launched before
//    the landing closes as before, every list under compliance); the launch gate always splits. No alias: a compliance file never stands for the engineering seat;
//    plan findings are ruled once: with GROUNDER-PLAN.md at the launch commit non-empty and holding a Plan line, no plan-*.txt is required and none is read for findings;
//  * the LENS SET the task type calls for (scripts/analysis/rule-lists.mjs lensSet, the function the launch brief uses): per attached rule list one compliance output
//    (out-compliance-<list id>.txt; plan- or out- for a non build/fix task; ONE file or parts -p1..-pK with no gap), and for a build or fix task also out-<lens>.txt for code-review,
//    error-paths (ux, security by the Files line); a plan-stage output only when GROUNDER-PLAN.md at the launch commit is absent (task-423). Each required output starts with the review tool's REVIEW header (template name matching the lens,
//    model, timestamp, file_sha256, prompt_sha256) and ends in a VERDICT: line. A compliance output's file_sha256 must be that of the committed input in-<output name> whose first line
//    `LIST <id> sha256:<hex> material sha256:<hex> part i of n` is recomputed here, and the parts together must carry the WHOLE rule list (so a list cannot be shortened or softened);
//  * the WHOLE change (V2.WHOLE, task-410): the changed paths of the task range (merge-base with the table's base_ref to HEAD, minus the table's exempt paths) are recomputed here; the
//    committed out-phase inputs (each compliance list, and a split code-review, error-paths, ux or security lens: out-<lens>-pN.txt with in-<same name>) carry the chunk stamps lens-input wrote
//    ("chunk c of m" and the path list); the check refuses when the union of the chunk path lists is not that list (a file left out, or a path outside the change), when a path is in two
//    chunks, when a stamp does not match its own material or its file name, when the chunks of a list are not 1..m with every list part, or when a chunk's text is not what
//    git diff (rule-lists.mjs DIFF_ARGS) prints for its paths. A path staged in the closing commit itself is in no chunk and is refused (the closing commit holds records only).
//  * finding lines: a loose reading of every lens output must count the same BUG/DEFER lines as the strict one, else "finding lines altered or unparsable";
//  * GROUNDER.md, always for a build or fix task, for any other task when a lens output holds a finding. `Grounder: <name>` and `Lane: <name>`: the grounder is not the lane, the Lane
//    header or ANY assignee, compared with case, punctuation and digit separators removed, and not a name that contains or is contained in one (comply2-b, comply-2). `Ruled: <file>
//    sha256:<12 hex> findings:<n>` for EVERY plan-*.txt and out-*.txt, recomputed here (an output edited after the grounder ruled is refused). One verdict per finding id
//    (<file stem>#<1-based ordinal among BUG/DEFER lines>): `<id> CONFIRMED|REJECTED|CONFLICT <path>:<line> "<quote>" [reason]`; the quote is 20+ characters, is ON that line of a repo
//    file (index, else HEAD), differs from every other finding's quote in the file, and the line does not occur more than 3 times in that file; REJECTED and CONFLICT need a reason of
//    30+ characters; a lane report may not be cited.
//    task-493 D2 (F2, RR-0712 item 1): the cite rules are the export GROUNDER_RULES below (task-498 C1: one copy, read by the lane brief and backlog-brief.mjs --grounder); rules (1) to (10) are
//    checked by grounderErrors, (11) to (13) (RR-0715) are brief text only. Rulings are checked by id through decisionExists, not by cite. A loose match never fills verdicts: the strict VERDICT
//    alone decides; the loose parse only chooses the refusal message.
//  * self-edit: a commit that changes a protected path (table protected_paths: this check, the table, the helper, the review tool, the hooks) may not also move a task to finished.
// Presence, form and the quote check; never judgement: THIS CHECK CANNOT PROVE THAT THE GROUNDER DID THE WORK WELL, that a quote bears on its finding, or that the grounder is truly a
// different agent. Known limits: deleting the highest -pN output is not detected; ids are positional (a re-run lens needs fresh verdicts). `closeErrors` is exported for a push-range arm.
// task-470 (RR-0511, RR-0513 A, RR-0514): PLAN_FOLD is the one switch of the severities the plan folds; ROUND2.testOnlySkip lets a round-1 output that binds at an earlier commit R stand when every
// covered path changed after R is under TEST_ROOT and a STATION.pass of the fix is committed; a records commit (no task move) has the REVIEW header form of its staged out-*.txt checked (recordsFormErrors).
// task-483 item 1 (RR-0680, RR-0672): ONE copy of the launch commit (launchCommitOf) and of the coverage set (coverageOf), used by the close, task-470's at(c), --outcomes and
// `--review-diff <task-N>`, which prints the review diff the lane brief gives (so the review sees exactly what the close demands); the card's own task file (task-number pattern) is a record,
// out of the coverage set; it stays checked for id, board copy, milestone, type, assignee, launch copy and the closing-commit staging rule.
import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { asList, parseFM, readItems } from '../analysis/backlog-lib.mjs';
import { isLight, filesChanges, lightErrors, parseNameStatus, idsClaimed, TEST_ROOT, coveredBy, DIFF_ARGS, diffPaths, gitFreeEnv, JOINED_ID, joinLists, lensPromptHash, renderLensInput, verifyResolved, filesEntries, filesText, findingsIn, isLensOutput, latestRecord, lensSet, listBlocks, latestRefresh, parseRefresh, proveMove, quoteSha, groundCommitOf, looseFindingCount, milestoneLetter, outputLists, parseLensInput, readTable, resolveTask, ruledLine, seatOf } from '../analysis/rule-lists.mjs';
import { matchesAny } from '../analysis/mcbylaws/paths.mjs'; import { foldProof } from '../analysis/backlog-fold.mjs'; // task-527 section 3: a second statement on this line, so no line below moves

const { CONTEXT_SECTIONS, PLAN_SECTIONS, extractSections } = createRequire(import.meta.url)('../lib/review-template.js');
const PLACEHOLDER_CONTEXT = '(no pasted context provided)';
const git = (a) => { const r = spawnSync('git', ['-c', 'core.quotepath=false', ...a], { encoding: 'utf8', maxBuffer: 1 << 28 }); return { status: r.status ?? 1, stdout: r.stdout ?? '', stderr: r.stderr ?? '' }; };
// task-483 item 2: the close's one reader of a repo file (the index first, then HEAD), at module level so the close and --outcomes call the same function
const readRepo = (p) => { for (const ref of [`:${p}`, `HEAD:${p}`]) { const x = git(['show', ref]); if (x.status === 0) return x.stdout; } return null; };
const fail = (lines) => { for (const l of lines) process.stderr.write(`check-lane-close: ${l}\n`); return 1; };
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const squash = (s) => String(s).replace(/\s+/g, ' ').trim();
// a name with case, punctuation and digit separators removed, minus the lane prefixes: "@lane-BL-COMPLY2", "comply-2" and "Comply_2" all read comply2
const nameKey = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '').replace(/^lane/, '').replace(/^bl/, '');
const clash = (a, b) => { const x = nameKey(a); const y = nameKey(b); if (!x || !y) return false; if (x === y) return true; const [s, l] = x.length <= y.length ? [x, y] : [y, x]; return s.length >= 3 && l.includes(s); };
const VERDICT = /^\s*[-*]?\s*(\S+)\s+(CONFIRMED|REJECTED|CONFLICT)\s+(\S+?):(\d+)\s+"([^"]*)"\s*(.*)$/;
// task-493 D2: the loose reading of a verdict line whose path may hold spaces; it only chooses the refusal message, it never fills verdicts
const LOOSE_VERDICT = /^\s*[-*]?\s*(\S+)\s+(CONFIRMED|REJECTED|CONFLICT)\s+(.+?):(\d+)\s+"/;
const BOARD_RECORD = (f) => `${f} is a backlog card or board record: cite the code, test, spec or hook line the finding is about, by a repo path without spaces; a card's text moves at the fold`;
const REVIEW = /^REVIEW template=(\S+) model=(\S+) at=(\S+) file_sha256=([0-9a-f]{64}) prompt_sha256=([0-9a-f]{64})\s*$/m;
/**
 * task-498 C1 (RR-0751 "yes to both": the grounder brief carries the current form from the close check): the cite rules of a grounder file, ONE copy. (1) to (10) are checked by grounderErrors;
 * (11) to (13) are stated, not checked (RR-0715). backlog-lane.mjs builds the brief's rule sentence from GROUNDER_RULES_TEXT and backlog-brief.mjs --grounder prints it.
 */
export const GROUNDER_RULES = [
  '(1) the id is the full id of the findings list',
  '(2) the path is repo-relative, no .., not absolute, in the index or at HEAD, has no space, and is not under docs/reports/lanes/ or backlog/',
  '(3) one line number that exists',
  '(4) the quote is copied from that one line, whitespace runs squashed',
  '(5) the quote is 20 or more characters',
  '(6) the quote holds no double quote, no backtick and no asterisk (a double quote ends the quote, and backticks and asterisks are stripped from the whole line, so the quote is then not found on its line)',
  '(7) every quote is unique across all verdict lines',
  '(8) the full text of the cited line occurs at most 3 times in its file',
  // task-509 C5 (the card's gap line (4) of 2026-12-05): (9) says where the severity is read, as reasonSev and outcomeErrors read it (the first word only, S5 of task-453)
  '(9) a REJECTED or CONFLICT verdict carries a reason of 30 or more characters, a CONFIRMED verdict a severity and its fold; the severity is the FIRST word of the reason ("LOW because ..."), a severity word later in the reason (severity=LOW) is not read; a CONFIRMED or CONFLICT verdict with no severity word first takes the severity of the lens or seat finding (CRITICAL if it has none); and pile or wontfix closes only a LOW or NIT',
  '(10) the Grounder and Lane header lines, and a Ruled line for every output',
  '(11) a fold does not decide a question left for the operator; it may build the recommended default only if it says pending that item and what a no changes',
  '(12) a ruling is cited only for what its verbatim text holds; a Reading line or an orchestrator item is named as that, never as a ruling, and a number no ruling gives is called derived or put as a question',
  '(13) a fold that changes plan text names every earlier sentence it replaces (Replace, quoted)',
];
export const GROUNDER_RULES_TEXT = `The cite rules the close check enforces (scripts/hooks/check-lane-close.mjs grounderErrors): ${GROUNDER_RULES.slice(0, 10).join('; ')}. Stated rules, not checked (RR-0715): ${GROUNDER_RULES.slice(10).join('; ')}.`;
/** task-498 C1: the forms inside the close's own refusals, exported so a brief prints them and never retypes them (the refusals are built from these, so their bytes are unchanged). */
export const VERDICT_FORM = '<id> CONFIRMED|REJECTED|CONFLICT <path>:<line> "<quote>" [reason]';
export const SEAT_FORM = '### <seat id>#<n> CRITICAL|HIGH|MED|LOW|NIT: ...';
export const FOLD_CHECK_FORM = 'write "Checked by: <name>", "Verdict: PASS" and last "Plan: <task id> sha256:<12 hex>"';

/** The REVIEW header problems of one required lens output ([] when fine); `inputText` (or null) is the committed input it must have been run on. */
function reviewErrors(name, text, template, inputText, opt = {}) {
  const head = text.split('\n').slice(0, 15).join('\n');
  const m = REVIEW.exec(head);
  if (!m) return [`${name}: no REVIEW header in its first lines (the review tool writes it: template, model, timestamp, file_sha256, prompt_sha256); a body with only a VERDICT line is not a lens output`];
  const e = [];
  if (m[1] !== template) e.push(`${name}: the REVIEW header names template ${m[1]}, expected ${template}`);
  if (Number.isNaN(Date.parse(m[3]))) e.push(`${name}: the REVIEW header timestamp ${m[3]} is not a date`);
  if (inputText !== null && m[4] !== sha(inputText)) e.push(`${name}: the REVIEW header file_sha256 is not the sha256 of ${opt.what ?? `the committed input in-${name}`} (the output was not produced from that file)`);
  // F3: the prompt hash is recomputed from the repo template, the committed input and the context value the tool used; an arbitrary or hand-written value does not match
  if (opt.templateText !== undefined && inputText !== null) {
    if (opt.templateText === null) e.push(`${name}: the review template ${template} is not in the repo (index or HEAD), so prompt_sha256 cannot be recomputed (fail closed)`);
    else if (!(opt.contexts ?? []).some((c) => m[5] === lensPromptHash({ templateText: opt.templateText, inputText, context: c }))) e.push(`${name}: the REVIEW header prompt_sha256 is not the hash of the prompt the review tool builds from ${template}, the committed input and the context (an output not made by the tool on that input, or an edited input)`);
  }
  if (!/^VERDICT:/m.test(text)) e.push(`${name}: no VERDICT line (a failed run is not a lens output)`);
  return e;
}

/**
 * V2.WHOLE (task-410): the chunk proof for one output family. `items` [{name, k, p}] are the committed inputs (k: the -pN number in the name or null, p: parseLensInput's result); `expected` the changed
 * paths of the task range minus the exempt ones; `diffOf(paths)` the text git prints for them. Returns the refusal lines ([] when the chunks together are exactly the change and each is true).
 */
export function chunkErrors({ label, items, expected, diffOf = () => null, optional = [] }) {
  const safePaths = (m) => { try { return diffPaths(m); } catch { return null; } }; // F8 round: an unreadable header is a refusal line, never a stack trace
  const e = [];
  if (items.length === 0) return e;
  const m = items[0].p.chunks ?? 1;
  const n = items[0].p.parts;
  const byChunk = new Map();
  for (const it of items) {
    const { p, name } = it;
    const c = p.chunk ?? 1;
    if ((p.chunks ?? 1) !== m || p.parts !== n) e.push(`${name}: stamped chunk ${c} of ${p.chunks ?? 1}, ${p.parts} list part(s); the other inputs of ${label} say ${m} chunk(s), ${n} part(s)`);
    if (c < 1 || c > m) e.push(`${name}: chunk ${c} of ${m} is outside 1..${m}`);
    const own = safePaths(p.material);
    if (own === null) { e.push(`${name}: the material holds a diff file header this tool cannot read (a quoted name or a rename header): make the diff with the command in the brief`); continue; }
    if (p.chunk !== undefined && (!p.paths || JSON.stringify(p.paths) !== JSON.stringify(own))) e.push(`${name}: the stamped path list ${JSON.stringify(p.paths)} is not the list of files in its own material ${JSON.stringify(own)} (the stamp was edited)`);
    if ((it.k ?? 1) !== (c - 1) * p.parts + p.part) e.push(`${name}: the file number does not match its stamp (chunk ${c} of ${m}, part ${p.part} of ${p.parts} is file -p${(c - 1) * p.parts + p.part}; the stamp was edited or the file renamed)`);
    if (!byChunk.has(c)) byChunk.set(c, []);
    byChunk.get(c).push(it);
  }
  if (items.length !== m * n) e.push(`${label}: ${items.length} input file(s) but the stamps say ${m} chunk(s) x ${n} list part(s) = ${m * n}: a chunk or a part is missing or left over from an earlier run`);
  const seen = new Map();
  for (let c = 1; c <= m; c++) {
    const its = byChunk.get(c) ?? [];
    if (its.length === 0) { e.push(`${label}: chunk ${c} of ${m} has no input file`); continue; }
    if (new Set(its.map((x) => x.p.materialSha)).size > 1) e.push(`${label}: the parts of chunk ${c} carry different material`);
    if (its.map((x) => x.p.part).sort((a, b) => a - b).join() !== Array.from({ length: n }, (_, j) => j + 1).join()) e.push(`${label}: chunk ${c} does not hold list parts 1..${n} once each`);
    const paths = safePaths(its[0].p.material) ?? [];
    for (const q of paths) seen.set(q, [...(seen.get(q) ?? []), c]);
    const want = diffOf(paths);
    if (want === null || its[0].p.material !== want) {
      const a = its[0].p.material; const b = want ?? '';
      let at = 0; while (at < a.length && a[at] === b[at]) at++;
      e.push(`${label}: chunk ${c} of ${m} (${paths.slice(0, 3).join(', ') || 'no file'}${paths.length > 3 ? ', ...' : ''}) is not what git diff prints for its paths (first difference at character ${at}; the diff is made with the command in the brief: rule-lists.mjs DIFF_ARGS, merge-base to HEAD)`);
    }
  }
  const dup = [...seen].filter(([, cs]) => cs.length > 1).map(([q]) => q);
  if (dup.length) e.push(`${label}: ${dup.length} path(s) are in more than one chunk: ${dup.slice(0, 5).join(', ')}`);
  const exp = new Set(expected);
  const missing = expected.filter((q) => !seen.has(q));
  const opt = new Set(optional);
  const extra = [...seen.keys()].filter((q) => !exp.has(q) && !opt.has(q));
  if (missing.length) e.push(`${label}: ${missing.length} changed file(s) of the task range are in no chunk, so the review never saw them: ${missing.slice(0, 6).join(', ')}${missing.length > 6 ? ', ...' : ''}`);
  if (extra.length) e.push(`${label}: ${extra.length} path(s) in the chunks are not in the task range (or are exempt paths): ${extra.slice(0, 6).join(', ')}${extra.length > 6 ? ', ...' : ''}`);
  return e;
}
/** H1: the board ref the base, the launch commit and the deciding table keys are read from (a lane's table cannot name another). */
export const BOARD_REFS = ['refs/heads/wf2/board', 'refs/remotes/origin/wf2/board'];
const kOf = (name) => { const x = /-p(\d+)\.txt$/.exec(name); return x ? Number(x[1]) : null; };
/** task-483 item 1: the launch commit L, the first commit of `ref` (first-parent) that holds the lane assignee on the task file `file`, else null. The one copy (close, --outcomes, --review-diff). */
export function launchCommitOf({ ref, laneAssign, file }) {
  return git(['log', ref, '--first-parent', '--reverse', '--format=%H', `-S${laneAssign}`, '--', file]).stdout.split('\n').filter(Boolean)[0] ?? null;
}
const noLaunchLine = (id, ref, laneAssign, file) => `${id}: no launch commit found: \`git log ${ref} --first-parent --reverse -S${laneAssign} -- ${file}\` returns nothing, so the task's recorded launch (the take on the board for its lane) cannot be proved (fail closed)`;
/** task-483 item 1: the card's own task file (backlog/tasks or backlog/archive/tasks, by its task number): a record, not reviewed work. */
export const isOwnTaskFile = (num, p) => Boolean(num) && new RegExp(`^backlog/(archive/)?tasks/task-0*${num}( -.*)?\\.md$`, 'i').test(p);
/**
 * task-483 item 1: the coverage set of a task range L..end, the one copy the close, task-470's at(c) and --review-diff use. `entries` are the launch and current Files entries together.
 * Returns null when git cannot list the range, else { all, covered, expected, optional, diffOf }: expected = the changed paths the entries cover, minus the exempt paths and the card's own
 * task file (`num`); optional = the changed docs/reports and backlog paths outside the exempt ones; diffOf(paths) = what git diff (DIFF_ARGS) prints for them over L..end, null on failure.
 */
export function coverageOf({ L, end = 'HEAD', entries, exempt, num }) {
  const lr = git(['diff', '--name-only', '--no-renames', L, end]);
  if (lr.status !== 0) return null;
  const all = lr.stdout.split('\n').filter(Boolean);
  const covered = all.filter((p) => coveredBy(entries, p));
  return {
    all, covered,
    expected: covered.filter((p) => !matchesAny(exempt, p) && !isOwnTaskFile(num, p)),
    optional: all.filter((p) => !matchesAny(exempt, p) && (p.startsWith('docs/reports/') || p.startsWith('backlog/'))),
    diffOf: (paths) => { const r = git(['--literal-pathspecs', 'diff', ...DIFF_ARGS, L, end, '--', ...paths]); return r.status === 0 ? r.stdout : null; },
  };
}
const emptyRangeLine = (id) => `${id}: no file the task's Files line covers changed between the task's launch commit and HEAD, so the review cannot be proved to cover any change (the launch commit is the board commit that took the task for its lane assignee)`;

/** One verdict per finding id of a GROUNDER.md: Map id -> {word, file, line, quote, reason} (the last verdict line of an id wins). */
export function parseVerdicts(g) {
  const verdicts = new Map();
  for (const raw of g.split('\n')) { const v = VERDICT.exec(raw.replace(/[`*]/g, '')); if (v) verdicts.set(v[1], { word: v[2], file: v[3], line: Number(v[4]), quote: v[5], reason: v[6].trim() }); }
  return verdicts;
}

// task-399 (FOLD.ADOPT, Spec 08 section 7 rule 3 08_agents.md:350 "fold survivors, file rejections with reasons", rule 6 :360 BUG goes to WF3 before Green Light, DEFER to review_followups.md with reasons):
// every CONFIRMED or CONFLICT id of the grounder file carries ONE outcome line in TRIAGE.md (the last line of an id is judged). Presence, form and git facts; never judgement: it cannot prove that a fix fixes.
const SEVS = ['CRITICAL', 'HIGH', 'MED', 'LOW', 'NIT'];
// task-470 RR-0511 (MORNING-DECISIONS.md:2654): the severities the plan folds, the ONE switch of piece 1; a plan severity outside it is recorded (pile, wontfix, task, ruling), as LOW and NIT are.
// Shipped as today (RR-0514 :2668 "3b 1a 2a", answer 1a). ['CRITICAL', 'HIGH'] is RR-0511 as approved; 'DOWNGRADED' also folds a finding whose lens or seat severity was CRITICAL or HIGH.
export const PLAN_FOLD = ['CRITICAL', 'HIGH', 'MED'];
const normSev = (s) => { const u = String(s ?? '').toUpperCase(); const k = u === 'CRIT' ? 'CRITICAL' : u === 'MEDIUM' ? 'MED' : u; return SEVS.includes(k) ? k : null; };
/** The severity a grounder writes at the START of its reason (the first word, after punctuation), else null. S5 (task-453): a severity word later in the reason ("not a NIT") sets nothing. */
const reasonSev = (reason) => { const m = /^\W*(CRITICAL|CRIT|HIGH|MEDIUM|MED|LOW|NIT)\b/.exec(String(reason ?? '')); return m ? normSev(m[1]) : null; };
/** {kind: BUG|DEFER, sev} of a lens finding line ("BUG severity=HIGH - ..."); the lens writes CRIT, read as CRITICAL. */
export const lensKindOf = (line) => { const m = /^\s*[-*]?\s*(BUG|DEFER)\s+severity=([A-Za-z]+)/.exec(line); return { kind: m ? m[1] : 'BUG', sev: m ? normSev(m[2]) : null, line }; };
const SEAT_LINE = /^\s*(?:#+\s+)?([a-z0-9-]+)#(\d+)\s+(CRITICAL|HIGH|MED|LOW|NIT)\b/; // S4 (task-453): a seat id may hold a hyphen (reality-check#2)
const SEAT_HEAD = /^\s*Seat:\s*(\S+)\s+(\S+)\s+sha256:([0-9a-f]{12})\s*$/gm;
/** The `Seat: <name> <repo path> sha256:<12 hex>` lines of a GROUNDER.md, each with its file text from `read` (null when missing). */
export const seatLines = (g, read) => [...g.matchAll(SEAT_HEAD)].map((m) => ({ name: m[1], path: m[2], sha: m[3], text: read(m[2]) }));
/** S1 (task-453): the finding lines of the seat reports [{id, line}], so the quote, cited-line and reason checks of grounderErrors run on them too. A seat that outcomeErrors refuses (no text, another sha, outside the seat root) gives none here. */
export const seatFindings = (seats, seatRoot = null) => seats.filter((s) => typeof s.text === 'string' && (!seatRoot || String(s.path).startsWith(seatRoot)) && sha(s.text).slice(0, 12) === s.sha)
  .flatMap((s) => s.text.split('\n').map((ln) => SEAT_LINE.exec(ln)).filter(Boolean).map((m) => ({ id: `${m[1]}#${m[2]}`, line: m[0].trim() })));
export const FORM_WORDS = { close: ['fixed', 'task', 'ruling', 'wontfix', 'pile'], plan: ['folded', 'task', 'ruling', 'wontfix', 'pile'] };
/** task-498 C1: the outcome form of each word (TRIAGE.md, TRIAGE-PLAN.md), the text outcomeErrors names in a refusal and backlog-brief.mjs --grounder prints. */
export const OUTCOME_FORMS = { fixed: `fixed:<sha> <path the commit touches>`, folded: `folded:"<20+ characters present in the task text>"`, task: 'task:task-N (its text names this id)', ruling: 'ruling:RR-NNNN or ruling:decision-N', wontfix: 'wontfix:"<reason, 30+ characters>"', pile: 'pile:"<reason, 30+ characters>"' };
/** task-498 C1 (lifted from outcomeErrors): the refusal of a seat report with no finding line ([] when it holds one); `name` and `path` name it in the message. */
export function seatReportErrors(text, { name = 'seat', path: p = '<seat file>' } = {}) {
  const found = String(text ?? '').split('\n').map((ln) => SEAT_LINE.exec(ln)).filter(Boolean);
  return found.length ? [] : [`Seat ${name}: ${p} holds no finding line (form: "${SEAT_FORM}"); a seat file with no finding line is not a seat report`];
}
/** task-498 C1 (orchestrator item 41, part i; lifted from closeErrors): a lens output whose strict and loose finding counts differ. `files` [{name, text}] are already filtered by the caller. */
export function lensCountErrors(files, id) {
  const out = [];
  for (const f of files) {
    const strict = findingsIn([f]).length;
    const loose = looseFindingCount(f.text);
    if (strict !== loose) out.push(`${id}: ${f.name}: finding lines altered or unparsable (the strict reading counts ${strict} BUG/DEFER lines, a loose reading ${loose}): restore the review tool's own output`);
  }
  return out;
}
const unq = (s) => { const t = String(s).trim(); const m = /^"(.*)"$/s.exec(t) ?? /^'(.*)'$/s.exec(t) ?? /^`(.*)`$/s.exec(t); return squash(m ? m[1] : t); };
const FAIL = Symbol('fact failed');

/**
 * MODE TABLE (PLAN-399-v3 4.1; task-375 reuses it for mode 'plan'). Pure of git: every git fact is a callback in `facts`.
 *  mode close: forms fixed, task, ruling, wontfix, pile. CRITICAL, HIGH, MED close by fixed or ruling (task only when the lens line begins DEFER); LOW and NIT by any form (operator 2026-11-20 ":1580").
 *  mode plan: folded takes the place of fixed (fixed is refused); the rest as close. A CONFLICT id takes ruling, or fixed (close) / folded (plan), only.
 * @param {{verdicts:Map<string,{word:string,file:string,line:number,quote:string,reason:string}>, triageText:string, lensKinds:Map<string,{kind:string,sev:string|null,line?:string}>,
 *   facts:{resolveSha:(s:string)=>string|null, isAncestor:(f:string)=>boolean, inRange:(f:string)=>boolean, touches:(f:string,p:string)=>boolean, reverts:(f:string)=>boolean,
 *          taskOf:(n:string)=>({exists:boolean,status:string,text:string}|null), decisionExists:(ref:string)=>boolean, taskText?:()=>string},
 *   mode?:'close'|'plan', seats?:{name:string,path:string,sha:string,text:string|null}[], seatRoot?:string|null,
 *   summary?:{text:string, headText:string, grounderPath:string, triagePath:string, skipped?:boolean}|null}} a
 * @returns {{errors:string[], ids:number}} refusal lines (one per failing id) and the number of CONFIRMED or CONFLICT ids checked
 */
export function outcomeErrors({ verdicts, triageText, lensKinds, facts, mode = 'close', seats = [], seatRoot = null, summary = null, selfTask = null, planFold = PLAN_FOLD, foldPending = false, defaultPiles = [] }) {
  const errors = [];
  // task-540 D (RR-1084 item 4): a default-piled finding (no verdict line) carries the default pile line as its last TRIAGE.md line
  if (defaultPiles.length) {
    const lastAny = new Map();
    for (const raw of String(triageText ?? '').split('\n')) { const m = /^\s*(?:[-*]\s+)?([A-Za-z0-9._-]+#\d+)\s+(\S.*?)\s*$/.exec(raw.replace(/[`*]/g, '')); if (m) lastAny.set(m[1], m[2]); }
    for (const d of defaultPiles) if (lastAny.get(d.id) !== DEFAULT_PILE) errors.push(`${d.id} ${d.sev}: the default pile line is missing from TRIAGE.md; add: ${d.id} ${DEFAULT_PILE} [task-540 D, RR-1084 item 4: a LOW or NIT citing only docs/reports/ is piled by default]`);
  }
  const kinds = new Map(lensKinds ?? []);
  // seats (Integration, Reality-Check, Ground-truth): one report each, one finding per line; its findings are BUG kind and need a verdict and an outcome like any lens finding
  for (const s of seats) {
    if (seatRoot && !String(s.path).startsWith(seatRoot)) { errors.push(`Seat ${s.name}: ${s.path} is outside ${seatRoot} (the seat file is read from the tree of the ${mode} mode)`); continue; }
    if (s.text === null || s.text === undefined) { errors.push(`Seat ${s.name}: ${s.path} is not in the repo (the file the Seat line names must be committed)`); continue; }
    if (sha(s.text).slice(0, 12) !== s.sha) { errors.push(`Seat ${s.name}: ${s.path} has sha256:${sha(s.text).slice(0, 12)}, the Seat line says sha256:${s.sha} (the seat file was edited after the grounder ruled)`); continue; }
    const found = s.text.split('\n').map((ln) => SEAT_LINE.exec(ln)).filter(Boolean);
    const se = seatReportErrors(s.text, { name: s.name, path: s.path });
    if (se.length) { errors.push(...se); continue; }
    for (const m of found) {
      const id = `${m[1]}#${m[2]}`;
      kinds.set(id, { kind: 'BUG', sev: normSev(m[3]), line: m[0].trim() });
      if (!verdicts.has(id)) errors.push(`${id} ${m[3]}: seat finding of ${s.name} has no verdict line in GROUNDER.md (form: ${VERDICT_FORM}) [Spec 08 section 5.3, 08_agents.md:225]`);
    }
  }
  // the outcome file: ONLY THE LAST LINE of an id is judged; a line for an id the grounder file does not hold is ignored
  const last = new Map();
  for (const raw of String(triageText ?? '').split('\n')) {
    const m = /^\s*(?:[-*]\s+)?([A-Za-z0-9._-]+#\d+)\s+(\S.*?)\s*$/.exec(raw.replace(/[`*]/g, ''));
    if (m && verdicts.has(m[1])) last.set(m[1], m[2]);
  }
  const rows = [];
  const ids = [...verdicts].filter(([, v]) => v.word === 'CONFIRMED' || v.word === 'CONFLICT');
  const call = (errs, what, fn) => { try { const r = fn(); if (r === undefined) { errs.push(`the fact callback for ${what} returned nothing, so it cannot be proved`); return FAIL; } return r; } catch (e) { errs.push(`the fact callback for ${what} failed: ${String(e?.message ?? e).split('\n')[0]}`); return FAIL; } };
  for (const [id, v] of ids) {
    const k = kinds.get(id) ?? { kind: 'BUG', sev: null };
    const sev = reasonSev(v.reason) ?? normSev(k.sev) ?? 'CRITICAL';
    const low = sev === 'LOW' || sev === 'NIT';
    // task-470: at the plan a severity PLAN_FOLD does not fold is recorded like LOW and NIT; close mode is unchanged
    const folds = planFold.includes(sev) || (planFold.includes('DOWNGRADED') && ['CRITICAL', 'HIGH'].includes(normSev(k.sev)));
    const recorded = low || (mode === 'plan' && !folds);
    const conflict = v.word === 'CONFLICT';
    const fixWord = mode === 'plan' ? 'folded' : 'fixed';
    const allowed = conflict ? ['ruling', fixWord] : recorded ? FORM_WORDS[mode] : k.kind === 'DEFER' ? [fixWord, 'task', 'ruling'] : [fixWord, 'ruling'];
    const pass = allowed.map((w) => OUTCOME_FORMS[w]).join(' | ');
    const rule = conflict ? 'Spec 08 section 5.3 (08_agents.md:225): a conflict waits for the operator ruling' : recorded && !low ? `RR-0511 (MORNING-DECISIONS.md:2654): at the plan ${planFold.join(', ')} are folded, the other severities are recorded` : k.kind === 'DEFER' && !low ? 'Spec 08 section 7 rule 6 (08_agents.md:360): DEFER goes to review_followups.md with reasons' : low ? 'Spec 08 section 7 rule 3 (08_agents.md:346) and the operator ruling :1580 (low priorities filed for later)' : 'Spec 08 section 7 rule 6 (08_agents.md:350): BUG goes to WF3 before Green Light, rule 3 (:346) fold survivors';
    const refuse = (why) => errors.push(`${id} ${sev}: ${why} [${rule}; verdict ${v.file}:${v.line}; form that passes: ${id} ${pass}]`);
    const text = last.get(id);
    if (text === undefined) { refuse(`no outcome line in TRIAGE.md`); continue; }
    const fm = /^(fixed|folded|task|ruling|wontfix|pile)\s*:\s*(.*)$/s.exec(text);
    if (!fm) { refuse(`the last TRIAGE.md line "${text.slice(0, 60)}" fits no form`); continue; }
    const [, word, rawArg] = fm;
    const arg = rawArg.trim();
    if (!allowed.includes(word)) {
      refuse(word === 'fixed' && mode === 'plan' ? 'fixed is refused in plan mode (the fix is made before a lane branch exists; use folded)' : word === 'folded' && mode !== 'plan' ? 'folded is a plan-mode form (a lane close uses fixed)' : conflict ? `a CONFLICT takes ${allowed.join(' or ')} only, not ${word}` : `${word} is not allowed for a ${sev} ${k.kind} finding${(word === 'wontfix' || word === 'pile') ? ' (wontfix and pile are for LOW and NIT only)' : word === 'task' ? ' (task is for a DEFER finding; a BUG is fixed before Green Light)' : ''}${mode === 'plan' ? ` (PLAN_FOLD folds ${planFold.join(', ')} at the plan; RR-0511)` : ''}`);
      continue;
    }
    const errs = [];
    let ref = '';
    if (word === 'fixed') {
      const am = /^([0-9a-fA-F]{7,40})\s+(\S.*)$/.exec(arg);
      if (!am) errs.push('fixed needs a sha (7+ hex) and the path the commit touches: fixed:<sha> <path>');
      else {
        const p = am[2].trim().replace(/^["'`]|["'`]$/g, '');
        ref = am[1].slice(0, 7);
        const full = call(errs, `sha ${am[1]}`, () => facts.resolveSha(am[1]));
        if (full === null) errs.push(`${am[1]} is not a commit of this repo`);
        else if (full !== FAIL) {
          const anc = call(errs, 'the ancestor test', () => facts.isAncestor(full));
          if (anc === false) errs.push(`${am[1]} is not an ancestor of HEAD (a rebase or amend rewrote it: record the fixed line again with the new sha)`);
          else if (anc !== FAIL) {
            const inr = call(errs, 'the launch range', () => facts.inRange(full));
            if (inr === false) errs.push(`${am[1]} is not in the range from the task's launch commit to HEAD (it is older than the launch, or on another branch)`);
            else if (inr !== FAIL) {
              const tch = call(errs, 'the touched paths', () => facts.touches(full, p));
              if (tch === false) errs.push(`${am[1]} does not touch ${p}`);
              else if (tch !== FAIL) { const rv = call(errs, 'the revert search', () => facts.reverts(full)); if (rv === true) errs.push(`${am[1]} is reverted by a later commit of the range ("This reverts commit ${full}")`); }
            }
          }
        }
      }
    } else if (word === 'folded') {
      const q = unq(arg);
      ref = q.slice(0, 20);
      if (q.length < 20) errs.push('folded needs a quote of 20+ characters present in the task text');
      // task-498 C3: at triage time (--outcomes on a plan folder) the fold is not yet on the card, so the quote is not looked up; every other form rule runs, and post still checks it
      else if (!foldPending) { const t = call(errs, 'the task text', () => facts.taskText()); if (t !== FAIL && !squash(t).includes(q)) errs.push(`the quote "${q.slice(0, 40)}" is not in the task text`); }
    } else if (word === 'task') {
      const tm = /^(task-\d+)\b/i.exec(arg);
      if (!tm) errs.push('task needs a task id: task:task-N');
      else {
        ref = tm[1].toLowerCase();
        if (selfTask && ref === String(selfTask).toLowerCase()) { errs.push(`${ref} is the closing task itself: a deferral needs another card that names ${id}`); }
        else {
        const ti = call(errs, `task ${ref}`, () => facts.taskOf(ref));
        if (ti === null || (ti !== FAIL && !ti.exists)) errs.push(`${ref} has no task file`);
        else if (ti !== FAIL) {
          if (String(ti.status).toUpperCase() === 'DROPPED') errs.push(`${ref} is DROPPED`);
          else if (!new RegExp(`(?<![A-Za-z0-9_-])${esc(id)}(?!\\d)`).test(ti.text)) errs.push(`the text of ${ref} does not name the finding id ${id} as a whole token (a card that only holds the cited path does not defer the finding)`);
        }
        }
      }
    } else if (word === 'ruling') {
      const rm = /^(RR-\d{4}|decision-\d+)\b/i.exec(arg);
      if (!rm) errs.push('ruling needs RR-NNNN or decision-N');
      else {
        ref = rm[1].replace(/^rr-/i, 'RR-').replace(/^decision-/i, 'decision-');
        const ex = call(errs, `decision ${ref}`, () => facts.decisionExists(ref));
        if (ex === false) errs.push(`${ref} has no decision record (record the operator's answer as a decision first)`);
      }
    } else {
      const reason = unq(arg);
      if (reason.length < 30) errs.push(`the ${word} reason is ${reason.length} characters; 30+ are needed after whitespace is squashed`);
    }
    if (errs.length) { refuse(errs.join('; ')); continue; }
    rows.push({ id, sev, word, ref });
  }
  // visible on the task (step 6): the Final Summary holds the round line and one line per CRITICAL, HIGH or MED finding; checked only when every id has a good outcome
  if (summary && errors.length === 0 && ids.length > 0) {
    const count = (w) => rows.filter((r) => r.word === w).length;
    const fixWord = mode === 'plan' ? 'folded' : 'fixed';
    const head = /<!-- SECTION:FINAL_SUMMARY:BEGIN -->([\s\S]*?)<!-- SECTION:FINAL_SUMMARY:END -->/.exec(summary.headText ?? '')?.[1] ?? '';
    const n = 1 + (head.match(/^\s*Review round \d+:/gm) ?? []).length;
    const rest = `${count(fixWord)} ${fixWord}, ${count('task')} task, ${count('ruling')} ruling, ${count('wontfix')} wontfix, ${count('pile')} pile; grounder ${summary.grounderPath}; triage ${summary.triagePath}`;
    // task-493 D1 (F1, RR-0672): when the same close stood a lens output by the test-only skip (summary.skipped: roundSkip skip true with STATION.pass committed) and HEAD's Final Summary already
    // holds the whole line of round n-1 with these counts and these in-folder paths, that line stands; a real round 2 (every output bound at HEAD) still needs its own line (it names the moved-out files)
    const prior = `Review round ${n - 1}: ${rest}`;
    const round = mode === 'close' && summary.skipped === true && n > 1 && head.split('\n').some((l) => l.trim() === prior) ? prior : `Review round ${n}: ${rest}`;
    const lines = rows.filter((r) => r.sev === 'CRITICAL' || r.sev === 'HIGH' || r.sev === 'MED').map((r) => `${r.id} ${r.sev} ${r.word} ${r.ref}`.trimEnd()); // task-470: a pile or wontfix has no ref, so no trailing space (plan-prep post compares trimmed lines)
    // the block is looked for in the Final Summary section only: a block placed in Notes does not make the outcomes visible on the page
    // task-498 C3b (RR-0762 D4 a): a line kept as "Superseded ..." by plan-prep post --new-round is history, never a live outcome or round line
    const have = (/<!-- SECTION:FINAL_SUMMARY:BEGIN -->([\s\S]*?)<!-- SECTION:FINAL_SUMMARY:END -->/.exec(String(summary.text ?? ''))?.[1] ?? '').split('\n').filter((l) => !/^\s*Superseded\b/.test(l)).join('\n');
    const miss = [round, ...lines].filter((l) => !have.includes(l));
    if (miss.length) errors.push(`the task's Final Summary lacks ${miss.length} of ${lines.length + 1} required line(s) (the outcomes are shown on the task page, Spec 08 section 7 rule 3): ${miss.slice(0, 3).map((l) => `"${l.slice(0, 70)}"`).join(', ')}${miss.length > 3 ? ', ...' : ''}; the block is:\n${[round, ...lines].join('\n')}\n(one command: backlog task edit task-N --final-summary "<what landed>" --append-final-summary "<block>" -s BUILT)`);
  }
  return { errors, ids: ids.length };
}

/** The git facts the outcome check needs, as callbacks (so outcomeErrors stays pure). `L` is the task's launch commit (null: the range facts throw). */
export function gitFacts(L) {
  let range = null; let revText = null;
  const need = () => { if (!L) throw new Error('the task launch commit is unknown, so the range L..HEAD cannot be computed'); };
  const files = (dir) => git(['ls-files', '--cached', '--', dir]).stdout.split('\n').filter(Boolean);
  return {
    resolveSha: (s) => { if (!/^[0-9a-f]{7,40}$/i.test(s)) return null; const r = git(['rev-parse', '--verify', '--quiet', `${s}^{commit}`]); return r.status === 0 ? r.stdout.trim() : null; },
    isAncestor: (f) => { const r = git(['merge-base', '--is-ancestor', f, 'HEAD']); if (r.status > 1) throw new Error(`git merge-base failed (status ${r.status})`); return r.status === 0; },
    inRange: (f) => { need(); if (!range) { const r = git(['rev-list', `${L}..HEAD`]); if (r.status !== 0) throw new Error('git rev-list failed'); range = new Set(r.stdout.split('\n').filter(Boolean)); } return range.has(f); },
    touches: (f, p) => { const r = git(['diff-tree', '--no-commit-id', '--name-only', '-r', '-m', '--no-renames', f]); if (r.status !== 0) throw new Error(`git diff-tree failed for ${f.slice(0, 9)}`); return r.stdout.split('\n').includes(p); },
    reverts: (f) => { need(); if (revText === null) { const r = git(['log', `${L}..HEAD`, '--format=%B']); if (r.status !== 0) throw new Error('git log failed'); revText = r.stdout; } return revText.includes(`This reverts commit ${f}`); },
    taskOf: (tid) => {
      const n = /\d+/.exec(tid)?.[0];
      const f = files('backlog/tasks').find((p) => new RegExp(`^backlog/tasks/task-0*${n}( -.*)?\\.md$`, 'i').test(p));
      if (!f) return { exists: false, status: '', text: '' };
      const x = git(['show', `:${f}`]);
      if (x.status !== 0) throw new Error(`cannot read ${f}`);
      return { exists: true, status: String(parseFM(x.stdout).fm.status ?? ''), text: x.stdout };
    },
    decisionExists: (ref) => {
      const fs_ = files('backlog/decisions');
      if (/^decision-\d+$/i.test(ref)) return fs_.some((p) => path.basename(p).toLowerCase().startsWith(`${ref.toLowerCase()} -`));
      return fs_.some((p) => path.basename(p).includes(ref) || new RegExp(`^title:.*${esc(ref)}`, 'm').test(git(['show', `:${p}`]).stdout.split('\n').slice(0, 12).join('\n')));
    },
  };
}

/**
 * Every refusal for one closing task, as lines. Pure of git: the caller supplies what it read.
 * @param {{id:string, taskText:string, fm:object, assignees:string[], headAssignees:string[], type:string, table:object, root:string, letter?:string,
 *          laneFiles:{dir:string,name:string,text:string}[], changed:string[], expectedPaths?:string[], diffOf?:(paths:string[])=>string|null, readRepo:(p:string)=>string|null}} i
 */
/**
 * task-375 A4: the context values a lens run may have used. `contexts` [{name, text}] are the committed context files of the task (docs/reports/reviews/<task>/context-rN.md); each one's value is the text of
 * its CONTEXT_SECTIONS (the sections the review tool is passed with --section), so the prompt_sha256 recompute binds it. A context that is the placeholder, lacks a required heading (the Description,
 * and Implementation Notes when the task has notes) is a problem line, never a value. An output must match one value (one file per review round).
 */
export function lensContexts(contexts, hasNotes = true) {
  const values = [];
  const problems = [];
  for (const c of contexts) {
    if (c.text.trim() === PLACEHOLDER_CONTEXT) { problems.push(`${c.name}: the review context is the placeholder "${PLACEHOLDER_CONTEXT}": the lenses must run with the committed context file (--context and one --section per ${CONTEXT_SECTIONS.join(', ')})`); continue; }
    const want = !hasNotes && !/^#{1,6}\s.*Implementation Notes/m.test(c.text) ? CONTEXT_SECTIONS.filter((x) => x !== 'Implementation Notes') : CONTEXT_SECTIONS;
    try { values.push(extractSections(c.text, want)); } catch (e) { problems.push(`${c.name}: ${e.message} (the context must hold the headings ${want.join(', ')})`); }
  }
  return { values, problems };
}

/**
 * task-375 D5 (extracted from closeErrors, behaviour preserving): the separate grounder file `g` (named `label` in the messages) against the lens outputs `lensFiles` and their `findings`:
 * Grounder differs from the Lane header, the lane being worked or launched and every other assignee; one Ruled line per output, recomputed; one verdict per finding with a quote on its cited line.
 * Returns { errors, verdicts } (verdicts: parseVerdicts of g).
 */
export function grounderErrors({ g, label = 'GROUNDER.md', lensFiles, findings, laneName, assignees, id, readRepo, moved = null, reread = null }) {
  const errors = [];
  const head = g.split('\n').slice(0, 25).join('\n');
  const gr = /^\s*Grounder:\s*(.+?)\s*$/m.exec(head)?.[1];
  const lh = /^\s*Lane:\s*(.+?)\s*$/m.exec(head)?.[1];
  if (!gr) errors.push(`${label} has no "Grounder: <name>" header line`);
  if (!lh) errors.push(`${label} has no "Lane: <name>" header line`);
  if (gr && lh && clash(gr, lh)) errors.push(`${label}: Grounder "${gr}" is the same as Lane "${lh}" (or contains or is contained in it); a separate agent must ground`);
  if (gr && clash(gr, laneName)) errors.push(`${label}: Grounder "${gr}" is the lane (${laneName}) or a name that contains or is contained in it; a separate agent must ground`);
  if (gr) for (const a of assignees.filter((x) => nameKey(x) !== nameKey(laneName))) if (clash(gr, a)) errors.push(`${label}: Grounder "${gr}" is, contains or is contained in an assignee of ${id} (${a}); a separate agent must ground`);
  const ruled = new Map();
  for (const ln of g.split('\n')) { const m = /^\s*Ruled:\s*(\S+)\s+sha256:([0-9a-f]{12})\s+findings:(\d+)\s*$/.exec(ln); if (m) ruled.set(m[1], { sha: m[2], n: Number(m[3]) }); }
  for (const f of lensFiles) {
    const want = ruledLine(f.name, f.text);
    const have = ruled.get(f.name);
    if (!have) errors.push(`${label}: no "Ruled:" line for ${f.name} (expected: ${want})`);
    else if (`Ruled: ${f.name} sha256:${have.sha} findings:${have.n}` !== want) errors.push(`${label}: the "Ruled:" line for ${f.name} does not match the committed output (the grounder ruled on sha256:${have.sha} findings:${have.n}, the file is now ${want.replace(`Ruled: ${f.name} `, '')}: the output was edited after grounding, or the count is wrong)`);
  }
  const verdicts = parseVerdicts(g);
  const seenQuote = new Map();
  for (const f of findings) {
    const v = verdicts.get(f.id);
    const form = `form: ${VERDICT_FORM}`;
    if (!v && defaultPileOf(f.line)) continue; // task-540 D: a LOW or NIT lens finding citing only docs/reports/ needs no verdict line; its TRIAGE.md line is checked by outcomeErrors
    if (!v) {
      const lv = g.split('\n').map((raw) => LOOSE_VERDICT.exec(raw.replace(/[`*]/g, ''))).find((m) => m && m[1] === f.id);
      if (lv && /\s/.test(lv[3])) { errors.push(`${label}: finding ${f.id} cites "${lv[3]}", a path with a space (a backlog card): cite the code, test, spec or hook line the finding is about, by a repo path without spaces; a card's text moves at the fold`); continue; }
      errors.push(`${label}: finding ${f.id} has no complete verdict line (${form}): ${f.line.slice(0, 90)}`); continue;
    }
    const q = squash(v.quote);
    if (q.length < 20) { errors.push(`${label}: finding ${f.id}: the quote must be 20+ characters taken from ${v.file}:${v.line} (a double quote inside the quote ends it; quote a part without one)`); continue; }
    if (seenQuote.has(q)) errors.push(`${label}: finding ${f.id} has the same quote as ${seenQuote.get(q)}; each finding needs its own quote from the line it concerns`);
    else seenQuote.set(q, f.id);
    if (v.word !== 'CONFIRMED' && v.reason.length < 30) errors.push(`${label}: finding ${f.id} is ${v.word} with a reason under 30 characters (Spec 08 5.3: rejections carry reasons; a conflict says what the operator must rule)`);
    if (path.isAbsolute(v.file) || v.file.split('/').includes('..')) { errors.push(`${label}: finding ${f.id}: ${v.file} must be a repo-relative path`); continue; }
    if (v.file.startsWith('backlog/')) { errors.push(`${label}: finding ${f.id}: ${BOARD_RECORD(v.file)}`); continue; }
    if (v.file.startsWith('docs/reports/lanes/')) { errors.push(`${label}: finding ${f.id}: ${v.file} is a lane report; cite the code or the spec the grounder opened, not a lens output`); continue; }
    const text = readRepo(v.file); const mv = moved?.get(f.id); const at = mv && mv.file === v.file && mv.from === v.line ? mv.to : v.line; // task-528 A: a move the gate re-proved (refreshMoves) re-points the line read
    if (text === null) { errors.push(`${label}: finding ${f.id}: ${v.file} is not in the repo (index or HEAD)`); continue; }
    const lines = text.split('\n');
    if (at < 1 || at > lines.length) { errors.push(`${label}: finding ${f.id}: ${v.file} has no line ${at} (${lines.length} lines)`); continue; }
    const cited = squash(lines[at - 1]);
    // task-540 E: under the single form a quote a CONFIRMED fix moved is read once more at the Reviewed commit (reread gives the file there for a fixed id only; null under lens)
    if (!cited.includes(q)) { const old = reread ? reread(f.id, v.file) : null; if (!(typeof old === 'string' && squash(old.split('\n')[at - 1] ?? '').includes(q))) errors.push(`${label}: finding ${f.id}: the quote is not on ${v.file}:${at}`); }
    else if (lines.filter((x) => squash(x) === cited).length > 3) errors.push(`${label}: finding ${f.id}: the cited line occurs more than 3 times in ${v.file} (a boilerplate line proves nothing): cite a line specific to the finding`);
  }
  return { errors, verdicts };
}

/**
 * task-375 D5 (extracted from closeErrors, behaviour preserving): the proof of ONE rule list's compliance lens output(s) in `files` for the given phases: REVIEW header and prompt hash, committed input, stamp,
 * whole-list recompute, chunk coverage (out phase). Returns the refusal line, or null when valid. `materialOk(p)` (plan gate): an extra problem text for a parsed input, or null.
 */
function listProof({ id, l, seat = 'compliance', phases, files, textOf, table, root, readBase, ctxValues, expected, diffOf, optionalPaths, dirNote, layout, materialOk }) {
  const why = [];
  let ok = false;
  for (const ph of phases) {
    const base = `${ph}-${seat}-${l.id}`;
    const single = textOf(`${base}.txt`);
    const parts = files.map((f) => new RegExp(`^${esc(base)}-p(\\d+)\\.txt$`).exec(f.name)).filter(Boolean).map((x) => Number(x[1])).sort((a, b) => a - b);
    if (single !== undefined && parts.length) { why.push(`${base}.txt and ${base}-pN.txt both exist (one file, or -p1..-pK)`); continue; }
    const names = single !== undefined ? [`${base}.txt`] : parts.map((n) => `${base}-p${n}.txt`);
    if (names.length === 0) continue;
    const gap = parts.findIndex((n, k) => n !== k + 1);
    if (gap !== -1) { why.push(`${base}: parts ${parts.join(',')} have a gap, ${base}-p${gap + 1}.txt is missing`); continue; }
    const bad = [];
    const listParts = [];
    for (const n of names) {
      const input = textOf(`in-${n}`);
      if (input === undefined) { bad.push(`${n}: the input in-${n} that the review tool read is not committed beside it`); continue; }
      bad.push(...reviewErrors(n, textOf(n) ?? '', `lens-${seat}.md`, input, { templateText: readBase(`.claude/review-templates/lens-${seat}.md`), contexts: ctxValues }));
      const p = parseLensInput(input);
      if (!p) bad.push(`in-${n}: first line is not "LIST <id> sha256:<hex> material sha256:<hex> part i of n" (rule-lists.mjs lens-input writes it)`);
      else if (p.id !== l.id) bad.push(`in-${n}: stamped for list ${p.id}, expected ${l.id}`);
      else if (!p.ok) bad.push(`in-${n}: the stamped sha256 does not match the list text or the material in the file (the input was edited)`);
      else if (renderLensInput({ id: p.id, list: table.lists[p.id], part: p.listPart, i: p.part, n: p.parts, material: p.material, paths: p.chunk === undefined ? null : p.paths, c: p.chunk, m: p.chunks }) !== input) bad.push(`in-${n}: not what lens-input writes for its own stamp (the head line, the paths or the text around the list part or the material was edited)`);
      else if (materialOk && materialOk(p)) bad.push(`in-${n}: ${materialOk(p)}`);
      else listParts.push(p);
    }
    if (!bad.length) {
      let whole;
      try { whole = listBlocks(table.lists[l.id], root, l.id).map((b) => b.text).join(''); } catch (e) { bad.push(`list ${l.id}: ${String(e.message).split('\n')[0]}`); }
      // V2.WHOLE: every chunk holds the whole list (its parts 1..n together); the coverage of the change is proved per list
      const chunks = new Map();
      for (const p of listParts) { const c = p.chunk ?? 1; chunks.set(c, [...(chunks.get(c) ?? []), p]); }
      for (const [c, ps] of chunks) if (whole !== undefined && ps.sort((a, b) => a.part - b.part).map((p) => p.listPart).join('').replace(/\s+/g, '') !== whole.replace(/\s+/g, '')) bad.push(`the committed inputs${chunks.size > 1 ? ` of chunk ${c}` : ''} do not carry the whole list ${l.id} (${l.file}) as it is now: the list was shortened, softened or is out of date`);
      if (ph === 'out' && expected.length) bad.push(...chunkErrors({ label: `${base}`, items: names.map((n, x) => ({ name: `in-${n}`, k: kOf(n), p: listParts[x] })), expected, diffOf: diffOf, optional: optionalPaths }));
    }
    if (bad.length) { why.push(bad.join('; ')); continue; }
    ok = true;
  }
  return ok ? null : `${id}: list ${l.id} (${l.file}) has no valid ${seat} lens output in ${dirNote}: write ${phases.join(' or ')}-${seat}-${l.id}.txt${why.length ? ` (${why.join('; ')})` : ''}; ${layout}`;
}

/**
 * task-423 (PROTOCOL.SIMPLE, adjustment 1): the compliance proof of a stage in either form. The JOINED form is out-compliance-rules[-pN].txt (the resolved lists joined whole by joinLists, proved by listProof as one
 * list named rules); the PER-LIST form is out-compliance-<list id>[-pN].txt for every list (kept for a task launched before the join). The form is decided per phase from the files in the folder: a phase holding both
 * is refused, a phase holding neither is refused naming the joined file first (the per-list refusals follow). `proof(l, phases, table)` is one listProof call; `lists` the resolved lists; returns the refusal lines.
 * task-438: `seat` (compliance or engineering) names the files; `lists` are that seat's lists only, so the joined form of a seat joins its own lists.
 */
function complianceSetErrors({ id, seat = 'compliance', lists, phases, files, table, dirNote, proof }) {
  const named = (ph, re) => files.some((f) => re.test(f.name) && f.name.startsWith(`${ph}-${seat}-`));
  const isJoined = new RegExp(`^(plan|out)-${seat}-${JOINED_ID}(-r\\d+)?(-p\\d+)?\\.txt$`); // a round file (-rN, -rN-pN) of the joined set is joined too (task-423 D1)
  const isAny = new RegExp(`^(plan|out)-${seat}-.+\\.txt$`);
  const errors = [];
  const joinedPh = []; const perPh = [];
  for (const ph of phases) {
    const j = named(ph, isJoined);
    const p = files.some((f) => isAny.test(f.name) && f.name.startsWith(`${ph}-${seat}-`) && !isJoined.test(f.name));
    if (j && p) errors.push(`${id}: ${dirNote} holds both the joined (${ph}-${seat}-${JOINED_ID}*.txt) and the per-list (${ph}-${seat}-<list id>*.txt) ${seat} outputs of the ${ph} stage: keep one form per stage`);
    else if (j) joinedPh.push(ph);
    else if (p) perPh.push(ph);
  }
  const none = joinedPh.length === 0 && perPh.length === 0 && errors.length === 0;
  if (none) {
    errors.push(`${id}: no joined ${seat} lens output in ${dirNote}: write ${phases.map((p) => `${p}-${seat}-${JOINED_ID}.txt`).join(' or ')} (rule-lists.mjs lens-input --list ${JOINED_ID} --lists ${lists.map((l) => l.id).join(',')}), or one per list as below`);
    perPh.push(...phases);
  }
  if (joinedPh.length) {
    let t;
    try { t = joinLists(table, lists.map((l) => l.id)); } catch (e) { return [...errors, `${id}: ${String(e.message).split('\n')[0]}`]; }
    const e = proof({ id: JOINED_ID, file: t.lists[JOINED_ID].file }, joinedPh, t);
    if (e) errors.push(e);
  }
  if (perPh.length) for (const l of lists) { const e = proof(l, perPh, table); if (e) errors.push(e); }
  return errors;
}
/** task-423 (adjustment 3): true when the plan evidence is on the board: GROUNDER-PLAN.md at the launch commit is non-empty and holds a "Plan: <task id> sha256:<12 hex>" line (the launch gate put it there; the hash is not compared at close). */
export const planOnBoard = (text, id) => typeof text === 'string' && text.trim() !== '' && [...text.matchAll(/^\s*Plan:\s*(\S+)\s+sha256:[0-9a-f]{12}\s*$/gm)].some((m) => m[1].toLowerCase() === String(id).toLowerCase());

/**
 * task-470 piece 3 (RR-0511 MORNING-DECISIONS.md:2654, RR-0467 :2425): the ONE switch of the test-only skip. testOnlySkip false = every output binds at HEAD, as before (no R search).
 * The narrowed round 2 (piece 2) is not built: task-509 holds it (RR-0514 :2668, answer 3b; moved from task-414 by RR-0762 D1).
 */
// task-540 B (RR-1084 item 2, "1-4 yes"): confirmedFixSkip lets a round-1 output stand after a fix of non-test code too, when STATION.pass of the fix is committed and FIX-CHECK.md, signed by
// an agent that is not the lane, confirms each fixed path on its newest commit (fixCheckErrors); false restores the whole-range round 2 for such a fix.
export const ROUND2 = { testOnlySkip: true, confirmedFixSkip: true };
// task-540 G (RR-1086, the operator: "Let's just turn off the reviw output and do the grounder approach but it should be easy to flip it back on."): the review form of a build or fix task.
// 'single': one separate reviewer with tools verifies each finding against the code and writes the single-form GROUNDER.md; 'lens': the DeepSeek lens outputs and a separate grounder.
// Read at the lane's launch commit (reviewFormAt; absent means lens): a lane keeps the form of its launch; the flip is this one value, by a carded board commit, for lanes launched after it.
export const REVIEW_FORM = 'single'; // 'single' | 'lens'
/** task-540 G: the review form a copy of this file names ('lens' when it holds no REVIEW_FORM export). */
export function reviewFormOf(text) { const m = /^export const REVIEW_FORM = '(single|lens)';/m.exec(String(text ?? '')); return m ? m[1] : 'lens'; }
/** task-540 G: the form at a commit from `git ls-tree <c> -- <this file>` and `git show <c>:<this file>` ({status, stdout} each), as validationRequiredFor reads them: a failed read is null (fail closed), an empty listing is 'lens'. */
export function reviewFormAt(ls, show) {
  if (!ls || ls.status !== 0) return null;
  if (String(ls.stdout).trim() === '') return 'lens';
  if (!show || show.status !== 0) return null;
  return reviewFormOf(show.stdout);
}
/** task-540 G: the headers of a single-form GROUNDER.md, in order. */
export const SINGLE_HEADERS = ['Grounder: <name>', 'Lane: <lane>', 'Form: single', 'Reviewed: <40-hex commit>', 'Diff-sha256: <64 hex>', 'Findings: <n>', 'Dropped after verifying: <m>'];
export const DROPPED_FORM = '## Dropped, then one line "<path>:<line> <reason of 30+ characters>" per finding dropped after verifying';
/**
 * task-540 G: the problems of a single-form GROUNDER.md `g`. Pure of git: `inRange(sha)` (Reviewed in L..HEAD), `diffShaAt(sha)` (the sha256 of the review diff over L..sha, null: unreadable),
 * `reread(id, file)` (the file at the Reviewed commit for a fixed id, else null) and `inputText` (the latest in-out-single[-n].txt) may be absent (save-report: form only).
 * Returns { errors, verdicts, findings: [{id, line}] } (ids review#1..n).
 */
export function singleErrors({ g, label = 'GROUNDER.md', laneName, assignees, id, readRepo, formAtL = 'single', inputText, inRange = null, diffShaAt = null, reread = null }) {
  const errors = [];
  const head = String(g).split('\n').slice(0, 25).join('\n');
  const hv = (k) => new RegExp(`^\\s*${k}:\\s*(.+?)\\s*$`, 'm').exec(head)?.[1];
  const form = hv('Form'); const rev = hv('Reviewed'); const dsha = hv('Diff-sha256'); const nF = hv('Findings'); const nD = hv('Dropped after verifying');
  if (form === undefined) errors.push(`${label} has no "Form: single" header line (the single form: ${SINGLE_HEADERS.join(', ')})`);
  else if (form !== formAtL) errors.push(`${label}: Form "${form}" is not the review form at the lane's launch commit (${formAtL}); a lane keeps the form of its launch`);
  if (!rev || !/^[0-9a-f]{40}$/.test(rev)) errors.push(`${label} has no "Reviewed: <40-hex commit>" header line`);
  else if (inRange && inRange(rev) !== true) errors.push(`${label}: Reviewed ${rev.slice(0, 9)} is not a commit of the task range (the launch commit to HEAD)`);
  if (!dsha || !/^[0-9a-f]{64}$/.test(dsha)) errors.push(`${label} has no "Diff-sha256: <64 hex>" header line`);
  else {
    if (diffShaAt && rev && /^[0-9a-f]{40}$/.test(rev)) { const want = diffShaAt(rev); if (want === null) errors.push(`${label}: the review diff at Reviewed ${rev.slice(0, 9)} cannot be recomputed (fail closed)`); else if (want !== dsha) errors.push(`${label}: Diff-sha256 is not the sha256 of the review diff of the whole task range at Reviewed ${rev.slice(0, 9)} (a partial or hand-cut diff, or another commit)`); }
    if (inputText !== undefined) { if (inputText === null || String(inputText) === '') errors.push(`${label}: in-out-single.txt (the review diff saved before the reviewer started) is missing or empty in the lane folder`); else if (sha(inputText) !== dsha) errors.push(`${label}: in-out-single.txt is not the diff Diff-sha256 names`); }
  }
  const n = /^\d+$/.test(nF ?? '') ? Number(nF) : null; const m = /^\d+$/.test(nD ?? '') ? Number(nD) : null;
  if (n === null) errors.push(`${label} has no "Findings: <n>" header line`);
  if (m === null) errors.push(`${label} has no "Dropped after verifying: <m>" header line`);
  const verdicts = parseVerdicts(String(g));
  const want = n === null ? [] : Array.from({ length: n }, (_, k) => `review#${k + 1}`);
  const have = [...verdicts.keys()];
  const extra = have.filter((x) => !want.includes(x)); const missing = want.filter((x) => !verdicts.has(x));
  if (n !== null && (extra.length || missing.length)) errors.push(`${label}: the verdict ids are not exactly review#1..review#${n} (Findings: ${n})${missing.length ? `; missing ${missing.join(', ')}` : ''}${extra.length ? `; not expected ${extra.join(', ')}` : ''}`);
  const dm = /^##\s+Dropped\s*$([\s\S]*?)(?=^#{1,2}\s|(?![\s\S]))/m.exec(String(g));
  if (!dm) errors.push(`${label} has no "## Dropped" section (${DROPPED_FORM}; an empty section when nothing was dropped)`);
  else {
    const rows = dm[1].split('\n').map((x) => x.trim()).filter(Boolean);
    const bad = rows.filter((x) => !/^[-*]?\s*\S+?:\d+\s+\S.{29,}$/.test(x));
    if (bad.length) errors.push(`${label}: ${bad.length} Dropped line(s) fit no form (${DROPPED_FORM}): ${bad[0].slice(0, 60)}`);
    if (m !== null && rows.length !== m) errors.push(`${label}: the Dropped section holds ${rows.length} line(s), the header says ${m}`);
  }
  const findings = want.map((x) => ({ id: x, line: x }));
  const ge = grounderErrors({ g: String(g), label, lensFiles: [], findings, laneName, assignees, id, readRepo, reread });
  errors.push(...ge.errors);
  return { errors, verdicts, findings };
}
/**
 * task-493 D9 (task-481): the duties of the grounder's Validation section (the task-460 list of the brief), one line "- <label>: <what it read (file:line), or none>" each under "## Validation".
 * Required of a build or fix close whose launch commit L holds this export (a lane launched before it is not held to it, the task-438 precedent).
 */
export const VALIDATION_LABELS = ['plan', 'findings', 'descriptors', 'milestone', 'exploit', 'red-green'];
/** F9: is the Validation section required, from `git ls-tree L -- <this file>` and `git show L:<this file>` ({status, stdout} each)? Fails closed: a failed ls-tree or show is required; only an empty listing or a copy without the export is not. */
export function validationRequiredFor(ls, show) {
  if (!ls || ls.status !== 0) return true;
  if (String(ls.stdout).trim() === '') return false;
  if (!show || show.status !== 0) return true;
  return /export const VALIDATION_LABELS\b/.test(String(show.stdout));
}
/** The Validation problem of a GROUNDER.md (null when fine): the labels with no "- <label>: <text>" line in its "## Validation" section. */
export function validationErrors(g) {
  const m = /^##\s+Validation\s*$([\s\S]*?)(?=^#{1,2}\s|(?![\s\S]))/m.exec(String(g));
  const body = m ? m[1] : '';
  const miss = VALIDATION_LABELS.filter((l) => !new RegExp(`^\\s*-\\s*${l.replace(/-/g, '\\-')}:\\s*\\S`, 'm').test(body));
  if (miss.length === 0) return null;
  return `GROUNDER.md ${m ? 'Validation section lacks' : 'has no "## Validation" section; it needs'} one line "- <label>: <what it read (file:line), or none>" for: ${miss.join(', ')} (task-493 D9; the grounder of a build or fix task validates, task-460)`;
}
/** The STATION.pass problem for a round-1 commit R ('' never; null when valid): a "RESULT: PASS" line, a "sha: <40 hex>" line, the sha in R..HEAD, no covered path changed after it. The machine checks the form and the place only. */
function stationProblem(text, R, inRange, between) {
  if (text === undefined || text === null) return 'no STATION.pass in the lane folder';
  if (!/^RESULT: PASS[ \t\r]*$/m.test(text)) return 'STATION.pass has no "RESULT: PASS" line';
  const sm = /^sha: ([0-9a-f]{40})[ \t\r]*$/m.exec(text);
  if (!sm) return 'STATION.pass has no "sha: <40 hex>" line';
  if (!inRange(R, sm[1])) return `the sha ${sm[1]} of STATION.pass is not in ${R.slice(0, 9)}..HEAD (the station must have passed on the fix commit or a later one)`;
  const after = between(sm[1]);
  if (after === null) return `git diff from the STATION.pass sha ${sm[1].slice(0, 9)} failed (fail closed)`;
  if (after.length) return `${after.length} covered path(s) changed after the STATION.pass sha ${sm[1].slice(0, 9)} (${after.slice(0, 4).join(', ')}): the station did not pass on the code at HEAD`;
  return null;
}
/**
 * task-547 (TOOLS.LIGHT; RR-1119, RR-1128; Spec 137 7.1), pure: the close refusals of a card marked Path: light at its launch commit L ([] when it qualifies). `changes` the name-status of the
 * range base against the index, `light` the board table light key (the pin), `read` {before, after} for the words guard, `station` the STATION.pass text of the lane folder, `inRange(_, sha)` sha in
 * L..HEAD, `between(sha)` the covered paths changed after sha (null on a git failure). A missing L, changes or range reader refuses (fail closed). The machine checks the form and place of
 * STATION.pass only, not that the suite ran.
 */
export function lightCloseErrors({ id, changes, light, read, station, L, inRange, between }) {
  if (!L || !Array.isArray(changes) || typeof inRange !== 'function' || typeof between !== 'function') return [`${id}: light path: the launch commit, the range base or the changed paths cannot be read, so the light close cannot be judged (fail closed)`];
  const errors = lightErrors({ changes, light, read }).map((e) => `${id}: light path: ${e}`);
  const sp = stationProblem(station, L, inRange, between);
  if (sp) errors.push(`${id}: light path: ${sp} (a light card closes only with a STATION.pass whose sha is in the lane range with no covered path changed after it, Spec 137 7.1; the machine does not prove the suite ran)`);
  return errors;
}
/**
 * task-470 piece 3, pure: may a lens output that does not bind at HEAD stand without round 2? `lensErrorsAt(c)` the lens errors when the range ends at commit c (null: unreadable), `commits` the candidate
 * commits newest first (HEAD left out; at most 30 are tried), `between(a)` the covered fix paths from a to HEAD (null on a git failure), `station` the STATION.pass text, `inRange(R, sha)` sha in R..HEAD.
 * Returns {skip, R, fix, testOnly, why}: R the newest commit the output binds at (null: none, so the refusal is today's), fix the covered paths changed after R.
 */
export function roundSkip({ lensErrorsAt, commits, between, station, inRange, round2 = ROUND2, fixCheck = null }) {
  if (!round2?.testOnlySkip) return { skip: false, R: null, fix: [], testOnly: false, why: null };
  let R = null;
  for (const c of (commits ?? []).slice(0, 30)) { const e = lensErrorsAt(c); if (e && e.length === 0) { R = c; break; } }
  if (!R) return { skip: false, R: null, fix: [], testOnly: false, why: null };
  const fix = between(R);
  if (fix === null) return { skip: false, R, fix: [], testOnly: false, why: `git diff from ${R.slice(0, 9)} failed (fail closed)` };
  const testOnly = fix.length > 0 && fix.every((p) => TEST_ROOT.test(p));
  if (!testOnly) {
    // task-540 B: a fix of non-test code stands with STATION.pass of the fix and a FIX-CHECK.md that fixCheck(R, fix) accepts (null: no problem)
    if (!round2?.confirmedFixSkip || typeof fixCheck !== 'function' || fix.length === 0) return { skip: false, R, fix, testOnly, why: null };
    const why = stationProblem(station, R, inRange, between) ?? fixCheck(R, fix);
    return { skip: why === null, R, fix, testOnly, why, confirmed: true };
  }
  const why = stationProblem(station, R, inRange, between);
  return { skip: why === null, R, fix, testOnly, why };
}

/** task-540 B: the form of the fix confirmation, ONE copy (the brief and the refusals print it). */
export const FIX_CHECK_FORM = 'write "Grounder: <name>" (an agent that is not the lane), "Lane: <lane>" and one line "Fixed: <finding id> <sha> <path>:<line> \"<quote of 20+ characters on that line at HEAD>\"" per fixed path, its sha the newest commit that touches the path';
const FIXED_LINE = /^\s*Fixed:\s*(\S+)\s+([0-9a-fA-F]{7,40})\s+(\S+?):(\d+)\s+"([^"]*)"\s*$/;
/**
 * task-540 B: the form problems of a FIX-CHECK.md text: the Grounder and Lane headers (the grounder is not the lane nor an assignee), one or more Fixed lines, each quote on its cited line
 * (cite rules (2) to (8) of GROUNDER_RULES; a path in `deleted` (a test file deleted after the reviewed commit) has no line to read). Returns { errors, fixed: [{id, sha, file, line, quote}] }.
 */
export function fixCheckFormErrors({ text, label = 'FIX-CHECK.md', laneName, assignees = [], id, readRepo, deleted = [] }) {
  const errors = [];
  const t = String(text ?? '');
  const head = t.split('\n').slice(0, 25).join('\n');
  const gr = /^\s*Grounder:\s*(.+?)\s*$/m.exec(head)?.[1];
  const lh = /^\s*Lane:\s*(.+?)\s*$/m.exec(head)?.[1];
  if (!gr) errors.push(`${label} has no "Grounder: <name>" header line (form: ${FIX_CHECK_FORM})`);
  if (!lh) errors.push(`${label} has no "Lane: <name>" header line`);
  if (gr && lh && clash(gr, lh)) errors.push(`${label}: Grounder "${gr}" is the lane named by its Lane header (${lh}) or contains or is contained in it; an agent that is not the lane confirms the fix`);
  else if (gr && laneName && clash(gr, laneName)) errors.push(`${label}: Grounder "${gr}" is the lane (${laneName}) or a name that contains or is contained in it; an agent that is not the lane confirms the fix`);
  if (gr) for (const a of assignees.filter((x) => !laneName || nameKey(x) !== nameKey(laneName))) if (clash(gr, a)) errors.push(`${label}: Grounder "${gr}" is, contains or is contained in an assignee of ${id} (${a}); an agent that is not the lane confirms the fix`);
  const fixed = [];
  const seen = new Map();
  for (const raw of t.split('\n')) {
    if (!/^\s*Fixed:/.test(raw)) continue;
    const m = FIXED_LINE.exec(raw.replace(/[`*]/g, ''));
    if (!m) { errors.push(`${label}: the line "${raw.trim().slice(0, 80)}" fits no form (${FIX_CHECK_FORM})`); continue; }
    const [, fid, fsha, file, ln, quote] = m;
    const f = { id: fid, sha: fsha, file, line: Number(ln), quote };
    fixed.push(f);
    const q = squash(quote);
    if (path.isAbsolute(file) || file.split('/').includes('..')) { errors.push(`${label}: ${fid}: ${file} must be a repo-relative path`); continue; }
    if (file.startsWith('backlog/') || file.startsWith('docs/reports/lanes/')) { errors.push(`${label}: ${fid}: ${file} is a card or lane record: cite the fixed code or test line`); continue; }
    if (deleted.includes(file)) continue;
    if (q.length < 20) { errors.push(`${label}: ${fid}: the quote must be 20+ characters taken from ${file}:${f.line}`); continue; }
    if (seen.has(q)) errors.push(`${label}: ${fid}: the same quote as ${seen.get(q)}; each Fixed line needs its own quote`);
    else seen.set(q, fid);
    const body = readRepo(file);
    if (body === null) { errors.push(`${label}: ${fid}: ${file} is not in the repo (index or HEAD)`); continue; }
    const lines = body.split('\n');
    if (f.line < 1 || f.line > lines.length) { errors.push(`${label}: ${fid}: ${file} has no line ${f.line} (${lines.length} lines)`); continue; }
    const cited = squash(lines[f.line - 1]);
    if (!cited.includes(q)) errors.push(`${label}: ${fid}: the quote is not on ${file}:${f.line}`);
    else if (lines.filter((x) => squash(x) === cited).length > 3) errors.push(`${label}: ${fid}: the cited line occurs more than 3 times in ${file}: cite a line specific to the fix`);
  }
  if (fixed.length === 0 && t.trim() !== '') errors.push(`${label} holds no Fixed line (${FIX_CHECK_FORM})`);
  return { errors, fixed };
}
/**
 * task-540 B, pure of git (every git fact is a callback): the problem of a FIX-CHECK.md for the round-1 commit R and the covered paths `fix` changed after it, or null when it stands.
 * Beyond fixCheckFormErrors: each Fixed id is a CONFIRMED or CONFLICT verdict whose last TRIAGE.md line is fixed:<the same commit>; every non-test path of `fix` is named by a Fixed line whose sha
 * is the newest commit after R that touches the path (newest(R, p)); every non-test covered path a Fixed sha changes (pathsOf(sha)) is named by a Fixed line of that sha; every test path deleted
 * after R (deleted) is named by a Fixed line. resolveSha(s) gives the full sha or null.
 */
export function fixCheckErrors({ text, laneName, assignees, id, verdicts, triageText, R, fix, newest, pathsOf, deleted, resolveSha, readRepo, isTest = (p) => TEST_ROOT.test(p) }) {
  if (text === undefined || text === null) return 'no FIX-CHECK.md in the lane folder';
  if (deleted === null) return `the test files deleted after ${R.slice(0, 9)} cannot be listed (fail closed)`;
  const dels = deleted ?? [];
  const { errors, fixed } = fixCheckFormErrors({ text, laneName, assignees, id, readRepo, deleted: dels });
  const last = new Map();
  for (const raw of String(triageText ?? '').split('\n')) { const m = /^\s*(?:[-*]\s+)?([A-Za-z0-9._-]+#\d+)\s+(\S.*?)\s*$/.exec(raw.replace(/[`*]/g, '')); if (m) last.set(m[1], m[2]); }
  const full = (x) => { try { return resolveSha(x); } catch { return null; } };
  for (const f of fixed) {
    const v = verdicts?.get(f.id);
    if (!v || (v.word !== 'CONFIRMED' && v.word !== 'CONFLICT')) { errors.push(`FIX-CHECK.md: ${f.id} is not a CONFIRMED or CONFLICT verdict of the grounder file`); continue; }
    const tm = /^fixed\s*:\s*([0-9a-fA-F]{7,40})\b/.exec(last.get(f.id) ?? '');
    if (!tm) { errors.push(`FIX-CHECK.md: ${f.id}: its last TRIAGE.md line is not fixed:<sha>`); continue; }
    const a = full(tm[1]); const b = full(f.sha);
    if (!a || !b || a !== b) errors.push(`FIX-CHECK.md: ${f.id}: the Fixed sha ${f.sha.slice(0, 9)} is not the fixed:<sha> commit of its last TRIAGE.md line (${tm[1].slice(0, 9)})`);
  }
  const byPath = new Map();
  for (const f of fixed) { const k = full(f.sha); if (!byPath.has(f.file)) byPath.set(f.file, []); byPath.get(f.file).push(k); }
  for (const p of (fix ?? []).filter((x) => !isTest(x))) {
    const shas = byPath.get(p);
    if (!shas) { errors.push(`FIX-CHECK.md: ${p} changed after ${R.slice(0, 9)} and no Fixed line names it`); continue; }
    const n = newest(R, p);
    if (n === null) { errors.push(`FIX-CHECK.md: the newest commit that touches ${p} after ${R.slice(0, 9)} cannot be read (fail closed)`); continue; }
    if (!shas.includes(n)) errors.push(`FIX-CHECK.md: the Fixed line of ${p} names ${String(shas[0] ?? '').slice(0, 9)}, but ${n.slice(0, 9)} is the newest commit that touches it after ${R.slice(0, 9)} (a path edited again after its confirmation needs a new Fixed line)`);
  }
  for (const s of [...new Set(fixed.map((f) => full(f.sha)).filter(Boolean))]) {
    const ps = pathsOf(s);
    if (ps === null) { errors.push(`FIX-CHECK.md: the paths of ${s.slice(0, 9)} cannot be read (fail closed)`); continue; }
    for (const p of ps.filter((x) => !isTest(x))) if (!fixed.some((f) => f.file === p && full(f.sha) === s)) errors.push(`FIX-CHECK.md: ${p} changed in the confirmed commit ${s.slice(0, 9)} and no Fixed line of that commit names it`);
  }
  for (const p of dels) if (!byPath.has(p)) errors.push(`FIX-CHECK.md: the test file ${p} was deleted after ${R.slice(0, 9)} and no Fixed line names it`);
  return errors.length ? errors.join('; ') : null;
}

/** task-540 D (RR-1084 item 4): the outcome line of a LOW or NIT lens finding that cites only paths under docs/reports/ (no verdict line needed). */
export const DEFAULT_PILE = 'pile:"default LOW or NIT pile under docs/reports (RR-1084 D)"';
/** task-540 D: true when a lens finding line is LOW or NIT by its lens grade and every path token it holds is under docs/reports/ (no path token, or any other path: false). */
export function defaultPileOf(line) {
  const k = lensKindOf(String(line ?? ''));
  if (k.sev !== 'LOW' && k.sev !== 'NIT') return false;
  const toks = [...String(line).matchAll(/(?:^|[\s"'(\[`])((?:[A-Za-z0-9_.@-]+\/)+[A-Za-z0-9_.@-]*)/g)].map((m) => m[1]);
  return toks.length > 0 && toks.every((p) => p.startsWith('docs/reports/'));
}

export function closeErrors(i) {
  const { id, type, readRepo } = i;
  const readBase = i.readBase ?? readRepo; // F10: templates come from the range base
  const build = type === 'build' || type === 'fix';
  const laneOf = (as) => as.map((a) => /^@lane-(.+)$/.exec(a)?.[1]).find(Boolean);
  const laneName = laneOf(i.assignees);
  if (!laneName) {
    if (build || type === 'check') {
      const dropped = laneOf(i.headAssignees ?? []);
      return [`${id}: a ${type} task closes only with an @lane-<name> assignee${dropped ? ` (the assignee @lane-${dropped} was dropped in the closing commit)` : ' (none)'}: take it through the launch script; no lane report can be checked otherwise`];
    }
    return [];
  }
  let r;
  try { r = resolveTask({ table: i.table, root: i.root, body: i.taskText, type, letter: i.letter }); } catch (e) { return [`${id}: cannot read the rule-list table or one of its path maps: ${String(e.message).split('\n')[0]}`]; }
  if (r.error) return [`${id}: ${r.error.replace(/^refused: /, '')}`];
  const errors = [];
  const hasNotes = /<!-- SECTION:NOTES:BEGIN -->/.test(i.taskText);
  const lc = lensContexts(i.contexts ?? [], hasNotes);
  if ((i.contexts ?? []).length === 0) errors.push(`${id}: no committed review context file docs/reports/reviews/${id}/context-rN.md (written by backlog-brief.mjs, one per review round, committed with the round): the prompt hash of every lens output is recomputed with it`);
  for (const x of lc.problems) errors.push(`${id}: ${x}`);
  const expected = i.expectedPaths ?? []; // V2.WHOLE: the changed paths of the task range minus the exempt ones (check() computes them)
  // F1: the proof is never skipped silently: a build or fix task whose range holds no file outside the exempt paths (the lane was folded into the base already, or the base is wrong) is refused
  if (build && i.rangeEmpty) errors.push(emptyRangeLine(id));
  // V2.LIST (task-406): the every_task lists (the plan protocol) and the milestone lists are required of every task like any list; verifyResolved is the one reading shared with validate, check-tasks and the launch.
  // A table with no every_task is refused (fails closed: nobody switches the lists off by leaving the key out); a missing milestone_docs key or entry counts as missing lists; a build task with no milestone is refused by resolveTask above.
  const missing = verifyResolved(i.table, r, i.letter, type);
  if (!Array.isArray(i.table.every_task) || i.table.every_task.length === 0) return [`${id}: the rule-list table has no every_task lists: the plan protocol must be attached to every task (scripts/analysis/rule-lists.json)`];
  for (const m of missing) errors.push(`${id}: ${m} (a task always gets them; the table or the resolver was altered)`);

  // Files against the diff
  const entries = filesEntries(i.taskText);
  const outside = i.changed.filter((p) => !p.startsWith('docs/reports/') && !p.startsWith('backlog/') && !coveredBy(entries, p));
  if (outside.length) errors.push(`${id}: ${outside.length} changed path(s) are outside the task's Files line: ${outside.slice(0, 8).join(', ')}${outside.length > 8 ? ', ...' : ''} (declare them on the task or move them to their own task)`);

  // the lane report, scoped by its TASK file
  const dirs = new Map();
  for (const f of i.laneFiles) { if (!dirs.has(f.dir)) dirs.set(f.dir, []); dirs.get(f.dir).push(f); }
  const dirNote = `docs/reports/lanes/<date>/${laneName}/`;
  // task-407 (V2.LAYOUT): the one place the check reads, named in every refusal that says a file is missing
  const layout = `put every plan-<lens>[-<list id>][-pN].txt, out-<lens>[-<list id>][-pN].txt, in-<same name> and TASK directly in ${dirNote}: a file in a subfolder (lens-plan/, lens-out/, stage2/) or named fix-*.txt is never read; a fix round (r2) re-makes every file under the same names, and an out-<lens>[-<list id>]-rN.txt file is read for findings like any out- file but never stands in for a round-1 name; a fix that touches test files only needs no round 2 when STATION.pass (the station pass file of the fix commit) is committed after it (task-470); a fix of non-test code needs no round 2 when STATION.pass and FIX-CHECK.md (an agent that is not the lane confirms each fixed path) are committed after it (task-540)`;
  const mine = [...dirs.entries()].filter(([, fs_]) => fs_.some((f) => f.name === 'TASK' && f.text.trim().toLowerCase() === id));
  if (mine.length === 0) return [...errors, `${id}: no ${dirNote} holds a TASK file naming exactly ${id} (a lane report dir is scoped to one task: write the task id in TASK; a dir used for another task does not count); ${layout}`];
  const files = mine.flatMap(([, fs_]) => fs_);
  const textOf = (n) => files.find((f) => f.name === n)?.text;
  // task-375 B2: the task's references hold the repo copies of REPORT.md, GROUNDER.md and, when the lane directory holds one, TRIAGE.md (08_agents.md:357 note); the exact command is printed
  if (build) {
    const have = new Set(asList(i.fm?.references).map((x) => String(x).trim()));
    for (const n of ['REPORT.md', 'GROUNDER.md', ...(textOf('TRIAGE.md') !== undefined ? ['TRIAGE.md'] : [])]) {
      const rp = `${mine[0][0]}/${n}`;
      if (!have.has(rp)) errors.push(`${id}: the task's references lack the repo copy ${rp}: backlog task edit ${id} --add-ref ${rp}`);
    }
  }

  // (a) one compliance lens output per list, with its REVIEW header, bound to the committed input and to the whole list
  // task-438 (F10): the seat split applies when the range base holds lens-engineering.md; without it every list is compliance, the old contract (a lane launched before the landing)
  const phases = build ? ['out'] : ['plan', 'out'];
  const split = readBase('.claude/review-templates/lens-engineering.md') !== null;
  for (const seat of ['compliance', 'engineering']) {
    // task-453 (RR-0440, RR-0450, RR-0452): a build or fix task's output review leaves out the table's output_off lists (outputLists); any other task is asked for every list at either stage
    const ls = (build ? outputLists(i.table, r.lists) : r.lists).filter((l) => (split ? seatOf(l) : 'compliance') === seat);
    if (ls.length) errors.push(...complianceSetErrors({ id, seat, lists: ls, phases, files, table: i.table, dirNote, proof: (l, phs, tbl) => listProof({ id, l, seat, phases: phs, files, textOf, table: tbl, root: i.root, readBase, ctxValues: lc.values, expected, diffOf: i.diffOf, optionalPaths: i.optionalPaths, dirNote, layout }) }));
  }
  // (a') the rest of the lens set a build or fix task calls for, and a plan-stage output
  let skipped = false; // task-493 D1: at least one lens output stood by the test-only skip (passed to outcomeErrors as summary.skipped)
  // task-540 G: the review form at the launch commit (i.reviewForm; undefined: lens, as before; null: unreadable, refused); the single form is for a build or fix task only
  if (build && i.reviewForm === null) errors.push(`${id}: the review form at the launch commit cannot be read (git ls-tree or git show of scripts/hooks/check-lane-close.mjs failed): fail closed`);
  const single = build && i.reviewForm === 'single';
  if (build) {
    const set = lensSet({ type, files: filesText(i.taskText) });
    // task-470: the checks of one output lens for a range that ends at HEAD or, in the round search, at an earlier commit (ctx: {expected, optional, diffOf}); the refusal lines
    const lensOut = (lens, ctx) => {
      const errors = [];
      const { expected, diffOf } = ctx; const optionalPaths = ctx.optional;
      const n = `out-${lens}.txt`;
      const t = textOf(n);
      const lparts = files.map((f) => new RegExp(`^out-${esc(lens)}-p(\\d+)\\.txt$`).exec(f.name)).filter(Boolean).map((x) => Number(x[1])).sort((a, b) => a - b);
      if (t === undefined && lparts.length) {
        // V2.WHOLE: a lens whose prompt was over the bound is split by the same tool (lens-input with the lens template, no --list): out-<lens>-pN.txt, each with its committed in- input
        const gapAt = lparts.findIndex((x, k) => x !== k + 1);
        if (gapAt !== -1) { errors.push(`${id}: out-${lens}: parts ${lparts.join(',')} have a gap, out-${lens}-p${gapAt + 1}.txt is missing`); return errors; }
        const items = [];
        for (const x of lparts) {
          const nm = `out-${lens}-p${x}.txt`;
          const input = textOf(`in-${nm}`);
          if (input === undefined) { errors.push(`${id}: ${nm}: the input in-${nm} that the review tool read is not committed beside it`); continue; }
          errors.push(...reviewErrors(nm, textOf(nm) ?? '', `lens-${lens}.md`, input, { templateText: readBase(`.claude/review-templates/lens-${lens}.md`), contexts: lc.values }).map((y) => `${id}: ${y}`));
          const p = parseLensInput(input);
          if (p && p.ok && p.id === 'none' && renderLensInput({ id: 'none', list: null, part: '', i: p.part, n: p.parts, material: p.material, paths: p.chunk === undefined ? null : p.paths, c: p.chunk, m: p.chunks }) !== input) errors.push(`${id}: in-${nm}: not what lens-input writes for its own stamp (the head line, the paths or the text around the material was edited)`);
          else if (!p || p.id !== 'none' || !p.ok || p.listPart.trim() !== '') errors.push(`${id}: in-${nm}: not an input written by lens-input for a lens with no rule list (first line "LIST none sha256:... part 1 of 1 chunk c of m", stamps matching its text)`);
          else items.push({ name: `in-${nm}`, k: x, p });
        }
        if (items.length === lparts.length && expected.length) errors.push(...chunkErrors({ label: `out-${lens}`, items, expected, diffOf, optional: optionalPaths }).map((y) => `${id}: ${y}`));
        return errors;
      }
      if (t !== undefined && lparts.length) { errors.push(`${id}: ${n} and out-${lens}-pN.txt both exist (one file, or -p1..-pK): an unsplit file does not stand in for split parts`); return errors; }
      if (t === undefined) errors.push(`${id}: the lens set of a ${type} task needs ${n} in ${dirNote} (Spec 08 section 7 rule 4: never one generic pass); ${layout}`);
      else {
        // F3: an unsplit lens output is bound to the whole range: its file_sha256 must be the sha256 of the recomputed diff text of every changed path (the file the lens read)
        const whole = expected.length && diffOf ? diffOf(expected) : '';
        if (expected.length === 0) errors.push(...reviewErrors(n, t, `lens-${lens}.md`, null).map((x) => `${id}: ${x}`));
        else if (whole === null || whole === '') errors.push(`${id}: ${n}: the whole-range diff text cannot be recomputed, so the file the lens read cannot be proved`);
        else errors.push(...reviewErrors(n, t, `lens-${lens}.md`, whole, { what: 'the recomputed diff of the whole task range (the diff file the lens must have read, made with the command in the brief)', templateText: readBase(`.claude/review-templates/lens-${lens}.md`), contexts: lc.values }).map((x) => `${id}: ${x}`));
      }
      return errors;
    };
    // task-540 B: the confirmation of a fix of non-test code (the latest FIX-CHECK.md of the lane folder), checked against the verdicts and TRIAGE.md of the folder
    const names = files.map((f) => f.name);
    const gPre = textOf(latestRecord(names, 'GROUNDER'));
    const r2 = i.round2 ?? ROUND2;
    const fixCheck = i.rounds && typeof i.rounds.newest === 'function' ? (R, fix) => fixCheckErrors({ text: textOf(latestRecord(names, 'FIX-CHECK')), laneName, assignees: i.assignees, id, verdicts: parseVerdicts(gPre ?? ''), triageText: textOf('TRIAGE.md') ?? '', R, fix, newest: i.rounds.newest, pathsOf: i.rounds.pathsOf, deleted: i.rounds.deleted(R), resolveSha: i.facts.resolveSha, readRepo }) : null;
    for (const lens of (single ? [] : set.out)) { // task-540 G: the single form demands no lens output
      const atHead = lensOut(lens, { expected, optional: i.optionalPaths, diffOf: i.diffOf });
      if (atHead.length === 0 || !i.rounds) { errors.push(...atHead); continue; }
      // task-470 piece 3: the newest earlier commit R the round-1 output binds at; a test-only fix with a valid STATION.pass stands without round 2, anything else is refused as today, naming R
      const rs = roundSkip({ lensErrorsAt: (c) => { const at = i.rounds.at(c); return at && at.expected.length ? lensOut(lens, at) : null; }, commits: i.rounds.commits, between: i.rounds.between, station: textOf('STATION.pass'), inRange: i.rounds.inRange, round2: r2, fixCheck });
      if (rs.skip) { skipped = true; continue; }
      errors.push(...atHead);
      if (rs.R) errors.push(`${id}: out-${lens}: the round-1 output binds at ${rs.R.slice(0, 9)} (the commit it reviewed); ${rs.fix.length} covered path(s) changed after it (${rs.fix.slice(0, 6).join(', ')}${rs.fix.length > 6 ? ', ...' : ''}): ${rs.testOnly ? `every one is a test, so round 2 is skipped once the station pass file of the fix commit (~/Buildo-scratch/push-station/pass/<sha>.pass) is committed as STATION.pass in ${dirNote} after the fix commit (${rs.why})` : r2.confirmedFixSkip ? `a fix that touches non-test code needs FIX-CHECK.md (an agent that is not the lane confirms each fixed path on its newest commit, saved by save-report) and the station pass file of the fix commit committed as STATION.pass in ${dirNote}, else the whole-range round 2 at HEAD (every output re-made under the same names; the narrowed round 2 is task-509)${rs.why ? ` (${rs.why})` : ''}` : `a fix that touches non-test code needs the whole-range round 2 at HEAD (every output re-made under the same names; the narrowed round 2 is task-509)${rs.why ? ` (${rs.why})` : ''}`}`);
    }
    // task-423 (adjustment 3): plan findings are ruled once, at the plan: with the plan evidence on the board no plan-stage output is required in the lane folder
    // task-547 (Spec 137 7.1): a card marked Path: light at its launch commit has no plan stage, so no plan-stage output is asked of it (i.light)
    if (!i.planOnBoard && !i.light && !files.some((f) => /^plan-.+\.txt$/.test(f.name))) errors.push(`${id}: no plan-stage lens output (plan-<lens>.txt) in ${dirNote}: the plan is reviewed before the build (Spec 08 section 7); ${layout}`);
  }

  // finding lines: a loose reading must count the same as the strict one
  // task-423 (adjustment 3): with the plan evidence on the board a plan-*.txt in the lane folder is ignored (its findings were ruled at the plan)
  const lensFiles = files.filter((f) => isLensOutput(f.name) && !(i.planOnBoard && f.name.startsWith('plan-'))).sort((a, b) => a.name.localeCompare(b.name));
  errors.push(...lensCountErrors(lensFiles, id));

  // (b) the separate grounder
  const findings = findingsIn(lensFiles);
  if (!(build || findings.length > 0)) return errors;
  const gName = latestRecord(files.map((f) => f.name), 'GROUNDER'); const g = textOf(gName); // task-528 B: the highest numbered successor, when GROUNDER.md exists
  if (g === undefined) return [...errors, `${id}: GROUNDER.md is missing in ${dirNote}${build ? ' (a build or fix task always needs a separate grounder verdict)' : ` (a lens returned ${findings.length} finding(s))`}`];
  if (single) return [...errors, ...singleClose({ i, id, g, gName, files, textOf, laneName, dirNote, mine })];
  if (build && /^\s*Form:\s*single\s*$/m.test(g.split('\n').slice(0, 25).join('\n'))) errors.push(`${id}: ${gName} is in the single form (Form: single) but the review form at the launch commit is lens: a lane keeps the form of its launch`);
  const closeSeats = seatLines(g, readRepo);
  const ge = grounderErrors({ g, label: gName, lensFiles, findings: [...findings, ...seatFindings(closeSeats, `${mine[0][0]}/`)], laneName, assignees: i.assignees, id, readRepo });
  errors.push(...ge.errors);
  // task-493 D9: the Validation section, when the launch commit holds the contract
  if (build && i.validationRequired !== false) { const ve = validationErrors(g); if (ve) errors.push(`${id}: ${ve}`); }
  const verdicts = ge.verdicts;
  // task-399: every CONFIRMED or CONFLICT id carries one outcome (TRIAGE.md, last line wins), and the outcomes are shown on the task
  if (build) {
    const dirPath = mine[0][0];
    const defaultPiles = findings.filter((f) => !verdicts.has(f.id) && defaultPileOf(f.line)).map((f) => ({ id: f.id, sev: lensKindOf(f.line).sev })); // task-540 D
    errors.push(...outcomeErrors({ defaultPiles, verdicts, triageText: textOf('TRIAGE.md') ?? '', lensKinds: new Map(findings.map((f) => [f.id, lensKindOf(f.line)])), facts: i.facts, mode: 'close', seats: closeSeats, seatRoot: `${dirPath}/`, selfTask: id, summary: { text: i.taskText, headText: i.headTaskText ?? '', grounderPath: `${dirPath}/GROUNDER.md`, triagePath: `${dirPath}/TRIAGE.md`, skipped } }).errors);
  }
  return errors;
}

/** task-540 G: the close of a build or fix task under the single form: singleErrors bound to the range, the covered paths changed after Reviewed, Validation and the outcomes. */
function singleClose({ i, id, g, gName, files, textOf, laneName, dirNote, mine }) {
  const errors = [];
  const names = files.map((f) => f.name);
  const inNums = names.map((n) => /^in-out-single(?:-([2-9]|[1-9]\d+))?\.txt$/.exec(n)).filter(Boolean).map((x) => Number(x[1] ?? 1)).sort((a, b) => a - b);
  const inName = inNums.length ? (inNums[inNums.length - 1] === 1 ? 'in-out-single.txt' : `in-out-single-${inNums[inNums.length - 1]}.txt`) : 'in-out-single.txt';
  const triageText = textOf('TRIAGE.md') ?? '';
  const ro = i.rounds;
  const inLaunch = (x) => { try { return i.facts.inRange(x); } catch { return false; } };
  const fixedIds = new Set(); // ids whose last TRIAGE.md line is fixed:<sha> with sha in L..HEAD
  const lastT = new Map();
  for (const raw of triageText.split('\n')) { const m = /^\s*(?:[-*]\s+)?([A-Za-z0-9._-]+#\d+)\s+(\S.*?)\s*$/.exec(raw.replace(/[`*]/g, '')); if (m) lastT.set(m[1], m[2]); }
  for (const [k, t] of lastT) { const m = /^fixed\s*:\s*([0-9a-fA-F]{7,40})\b/.exec(t); if (m) { let full = null; try { full = i.facts.resolveSha(m[1]); } catch { full = null; } if (full && inLaunch(full)) fixedIds.add(k); } }
  const rev = /^\s*Reviewed:\s*([0-9a-f]{40})\s*$/m.exec(g.split('\n').slice(0, 25).join('\n'))?.[1] ?? null;
  const reread = rev ? (fid, file) => { if (!fixedIds.has(fid)) return null; const x = git(['show', `${rev}:${file}`]); return x.status === 0 ? x.stdout : null; } : null;
  const diffShaAt = ro ? (c) => { const at = ro.at(c); if (!at || !at.expected.length) return null; const t = at.diffOf(at.expected); return t ? sha(t) : null; } : null;
  const se = singleErrors({ g, label: gName, laneName, assignees: i.assignees, id, readRepo: i.readRepo, formAtL: 'single', inputText: textOf(inName) ?? null, inRange: inLaunch, diffShaAt, reread });
  errors.push(...se.errors.map((e) => `${id}: ${e}`));
  // the covered paths changed after Reviewed: none, a test-only fix with STATION.pass, or a fix FIX-CHECK.md confirms (task-540 B)
  if (rev && ro) {
    const fix = ro.between(rev);
    if (fix === null) errors.push(`${id}: git diff from Reviewed ${rev.slice(0, 9)} failed (fail closed)`);
    else if (fix.length) {
      const fixCheck = typeof ro.newest === 'function' ? (R, f) => fixCheckErrors({ text: textOf(latestRecord(names, 'FIX-CHECK')), laneName, assignees: i.assignees, id, verdicts: se.verdicts, triageText, R, fix: f, newest: ro.newest, pathsOf: ro.pathsOf, deleted: ro.deleted(R), resolveSha: i.facts.resolveSha, readRepo: i.readRepo }) : null;
      const rs = roundSkip({ lensErrorsAt: (c) => (c === rev ? [] : null), commits: [rev], between: ro.between, station: textOf('STATION.pass'), inRange: ro.inRange, round2: i.round2 ?? ROUND2, fixCheck });
      if (!rs.skip) errors.push(`${id}: ${fix.length} covered path(s) changed after Reviewed ${rev.slice(0, 9)} (${fix.slice(0, 6).join(', ')}): ${rs.testOnly ? 'a test-only fix stands with STATION.pass of the fix' : 'a fix of non-test code stands with STATION.pass of the fix and FIX-CHECK.md'} in ${dirNote}${rs.why ? ` (${rs.why})` : ''}`);
    }
  }
  if (i.validationRequired !== false) { const ve = validationErrors(g); if (ve) errors.push(`${id}: ${ve}`); }
  const dirPath = mine[0][0];
  errors.push(...outcomeErrors({ verdicts: se.verdicts, triageText, lensKinds: new Map(se.findings.map((f) => [f.id, { kind: 'BUG', sev: null, line: f.line }])), facts: i.facts, mode: 'close', selfTask: id, summary: { text: i.taskText, headText: i.headTaskText ?? '', grounderPath: `${dirPath}/GROUNDER.md`, triagePath: `${dirPath}/TRIAGE.md`, skipped: false } }).errors);
  return errors;
}

/**
 * task-375 D2: the tool-having seats a build or fix launch requires in GROUNDER-PLAN.md (his :1615, :1620, :1625, :1630): one constant. integration and reality-check on every launch (reality-check:
 * "if it can't tell if a figure is changed than it just runs anyways for now"); regression when the Files line names at least one path tracked at the board head (a directory or glob entry counts:
 * READBACK-375-v4.md Q1; build and fix both carry the seats: Q2). Emptying a name is the later decision of his :1625. The check proves presence, sha256 and that every finding was ruled and closed;
 * it cannot prove that the seat ran, ran independently or was a Sonnet agent.
 */
export const PLAN_SEATS = { always: ['integration', 'reality-check'], conditional: ['regression'] };

/** D3: the Plan hash of a task: the first 12 hex of the sha256 of the title plus the whole body after the front matter, whitespace squashed (front matter, which holds status, assignee and references, is outside it). */
export function planHash(taskText) {
  const { fm, body } = parseFM(taskText);
  return sha(squash(`${fm.title ?? ''} ${body}`)).slice(0, 12);
}

/**
 * task-375 D5: every refusal of the LAUNCH GATE for one build or fix task, as lines; pure of git (the caller reads the board head and passes it in). Other task types return no errors by design.
 * @param {{id:string, taskText:string, type:string, table:object, root:string, letter?:string, laneName:string, assignees:string[], folder:{name:string,text:string}[],
 *          readRepo:(p:string)=>string|null, tracked:(entry:string)=>boolean, facts:object}} i
 *   folder: the flat files of docs/reports/reviews/<id>/ at the board head; readRepo reads the board head; facts: taskOf and decisionExists of the board head (outcomeErrors callbacks).
 * @returns {{errors:string[], lists:number, findings:number, line:string}} line is the expected "Plan: <id> sha256:<12>" line
 */
export function planGateErrors(i) {
  // any read error is a refusal line, never a stack trace
  try { return planGateInner(i); } catch (e) { return { errors: [`${i.id}: the plan gate could not read the evidence: ${String(e?.message ?? e).split('\n')[0]}`], lists: 0, findings: 0, line: '' }; }
}
function planGateInner(i) {
  const { id, type } = i;
  const line = `Plan: ${id} sha256:${planHash(i.taskText)}`;
  if (type !== 'build' && type !== 'fix') return { errors: [], lists: 0, findings: 0, line };
  const dir = `docs/reports/reviews/${id}`;
  const errors = [];
  // task-541 P4 (RR-1085): the ids a plan claims, re-checked against the ids ledger and migrations/ at every gate call (launch, dry run, plan-prep commit and refresh, backlog-next), read from
  // the plan field once, before the grounder branch, and only when the plan carries an "Ids claimed:" line that is not none; a plan without the line is untouched
  const idPlan = /<!-- SECTION:PLAN:BEGIN -->([\s\S]*?)<!-- SECTION:PLAN:END -->/.exec(i.taskText)?.[1] ?? '';
  if (/^Ids claimed:/m.test(idPlan.split('\n').map((l) => l.trim()).join('\n'))) {
    const ic = idsClaimed(idPlan);
    if (ic.error) errors.push(`ids: ${id}: ${ic.error}`);
    else if (ic.ids.length) errors.push(...planIdErrors({ id, lane: i.laneName, claims: ic.ids, ownerOf: i.ownerOf ?? (() => null), migrations: i.migrations ?? [], home: i.home }));
  }
  let r;
  try { r = resolveTask({ table: i.table, root: i.root, body: i.taskText, type, letter: i.letter }); } catch (e) { return { errors: [`${id}: cannot read the rule-list table or one of its path maps: ${String(e.message).split('\n')[0]}`], lists: 0, findings: 0, line }; }
  if (r.error) return { errors: [`${id}: ${r.error.replace(/^refused: /, '')}`], lists: 0, findings: 0, line };
  // task-547 (TOOLS.LIGHT; RR-1126, RR-1127; Spec 137 7.1): a card marked Path: light has no plan stage: no plan evidence is read; its Files line is judged by the one light path check
  if (isLight(i.taskText)) return { errors: [...errors, ...lightErrors({ changes: filesChanges(entriesOf(i.taskText), i.listed ?? (() => [])), light: i.table?.light })], lists: 0, findings: 0, line: `Plan: ${id} light path, no plan stage`, light: true };
  const files = i.folder ?? [];
  const textOf = (n) => files.find((f) => f.name === n)?.text;
  const dirNote = `${dir}/`;
  if (files.length === 0) errors.push(`${id}: no plan evidence folder ${dirNote} on the board (context-rN.md, the plan lens outputs with their in- inputs, GROUNDER-PLAN.md, the seat reports: the orchestrator writes and commits them before the launch)`);
  // the review contexts of the task, and what the plan inputs may have been made from
  const contexts = files.filter((f) => /^context-r\d+\.md$/.test(f.name)).sort((a, b) => a.name.localeCompare(b.name));
  const hasNotes = /<!-- SECTION:NOTES:BEGIN -->/.test(i.taskText);
  const lc = lensContexts(contexts.map((f) => ({ name: `${dir}/${f.name}`, text: f.text })), hasNotes);
  if (contexts.length === 0 && files.length > 0) errors.push(`${id}: no committed review context file ${dirNote}context-rN.md: the plan outputs' prompt hash is recomputed with it`);
  for (const x of lc.problems) errors.push(`${id}: ${x}`);
  const planCut = (text) => { try { return extractSections(text, PLAN_SECTIONS); } catch { return null; } };
  if (type === 'build') {
    // one valid plan compliance output per resolved list, whose stamped material is the plan sections of the context whose text produced its prompt hash
    const cands = contexts.map((c) => ({ value: lensContexts([{ name: c.name, text: c.text }], hasNotes).values[0] ?? null, cut: planCut(c.text), name: `${dir}/${c.name}` })).filter((c) => c.value !== null);
    // task-423: joined (plan-compliance-rules*) or per-list plan evidence; each proof is tried against every committed context
    const planProof = (seat) => (l, phs, tbl) => {
      let last = null;
      for (const c of cands.length ? cands : [{ value: null, cut: null, name: '' }]) {
        const e = listProof({ id, l, seat, phases: phs, files, textOf, table: tbl, root: i.root, readBase: i.readRepo, ctxValues: c.value === null ? [] : [c.value], expected: [], diffOf: () => null, optionalPaths: [], dirNote,
          layout: `put plan-${seat}-rules[-pN].txt (or plan-${seat}-<list id>[-pN].txt per list) and its in-<same name> directly in ${dirNote} (written by rule-lists.mjs lens-input --list rules --lists <ids> (or --list <id>) --material-from <context-rN.md> --out <folder>/in-plan-${seat}-<name>${seat === 'compliance' ? '' : ` --template .claude/review-templates/lens-${seat}.md`})`,
          materialOk: (p) => (c.cut !== null && p.material === c.cut ? null : `the stamped material is not the Description, Acceptance criteria and Implementation Plan sections of the committed context ${c.name || '(none)'} (a plan review of some other text)`) });
        if (e === null) return null;
        last ??= e;
      }
      return last;
    };
    // task-438: always split at the launch gate (no range base); the compliance name is refused for an engineering list, with no alias
    for (const seat of ['compliance', 'engineering']) {
      const ls = r.lists.filter((l) => seatOf(l) === seat);
      if (ls.length) errors.push(...complianceSetErrors({ id, seat, lists: ls, phases: ['plan'], files, table: i.table, dirNote, proof: planProof(seat) }));
    }
  } else {
    // a fix launch: at least one plan lens output, each with a valid REVIEW header, template, timestamp and VERDICT line (reviewErrors; g375#1)
    const planFiles = files.filter((f) => /^plan-.+\.txt$/.test(f.name));
    if (planFiles.length === 0) errors.push(`${id}: a fix task needs at least one plan-<lens>.txt in ${dirNote} (Spec 08 rule 4 and 6.4: the lean plan roster)`);
    for (const f of planFiles) errors.push(...reviewErrors(f.name, f.text, /^plan-compliance-/.test(f.name) ? 'lens-compliance.md' : f.name === 'plan-plan-review-deepseek.txt' ? 'plan-review-deepseek.md' : `lens-${f.name.replace(/^plan-/, '').replace(/(-p\d+)?\.txt$/, '')}.md`, null).map((x) => `${id}: ${x}`));
  }
  const gName = latestRecord(files.map((f) => f.name), 'GROUNDER-PLAN'); const g = textOf(gName); // task-528 B: the highest numbered successor
  let findings = 0;
  if (g === undefined) errors.push(`${id}: GROUNDER-PLAN.md is missing in ${dirNote} (a separate grounder rules every plan finding and copies the Plan line last)`);
  else {
    const lensFiles = files.filter((f) => /^plan-.+\.txt$/.test(f.name)).sort((a, b) => a.name.localeCompare(b.name));
    const found = findingsIn(lensFiles);
    const seats = seatLines(g, i.readRepo);
    const ge = grounderErrors({ g, label: gName, lensFiles, findings: [...found, ...seatFindings(seats, dirNote)], laneName: i.laneName, assignees: i.assignees, id, readRepo: i.readRepo, moved: refreshMoves(files, gName, g, line, i.gitRun) }); // task-528 A: the tool's record, re-proved
    errors.push(...ge.errors);
    const le = planLaneError(g, i.laneName);
    if (le) errors.push(le);
    // the seats (read above, S1)
    const need = [...PLAN_SEATS.always, ...(entriesOf(i.taskText).some((e) => i.tracked(e)) ? PLAN_SEATS.conditional : [])];
    for (const n of need) if (!seats.some((x) => x.name.toLowerCase() === n)) errors.push(`GROUNDER-PLAN.md: no "Seat: ${n} <repo path inside ${dirNote}> sha256:<12 hex>" line (a ${n} seat report is required at every build or fix launch${n === 'regression' ? ': the Files line names a path that exists at the board head' : ''})`);
    // outcomes of every CONFIRMED or CONFLICT id (mode plan) and the round block on the task
    const planField = /<!-- SECTION:PLAN:BEGIN -->([\s\S]*?)<!-- SECTION:PLAN:END -->/.exec(i.taskText)?.[1] ?? '';
    const rounds = planField.split('\n').filter((l) => /^\s*Plan review round \d+:/.test(l));
    const wrap = (t) => `<!-- SECTION:FINAL_SUMMARY:BEGIN -->${t}<!-- SECTION:FINAL_SUMMARY:END -->`;
    const asRound = (t) => t.replace(/Plan review round/g, 'Review round');
    if (rounds.length === 0) errors.push(`${id}: the Implementation Plan field holds no "Plan review round N: <a> folded, <b> task, <c> ruling, <d> wontfix, <e> pile; grounder <path>; triage <path>" line (backlog task edit ${id} --append-plan ...)`);
    const oc = outcomeErrors({ verdicts: ge.verdicts, triageText: textOf('TRIAGE-PLAN.md') ?? '', lensKinds: new Map(found.map((f) => [f.id, lensKindOf(f.line)])), facts: { ...i.facts, taskText: () => i.taskText }, mode: 'plan', seats, seatRoot: dirNote, selfTask: id, planFold: i.planFold ?? PLAN_FOLD,
      summary: rounds.length ? { text: wrap(asRound(planField)), headText: wrap(asRound(rounds.slice(0, -1).join('\n'))), grounderPath: `${dir}/GROUNDER-PLAN.md`, triagePath: `${dir}/TRIAGE-PLAN.md` } : null });
    errors.push(...oc.errors.map((x) => x.replace(/Final Summary/g, 'Implementation Plan field')));
    findings = ge.verdicts.size;
    // the Plan line, last
    const pl = lastPlanLine(g); // task-538 T6: the one reader of the last Plan line, shared with planBoundAt
    if (!pl) errors.push(`GROUNDER-PLAN.md: no last "Plan: <task id> sha256:<12 hex>" line; expected: ${line}`);
    else if (`Plan: ${pl[1]} sha256:${pl[2]}` !== line) errors.push(`GROUNDER-PLAN.md: the Plan line "Plan: ${pl[1]} sha256:${pl[2]}" is not the hash of the task as it is now (the title or body was edited after the grounder ruled, so the plan must be grounded again); expected: ${line}`);
    // references on the task: the repo paths of the grounder file, the triage file (when there is one) and every seat report
    const have = new Set(asList(parseFM(i.taskText).fm.references).map((x) => String(x).trim()));
    const refs = [`${dir}/GROUNDER-PLAN.md`, ...(textOf('TRIAGE-PLAN.md') !== undefined ? [`${dir}/TRIAGE-PLAN.md`] : []), ...seats.map((x) => x.path)];
    for (const rp of [...new Set(refs)]) if (!have.has(rp)) errors.push(`${id}: the task's references lack ${rp}: backlog task edit ${id} --add-ref ${rp}`);
  }
  // task-419: the grounder's fold check (docs/reports/reviews/<task>/FOLD-CHECK.md) is a committed record beside GROUNDER-PLAN.md; the gate reads its form, never its body
  const fc = textOf(latestRecord(files.map((f) => f.name), 'FOLD-CHECK')); // task-528 B: the highest numbered successor
  const form = FOLD_CHECK_FORM;
  if (fc === undefined) errors.push(`FOLD-CHECK.md is missing in ${dirNote} (the separate grounder writes it beside GROUNDER-PLAN.md after checking the folded plan: ${form})`);
  else errors.push(...foldCheckErrors(fc, { form, line, laneName: i.laneName, assignees: i.assignees, id }));
  return { errors, lists: r.lists.length, findings, line };
}
/** task-498 C1 (lifted unchanged from the launch gate): the form problems of a FOLD-CHECK.md text `fc` ([] when fine); `form` and `line` (the expected Plan line) as the gate passes them per call. */
export function foldCheckErrors(fc, { form = FOLD_CHECK_FORM, line, laneName, assignees = [], id }) {
  const errors = [];
  const lastOf = (re) => [...fc.matchAll(re)].pop();
  const by = lastOf(/^[ \t]*Checked by:(.*)$/gm);
  const who = by ? by[1].split(/,| \(/)[0].trim() : '';
  if (!by) errors.push(`FOLD-CHECK.md has no "Checked by: <name>" line (${form})`);
  else if (!who) errors.push(`FOLD-CHECK.md: "Checked by:" names nobody (${form})`);
  else {
    if (clash(who, laneName)) errors.push(`FOLD-CHECK.md: Checked by "${who}" is the lane (${laneName}) or a name that contains or is contained in it; a separate agent must check (${form})`);
    for (const a of assignees.filter((x) => nameKey(x) !== nameKey(laneName))) if (clash(who, a)) errors.push(`FOLD-CHECK.md: Checked by "${who}" is, contains or is contained in an assignee of ${id} (${a}); a separate agent must check (${form})`);
  }
  const vd = lastOf(/^[ \t]*Verdict:[ \t]*(.*?)[ \t\r]*$/gm);
  if (!vd) errors.push(`FOLD-CHECK.md: no "Verdict: PASS" line (${form})`);
  else if (vd[1] !== 'PASS') errors.push(`FOLD-CHECK.md: the Verdict is not PASS ("${vd[1]}") (${form})`);
  const fp = lastOf(/^[ \t]*Plan:[ \t]*(\S+)[ \t]+sha256:([0-9a-f]{12})[ \t\r]*$/gm);
  if (!fp) errors.push(`FOLD-CHECK.md: no last "Plan: <task id> sha256:<12 hex>" line (${form}); expected: ${line}`);
  else if (`Plan: ${fp[1]} sha256:${fp[2]}` !== line) errors.push(`FOLD-CHECK.md: the Plan line "Plan: ${fp[1]} sha256:${fp[2]}" is not the hash of the task as it is now (the fold was checked on another text, so it must be checked again) (${form}); expected: ${line}`);
  return errors;
}
const entriesOf = (taskText) => filesEntries(taskText) ?? [];
/**
 * task-498 C5 (RR-0754; lifted from backlog-lane.mjs's launch gate block, behaviour preserving): the launch gate of `taskId` read at the HEAD of the checkout `board` (git runs in that directory
 * with gitFreeEnv, the flat-folder rule of the evidence folder kept), for the lane `lane`. `table` is the rule-list table (default: the repo table). Returns planGateErrors' result; a card that
 * cannot be read is an error line (fail closed). backlog-lane.mjs (the launch) and backlog-next.mjs --lanes (next card ready) call this one function.
 */
/** task-541 P4: true when `text` names the lane as a whole token (not after a letter, digit, underscore, dot or hyphen; not before one of those but a dot, nor before a dot and a name character); case-sensitive. */
export function laneNamed(text, lane) {
  if (!lane) return false;
  const esc = lane.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?<![A-Za-z0-9_.\\-])${esc}(?![A-Za-z0-9_\\-]|\\.[A-Za-z0-9_])`).test(String(text));
}
/**
 * task-541 P4 (RR-1085; the ledger is read, never written: README of ~/Buildo-scratch/ids, RR-1082): the refusals of the ids a plan claims, each line "ids: <id>: ...". PURE: ownerOf(folder)
 * gives null for a missing ledger folder, {names} for a folder with no file named exactly owner, else the owner text. An owner passes when it names the plan's lane as a whole token, or when
 * its first task id (task-N not followed by a digit) is this card. A migration number already a migrations/<n>_*.sql at the board head is refused. HOME unset or empty refuses each claim.
 */
export function planIdErrors({ id, lane, claims, ownerOf, migrations = [], home }) {
  const out = [];
  for (const c of claims) {
    const say = (m) => out.push(`ids: ${c.id}: ${m}`);
    if (!home) { say('HOME is not set, the ids ledger cannot be read'); continue; }
    if (c.kind === 'mig') { const f = migrations.find((x) => Number(/^(\d+)_.*\.sql$/.exec(x)?.[1] ?? NaN) === c.n); if (f) say(`migration ${c.n} is already on the board: migrations/${f}`); }
    const o = ownerOf(c.folder);
    const at = `~/Buildo-scratch/ids/${c.folder}/`;
    if (o === null || o === undefined) { say(`${c.id} is not claimed in the ledger (no folder ${at})`); continue; }
    if (typeof o === 'object') { say(`no owner file named owner in ${at} (found: ${(o.names ?? []).join(', ') || 'nothing'})`); continue; }
    if (!String(o).trim()) { say(`the owner file of ${at} is empty`); continue; }
    const first = /task-(\d+)(?!\d)/.exec(o);
    if (laneNamed(o, lane) || (first && `task-${Number(first[1])}` === id)) continue;
    say(`the owner file of ${at} names neither the lane ${lane || '(none)'} nor, as its first task id, ${id} (it reads "${String(o).trim().split('\n')[0].slice(0, 120)}")`);
  }
  return out;
}
export function planGateAt({ board, taskId, lane, table = null }) {
  const g = (...a) => spawnSync('git', ['-c', 'core.quotepath=false', ...a], { cwd: board, encoding: 'utf8', maxBuffer: 1 << 26, env: gitFreeEnv() });
  const t = readItems(board).find((x) => x.id === taskId);
  if (!t) return { errors: [`${taskId}: no card under ${path.join(board, 'backlog/tasks')}`], lists: 0, findings: 0, line: '' };
  let ruleTable = table;
  try { ruleTable ??= readTable(); } catch (e) { return { errors: [`${taskId}: cannot read the rule-list table: ${String(e.message).split('\n')[0]}`], lists: 0, findings: 0, line: '' }; }
  const ev = `docs/reports/reviews/${taskId}`;
  const showHead = (pth) => { const r = g('show', `HEAD:${pth}`); return r.status === 0 ? r.stdout : null; };
  const names = g('ls-tree', '-r', '--name-only', 'HEAD', '--', `${ev}/`).stdout.split('\n').filter((x) => x && path.posix.dirname(x) === ev); // flat: a file in a subfolder is never read
  const headTasks = g('ls-tree', '--name-only', 'HEAD', 'backlog/tasks/').stdout.split('\n').filter(Boolean);
  return planGateErrors({
    id: taskId, taskText: fs.readFileSync(t.file, 'utf8'), type: String(t.fm.type ?? '').toLowerCase(), table: ruleTable, root: board, letter: milestoneLetter(board, t.fm.milestone), laneName: lane, assignees: asList(t.fm.assignee).map(String),
    folder: names.map((x) => ({ name: path.posix.basename(x), text: showHead(x) ?? '' })), readRepo: showHead, gitRun: g, // task-528 A: the board's git reader, for the re-proof of a REFRESH-PLAN record
    // task-541 P4: the ids ledger under HOME (process.env.HOME only), read by one exact name per folder, never written; the migrations at the board head
    home: process.env.HOME, migrations: g('ls-tree', '--name-only', 'HEAD', 'migrations/').stdout.split('\n').filter(Boolean).map((x) => path.posix.basename(x)),
    ownerOf: (folder) => { const h = process.env.HOME; if (!h) return null; const d = path.join(h, 'Buildo-scratch/ids', folder); let n; try { if (!fs.statSync(d).isDirectory()) return null; n = fs.readdirSync(d); } catch { return null; } if (!n.includes('owner')) return { names: n }; try { return fs.readFileSync(path.join(d, 'owner'), 'utf8'); } catch { return ''; } },
    listed: (e) => g('--literal-pathspecs', 'ls-files', '--', e).stdout.split('\n').filter(Boolean), // task-547: the tracked paths of a Files entry (the light path check)
    tracked: (e) => g('ls-files', '--', e).stdout.trim() !== '', // the Files entry names at least one tracked path (a file, directory or glob)
    facts: {
      taskOf: (tid) => { const n = /\d+/.exec(tid)?.[0]; const f = headTasks.find((x) => new RegExp(`^backlog/tasks/task-0*${n}( -.*)?\\.md$`, 'i').test(x)); if (!f) return { exists: false, status: '', text: '' }; const x = showHead(f) ?? ''; return { exists: true, status: String(parseFM(x).fm.status ?? ''), text: x }; },
      decisionExists: (ref) => g('ls-tree', '--name-only', 'HEAD', 'backlog/decisions/').stdout.split('\n').some((x) => path.posix.basename(x).toLowerCase().startsWith(`${ref.toLowerCase()} -`) || path.posix.basename(x).includes(ref)),
    },
  });
}
/** task-498 C3 (lifted from the launch gate): the Lane header of a GROUNDER-PLAN.md that is not the lane being launched (null when it is, or when there is no header: grounderErrors names that). */
export function planLaneError(g, laneName) {
  const lh = /^\s*Lane:\s*(.+?)\s*$/m.exec(String(g).split('\n').slice(0, 25).join('\n'))?.[1];
  return lh && nameKey(lh) !== nameKey(laneName) ? `GROUNDER-PLAN.md: Lane "${lh}" is not the lane being launched (${laneName})` : null;
}
/**
 * task-478 (RR-0565): true only when HEAD's copy of a task file is already in a finished status and the staged copy differs from it only in the status line (to a finished word),
 * the updated_date line and the Implementation Notes block (created or changed). Anything it cannot read is false (the full close runs: fail closed); it never throws.
 */
export function pureStatusMove({ headText, stagedText, finished }) {
  try {
    const NB = '<!-- SECTION:NOTES:BEGIN -->';
    const NE = '<!-- SECTION:NOTES:END -->';
    const split = (t) => { const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(String(t ?? '')); return m ? { fm: m[1], body: m[2] } : null; };
    const a = split(headText); const b = split(stagedText);
    if (!a || !b) return false;
    const fmRest = (fm) => { const ls = fm.split('\n'); if (ls.filter((l) => /^status:/.test(l)).length !== 1 || ls.filter((l) => /^updated_date:/.test(l)).length > 1) return null; return ls.filter((l) => !/^(status|updated_date):/.test(l)).join('\n'); };
    const ra = fmRest(a.fm); const rb = fmRest(b.fm);
    if (ra === null || rb === null || ra !== rb) return false;
    for (const t of [headText, stagedText]) if (!finished.has(String(parseFM(t).fm.status ?? '').toUpperCase())) return false;
    const MARK = /^<!-- [A-Z_:]+:(BEGIN|END) -->$/; // a section marker is a whole line; a marker inside a longer line is ordinary text and is compared
    const bodyRest = (body) => {
      const ls = body.split('\n');
      const bi = ls.flatMap((l, i) => (l === NB ? [i] : [])); const ei = ls.flatMap((l, i) => (l === NE ? [i] : []));
      if (bi.length === 0 && ei.length === 0) return body.replace(/^\n+|\n+$/g, '');
      if (bi.length !== 1 || ei.length !== 1 || ei[0] < bi[0]) return null;
      if (ls.slice(bi[0] + 1, ei[0]).some((l) => MARK.test(l))) return null; // a whole-line section marker inside the notes could shadow a section the close reads first-match (the notes come before the Final Summary)
      // the block lies between two sections: the lines before it open as many section markers as they close
      const marks = ls.slice(0, bi[0]).filter((l) => MARK.test(l)); const opens = marks.filter((x) => x.endsWith(':BEGIN -->')).length;
      if (opens * 2 !== marks.length) return null;
      return body.replace(new RegExp(`\\n*(?:^## Implementation Notes\\n+)?^${esc(NB)}$[\\s\\S]*?^${esc(NE)}$\\n*`, 'm'), '\n\n').replace(/^\n+|\n+$/g, '');
    };
    const xa = bodyRest(a.body); const xb = bodyRest(b.body);
    return xa !== null && xb !== null && xa === xb;
  } catch { return false; }
}

const TABLE_PATH = 'scripts/analysis/rule-lists.json';
/** task-509 C3: 'present' (git show-ref --verify exits 0), 'absent' (exit 1 and git for-each-ref lists nothing and warns nothing), else 'error' (a broken or unreadable ref). */
function refState(ref) {
  const sr = git(['show-ref', '--verify', '--quiet', ref]);
  if (sr.status === 0) return 'present';
  if (sr.status !== 1) return 'error';
  const fe = git(['for-each-ref', '--format=%(refname)', ref]);
  return fe.status === 0 && fe.stdout.trim() === '' && fe.stderr.trim() === '' ? 'absent' : 'error';
}
/**
 * task-509 C3 (Spec 137 7.4; the card's gap line (2) of 2026-12-05): a lane commit that stages the rule table (A, M or D) is refused at commit time when the launch Files line of
 * its task does not name the table, because the close reads the table from the range base unless the launch card names it (ownsTable, below): the refusal used to come only at the close.
 * Passes: a commit on the board branch itself; a repo with neither board ref; a commit with no Task: trailer (check-backlog-task refuses that for scripts paths); a task whose board copy
 * is absent or holds no @lane- assignee (no launch to read); a merge whose staged table is the merged branch's own blob (the first MERGE_HEAD line). Fails closed on every failed read.
 */
export function tableLaunchErrors({ message, staged, inMerge }) {
  if (!staged.includes(TABLE_PATH)) return [];
  if (message === null) return [`the commit message file cannot be read, so the Task: trailers of a commit that edits ${TABLE_PATH} cannot be judged (fail closed)`];
  const head = git(['symbolic-ref', '-q', 'HEAD']);
  if (head.status === 0 && head.stdout.trim() === BOARD_REFS[0]) return [];
  const states = BOARD_REFS.map((r) => ({ r, s: refState(r) }));
  const broken = states.find((x) => x.s === 'error');
  if (broken) return [`the board ref ${broken.r} cannot be read (git show-ref and git for-each-ref give no clean answer), so whether the launch Files line of this commit's task names ${TABLE_PATH} cannot be decided (fail closed)`];
  const boardRef = states.find((x) => x.s === 'present')?.r;
  if (!boardRef) return [];
  if (inMerge) {
    const mh = git(['rev-parse', `MERGE_HEAD:${TABLE_PATH}`]); const ix = git(['rev-parse', `:${TABLE_PATH}`]);
    if (mh.status === 0 && ix.status === 0 && mh.stdout.trim() === ix.stdout.trim()) return [];
  }
  const ids = [...new Set([...String(message ?? '').matchAll(/^Task:\s*(task-\d+)\s*$/gim)].map((m) => m[1].toLowerCase()))];
  const errors = [];
  for (const id of ids) {
    const num = id.replace(/^task-0*/, '');
    const ls = git(['ls-tree', '--name-only', boardRef, 'backlog/tasks/']);
    if (ls.status !== 0) { errors.push(`${id}: git ls-tree ${boardRef} backlog/tasks/ failed, so the board copy of the task cannot be read (fail closed)`); continue; }
    const boardFile = ls.stdout.split('\n').find((n) => new RegExp(`^backlog/tasks/task-0*${num}( -.*)?\\.md$`, 'i').test(n));
    if (!boardFile) continue;
    const bx = git(['show', `${boardRef}:${boardFile}`]);
    if (bx.status !== 0) { errors.push(`${id}: git show ${boardRef}:${boardFile} failed, so the board copy of the task cannot be read (fail closed)`); continue; }
    const laneAssign = asList(parseFM(bx.stdout).fm.assignee).map(String).find((a) => /^@lane-/.test(a));
    if (!laneAssign) continue;
    const L = launchCommitOf({ ref: boardRef, laneAssign, file: boardFile });
    if (!L) { errors.push(noLaunchLine(id, boardRef, laneAssign, boardFile)); continue; }
    if (git(['merge-base', '--is-ancestor', L, 'HEAD']).status !== 0) { errors.push(`${id}: the launch commit ${L.slice(0, 9)} is not an ancestor of HEAD: this branch was not cut from the task's launch`); continue; }
    const lx = git(['show', `${L}:${boardFile}`]);
    if (lx.status !== 0) { errors.push(`${id}: git show ${L.slice(0, 9)}:${boardFile} failed, so the card at the launch commit cannot be read (fail closed)`); continue; }
    if (!coveredBy(filesEntries(lx.stdout) ?? [], TABLE_PATH)) errors.push(`${id}: this commit edits ${TABLE_PATH}, but the task's launch Files line (at ${L.slice(0, 9)}) does not name it, so the close would judge the task by the range base's table and refuse it then; a lane's own row applies only when its launch Files line names ${TABLE_PATH}: land the row on the board under its ruling (a board commit, the form of b0338f0d2), then merge that named board commit into the lane (the form of 80ef23f5a)`);
  }
  return errors;
}

function check(msgFile) {
  if (!msgFile) return fail(['usage: check-lane-close.mjs <commit-msg-file>']);
  const top = git(['rev-parse', '--show-toplevel']).stdout.trim() || process.cwd();
  // S3 (task-453, GQ G4 S3 "narrow the skip and fail closed"): a merge is no longer skipped whole; only a move whose staged blob is the merged branch's own is skipped (below)
  const mergeHead = git(['rev-parse', '--git-path', 'MERGE_HEAD']).stdout.trim();
  const inMerge = Boolean(mergeHead && fs.existsSync(path.resolve(mergeHead)));
  if (!fs.existsSync(path.join(top, 'backlog/tasks'))) return 0;
  // H1 (V2.WHOLE round 4): the keys that decide what is checked (base_ref, finished_statuses, protected_paths, exempt) come from the BOARD ref, never from the lane's own table or from a ref the lane's table names
  const boardRef = BOARD_REFS.find((r) => git(['rev-parse', '--verify', '--quiet', `${r}^{commit}`]).status === 0) ?? null;
  let boardTable = null;
  if (boardRef) { const bx = git(['show', `${boardRef}:scripts/analysis/rule-lists.json`]); try { boardTable = bx.status === 0 ? JSON.parse(bx.stdout) : null; } catch { boardTable = null; } }
  const tableFile = path.join(top, 'scripts/analysis/rule-lists.json');
  const tableInHead = git(['cat-file', '-e', 'HEAD:scripts/analysis/rule-lists.json']).status === 0;
  const tableInTree = fs.existsSync(tableFile);
  // S2 (task-453): a repo that never had the table is not held to it only when the board has no table either; a branch that lost the table is judged by the board copy
  if (!tableInTree && !tableInHead && boardRef && git(['cat-file', '-e', `${boardRef}:scripts/analysis/rule-lists.json`]).status !== 0) return 0;
  let table = boardTable; // the table is in neither the tree nor HEAD: the board copy (null with no readable board: a move is refused below, no move passes)
  if (tableInTree || tableInHead) { try { table = readTable(tableFile); } catch (e) { return fail([`cannot read scripts/analysis/rule-lists.json${tableInHead ? ' (it is in HEAD: the close check fails closed; restore it)' : ''}: ${String(e.message).split('\n')[0]}`]); } }
  // a commit that moves no task never needs the board (round 5): the finished statuses default until a move is found, then the board is required
  const finished = new Set((boardTable?.finished_statuses ?? ['BUILT', 'DONE', 'MERGED']).map((s) => String(s).toUpperCase()));
  const staged = git(['diff', '--cached', '--name-only', '--no-renames']).stdout.split('\n').filter(Boolean);
  // S9 (task-453): a task file under backlog/archive/tasks and a numbered subtask file are task files too; docs/backlog/tasks is not (the pattern is anchored)
  const taskFiles = staged.filter((f) => /^backlog\/(archive\/)?tasks\/task-\d+(\.\d+)*( -.*)?\.md$/i.test(f));
  const moves = [];
  for (const f of taskFiles) {
    const now = git(['show', `:${f}`]);
    if (now.status !== 0) continue;
    const { fm } = parseFM(now.stdout);
    const status = String(fm.status ?? '').toUpperCase();
    if (!finished.has(status)) continue;
    // S3: during a merge, the merged branch's own blob of the task file is a close made and checked on that branch; any other blob is checked (a failed read is not equal)
    if (inMerge) { const mh = git(['rev-parse', `MERGE_HEAD:${f}`]); const ix = git(['rev-parse', `:${f}`]); if (mh.status === 0 && ix.status === 0 && mh.stdout.trim() === ix.stdout.trim()) continue; }
    // S9: an archived task is compared with the same file name under backlog/tasks at HEAD (archiving a finished task is no move)
    let was = git(['show', `HEAD:${f}`]);
    if (was.status !== 0 && f.startsWith('backlog/archive/tasks/')) was = git(['show', `HEAD:backlog/tasks/${path.basename(f)}`]);
    const headFm = was.status === 0 ? parseFM(was.stdout).fm : {};
    if (was.status === 0 && String(headFm.status ?? '').toUpperCase() === status) continue;
    // task-478 (RR-0565): a card already finished at HEAD whose staged copy changes only the status (to another finished word), updated_date and the notes is no move; a commit that stages any path outside backlog/, or whose HEAD is not an ancestor of the board ref, keeps the full close (a fix after a review still voids the round)
    if (was.status === 0 && staged.every((p) => p.startsWith('backlog/')) && boardRef && git(['merge-base', '--is-ancestor', 'HEAD', boardRef]).status === 0 && pureStatusMove({ headText: was.stdout, stagedText: now.stdout, finished })) continue;
    moves.push({ f, now: now.stdout, fm, headFm, status, headText: was.status === 0 ? was.stdout : '' });
  }
  // task-509 C3: a lane commit that stages the rule table is refused when its task's launch Files line does not name it (tableLaunchErrors)
  { let message = null; try { message = fs.readFileSync(msgFile, 'utf8'); } catch { message = null; } const te = tableLaunchErrors({ message, staged, inMerge }); if (te.length) return fail(te); }
  // task-470 piece A (RR-0513 A): a commit that moves no task has the form of its staged lane out files checked (never in a merge: those were checked on their own branches); removing this call is the switch off
  if (moves.length === 0) return inMerge ? 0 : recordsFormErrors(boardRef);
  if (!boardTable) return fail([`the board ref ${BOARD_REFS[0]} or its scripts/analysis/rule-lists.json cannot be read: a task close needs the board, because the keys that decide what is checked and the task's launch commit come from it (fail closed)`]);
  const errors = [];
  // self-edit: the check, its table, its helper, the review tool and the hooks may not change in a commit that also closes a task
  const prot = staged.filter((p) => matchesAny(boardTable.protected_paths ?? [], p));
  if (prot.length) errors.push(`this commit changes protected path(s) (${prot.slice(0, 4).join(', ')}) and also moves ${moves.map((m) => path.basename(m.f).slice(0, 12)).join(', ')} to a finished status: land the check or hook change first, close the task in a later commit (self-edit rule, COMPLY.2)`);
  // the diff since the lane branch point, plus what is staged
  let changed = [];
  const full = boardRef;
  let base = null;
  let baseTable = null;
  for (const k of ['base_ref', 'finished_statuses', 'protected_paths', 'exempt']) if (JSON.stringify(table[k] ?? null) !== JSON.stringify(boardTable[k] ?? null)) errors.push(`the ${k} of this branch's table (${JSON.stringify(table[k] ?? null)}) differs from the board's (${JSON.stringify(boardTable[k] ?? null)}): a lane may not change what decides what is checked or what the review need not cover (the check uses the board's)`);
  {
    const mb = git(['merge-base', 'HEAD', full]);
    if (mb.status !== 0) errors.push(`cannot find the lane branch point (git merge-base HEAD ${full} failed): the Files line cannot be checked against the diff (fail closed)`);
    else {
      base = mb.stdout.trim();
      // F10: the rest of the table (lists, rows, every_task) comes from the range base
      const bt = git(['show', `${base}:scripts/analysis/rule-lists.json`]);
      try { baseTable = bt.status === 0 ? JSON.parse(bt.stdout) : null; } catch { baseTable = null; }
      if (!baseTable) errors.push(`scripts/analysis/rule-lists.json cannot be read at the range base ${base.slice(0, 9)}: the table cannot be taken from the board's copy (fail closed)`);
      const rr = git(['diff', '--name-only', '--no-renames', base, 'HEAD']);
      if (rr.status !== 0) errors.push(`git diff --name-only ${base.slice(0, 9)} HEAD failed (status ${rr.status}): the changed paths of the task range cannot be recomputed (fail closed)`);
      changed = [...new Set([...rr.stdout.split('\n').filter(Boolean), ...staged].filter(Boolean))];
    }
  }
  const exempt = boardTable.exempt ?? [];
  const codeStaged = staged.filter((f) => /^(src|scripts|mobile|migrations)\//.test(f));
  const readBase = (p) => { if (!base) return null; const x = git(['show', `${base}:${p}`]); return x.status === 0 ? x.stdout : null; }; // F10: lens templates from the range base
  const lanePaths = git(['ls-files', '--cached', '-z', '--', 'docs/reports/lanes']).stdout.split('\0').filter(Boolean);
  for (const mv of moves) {
    const id = String(mv.fm.id ?? mv.f).toLowerCase().replace(/^task-0*/, 'task-');
    const assignees = asList(mv.fm.assignee).map(String);
    // H9 (round 6): type and lane assignee come from the BOARD copy of the task file (found by task id on the board ref the launch commit is searched on), never from the lane's own copy, whatever the lane did in earlier commits
    const num = /task-0*(\d+)/i.exec(path.basename(mv.f))?.[1];
    if (num && String(mv.fm.id ?? '').toLowerCase().replace(/^task-0*/, '') !== num) { errors.push(`${id}: the front matter id (${mv.fm.id}) is not the file's task number (${num}): the id scopes the lane report, a lane may not rename it`); continue; }
    const boardFile = num ? git(['ls-tree', '--name-only', boardRef, 'backlog/tasks/']).stdout.split('\n').find((n) => new RegExp(`^backlog/tasks/task-0*${num}( -.*)?\\.md$`, 'i').test(n)) : null;
    const bx = boardFile ? git(['show', `${boardRef}:${boardFile}`]) : null;
    const boardFm = bx && bx.status === 0 ? parseFM(bx.stdout).fm : null;
    // H10 (round 7): a close of a task number the board never held is refused, never a fallback to the lane's own copy (a renumbered, unassigned, retyped file would close unreviewed)
    if (!boardFm) { errors.push(`${id}: the board (${boardRef}) holds no copy of this task file (task number ${num ?? '?'}): type and lane assignee are read from the board copy and a close has no fallback to the lane's own copy; a lane may not close a task number the board never held`); continue; }
    const boardLane = boardFm ? asList(boardFm.assignee).map(String).find((a) => /^@lane-/.test(a)) : undefined;
    const boardType = String(boardFm?.type ?? '').toLowerCase();
    const stagedLane = assignees.find((a) => /^@lane-/.test(a));
    if (boardLane && (boardType === 'build' || boardType === 'fix') && (stagedLane !== boardLane || !['build', 'fix'].includes(String(mv.fm.type ?? '').toLowerCase()))) { errors.push(`${id}: the board copy of this task is a ${boardType} task held by ${boardLane}; the closing copy has type ${mv.fm.type} and assignee ${assignees.join(', ') || '(none)'}: a lane build or fix task closes only as that lane's build or fix task (type and lane assignee are read from the board copy, not from the lane's own commits)`); continue; }
    // the lane assignee: the board's, else the staged one, else the one the HEAD copy holds (H8)
    const laneAssign = boardLane ?? stagedLane ?? asList(mv.headFm.assignee).map(String).find((a) => /^@lane-/.test(a));
    const laneName = assignees.map((a) => /^@lane-(.+)$/.exec(a)?.[1]).find(Boolean);
    // F8 + F11: the task as it was taken. L is the board commit that first holds the lane assignee on the task file (the lane cannot choose it); type, assignee and the Files line are read from that copy
    let L = null;
    let baseTask = null;
    if (laneAssign && full) {
      L = launchCommitOf({ ref: full, laneAssign, file: boardFile ?? mv.f });
      if (!L) { errors.push(noLaunchLine(id, full, laneAssign, mv.f)); continue; }
      if (git(['merge-base', '--is-ancestor', L, 'HEAD']).status !== 0) { errors.push(`${id}: the launch commit ${L.slice(0, 9)} is not an ancestor of HEAD: this branch was not cut from the task's launch`); continue; }
      const lx = git(['show', `${L}:${boardFile ?? mv.f}`]);
      baseTask = lx.status === 0 ? lx.stdout : null;
    }
    // task-527 section 3 (RR-0936 item 3, grounder point 5): unless the board is already in HEAD, the close proves the fold with the R9 and R6 code planFold runs (foldProof, fail closed)
    if (L && git(['merge-base', '--is-ancestor', boardRef, 'HEAD']).status !== 0) { const proof = foldProof({ cwd: process.cwd(), head: boardRef, tip: 'HEAD', cardRel: boardFile }); if (proof) errors.push(`${id}: the close proves the fold (task-527, RR-0936 item 3) and it is refused against the board ${boardRef} at ${git(['rev-parse', boardRef]).stdout.trim().slice(0, 9)}: ${proof}; merge the board into the lane, then close again`); }
    const baseFm = baseTask ? parseFM(baseTask).fm : null;
    // task-423 (adjustment 3): the plan evidence on the board at the launch commit (the launch gate refused before the take unless it was there)
    const planBoard = L ? planOnBoard(git(['show', `${L}:docs/reports/reviews/${id}/GROUNDER-PLAN.md`]).stdout, id) : false;
    const type = String(boardFm?.type ?? baseFm?.type ?? mv.fm.type ?? '').toLowerCase();
    const lightAtL = ['build', 'fix'].includes(type) && isLight(baseTask ?? ''); // task-547: the marker of the card at its launch commit L (a lane's own later edit of it is not read)
    if (baseFm && String(baseFm.milestone ?? '') !== String(mv.fm.milestone ?? '')) errors.push(`${id}: the milestone is ${mv.fm.milestone} here but ${baseFm.milestone} at its launch: a lane may not move its task to another milestone (the milestone decides which objectives lists apply)`);
    // H3: the prompt builder and the review tool decide what a recomputed prompt hash proves; they may not differ from the range base unless the task's launch Files line covers them
    if (base && baseTask) for (const p of ['scripts/lib/review-template.js', 'scripts/deepseek-review.js']) if (git(['diff', '--quiet', base, 'HEAD', '--', p]).status === 1 && !coveredBy(filesEntries(baseTask) ?? [], p)) errors.push(`${id}: ${p} differs from the range base but the task's launch Files line does not name it: the recomputed prompt hash would only prove consistency with the lane's own prompt builder`);
    if (baseFm && String(mv.fm.type ?? '').toLowerCase() !== type) errors.push(`${id}: the task type is ${mv.fm.type} here but ${baseFm.type} at its launch: a lane may not retype its task`);
    if (!laneName && codeStaged.length && !(type === 'build' || type === 'fix' || type === 'check')) { errors.push(`${id} is set ${mv.status} by a commit that changes code (${codeStaged.slice(0, 3).join(', ')}) but has no @lane-* assignee: take it through the launch script (no exemption for code, COMPLY.2)`); continue; }
    const laneFiles = laneName ? lanePaths.filter((f) => { const p = f.split('/'); return p.length === 6 && p[4] === laneName; }).map((f) => ({ dir: path.dirname(f), name: path.basename(f), text: git(['show', `:${f}`]).stdout })) : [];
    // the coverage set: what changed between L and HEAD that the Files line covers (the launch Files and the current one together: narrowing hides nothing, widening adds review), minus the exempt paths
    // and the card's own task file (task-483 item 1: coverageOf, the one copy --review-diff prints)
    let expectedPaths = [];
    let optionalPaths = [];
    let rangeEmpty = false;
    let diffOf = () => null;
    let rounds = null;
    if (L) {
      const entries = [...(filesEntries(baseTask ?? '') ?? []), ...(filesEntries(mv.now) ?? [])];
      const cv = coverageOf({ L, end: 'HEAD', entries, exempt, num });
      if (!cv) { errors.push(`${id}: git diff --name-only ${L.slice(0, 9)} HEAD failed: the changed paths cannot be recomputed (fail closed)`); continue; }
      rangeEmpty = cv.covered.length === 0;
      expectedPaths = cv.expected;
      optionalPaths = cv.optional;
      diffOf = cv.diffOf;
      // task-470 piece 3: the same coverage set for a range that ends at an earlier commit c, the covered fix paths after a commit, and the candidate commits (only a commit that changes a covered path can change the covered diff)
      const namesBetween = (a, b) => { const r = git(['diff', '--name-only', '--no-renames', a, b]); return r.status === 0 ? r.stdout.split('\n').filter(Boolean) : null; };
      const fixPaths = (a) => { const x = namesBetween(a, 'HEAD'); return x === null ? null : x.filter((p) => coveredBy(entries, p) && !matchesAny(exempt, p) && !p.startsWith('backlog/')); };
      const rl = expectedPaths.length ? git(['--literal-pathspecs', 'rev-list', '--max-count=31', `${L}..HEAD`, '--', ...expectedPaths]) : { status: 1, stdout: '' };
      const headSha = git(['rev-parse', 'HEAD']).stdout.trim();
      let rangeSet = null;
      rounds = {
        commits: rl.status === 0 ? rl.stdout.split('\n').filter((c) => c && c !== headSha) : [],
        at: (c) => coverageOf({ L, end: c, entries, exempt, num }),
        between: fixPaths,
        // task-540 B: the newest commit after R that touches p, the covered paths a commit changes, the covered test files deleted after R (null: a git read failed)
        newest: (R, p) => { const x = git(['log', '-1', '--format=%H', `${R}..HEAD`, '--', p]); return x.status === 0 && x.stdout.trim() ? x.stdout.trim() : null; },
        pathsOf: (c) => { const x = git(['diff-tree', '--no-commit-id', '--name-only', '-r', '--no-renames', c]); return x.status === 0 ? x.stdout.split('\n').filter(Boolean).filter((p) => coveredBy(entries, p) && !matchesAny(exempt, p) && !p.startsWith('backlog/')) : null; },
        deleted: (R) => { const x = git(['diff', '--name-only', '--diff-filter=D', '--no-renames', R, 'HEAD']); return x.status === 0 ? x.stdout.split('\n').filter(Boolean).filter((p) => TEST_ROOT.test(p) && coveredBy(entries, p) && !matchesAny(exempt, p)) : null; },
        inRange: (R, x) => { if (!rangeSet) { const r = git(['rev-list', `${R}..HEAD`]); rangeSet = r.status === 0 ? { R, set: new Set(r.stdout.split('\n').filter(Boolean)) } : { R, set: new Set() }; } return rangeSet.R === R && rangeSet.set.has(x); },
      };
      // F4 + F12: a lane build or fix close holds records only: the lane's own report directory, the review context directory of the task, the task files and the decision record
      if (['build', 'fix'].includes(type)) {
        const rec = (p) => p.startsWith(`docs/reports/lanes/`) && p.split('/')[4] === laneName || p.startsWith(`docs/reports/reviews/${id}/`) || /^backlog\/tasks\/task-\d+/.test(p) || p.startsWith('backlog/decisions/');
        const late = staged.filter((p) => !rec(p));
        if (late.length) errors.push(`the closing commit of ${id} stages ${late.length} path(s) outside the reviewed task range: ${late.slice(0, 6).join(', ')}${late.length > 6 ? ', ...' : ''} (the closing commit of a lane build or fix task holds records only: its lane report directory, the task file, the decision record; commit the work first so the review covers it)`);
      }
    }
    // F10: the table the task is judged by is the range base's; a task whose own Files line names the table is the one exception: it is judged by its branch table (so its own edit applies) with every field that decides what is reviewed (exempt, base_ref, finished_statuses, protected_paths, every_task, output_off) still the range base's
    const ownsTable = coveredBy(filesEntries(baseTask ?? mv.now), 'scripts/analysis/rule-lists.json');
    const pin = { exempt: boardTable.exempt, base_ref: boardTable.base_ref, finished_statuses: boardTable.finished_statuses, protected_paths: boardTable.protected_paths, light: boardTable.light }; // task-547: light from the board, so a lane cannot widen its own list (not in the equality list above)
    const judge = !baseTable ? { ...table, ...pin } : ownsTable ? { ...table, ...pin, every_task: baseTable.every_task, output_off: baseTable.output_off } : { ...baseTable, ...pin };
    // fields read from the lane's own copy, each pinned (round 6): the Files line the rule lists resolve from is the UNION of the launch copy and the staged one (narrowing it cannot drop a list), and the assignees the grounder must differ from are the staged, HEAD and board ones together
    const unionFiles = [...new Set([...(filesEntries(baseTask ?? '') ?? []), ...(filesEntries(mv.now) ?? [])])];
    const resolveText = unionFiles.length ? mv.now.replace(/Files:[ \t]*.*$/m, `Files: ${unionFiles.join(', ')}`) : mv.now;
    const allAssignees = [...new Set([...assignees, ...asList(mv.headFm.assignee).map(String), ...(boardFm ? asList(boardFm.assignee).map(String) : [])])];
    // task-375 A5: every committed context file of the task (docs/reports/reviews/<id>/context-rN.md), the INDEX first, then HEAD (the order readRepo uses), never the range base
    const ctxDir = `docs/reports/reviews/${id}/`;
    const contexts = [...new Set([...git(['ls-files', '--cached', '--', ctxDir]).stdout.split('\n'), ...git(['ls-tree', '-r', '--name-only', 'HEAD', '--', ctxDir]).stdout.split('\n')].filter((q) => new RegExp(`^${esc(ctxDir)}context-r\\d+\\.md$`).test(q)))].sort().map((q) => ({ name: q, text: readRepo(q) })).filter((x) => x.text !== null);
    errors.push(...closeErrors({ id, contexts, planOnBoard: planBoard, light: lightAtL, taskText: resolveText, fm: mv.fm, assignees: allAssignees, headAssignees: asList(mv.headFm.assignee).map(String), type, table: judge, root: top, letter: milestoneLetter(top, baseFm?.milestone ?? mv.fm.milestone), laneFiles, changed, expectedPaths, optionalPaths, rangeEmpty, diffOf, rounds, round2: ROUND2, readRepo, readBase, facts: gitFacts(L), headTaskText: mv.headText, reviewForm: (() => { if (!L) return 'lens'; const P = 'scripts/hooks/check-lane-close.mjs'; const ls = git(['ls-tree', L, '--', P]); return reviewFormAt(ls, ls.status === 0 && ls.stdout.trim() ? git(['show', `${L}:${P}`]) : null); })(), validationRequired: (() => { if (!L) return true; const P = 'scripts/hooks/check-lane-close.mjs'; const ls = git(['ls-tree', L, '--', P]); return validationRequiredFor(ls, ls.status === 0 && ls.stdout.trim() ? git(['show', `${L}:${P}`]) : null); })() }));
    // task-547 (Spec 137 7.1): a card marked Path: light at L: the one light path check on the range base against the index (the board's light key, the words guard), and STATION.pass of the right form and place
    if (lightAtL) {
      const ns = base ? git(['diff', '--cached', '--name-status', '--no-renames', base]) : null;
      const facts = gitFacts(L);
      const station = laneFiles.find((f) => f.name === 'STATION.pass' && laneFiles.some((x) => x.dir === f.dir && x.name === 'TASK' && x.text.trim().toLowerCase() === id))?.text;
      errors.push(...lightCloseErrors({ id, changes: ns && ns.status === 0 ? parseNameStatus(ns.stdout) : null, light: judge.light, read: { before: readBase, after: readRepo }, station, L, inRange: (_, x) => { try { return facts.inRange(x); } catch { return false; } }, between: rounds ? rounds.between : null }));
    }
  }
  // H10: a branch whose tree lacks a board task file that is a lane build or fix task whose lane directory the branch carries has deleted or renumbered the real task: refused for any close
  const idxNums = new Set(git(['ls-files', '--cached', '--', 'backlog/tasks']).stdout.split('\n').map((p) => /backlog\/tasks\/task-0*(\d+)/i.exec(p)?.[1]).filter(Boolean));
  for (const lane of new Set(lanePaths.map((f) => f.split('/')).filter((p) => p.length === 6).map((p) => p[4]))) {
    const hits = git(['grep', '-l', '--fixed-strings', '-e', `@lane-${lane}`, boardRef, '--', 'backlog/tasks/']).stdout.split('\n').filter(Boolean).map((l) => l.slice(boardRef.length + 1));
    for (const bf of hits) {
      const bm = git(['show', `${boardRef}:${bf}`]);
      const fm = bm.status === 0 ? parseFM(bm.stdout).fm : {};
      const n = /task-0*(\d+)/i.exec(path.basename(bf))?.[1];
      if (['build', 'fix'].includes(String(fm.type ?? '').toLowerCase()) && asList(fm.assignee).map(String).includes(`@lane-${lane}`) && n && !idxNums.has(n)) errors.push(`this branch carries the lane directory of ${lane} but its tree has no task-${n} file: the board holds that task as a lane ${String(fm.type).toLowerCase()} task (${bf}); a branch that deletes or renumbers its task file cannot close anything`);
    }
  }
  return errors.length ? fail(errors) : 0;
}
/**
 * task-470 piece A (RR-0513 A, MORNING-DECISIONS.md:2664): at a records commit the staged (added or modified) out-*.txt directly in a lane report dir get the close's own REVIEW header check
 * (reviewErrors): with a committed in-<same name> the prompt hash is recomputed from the template (at the board merge-base, else HEAD), that input and the task's committed contexts; an unsplit lens output
 * (no input) gets the form check only (its file_sha256 needs the launch commit: a close-time check). Every file is read from the index, then HEAD. Fails closed when a file it needs cannot be read.
 */
function recordsFormErrors(boardRef) {
  const st = git(['diff', '--cached', '--name-only', '--diff-filter=AM', '--no-renames']);
  if (st.status !== 0) return fail([`git diff --cached failed (status ${st.status}): the staged review files cannot be listed, so their REVIEW header form cannot be checked (fail closed)`]);
  const outs = st.stdout.split('\n').filter(Boolean).filter((f) => { const p = f.split('/'); return p.length === 6 && f.startsWith('docs/reports/lanes/') && /^out-.+\.txt$/.test(p[5]); });
  if (outs.length === 0) return 0;
  const readIdx = (p) => { for (const ref of [`:${p}`, `HEAD:${p}`]) { const x = git(['show', ref]); if (x.status === 0) return x.stdout; } return null; };
  const mb = boardRef ? git(['merge-base', 'HEAD', boardRef]) : null;
  const tplRef = mb && mb.status === 0 && mb.stdout.trim() ? mb.stdout.trim() : 'HEAD';
  const readTpl = (p) => { const x = git(['show', `${tplRef}:${p}`]); return x.status === 0 ? x.stdout : null; };
  const errors = [];
  for (const dir of [...new Set(outs.map((f) => path.posix.dirname(f)))]) {
    const tt = readIdx(`${dir}/TASK`);
    if (tt === null) { errors.push(`${dir}/TASK cannot be read (index or HEAD): the out files staged in ${dir}/ cannot be tied to a task, so their prompt hash cannot be recomputed (fail closed: commit the file TASK with them)`); continue; }
    const id = tt.trim().toLowerCase();
    if (!/^task-\d+$/.test(id)) { errors.push(`${dir}/TASK does not hold one task id (task-N): the out files staged in ${dir}/ cannot be tied to a task (fail closed)`); continue; }
    const ctxDir = `docs/reports/reviews/${id}/`;
    const ls = git(['ls-files', '--cached', '--', ctxDir]);
    const lt = git(['ls-tree', '-r', '--name-only', 'HEAD', '--', ctxDir]);
    const names = [...new Set([...(ls.status === 0 ? ls.stdout.split('\n') : []), ...(lt.status === 0 ? lt.stdout.split('\n') : [])].filter((q) => new RegExp(`^${esc(ctxDir)}context-r\\d+\\.md$`).test(q)))].sort();
    const contexts = names.map((q) => ({ name: q, text: readIdx(q) })).filter((x) => x.text !== null);
    const values = [...new Set([...lensContexts(contexts, true).values, ...lensContexts(contexts, false).values])];
    if (values.length === 0) { errors.push(`${id}: no committed review context file ${ctxDir}context-rN.md (index or HEAD) holds the context the review tool used, so the prompt hash of the out files staged in ${dir}/ cannot be recomputed (fail closed: commit the round's context with them)`); continue; }
    for (const f of outs.filter((x) => path.posix.dirname(x) === dir)) {
      const name = path.posix.basename(f);
      const seat = /^out-(compliance|engineering)-/.exec(name)?.[1];
      const template = `lens-${seat ?? name.replace(/^out-/, '').replace(/(-r\d+)?(-p\d+)?\.txt$/, '')}.md`;
      const input = readIdx(`${dir}/in-${name}`);
      errors.push(...reviewErrors(name, readIdx(f) ?? '', template, input, input === null ? {} : { templateText: readTpl(`.claude/review-templates/${template}`), contexts: values }).map((y) => `${id}: ${y}`));
    }
  }
  return errors.length ? fail(errors) : 0;
}
/**
 * CLI: node scripts/hooks/check-lane-close.mjs --outcomes <lane dir>: prints "checked N ids", then one line per refusal; exit 1 on any refusal (reads the directory on disk and the git facts of the current repo).
 * task-498 C3: --outcomes <plan folder> --task task-N --lane <name>: a folder holding GROUNDER-PLAN.md is checked in mode plan at triage time (grounderErrors, the gate's Lane header test, outcomeErrors
 * with the fold quote not yet looked up); the plan facts and the card are read at HEAD, and an unread card is a refusal line (fail closed).
 */
export function outcomesCli(dir, opt = {}) {
  if (!dir) { process.stderr.write('usage: check-lane-close.mjs --outcomes <lane dir> | --outcomes <plan folder> --task task-N --lane <name>\n'); return 1; }
  const abs = path.resolve(dir);
  if (!fs.existsSync(abs) || !fs.statSync(abs).isDirectory()) { process.stdout.write(`no lane directory ${dir}: cannot check outcomes (usage: --outcomes docs/reports/lanes/<date>/<lane>)\n`); return 1; }
  const top = git(['rev-parse', '--show-toplevel']).stdout.trim() || process.cwd();
  const rd = (n) => { try { return fs.readFileSync(path.join(abs, n), 'utf8'); } catch { return null; } };
  if (rd('GROUNDER-PLAN.md') !== null) return planOutcomesCli({ abs, dir, top, rd, ...opt });
  const g = rd(latestRecord(fs.readdirSync(abs), 'GROUNDER')); // task-528 B
  if (g === null) { process.stdout.write(`no GROUNDER.md in ${dir}\n`); return 1; }
  const lensFiles = fs.readdirSync(abs).filter(isLensOutput).sort().map((name) => ({ name, text: fs.readFileSync(path.join(abs, name), 'utf8') }));
  const verdicts = parseVerdicts(g);
  const rel = path.relative(top, abs).split(path.sep).join('/');
  // the launch commit L: the first board commit that holds this lane's assignee on the task file named by the lane's TASK file
  let L = null;
  const num = /task-0*(\d+)/i.exec(rd('TASK') ?? '')?.[1];
  const boardRef = BOARD_REFS.find((r) => git(['rev-parse', '--verify', '--quiet', `${r}^{commit}`]).status === 0);
  if (num && boardRef) {
    const bf = git(['ls-tree', '--name-only', boardRef, 'backlog/tasks/']).stdout.split('\n').find((n) => new RegExp(`^backlog/tasks/task-0*${num}( -.*)?\\.md$`, 'i').test(n));
    if (bf) L = launchCommitOf({ ref: boardRef, laneAssign: `@lane-${path.basename(abs)}`, file: bf });
  }
  // task-540 G: under the single form (the form at L) the file is checked by singleErrors and its review ids carry the outcomes
  if (L) {
    const P = 'scripts/hooks/check-lane-close.mjs';
    const ls = git(['ls-tree', L, '--', P]);
    if (reviewFormAt(ls, ls.status === 0 && ls.stdout.trim() ? git(['show', `${L}:${P}`]) : null) === 'single') {
      const se = singleErrors({ g, label: 'GROUNDER.md', laneName: path.basename(abs), assignees: [], id: num ? `task-${num}` : 'the task', readRepo, formAtL: 'single' });
      const r1 = outcomeErrors({ selfTask: num ? `task-${num}` : null, verdicts: se.verdicts, triageText: rd('TRIAGE.md') ?? '', lensKinds: new Map(), facts: gitFacts(L), mode: 'close' });
      const all1 = [...r1.errors, ...se.errors];
      process.stdout.write(`checked ${r1.ids} ids (single form)\n${all1.map((e) => `${e}\n`).join('')}`);
      return all1.length ? 1 : 0;
    }
  }
  const seats = seatLines(g, (p) => { try { return fs.readFileSync(path.join(top, p), 'utf8'); } catch { return null; } });
  const defaultPiles = findingsIn(lensFiles).filter((f) => !verdicts.has(f.id) && defaultPileOf(f.line)).map((f) => ({ id: f.id, sev: lensKindOf(f.line).sev })); // task-540 D: printed with the line owed
  const r = outcomeErrors({ defaultPiles, selfTask: num ? `task-${num}` : null, verdicts, triageText: rd('TRIAGE.md') ?? '', lensKinds: new Map(findingsIn(lensFiles).map((f) => [f.id, lensKindOf(f.line)])), facts: gitFacts(L), mode: 'close', seats, seatRoot: `${rel}/` });
  // task-483 item 2 (RR-0680): the close's own grounder check (grounderErrors) with the close's composition: the lens findings and the seat findings under this lane directory; the lane is
  // the directory name, the assignees come from the HEAD copy of the task file named by TASK, the cited files are read by readRepo (index, then HEAD). One function, so no copy of a rule.
  // task-483 round 1 #1 (RR-0672 fail closed): the HEAD copy, else the index copy; when neither reads, a refusal line names the unread assignee list (never an empty list that passes)
  const ownOf = (args) => (num ? git(args).stdout.split('\n').find((n) => isOwnTaskFile(num, n)) : undefined);
  const headTask = ownOf(['ls-tree', '--name-only', 'HEAD', 'backlog/tasks/']);
  const hx = headTask ? git(['show', `HEAD:${headTask}`]) : null;
  const idxTask = hx && hx.status === 0 ? undefined : ownOf(['ls-files', '--', 'backlog/tasks/']);
  const ix = idxTask ? git(['show', `:${idxTask}`]) : null;
  const cardText = hx && hx.status === 0 ? hx.stdout : ix && ix.status === 0 ? ix.stdout : null;
  const assignees = cardText !== null ? asList(parseFM(cardText).fm.assignee).map(String) : [];
  const unreadCard = num && cardText === null ? [`task-${num}: the card's assignee list cannot be read (HEAD and index), so the grounder-is-not-an-assignee test cannot run (fail closed)`] : [];
  const ge = grounderErrors({ g, label: 'GROUNDER.md', lensFiles, findings: [...findingsIn(lensFiles), ...seatFindings(seats, `${rel}/`)], laneName: path.basename(abs), assignees, id: num ? `task-${num}` : 'the task', readRepo });
  // a lens finding whose verdict line does not parse is a refusal here as it is at the close ("no complete verdict line"), never a silent skip
  const unruled = findingsIn(lensFiles).filter((f) => !verdicts.has(f.id) && !defaultPileOf(f.line)).map((f) => `${f.id}: no complete verdict line in GROUNDER.md (form: ${VERDICT_FORM}); the close refuses it too`);
  const all = [...r.errors, ...ge.errors, ...unruled, ...unreadCard];
  process.stdout.write(`checked ${r.ids} ids\n${all.map((e) => `${e}\n`).join('')}`);
  return all.length ? 1 : 0;
}
/** task-498 C3: --outcomes on a plan folder (see outcomesCli). */
function planOutcomesCli({ abs, dir, top, rd, task, lane }) {
  const num = /^task-0*(\d+)$/i.exec(String(task ?? ''))?.[1];
  if (!num || !lane) { process.stdout.write(`${dir} holds GROUNDER-PLAN.md, a plan folder: it needs --task task-N and --lane <name> (usage: --outcomes <plan folder> --task task-N --lane <name>)\n`); return 1; }
  const id = `task-${num}`;
  const g = rd(latestRecord(fs.readdirSync(abs), 'GROUNDER-PLAN')); // task-528 B
  const rel = path.relative(top, abs).split(path.sep).join('/');
  const lensFiles = fs.readdirSync(abs).filter((n) => isLensOutput(n) && n.startsWith('plan-')).sort().map((name) => ({ name, text: fs.readFileSync(path.join(abs, name), 'utf8') }));
  const showHead = (p) => { const x = git(['show', `HEAD:${p}`]); return x.status === 0 ? x.stdout : null; };
  const headTasks = git(['ls-tree', '--name-only', 'HEAD', 'backlog/tasks/']).stdout.split('\n').filter(Boolean);
  const own = headTasks.find((n) => isOwnTaskFile(num, n));
  const cardText = own ? showHead(own) : null;
  const unreadCard = cardText === null ? [`${id}: the card cannot be read at HEAD, so its assignee list and text cannot be checked (fail closed)`] : [];
  const assignees = cardText !== null ? asList(parseFM(cardText).fm.assignee).map(String) : [];
  // the plan facts at HEAD, as plan-prep post reads them (rule-lists.mjs planFacts)
  const facts = {
    taskText: () => cardText ?? '',
    taskOf: (tid) => { const n = /\d+/.exec(tid)?.[0]; const f = headTasks.find((x) => new RegExp(`^backlog/tasks/task-0*${n}( -.*)?\\.md$`, 'i').test(x)); if (!f) return { exists: false, status: '', text: '' }; const x = showHead(f) ?? ''; return { exists: true, status: String(parseFM(x).fm.status ?? ''), text: x }; },
    decisionExists: (ref) => git(['ls-tree', '--name-only', 'HEAD', 'backlog/decisions/']).stdout.split('\n').some((x) => path.posix.basename(x).toLowerCase().startsWith(`${ref.toLowerCase()} -`) || path.posix.basename(x).includes(ref)),
  };
  const seats = seatLines(g, (p) => { try { return fs.readFileSync(path.join(top, p), 'utf8'); } catch { return null; } });
  const found = findingsIn(lensFiles);
  const r = outcomeErrors({ verdicts: parseVerdicts(g), triageText: rd('TRIAGE-PLAN.md') ?? '', lensKinds: new Map(found.map((f) => [f.id, lensKindOf(f.line)])), facts, mode: 'plan', seats, seatRoot: `${rel}/`, selfTask: id, foldPending: true });
  const ge = grounderErrors({ g, label: 'GROUNDER-PLAN.md', lensFiles, findings: [...found, ...seatFindings(seats, `${rel}/`)], laneName: lane, assignees, id, readRepo });
  const le = planLaneError(g, lane);
  const verdicts = parseVerdicts(g);
  const unruled = found.filter((f) => !verdicts.has(f.id)).map((f) => `${f.id}: no complete verdict line in GROUNDER-PLAN.md (form: ${VERDICT_FORM}); the gate refuses it too`);
  const all = [...r.errors, ...ge.errors, ...(le ? [le] : []), ...unruled, ...unreadCard];
  process.stdout.write(`checked ${r.ids} ids\n${all.map((e) => `${e}\n`).join('')}`);
  return all.length ? 1 : 0;
}
/**
 * task-483 item 1 (RR-0680; plan fold F4): CLI `node scripts/hooks/check-lane-close.mjs --review-diff <task-N>` prints to stdout the review diff of the task range, the material the close
 * demands in its chunks, and writes nothing. Its own arm before the close: L from the board ref (launchCommitOf) for the lane assignee of the board copy (else the index copy, else HEAD's, the
 * close's order), the launch Files line from the launch copy and the current one from the lane's own HEAD copy of the task file (else the index copy; refused when neither reads), the exempt list from the board table, coverageOf for the set.
 * Refuses (exit 1, the close's own wording) when the board, the task, L or a covered change is missing.
 */
export function reviewDiffCli(taskArg) {
  const num = /^task-0*(\d+)$/i.exec(String(taskArg ?? ''))?.[1];
  if (!num) return fail(['usage: check-lane-close.mjs --review-diff <task-N> > <diff file>']);
  const id = `task-${num}`;
  const boardRef = BOARD_REFS.find((r) => git(['rev-parse', '--verify', '--quiet', `${r}^{commit}`]).status === 0) ?? null;
  const bt = boardRef ? git(['show', `${boardRef}:scripts/analysis/rule-lists.json`]) : null;
  let boardTable = null;
  try { boardTable = bt && bt.status === 0 ? JSON.parse(bt.stdout) : null; } catch { boardTable = null; }
  if (!boardTable) return fail([`the board ref ${BOARD_REFS[0]} or its scripts/analysis/rule-lists.json cannot be read: the review diff needs the board, because the exempt paths and the task's launch commit come from it (fail closed)`]);
  const taskRe = new RegExp(`^backlog/tasks/task-0*${num}( -.*)?\\.md$`, 'i');
  const boardFile = git(['ls-tree', '--name-only', boardRef, 'backlog/tasks/']).stdout.split('\n').find((n) => taskRe.test(n));
  const bx = boardFile ? git(['show', `${boardRef}:${boardFile}`]) : null;
  if (!bx || bx.status !== 0) return fail([`${id}: the board (${boardRef}) holds no copy of this task file (task number ${num}): the lane assignee and the launch commit are read from the board copy`]);
  const headFile = git(['ls-tree', '--name-only', 'HEAD', 'backlog/tasks/']).stdout.split('\n').find((n) => taskRe.test(n)) ?? boardFile;
  const hx = git(['show', `HEAD:${headFile}`]);
  const ix = git(['show', `:${headFile}`]);
  // task-483 round 1 #3 (RR-0672 fail closed): the current Files line from the HEAD copy, else the index copy; the launch line alone never stands in for it (the close counts both)
  const headText = hx.status === 0 ? hx.stdout : ix.status === 0 ? ix.stdout : null;
  if (headText === null) return fail([`${id}: the task file ${headFile} cannot be read at HEAD or in the index: the current Files line is unknown, so the review diff would be narrower than the set the close counts (fail closed)`]);
  const laneOf = (text) => asList(parseFM(text).fm.assignee).map(String).find((a) => /^@lane-/.test(a));
  const laneAssign = laneOf(bx.stdout) ?? (ix.status === 0 ? laneOf(ix.stdout) : undefined) ?? (headText ? laneOf(headText) : undefined);
  if (!laneAssign) return fail([`${id}: no @lane-* assignee on the board, index or HEAD copy of the task file: the launch commit cannot be searched (take the task through the launch script)`]);
  const L = launchCommitOf({ ref: boardRef, laneAssign, file: boardFile });
  if (!L) return fail([noLaunchLine(id, boardRef, laneAssign, headFile)]);
  if (git(['merge-base', '--is-ancestor', L, 'HEAD']).status !== 0) return fail([`${id}: the launch commit ${L.slice(0, 9)} is not an ancestor of HEAD: this branch was not cut from the task's launch`]);
  const lx = git(['show', `${L}:${boardFile}`]);
  const entries = [...(filesEntries(lx.status === 0 ? lx.stdout : '') ?? []), ...(filesEntries(headText) ?? [])];
  const cv = coverageOf({ L, end: 'HEAD', entries, exempt: boardTable.exempt ?? [], num });
  if (!cv) return fail([`${id}: git diff --name-only ${L.slice(0, 9)} HEAD failed: the changed paths cannot be recomputed (fail closed)`]);
  if (cv.expected.length === 0) return fail([emptyRangeLine(id)]);
  // task-538 T3 (RR-1060 "The new rule that a database rehearsal comes before the output review"; PLAN-538-v2 section 4): a covered migration needs a test-stack rehearsal of its sha256
  const migs = []; for (const p of cv.expected.filter((x) => MIGRATION_RE.test(x))) { const b = git(['cat-file', 'blob', `HEAD:${p}`]); if (b.status === 0) { migs.push({ path: p, sha256: sha(b.stdout) }); continue; } const t = git(['ls-tree', '--name-only', 'HEAD', '--', p]); if (t.status === 0 && t.stdout.trim() === '') continue; /* round 1 p1#1: gone at HEAD = a deleted migration, nothing to rehearse; any other failed read refuses (fail closed) */ return fail([`${id}: the range adds or changes ${p}, which HEAD ${t.status === 0 ? 'still lists' : 'may still list (git ls-tree failed)'}, but its HEAD blob cannot be read (git cat-file exit ${b.status}): its sha256 is unknown, so the rehearsal cannot be proven (fail closed)${b.stderr.trim() ? `; git: ${b.stderr.trim().split('\n')[0]}` : ''}`]); }
  if (migs.length) { const passes = readRehearsalPasses(); if (passes.error) return fail([`${id}: the range adds or changes ${migs.map((m) => m.path).join(', ')} and ${passes.error}: the rehearsal cannot be proven (fail closed)`]); const me = migrationRehearsalErrors({ migrations: migs, passes: passes.list }); if (me.length) return fail(me.map((x) => `${id}: ${x}`)); }
  const out = cv.diffOf(cv.expected);
  if (out === null) return fail([`${id}: git diff ${L.slice(0, 9)} HEAD failed for the covered paths: the review diff cannot be printed (fail closed)`]);
  process.stdout.write(out);
  return 0;
}
/**
 * task-528 A (PLAN-528-v3 section 3.2): the cite moves the launch gate accepts from the tool's record. The highest REFRESH-PLAN-<n>.md of `files` is read only when its Grounder file line names
 * `gName` with the sha256 of `gText`, its Ground commit is the commit that added that file (read by `gitRun` at HEAD), and its last Plan line is `line`; otherwise null, and the stale cites refuse
 * as before. Each Moved line is accepted only when it names the verdict's own file, line and quote and the gate re-proves it by its own git reads (rule-lists.mjs proveMove, the one rule):
 * whoever wrote a record, it can only re-point a line the diff itself maps. Returns Map id -> { file, from, to }. The close, save-report and --outcomes pass no moves.
 */
export function refreshMoves(files, gName, gText, line, gitRun) {
  if (!gitRun || typeof gText !== 'string') return null;
  const rn = latestRefresh(files.map((f) => f.name));
  if (!rn) return null;
  const rec = parseRefresh(files.find((f) => f.name === rn)?.text);
  if (!rec || rec.gName !== gName || rec.gSha !== crypto.createHash('sha256').update(gText).digest('hex').slice(0, 12) || rec.plan !== line) return null;
  const id = /^Plan: (\S+) /.exec(line)?.[1];
  const ground = id ? groundCommitOf(gitRun, `docs/reports/reviews/${id}/${gName}`) : null;
  if (!ground || ground !== rec.ground) return null;
  const verdicts = parseVerdicts(gText);
  const readHead = (p) => { const x = gitRun('show', `HEAD:${p}`); return x.status === 0 ? x.stdout : null; };
  const moved = new Map();
  for (const m of rec.moves) {
    const v = verdicts.get(m.id);
    if (!v || v.file !== m.file || v.line !== m.from || quoteSha(v.quote) !== m.qsha) continue;
    const p = proveMove({ file: v.file, from: v.line, quote: v.quote, ground, gitRun, readRepo: readHead });
    if (!p.kept && p.to === m.to) moved.set(m.id, { file: m.file, from: m.from, to: m.to });
  }
  return moved;
}
/** task-538 T6 (PLAN-538-v2 section 3): the last "Plan: <id> sha256:<12 hex>" line of a grounder plan file, as a match ([1] id, [2] hash), or undefined. PURE. */
export function lastPlanLine(text) {
  return [...String(text ?? '').matchAll(/^\s*Plan:\s*(\S+)\s+sha256:([0-9a-f]{12})\s*$/gm)].pop();
}
/**
 * task-538 T6 (RR-1060 "Editing the lane guard to refuse notes on reviewed cards"; PLAN-538-v2 section 3): the plan predicate the LOCAL lane guard (rule N1) imports. A card is bound
 * when its file on disk in root is LATER or WAITS and the latest GROUNDER-PLAN file (latestRecord, the gate's successor rule) of docs/reports/reviews/<id>/ at root HEAD ends with
 * "Plan: <id> sha256:<planHash of the card on disk>". Bound means only that; the gate's other checks are not run. It never throws: a git or read failure gives bound false with error.
 * @param {{root: string, taskId: string}} i  taskId as 538, task-538 or TASK-538
 * @returns {{bound: boolean, file?: string, line?: string, status?: string, error?: string}}
 */
export function planBoundAt({ root, taskId }) {
  try {
    const num = /^(?:task-)?0*(\d+)$/i.exec(String(taskId ?? '').trim())?.[1];
    if (!num) return { bound: false, error: `not a task id: ${taskId}` };
    const id = `task-${num}`;
    const t = readItems(root).find((x) => x.id === id);
    if (!t) return { bound: false };
    const status = String(t.fm.status ?? '').toUpperCase();
    if (status !== 'LATER' && status !== 'WAITS') return { bound: false, status };
    const text = fs.readFileSync(t.file, 'utf8');
    const g = (...a) => spawnSync('git', ['-c', 'core.quotepath=false', ...a], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26, env: gitFreeEnv() });
    const ev = `docs/reports/reviews/${id}`;
    const ls = g('ls-tree', '--name-only', 'HEAD', `${ev}/`);
    if (ls.status !== 0) return { bound: false, status, error: `git ls-tree HEAD ${ev}/ failed in ${root}: ${String(ls.stderr || ls.error || '').trim().split('\n')[0]}` };
    const names = ls.stdout.split('\n').filter(Boolean).map((x) => path.posix.basename(x));
    const file = latestRecord(names, 'GROUNDER-PLAN');
    if (!file || !names.includes(file)) return { bound: false, status }; // latestRecord names the base file even when the folder holds none
    const shown = g('show', `HEAD:${ev}/${file}`);
    if (shown.status !== 0) return { bound: false, status, file, error: `git show HEAD:${ev}/${file} failed in ${root}` };
    const line = `Plan: ${id} sha256:${planHash(text)}`;
    const pl = lastPlanLine(shown.stdout);
    return { bound: !!pl && `Plan: ${pl[1]} sha256:${pl[2]}` === line, file, line, status };
  } catch (e) {
    return { bound: false, error: String((e && e.message) || e).split('\n')[0] };
  }
}
/** task-538 T3: a migration path of the repo (migrations/<file>.sql). */
const MIGRATION_RE = /^migrations\/[^/]+\.sql$/;
/** task-538 T3: the test-stack rehearsal target, the repo's own rule (scripts/analysis/lot-map-data-check.mjs:11: host 127.0.0.1 or localhost, port 55322). */
const REHEARSAL_TARGET = /^(127\.0\.0\.1|localhost):55322(\/|$)/;
/**
 * task-538 T3 (PLAN-538-v2 section 4): the rehearsal rule. PURE. Each migration { path, sha256 } needs one pass whose target line is the test stack and that names its file with that
 * sha256, in the singular form (migration=<f> sha256=<h>, as MB42-342) or the plural form (migrations=<f> sha256=<h> (...); <f> sha256=<h> ...; as MB119-GO2). A free-text pass with no
 * migration line never counts (as MB118-RECAP). Returns one line per migration with no such pass.
 * @param {{migrations: {path: string, sha256: string}[], passes: {name: string, text: string}[]}} i
 * @returns {string[]}
 */
export function migrationRehearsalErrors({ migrations, passes }) {
  const entries = [];
  for (const p of passes ?? []) {
    const text = String(p.text ?? '');
    const target = /^target=(\S+)\s*$/m.exec(text)?.[1] ?? '';
    if (!REHEARSAL_TARGET.test(target)) continue;
    for (const line of text.split('\n')) {
      const one = /^migration=(\S+) sha256=([0-9a-f]{64})\b/.exec(line);
      if (one) entries.push({ file: one[1], sha256: one[2] });
      const many = /^migrations=(.*)$/.exec(line);
      if (many) for (const part of many[1].split(';')) { const m = /^\s*(\S+) sha256=([0-9a-f]{64})\b/.exec(part); if (m) entries.push({ file: m[1], sha256: m[2] }); }
    }
  }
  return (migrations ?? []).filter((m) => !entries.some((e) => e.file === path.posix.basename(m.path) && e.sha256 === m.sha256))
    .map((m) => `the range adds or changes ${m.path} (sha256 ${m.sha256.slice(0, 12)}) and no test-stack REHEARSAL.pass under ~/Buildo-scratch/dbjobs names it with that sha256: run the database rehearsal of this migration on the test stack first, then make the review diff (RR-1060: a database rehearsal comes before the output review)`);
}
/** task-538 T3: every ~/Buildo-scratch/dbjobs/<job>/REHEARSAL.pass, read at call time; { error } when the folder cannot be read (the caller fails closed). DISK. */
function readRehearsalPasses() {
  const dir = path.join(process.env.HOME || '', 'Buildo-scratch/dbjobs');
  let jobs;
  try { jobs = fs.readdirSync(dir); } catch (e) { return { error: `~/Buildo-scratch/dbjobs cannot be read (${String((e && e.code) || (e && e.message) || e)})` }; }
  const list = [];
  for (const j of jobs) { try { list.push({ name: j, text: fs.readFileSync(path.join(dir, j, 'REHEARSAL.pass'), 'utf8') }); } catch { /* a job with no pass file */ } }
  return { list };
}
const argAfter =(k) => { const i = process.argv.indexOf(k, 4); return i > 0 ? process.argv[i + 1] : undefined; };
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = process.argv[2] === '--outcomes' ? outcomesCli(process.argv[3], { task: argAfter('--task'), lane: argAfter('--lane') }) : process.argv[2] === '--review-diff' ? reviewDiffCli(process.argv[3]) : check(process.argv[2]);
