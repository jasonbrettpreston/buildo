#!/usr/bin/env node
// task-498 C4 (RR-0716 moved task-493's D11 and D12 here with folds F11 to F16; RR-0762 D2 wide, D3 (a) yes, (b) no; RR-0725 the push check): THE FOLD COMMAND.
//   node scripts/analysis/backlog-fold.mjs --lane <name> [--board ~/Buildo-wt-board] [--branch <b>] [--body <file>] [--dry-run]
//   node scripts/analysis/backlog-fold.mjs --push-check [--board ~/Buildo-wt-board]   |   --next [--board ~/Buildo-wt-board] [--dry-run] (task-527: each closed lane in turn)
// A lane's finished work is merged onto the board the same way every time (the a3e3eb653 form, Spec 137 7.4): a merge commit with the board as first parent and the lane tip as second,
// through the real hooks, after refusals R1 to R9, each before any write. Close first and grounder first: there is no fold before a lane's close (RR-0762 D3 b). A leading lane commit that
// registers a pre-registration alone with the card (and its panel record) is folded first as its own merge (RR-0513, the forms of 83723eb63, bbfe29e1e, 43e6064b7). The generated files are
// regenerated on the merged tree, the report family included; every path a writer changed is added. On any failure after the merge began (a refused commit, a failed writer or check, INT or
// TERM) the command undoes its OWN unfinished merge (git merge --abort, RR-0762 D3 a) and removes only the untracked paths it recorded, so the board is left with no MERGE_HEAD, a clean status
// and HEAD unchanged. It prints the owed station run and the owed queue row and writes neither. It never pushes; it runs no reset, stash, branch switch, restore or amend, and no hook is skipped. After a run, a separate refresh step outside the lock runs rule-lists.mjs plan-prep refresh for waiting cards whose launch gate refuses; it is the only other writer.
// --dry-run runs R1 to R9 and prints the merges, the message and the writers; it writes nothing and refuses exactly what a live run refuses (so it is no override flag, RR-0672).
// --push-check refuses a push while ANY live lane has build work not yet folded into the board (RR-0762 D2 wide): exit 3 naming each blocking lane and its stage, exit 1 naming a lane it cannot
// read, exit 0 only after a clean read of every lane. Exit codes of the fold: 2 usage (nothing read from git), 3 refused (nothing written), 1 failed after the merge began, 0 folded.
// liveLanes(board) is exported (backlog-next.mjs --lanes reads it); this file has a main guard, so an import runs nothing.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { args, asList, home, parseFM, readItems } from './backlog-lib.mjs';
import { coveredBy, dirtyOutside, filesEntries, foldLockState, gitFreeEnv, latestRecord, LOCK_STALE_MS, stationLockError } from './rule-lists.mjs';
import { MF_PREREG_FORM_RE, PREREG_FORM_RE } from './mcbylaws/prereg-name.mjs';
import { N_A_RE, specDiffDecision } from '../hooks/check-spec-diff.mjs';

const BOARD_BRANCH = 'wf2/board';
const FINISHED = ['BUILT', 'DONE'];
const TAKE = /taken on the board at lane launch \(lane ([^,()]+), worktree ([^,()]+), branch ([^,()\s]+)\)/g;
const LANE_ASSIGN = /^@lane-(.+)$/;

const gitIn = (cwd, ...a) => { const r = spawnSync('git', ['-c', 'core.quotepath=false', ...a], { cwd, encoding: 'utf8', maxBuffer: 1 << 28, env: gitFreeEnv() }); return { status: r.status ?? 1, stdout: r.stdout ?? '', stderr: `${r.stderr ?? ''}${r.error ? r.error.message : ''}` }; };
const first = (s, n = 1) => String(s).trim().split('\n').slice(0, n).join(' | ');
/** The branch of a lane: the last take note of its card, else wf2/<name lowercased, bl- removed> (backlog-lane.mjs's default). */
export function laneBranch(lane, cardText = '') {
  const notes = [...String(cardText).matchAll(TAKE)].filter((m) => m[1].trim() === lane);
  return notes.length ? notes[notes.length - 1][3].trim() : `wf2/${lane.toLowerCase().replace(/^bl-/, '')}`;
}
const laneOf = (fm) => asList(fm.assignee).map(String).map((a) => LANE_ASSIGN.exec(a)?.[1]).find(Boolean) ?? null;
const statusOf = (text) => String(parseFM(String(text ?? '')).fm.status ?? '').toUpperCase();

/**
 * The live lanes of a board, read at call time from the card files on disk, `git worktree list --porcelain` and the lane folders on disk (no cache). Live: a RUNNING or BUILT card with an
 * @lane-X assignee whose branch is checked out in a worktree and whose tip is not in the board. Stage, from disk in that worktree: building, output review, grounded, closed (fold owed).
 * Returns { lanes: [{lane, task, label, branch, worktree, tip, stage, folder}], errors: [{lane, worktree, error}] } (errors: a listed lane whose branch or tip will not resolve).
 */
export function liveLanes(board) {
  const lanes = []; const errors = [];
  const g = (...a) => gitIn(board, ...a);
  const head = g('rev-parse', 'HEAD');
  if (head.status !== 0) return { lanes, errors: [{ lane: '(board)', worktree: board, error: first(head.stderr) }] };
  const wl = g('worktree', 'list', '--porcelain');
  if (wl.status !== 0) return { lanes, errors: [{ lane: '(board)', worktree: board, error: first(wl.stderr) }] };
  const byBranch = new Map();
  for (const block of wl.stdout.split('\n\n')) {
    const wt = /^worktree (.+)$/m.exec(block)?.[1]; const br = /^branch refs\/heads\/(.+)$/m.exec(block)?.[1];
    if (wt && br) byBranch.set(br, wt);
  }
  for (const t of readItems(board)) {
    const st = String(t.fm.status ?? '').toUpperCase();
    if (st !== 'RUNNING' && st !== 'BUILT') continue;
    const lane = laneOf(t.fm);
    if (!lane) continue;
    const branch = laneBranch(lane, t.text);
    const worktree = byBranch.get(branch);
    if (!worktree) continue; // no worktree: a dead branch drops out
    const label = asList(t.fm.labels).map(String).find((l) => /^LANE-/.test(l)) ?? null;
    const tipR = g('rev-parse', '--verify', '--quiet', `refs/heads/${branch}^{commit}`);
    if (tipR.status !== 0) { errors.push({ lane, worktree, error: `branch ${branch} does not resolve${tipR.stderr.trim() ? `: ${first(tipR.stderr)}` : ''}` }); continue; }
    const tip = tipR.stdout.trim();
    const anc = g('merge-base', '--is-ancestor', tip, head.stdout.trim());
    if (anc.status === 0) continue; // the tip is in the board
    if (anc.status !== 1) { errors.push({ lane, worktree, error: `git merge-base failed: ${first(anc.stderr)}` }); continue; }
    { const cardFile = path.relative(board, t.file).split(path.sep).join('/'); lanes.push({ lane, task: t.id, label, branch, worktree, tip, cardFile, ...laneStage({ worktree, lane, task: t.id, cardFile }) }); }
  }
  return { lanes, errors };
}
/** The stage of a live lane, from disk in its worktree: its lane folder docs/reports/lanes/<date>/<lane>/ (newest date first, the one whose TASK names the card) and its card at the worktree HEAD. */
export function laneStage({ worktree, lane, task, cardFile }) {
  const lanesDir = path.join(worktree, 'docs/reports/lanes');
  const dates = fs.existsSync(lanesDir) ? fs.readdirSync(lanesDir).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort().reverse() : [];
  const read = (p) => { try { return fs.readFileSync(p, 'utf8'); } catch { return null; } };
  const folder = dates.map((d) => path.join(lanesDir, d, lane)).find((d) => (read(path.join(d, 'TASK')) ?? '').trim().toLowerCase() === task) ?? null;
  const own = gitIn(worktree, 'show', `HEAD:${cardFile}`);
  if (own.status === 0 && FINISHED.includes(statusOf(own.stdout))) return { stage: 'closed, fold owed', folder };
  if (!folder) return { stage: 'building', folder };
  const names = fs.readdirSync(folder);
  const mtime = (n) => fs.statSync(path.join(folder, n)).mtimeMs;
  const reviewFiles = names.filter((n) => /^(in-)?out-.+\.txt$/.test(n));
  if (names.includes('GROUNDER.md')) {
    const gt = mtime(latestRecord(names, 'GROUNDER')); // task-528 B: the highest numbered successor
    if (names.some((n) => /^(in-)?out-.+-r2(-p\d+)?\.txt$/.test(n) && mtime(n) > gt)) return { stage: 'output review', folder };
    return { stage: 'grounded', folder };
  }
  return { stage: reviewFiles.length ? 'output review' : 'building', folder };
}
/** The review-to-close window: the live lanes in output review or grounded (Spec 137 7.5, RR-0688 item 2). */
export const inWindow = (l) => l.stage === 'output review' || l.stage === 'grounded';

/** verifyParents: a landed merge's parents ({first, second}) against the old HEAD and the step's sha; null when right, else the recovery text. A landed commit is never aborted, reset or amended. */
export function verifyParents({ sha, parents, oldHead, step }) {
  if (parents.length === 2 && parents[0] === oldHead && parents[1] === step) return null;
  return `the commit ${sha} landed with parents ${parents.join(' ') || '(none)'}, not ${oldHead} then ${step}: the board holds a merge of the wrong form; recover by hand with a corrective merge commit of the same form (git merge --no-ff ${step} on wf2/board through the real hooks); the landed commit is not reset or amended (Spec 137 7.4)`;
}

/** The generated set G of a tree read with `show(path)` (null when absent): { set: [{group, outputs, run, check}] for (i) to (iii), family: the report family writers of (iv) in order [{group, name, outputs, dirs, run, check}], landing: the landing sample path or null }. Every path list is read from the files and exports at run time, never retyped. */
export function generatedSet(show) {
  const set = [];
  // (i) each rule list whose generated_by is a script; (ii) the rule-lists page; (iii) the system map
  let table = null;
  try { table = JSON.parse(show('scripts/analysis/rule-lists.json') ?? 'null'); } catch { table = null; }
  for (const l of Object.values(table?.lists ?? {})) {
    if (!l || typeof l.generated_by !== 'string' || !/\.(m?js)$/.test(l.generated_by)) continue;
    if (set.some((w) => w.run.join(' ') === `node ${l.generated_by} --write`)) { set.find((w) => w.run.join(' ') === `node ${l.generated_by} --write`).outputs.push(l.file); continue; }
    set.push({ group: 'i', outputs: [l.file], run: ['node', l.generated_by, '--write'], check: null });
  }
  set.push({ group: 'ii', outputs: ['docs/reports/generated/rule-lists-by-kind.md'], run: ['node', 'scripts/analysis/rule-lists.mjs', 'page', '--write'], check: null });
  set.push({ group: 'iii', outputs: ['docs/specs/00-architecture/00_system_map.md'], run: ['node', 'scripts/generate-system-map.mjs'], check: null });
  // (iv) the report family: seed-report-v2, report-schema, report-capture, report-page-capture, and the landing sample
  const constOf = (text, name) => new RegExp(`(?:export\\s+)?const\\s+${name}\\s*=\\s*'([^']+)'`).exec(text ?? '')?.[1] ?? null;
  const SCHEMA = 'scripts/surfaces/_schema';
  const seed = show(`${SCHEMA}/seed-report-v2.mjs`);
  const seedOut = seed === null ? [] : [...new Set([...seed.matchAll(/outFiles\[(?:'([^']+)'|([A-Z_]+))\]\s*=/g)].map((m) => m[1] ?? constOf(seed, m[2])).filter(Boolean).map((n) => `${SCHEMA}/${n}`))];
  let decl = null;
  try { decl = JSON.parse(show(`${SCHEMA}/report-v2.decl.json`) ?? 'null'); } catch { decl = null; }
  const schemaOut = Object.values(decl?.outputs ?? {}).filter((x) => typeof x === 'string');
  const golden = constOf(show('scripts/surfaces/report-checks.mjs'), 'GOLDEN_DIR');
  const pageTs = show('scripts/surfaces/report-page-capture.ts');
  const pageGolden = constOf(pageTs, 'PAGE_GOLDEN_DIR');
  const landing = constOf(pageTs, 'LANDING_SAMPLE');
  const family = [
    { group: 'iv', name: 'seed-report-v2', outputs: seedOut, dirs: [], run: ['node', `${SCHEMA}/seed-report-v2.mjs`, '--write'], check: ['node', `${SCHEMA}/seed-report-v2.mjs`, '--check'] },
    { group: 'iv', name: 'report-schema', outputs: schemaOut, dirs: [], run: ['node', 'scripts/analysis/report-schema.mjs', '--write'], check: ['node', 'scripts/analysis/report-schema.mjs', '--check'] },
    { group: 'iv', name: 'report-capture', outputs: [], dirs: golden ? [golden] : [], run: ['npx', 'tsx', 'scripts/surfaces/report-capture.ts'], check: ['npx', 'tsx', 'scripts/surfaces/report-capture.ts', '--check'] },
    { group: 'iv', name: 'report-page-capture', outputs: landing ? [landing] : [], dirs: pageGolden ? [pageGolden] : [], run: ['npx', 'tsx', 'scripts/surfaces/report-page-capture.ts'], check: ['npx', 'tsx', 'scripts/surfaces/report-page-capture.ts', '--check'] },
  ];
  return { set, family, landing };
}
const inSet = (p, w) => w.outputs.includes(p) || (w.dirs ?? []).some((d) => p.startsWith(`${d.replace(/\/+$/, '')}/`));

function usage(m) { process.stderr.write(`backlog-fold: ${m}\nusage: backlog-fold.mjs --lane <name> [--board <dir>] [--branch <b>] [--body <file>] [--dry-run] | --push-check [--board <dir>] | --next [--board <dir>] [--dry-run]\n`); return 2; }

/** --push-check (RR-0762 D2 wide; RR-0725): exit 3 while any live lane has a commit of board..tip touching a path outside docs/reports/ and backlog/; 1 naming a lane it cannot read; 0 after a clean read. */
export function pushCheck(board) {
  const { lanes, errors } = liveLanes(board);
  const out = [];
  const unread = errors.map((e) => `cannot read lane ${e.lane} (${e.worktree}): ${e.error}; the push is not cleared`);
  for (const l of lanes) {
    const lg = gitIn(board, 'log', '--format=%x00%H', '--name-only', '--no-renames', `HEAD..${l.tip}`);
    if (lg.status !== 0) { unread.push(`cannot read lane ${l.lane} (${l.worktree}): ${first(lg.stderr)}; the push is not cleared`); continue; }
    const commits = lg.stdout.split('\0').map((b) => b.trim()).filter(Boolean).map((b) => { const [sha, ...ps] = b.split('\n').filter(Boolean); return { sha, paths: ps }; });
    const build = commits.filter((c) => c.paths.some((p) => !p.startsWith('docs/reports/') && !p.startsWith('backlog/')));
    if (build.length) out.push(`${l.lane} ${l.task} ${l.stage}: ${build.length} unfolded build commit(s), first path ${build[build.length - 1].paths.find((p) => !p.startsWith('docs/reports/') && !p.startsWith('backlog/'))}`);
  }
  if (unread.length) { for (const u of unread) process.stderr.write(`backlog-fold: ${u}\n`); for (const o of out) process.stderr.write(`backlog-fold: ${o}\n`); return 1; }
  if (out.length) { for (const o of out) process.stderr.write(`backlog-fold: push refused: ${o}\n`); process.stderr.write('backlog-fold: fold or finish these lanes before a push (Spec 137 7.5; RR-0762 D2)\n'); return 3; }
  process.stdout.write('backlog-fold: no lane blocks a push\n');
  return 0;
}

/** The plan of a fold (R1 to R9, all read-only), or {refuse: line}. */
function planFold({ board, lane, branchArg, bodyText }) {
  const g = (...a) => gitIn(board, ...a);
  const refuse = (m) => ({ refuse: m });
  // R1
  const sym = g('symbolic-ref', '--short', '-q', 'HEAD');
  if (sym.status !== 0 || sym.stdout.trim() !== BOARD_BRANCH) return refuse(`R1: the board ${board} is not on ${BOARD_BRANCH} (it is on ${sym.stdout.trim() || 'a detached HEAD'})`);
  // R2: proved clean, backlog/ included (the abort relies on it)
  const st = g('status', '--porcelain', '--untracked-files=all');
  if (st.status !== 0) return refuse(`R2: git status failed on ${board}: ${first(st.stderr)}`);
  const lines = st.stdout.split('\n').filter(Boolean);
  const backlogDirt = lines.filter((l) => l.slice(3).replace(/^"(.*)"$/, '$1').startsWith('backlog/'));
  if (backlogDirt.length) return refuse(`R2: board edits under backlog/ are not yet committed (the board commit job takes them within 10 minutes): ${backlogDirt.slice(0, 3).map((l) => l.slice(3)).join(', ')}`);
  const staged = lines.filter((l) => l[0] !== ' ' && l[0] !== '?');
  const dirt = [...new Set([...dirtyOutside(st.stdout), ...staged.map((l) => l.slice(3))])];
  if (dirt.length) return refuse(`R2: the board ${board} is dirty (modified, staged or untracked): ${dirt.slice(0, 5).join(', ')}${dirt.length > 5 ? ', ...' : ''}`);
  for (const k of ['index.lock', 'MERGE_HEAD']) { const p = path.resolve(board, g('rev-parse', '--git-path', k).stdout.trim()); if (fs.existsSync(p)) return refuse(`R2: ${p} exists (${k === 'MERGE_HEAD' ? 'a merge is in progress on the board' : 'another git command holds the index'})`); }
  const head = g('rev-parse', 'HEAD').stdout.trim();
  // the card of the lane, on the board
  const cards = readItems(board).filter((t) => laneOf(t.fm) === lane && ['RUNNING', 'BUILT', 'DONE'].includes(String(t.fm.status ?? '').toUpperCase()));
  if (cards.length !== 1) return refuse(`R3: ${cards.length === 0 ? 'no' : cards.length} board card(s) hold @lane-${lane} in RUNNING, BUILT or DONE${cards.length ? ` (${cards.map((c) => c.id).join(', ')})` : ''}: the fold needs exactly one`);
  const card = cards[0];
  const cardRel = path.relative(board, card.file).split(path.sep).join('/');
  const task = card.id;
  const branch = branchArg ?? laneBranch(lane, card.text);
  // R3
  const tipR = g('rev-parse', '--verify', '--quiet', `refs/heads/${branch}^{commit}`);
  if (tipR.status !== 0) return refuse(`R3: the lane branch ${branch} does not exist on the board repository`);
  const T = tipR.stdout.trim();
  if (g('merge-base', '--is-ancestor', T, head).status === 0) return refuse(`R3: the tip ${T.slice(0, 9)} of ${branch} is already in the board (nothing to fold)`);
  // R4: close first and grounder first (RR-0762 D3 b; orchestrator item 40)
  const showAt = (rev, p) => { const x = g('show', `${rev}:${p}`); return x.status === 0 ? x.stdout : null; };
  const atT = showAt(T, cardRel);
  if (atT === null || !FINISHED.includes(statusOf(atT))) return refuse(`R4: close first: ${task} is ${atT === null ? 'missing' : statusOf(atT) || 'without a status'} in the lane tip ${T.slice(0, 9)}, not BUILT or DONE (no fold before the close, RR-0762 D3 b)`);
  const range = g('rev-list', '--reverse', `${head}..${T}`).stdout.split('\n').filter(Boolean);
  const C = range.find((c) => FINISHED.includes(statusOf(showAt(c, cardRel))));
  if (!C) return refuse(`R4: no commit of ${head.slice(0, 9)}..${T.slice(0, 9)} holds ${task} finished: the close commit cannot be found`);
  const after = g('diff', '--name-only', '--no-renames', C, T).stdout.split('\n').filter(Boolean).filter((p) => !p.startsWith('docs/reports/lanes/') && !p.startsWith(`docs/reports/reviews/${task}/`) && p !== cardRel);
  if (after.length) return refuse(`R4: code changed after the close commit ${C.slice(0, 9)}: ${after.slice(0, 5).join(', ')}${after.length > 5 ? ', ...' : ''} (the close check ran on ${C.slice(0, 9)} only; close again)`);
  const grounder = g('ls-tree', '-r', '--name-only', C, '--', 'docs/reports/lanes/').stdout.split('\n').filter((p) => new RegExp(`^docs/reports/lanes/\\d{4}-\\d{2}-\\d{2}/${lane.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/GROUNDER\\.md$`).test(p));
  if (!grounder.length) return refuse(`R4: grounder first: the close commit ${C.slice(0, 9)} holds no docs/reports/lanes/<date>/${lane}/GROUNDER.md`);
  // R5 (RR-0842; Spec 137 7.4): a window lane blocks the fold only when the fold changes its covered paths or a close-check key, or its state cannot be read
  const live = liveLanes(board);
  if (live.errors.length) return refuse(`R5: cannot read lane ${live.errors[0].lane} (${live.errors[0].worktree}): ${live.errors[0].error}; the window cannot be proved empty`);
  const win = live.lanes.filter((l) => l.lane !== lane && inWindow(l));
  { const w5 = windowRefusal({ board, head, T, win, showAt }); if (w5) return refuse(w5); }
  // R6: the card edited on the board since the branch point
  const mb = g('merge-base', head, T).stdout.trim(); const fb = foldBase({ cwd: board, head, T }); if (!fb) return refuse(`R6: the merge base of ${head.slice(0, 9)} and ${T.slice(0, 9)} cannot be read (no merge base; fail closed)`); // task-528 C: R6, R9 and the walk take the fold base; R8 keeps mb
  // task-527 section 3: R6 and R9 are foldProof's parts (below windowRefusal), so the close check runs the same code; an empty card blob at either side refuses (fail closed)
  { const r6 = cardEditRefusal({ cwd: board, head, mb: fb, cardRel, task, T }); if (r6) return refuse(r6); }
  // R7: the McBylaws-Task and McFrontend-Task trailers, one id of each kind at most; the Operator-Ruling lines joined
  const bodies = g('log', '--reverse', '--format=%B%x00', `${head}..${T}`).stdout.split('\0'); // oldest first: ids and rulings in commit order
  const ids = (k) => [...new Set(bodies.flatMap((b) => [...b.matchAll(new RegExp(`^${k}:\\s*(\\S+)\\s*$`, 'gm'))].map((m) => m[1])))];
  const mb2 = ids('McBylaws-Task'); const mf = ids('McFrontend-Task');
  for (const [k, v] of [['McBylaws-Task', mb2], ['McFrontend-Task', mf]]) if (v.length > 1) return refuse(`R7: the lane commits name ${v.length} distinct ${k} ids (${v.join(', ')}); a fold carries one of each kind: fold by hand`);
  const rulings = [...new Set(bodies.flatMap((b) => [...b.matchAll(/^Operator-Ruling:\s*(.+?)\s*$/gm)].flatMap((m) => m[1].split(/,\s*/))).map((x) => x.trim()).filter(Boolean))];
  // R8: an owed Spec-diff N-A line, copied from a lane commit (no --body fallback)
  const paths = g('diff', '--name-only', '--no-renames', mb, T).stdout.split('\n').filter(Boolean);
  let naLine = null;
  const sd = specDiffDecision(paths, 'subject\n');
  if (sd.status === 'red') {
    const lanesBodies = g('log', '--reverse', '--format=%B%x00', `${head}..${T}`).stdout.split('\0');
    naLine = lanesBodies.flatMap((b) => b.split('\n')).find((l) => { const m = N_A_RE.exec(l.trim()); return m && m[1].trim().length >= 10; })?.trim() ?? null;
    if (!naLine) return refuse(`R8: the lane diff touches ${sd.triggers.slice(0, 3).join(', ')} and no spec, and no lane commit carries a Spec-diff: N-A line to copy (the --body text never stands in for it)`);
  }
  // R9: conflicts outside the generated set G, and (task-527 D2) a conflicted generated file whose authored members both sides changed, both before any write
  const gs = generatedSet((p) => showAt(head, p));
  const r9 = mergeRefusal({ cwd: board, head, T, mb: fb, gs });
  if (r9.refuse) return refuse(r9.refuse);
  const conflicts = r9.conflicts;
  const resolved = r9.resolved; // [{ path, side }]: each conflicted generated file and the side resolveGenerated takes for it
  // the merge-tree read and both checks are in mergeRefusal (below windowRefusal); each step resolves again on its own merge base (applyResolution)
  // (the dry run's writers line counts resolved by side)
  // pre-registration first: the leading run of first-parent commits of mb..T that stage only prereg files, at most their panel record, and the card
  const fp = g('rev-list', '--reverse', '--first-parent', `${fb}..${T}`).stdout.split('\n').filter(Boolean);
  const steps = [];
  for (const c of fp) {
    if (c === T) break; if (walkPast({ board, c, head })) continue; // task-527 D3: a leading merge of the board (two parents, the second in the board, the tree its clean merge) is walked past
    const ps = g('diff-tree', '--no-commit-id', '--name-only', '-r', '--no-renames', c).stdout.split('\n').filter(Boolean);
    const pre = ps.filter((p) => PREREG_FORM_RE.test(p) || MF_PREREG_FORM_RE.test(p));
    const ids2 = pre.map((p) => (PREREG_FORM_RE.exec(p) ?? MF_PREREG_FORM_RE.exec(p))[1]);
    const ok = pre.length > 0 && ps.every((p) => pre.includes(p) || p === cardRel || ids2.some((id) => p === `docs/reports/panels/${id}.json`));
    if (!ok) break;
    const panel = ps.find((p) => p.startsWith('docs/reports/panels/'));
    steps.push({ sha: c, what: `the pre-registration ${pre.map((p) => path.posix.basename(p)).join(', ')}${panel ? ' and its panel record' : ''} alone with the card` });
  }
  const title = String(card.fm.title ?? task);
  const status = statusOf(atT);
  const trailers = [...(rulings.length ? [`Operator-Ruling: ${rulings.join(', ')}`] : []), ...(naLine ? [naLine] : []), ...(mb2.length ? [`McBylaws-Task: ${mb2[0]}`] : []), ...(mf.length ? [`McFrontend-Task: ${mf[0]}`] : []), `Task: ${task}`];
  const msg = (k, s) => {
    const subject = s.what ? `Merge ${branch} (${s.sha.slice(0, 9)}) into ${BOARD_BRANCH}: fold ${task} step ${k}, ${s.what}` : `Merge ${branch} (${s.sha.slice(0, 9)}) into ${BOARD_BRANCH}: fold ${task}, ${title}, ${status}`;
    const body = `${bodyText ? `${bodyText.trim()}\n\n` : ''}Folded by scripts/analysis/backlog-fold.mjs (Spec 137 7.4): a merge commit with the board as first parent, through the real hooks.`;
    return `${subject}\n\n${body}\n\n${trailers.join('\n')}\n`;
  };
  const merges = [...steps.map((s, k) => ({ sha: s.sha, message: msg(k + 1, s) })), { sha: T, message: msg(null, { sha: T }) }];
  const queue = [...(mb2.length ? [`${mb2[0]} status line in the McBylaws queue`] : []), ...(mf.length ? [`${mf[0]} status line in the McFrontend queue`] : [])];
  return { head, status: st.stdout, task, branch, T, C, merges, gs, window: live.lanes.filter(inWindow), queue, conflicts, mb, paths, resolved };
}

/** One merge step (F11): merge --no-commit, writers, the MERGE_HEAD and HEAD check, the commit through the real hooks, verifyParents. Async so INT and TERM are seen between children. */
async function foldStep({ board, step, plan, state }) {
  const run = (argv, input) => new Promise((resolve) => {
    const c = spawn(argv[0], argv.slice(1), { cwd: board, env: gitFreeEnv(), stdio: ['pipe', 'pipe', 'pipe'] });
    state.child = c; const tm = boundChild(c, state, argv); // task-527 section 2: a --next child is bounded, and every child is kept for the dated output file
    let out = ''; let err = '';
    c.stdout.on('data', (d) => { out += d; }); c.stderr.on('data', (d) => { err += d; });
    c.on('error', (e) => { state.child = null; tm.clear(); noteChild(state, argv, 1, out, `${err}${e.message}`); resolve({ status: 1, stdout: out, stderr: `${err}${e.message}` }); });
    c.on('close', (code) => { state.child = null; tm.clear(); noteChild(state, argv, code ?? 1, out, err); resolve({ status: code ?? 1, stdout: out, stderr: err }); });
    c.stdin.end(input ?? '');
  });
  const g = (...a) => gitIn(board, ...a);
  const before = g('rev-parse', 'HEAD').stdout.trim();
  const untracked = () => new Set(g('status', '--porcelain', '--untracked-files=all').stdout.split('\n').filter((l) => l.startsWith('?? ')).map((l) => l.slice(3).replace(/^"(.*)"$/, '$1')));
  const base = untracked();
  const made = new Set(); const own = new Set(); const gsH = generatedSet((p) => { const x = g('show', `HEAD:${p}`); return x.status === 0 ? x.stdout : null; }); // task-527 D1: own = the merge's staged set
  const record = () => { for (const p of untracked()) if (!base.has(p) && madeIsOurs(p, gsH)) made.add(p); }; // task-527 D1: a new file under backlog/ or docs/reports/reviews/ outside G is another writer's
  const mergeHead = () => { const p = path.resolve(board, g('rev-parse', '--git-path', 'MERGE_HEAD').stdout.trim()); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8').trim() : null; };
  const fail = (why) => {
    // RR-0762 D3 (a): undo the command's own unfinished merge; task-527 D1: first stage only the generated paths the writers changed (never a person's path), then abort; only the paths this run made are removed
    const lines = [`backlog-fold: FAILED at step ${step.k} (${step.sha.slice(0, 9)}): ${why}`];
    if (g('rev-parse', 'HEAD').stdout.trim() === before && mergeHead() === step.sha) {
      const ab = abortOwn({ board, gs: gsH, own });
      if (ab.status !== 0) {
        lines.push(...(String(ab.stderr).startsWith('git add failed') ? [`backlog-fold: the generated paths could not be staged before the abort (git add: ${first(String(ab.stderr).replace(/^git add failed: /, ''))}); the merge is left as it is, MERGE_HEAD ${mergeHead() ?? '(none)'}`] : [`backlog-fold: git merge --abort refused: ${first(ab.stderr, 3)}`, `git status --porcelain:\n${g('status', '--porcelain').stdout}`, `backlog-fold: MERGE_HEAD ${mergeHead() ?? '(none)'}; a person's edit on merged path(s) outside the generated set blocks the abort: ${ab.blocking.join(', ') || '(none named)'}; recover by hand: keep that edit elsewhere, then git merge --abort`])); // round 1 fold p1#5: a failed staging is named as that
        return { code: 1, lines };
      }
      const left = [];
      for (const p of made) { try { fs.rmSync(path.join(board, p), { force: true }); } catch { left.push(p); } }
      if (left.length) { lines.push(`backlog-fold: the merge was aborted but ${left.length} path(s) the writers made could not be removed: ${left.join(', ')}; MERGE_HEAD ${mergeHead() ?? '(none)'}`); return { code: 1, lines }; }
      lines.push(`backlog-fold: the merge was aborted; the board is back at ${before.slice(0, 9)} with a clean status (HEAD ${g('rev-parse', 'HEAD').stdout.trim().slice(0, 9)}, MERGE_HEAD ${mergeHead() ?? 'none'}, status ${((n) => (n ? `clean but for ${n} path(s) another writer changed during the run, kept` : 'clean'))(g('status', '--porcelain', '--untracked-files=all').stdout.split('\n').filter(Boolean).length)})`);
    }
    return { code: 1, lines };
  };
  const stop = () => (state.signal ? fail(`interrupted by ${state.signal}`) : null); try { // round 1 fold p1#4: a throw after the merge began returns fail(), so the D1 back-out runs
  const m = await run(['git', 'merge', '--no-ff', '--no-commit', step.sha]);
  { const s = stop(); if (s) return s; } // round 1 fix p1#1: one fail() call, its lines returned
  if (mergeHead() !== step.sha) {
    if (g('rev-parse', 'HEAD').stdout.trim() !== before) return { code: 1, lines: [`backlog-fold: FAILED at step ${step.k}: git merge concluded on its own (HEAD ${g('rev-parse', 'HEAD').stdout.trim()}); recover by hand (Spec 137 7.4)`] };
    return { code: 1, lines: [`backlog-fold: FAILED at step ${step.k}: git merge --no-ff --no-commit ${step.sha.slice(0, 9)} did not begin a merge: ${first(m.stderr || m.stdout, 3)}`] };
  }
  const unmerged = () => g('diff', '--name-only', '--diff-filter=U').stdout.split('\n').filter(Boolean);
  // task-527 D1: the merge's own staged set, recorded once (the fold's own paths are this set and the generated set)
  for (const p of [...g('diff', '--cached', '--name-only', '--no-renames').stdout.split('\n'), ...unmerged()].filter(Boolean)) own.add(p);
  const log = [];
  // task-527 D2: each conflicted generated file takes the side resolveGenerated chooses on this step's own merge base, before any writer reads it
  { const rs = applyResolution({ board, sha: step.sha, gs: gsH, paths: unmerged() }); if (rs.refuse) return fail(rs.refuse); if (rs.done.length) log.push(`conflicted generated: ${rs.done.length} (board's copy ${rs.done.filter((x) => x.side === 'board').length}, lane's copy ${rs.done.filter((x) => x.side === 'lane').length})`); }
  // writers on the merged tree; a writer runs only when its output is tracked
  const show = (p) => (fs.existsSync(path.join(board, p)) ? fs.readFileSync(path.join(board, p), 'utf8') : null);
  const tracked = (p) => g('ls-files', '--', p).stdout.trim() !== '';
  const gs = generatedSet(show);
  for (const w of gs.set) {
    if (!w.outputs.some(tracked)) continue;
    log.push(w.run.join(' '));
    const r = await run(w.run);
    record();
    { const s = stop(); if (s) return s; } // round 1 fix p1#1: one fail() call, its lines returned
    if (r.status !== 0) return fail(`the writer ${w.run.join(' ')} failed: ${first(r.stderr || r.stdout, 3)}`);
  }
  const fam = [...gs.family];
  const famPaths = (p) => fam.some((w) => inSet(p, w));
  const changedFam = plan.paths.filter(famPaths).length > 0 || unmerged().some(famPaths);
  if (changedFam && fam.some((w) => w.outputs.some(tracked) || (w.dirs ?? []).some(tracked))) {
    // task-527 D4: a landing sample that merged clean keeps the merged copy (a conflicted one was resolved above); it is no longer taken from HEAD
    for (const w of fam) {
      for (const argv of [w.run, w.check]) {
        log.push(argv.join(' '));
        const r = await run(argv);
        record();
        { const s = stop(); if (s) return s; } // round 1 fix p1#1: one fail() call, its lines returned
        if (r.status !== 0) return fail(`${argv.join(' ')} failed: ${first(r.stderr || r.stdout, 3)}`);
      }
    }
  }
  // add every path the writers changed (merged clean or not) and every unmerged G path
  const allW = [...gs.set, ...fam];
  const UNMERGED = /^(UU|AA|DU|UD|AU|UA|DD) /;
  const pathOf = (l) => l.slice(3).replace(/^"(.*)"$/, '$1');
  // the merge leaves its result in the index, so a work-tree change now is a writer's; an untracked path is added only when this run made it
  // task-527 D1: a tracked path is added only inside the generated set (the merge's own paths are already in the index), so a card, review or spec edit made during the run never rides in
  const changed = g('status', '--porcelain', '--untracked-files=all').stdout.split('\n').filter(Boolean).filter((l) => !UNMERGED.test(l) && (l.startsWith('?? ') ? made.has(pathOf(l)) : l[1] !== ' ' && allW.some((w) => inSet(pathOf(l), w)))).map(pathOf);
  const toAdd = [...new Set([...changed, ...unmerged().filter((p) => allW.some((w) => inSet(p, w)))])];
  if (toAdd.length) { const ad = g('add', '--', ...toAdd); if (ad.status !== 0) return fail(`git add failed: ${first(ad.stderr, 2)}`); }
  const left = unmerged();
  if (left.length) return fail(`unmerged path(s) remain outside what the writers resolve: ${left.slice(0, 5).join(', ')}`);
  { const s = stop(); if (s) return s; } // round 1 fix p1#1: one fail() call, its lines returned
  // step 3: something else concluded the merge?
  const nowHead = g('rev-parse', 'HEAD').stdout.trim();
  if (mergeHead() !== step.sha || nowHead !== before) return { code: 1, lines: [`backlog-fold: FAILED at step ${step.k}: the merge was concluded by something else (MERGE_HEAD ${mergeHead() ?? '(none)'}, HEAD ${nowHead}, expected HEAD ${before}); nothing is aborted; recover by hand: check ${nowHead} is a merge of the same form (Spec 137 7.4)`] };
  // step 4: the commit through the real hooks (no timeout: a slow hook is not a failure)
  const c = await run(['git', 'commit', '-F', '-'], step.message);
  const landed = g('rev-parse', 'HEAD').stdout.trim();
  if (landed === before) {
    const why = c.status !== 0 ? `the commit was refused (git exit ${c.status}):\n${String(`${c.stdout}\n${c.stderr}`).trim().split('\n').slice(-12).join('\n')}` : `interrupted by ${state.signal ?? 'a signal'} before the commit landed`;
    return fail(why);
  }
  // step 5: verifyParents; a landed commit is never aborted, reset or amended
  const parents = g('rev-list', '--parents', '-n', '1', landed).stdout.trim().split(' ').slice(1);
  const bad = verifyParents({ sha: landed, parents, oldHead: before, step: step.sha });
  if (bad) return { code: 1, lines: [`backlog-fold: FAILED at step ${step.k}: ${bad}`] };
  return { code: state.signal ? 1 : 0, sha: landed, log, lines: [`backlog-fold: step ${step.k} landed ${landed} (${step.sha.slice(0, 9)})${state.signal ? `; then interrupted by ${state.signal}` : ''}`] };
  } catch (e) { return fail(`threw: ${first(e && e.stack ? e.stack : e, 3)}`); } // a throw out of fail() itself, or before the merge began, goes to the next layer
}

async function main() {
  const argv = process.argv.slice(2);
  const a = args(argv);
  const known = new Set(['lane', 'board', 'branch', 'body', 'dry-run', 'push-check', 'next', '_']);
  const bad = Object.keys(a).filter((k) => !known.has(k));
  if (bad.length || a._?.length) return usage(`unknown argument(s): ${[...bad.map((k) => `--${k}`), ...(a._ ?? [])].join(' ')} (no override flag exists, RR-0672)`);
  const str = (k) => (a[k] && a[k] !== true ? String(a[k]) : null);
  for (const k of ['board', 'branch', 'body', 'lane']) if (a[k] === true) return usage(`--${k} needs a value`);
  const board = path.resolve(home(str('board') ?? '~/Buildo-wt-board'));
  if (a['push-check'] !== undefined) {
    if (a['push-check'] !== true || Object.keys(a).some((k) => !['push-check', 'board'].includes(k))) return usage('--push-check takes only --board');
    return pushCheck(board);
  }
  const state0 = { signal: null, current: null };
  for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { state0.signal = sig; if (state0.current) state0.current.signal = sig; }); // the running child finishes (it shares no signal), then the step aborts its own merge
  if (a.next !== undefined) {
    // task-527 section 2: --next [--board <dir>] [--dry-run]; any other flag exits 2
    if (a.next !== true || (a['dry-run'] !== undefined && a['dry-run'] !== true) || Object.keys(a).some((k) => !['next', 'board', 'dry-run', '_'].includes(k))) return usage('--next takes only --board and --dry-run');
    if (!fs.existsSync(board) || gitIn(board, 'rev-parse', '--git-dir').status !== 0) return usage(`the board ${board} is not a git checkout`);
    return foldNext({ board, dry: a['dry-run'] === true, signals: state0 });
  }
  const lane = str('lane');
  if (!lane) return usage('--lane <name> is required');
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/.test(lane)) return usage(`the lane name ${lane} is not a plain name`);
  const branchArg = str('branch');
  if (branchArg !== null && !/^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(branchArg)) return usage(`the branch ${branchArg} is not a plain branch name`);
  let bodyText = null;
  if (str('body') !== null) { try { bodyText = fs.readFileSync(path.resolve(str('body')), 'utf8'); } catch (e) { return usage(`--body ${str('body')} cannot be read (${e.code ?? e.message})`); } if (!bodyText.trim()) return usage(`--body ${str('body')} is empty`); }
  const dry = a['dry-run'] === true;
  if (!fs.existsSync(board) || gitIn(board, 'rev-parse', '--git-dir').status !== 0) return usage(`the board ${board} is not a git checkout`);
  const p = planFold({ board, lane, branchArg, bodyText });
  if (p.refuse) { process.stderr.write(`backlog-fold: refused: ${p.refuse}\n`); return 3; }
  const lines = [];
  const say = (m) => { lines.push(m); process.stdout.write(`${m}\n`); };
  const err = (m) => { lines.push(m); process.stderr.write(`${m}\n`); };
  for (const m of planLines(p)) say(m);
  if (dry) { say('backlog-fold: dry run: nothing written'); say(queueLineOf(p)); return 0; }
  // task-527 section 2: every live fold takes the run lock and writes its full output to the dated file
  const when = new Date();
  const lock = takeLock(board, when.getTime());
  if (lock.refuse) { err(`backlog-fold: refused: ${lock.refuse}`); writeRun({ when, lines, seen: true, summary: null }); return 3; } // task-528 commit 7, pile (c): the refusal is kept in the dated file
  const state = { signal: state0.signal, child: null, bounds: null, out: [] };
  state0.current = state;
  let folded = false;
  try {
    const r = await landPlan({ board, p, state, say, err });
    if (r.code) return r.code;
    const after = liveLanes(board);
    say(`backlog-fold: lanes in the review-to-close window: ${after.lanes.filter(inWindow).map((l) => `${l.lane} ${l.task} ${l.stage}`).join('; ') || 'none'}`);
    say(`backlog-fold: station owed on ${r.last}`);
    say(queueLineOf(p));
    folded = true;
  } finally { for (const o of state.out) lines.push(o); lock.release(); if (!folded) writeRun({ when, lines, seen: true, summary: null }); } // round 1 fold p1#4: the child output is kept even on a throw
  // task-528 E1 (PLAN-528-v3 section 5): the refresh step runs after the fold lock is released; the dated file is written after it, with its lines
  try { await afterRun({ board, signals: state0, childMaxMs: CHILD_MAX_MS, refreshBin: null, say, err, lines }); } finally { writeRun({ when, lines, seen: true, summary: null }); }
  return 0;
}

/** The four keys of the table a lane's close compares with the board's (check-lane-close.mjs:1013-1015, :1060). */
const CLOSE_KEYS = ['base_ref', 'finished_statuses', 'protected_paths', 'exempt'];
const TABLE = 'scripts/analysis/rule-lists.json';
/** task-516 part C: the launch commit of a lane, the same command as launchCommitOf (check-lane-close.mjs:172-174), run in the board: the first first-parent commit of wf2/board that holds @lane-<lane> on its card, else null. */
export function laneLaunchOf({ board, lane, cardFile }) {
  const r = gitIn(board, 'log', `refs/heads/${BOARD_BRANCH}`, '--first-parent', '--reverse', '--format=%H', `-S@lane-${lane}`, '--', cardFile);
  return r.status === 0 ? (r.stdout.split('\n').filter(Boolean)[0] ?? null) : null;
}
/**
 * task-516 part C (RR-0842 "Q2 yes"; Spec 137 7.4; the intention kept, RR-0672: no fold makes a lane in its window review again or its close refuse): R5 for the window lanes `win`, read-only.
 * Returns one refusal line or null. Refused: a fold whose changed paths (the lane diff, every output of the generated set, and the report family when the diff or a conflict hits it) a window lane
 * covers (its Files entries at its launch commit, at its tip, on disk in its worktree and on the board head; and its own card); a fold that changes base_ref, finished_statuses, protected_paths or exempt
 * of the table; and any read that fails (fail closed). Order: unreadable, then the four keys, then covered paths. No override flag; --dry-run calls the same code.
 */
export function windowRefusal({ board, head, T, win, showAt }) {
  if (!win.length) return null;
  const g = (...a) => gitIn(board, ...a);
  const unread = (step, err) => `R5: cannot read the fold's changed paths (${step}: ${first(err) || 'no output'}); the window cannot be proved untouched (fail closed)`;
  const names = (ls) => ls.map((l) => `${l.lane} ${l.task} ${l.stage}`).join('; ');
  // the fold's touched set P
  const mbR = g('merge-base', head, T);
  if (mbR.status !== 0) return unread('git merge-base', mbR.stderr);
  const df = g('diff', '--name-only', '--no-renames', mbR.stdout.trim(), T);
  if (df.status !== 0) return unread('git diff', df.stderr);
  const lanePaths = df.stdout.split('\n').filter(Boolean);
  const mt = g('merge-tree', '--write-tree', '--name-only', '--no-messages', head, T);
  if (mt.status > 1) return unread('git merge-tree', mt.stderr);
  const mtLines = mt.stdout.split('\n').filter(Boolean);
  const conflicts = mt.status === 1 ? mtLines.slice(1) : [];
  // round 1 fix out-code-review-p1#1: the writer set of the head table and of the merged tree together, since the fold runs its writers on the merged tree (foldStep)
  const tree = mtLines[0] ?? '';
  if (!tree) return unread('git merge-tree', 'no merged tree id');
  const gsH = generatedSet((p) => showAt(head, p));
  const gsT = generatedSet((p) => showAt(tree, p));
  const sets = [...gsH.set, ...gsT.set]; const family = [...gsH.family, ...gsT.family]; const landings = [gsH.landing, gsT.landing].filter(Boolean);
  const P = new Set([...lanePaths, ...sets.flatMap((w) => w.outputs)]);
  if ([...lanePaths, ...conflicts].some((p) => family.some((w) => inSet(p, w)))) {
    for (const w of family) for (const o of w.outputs) P.add(o);
    for (const l of landings) P.add(l);
    for (const d of [...new Set(family.flatMap((w) => w.dirs ?? []))]) for (const rev of [head, T]) {
      const ls = g('ls-tree', '-r', '--name-only', rev, '--', d);
      if (ls.status !== 0) return unread('git ls-tree', ls.stderr);
      for (const p of ls.stdout.split('\n').filter(Boolean)) P.add(p);
    }
  }
  // each window lane: its covered entries, unreadable first
  const hits = [];
  for (const w of win) {
    const bad = (why) => `R5: cannot read the covered paths of lane ${w.lane} ${w.task} (${w.worktree}): ${why}; the fold cannot be proved to leave its window untouched (fail closed)`;
    const L = laneLaunchOf({ board, lane: w.lane, cardFile: w.cardFile });
    if (!L) return bad('no launch commit');
    const atHead = showAt(head, w.cardFile);
    if (atHead === null) return bad('card unreadable at head');
    const atL = showAt(L, w.cardFile);
    if (atL === null) return bad(`card unreadable at ${L.slice(0, 9)}`);
    const atTip = showAt(w.tip, w.cardFile);
    if (atTip === null) return bad(`card unreadable at ${String(w.tip).slice(0, 9)}`);
    let onDisk = null;
    try { onDisk = fs.readFileSync(path.join(w.worktree, w.cardFile), 'utf8'); } catch (e) { return bad(`card unreadable on disk (${e.code ?? e.message})`); } // round 1 fix out-code-review-p1#3: fail closed (RR-0842 item 3)
    const sets = [atL, atTip, onDisk, atHead].filter((x) => x !== null).map(filesEntries);
    if (sets.every((s) => s === null)) return bad('no Files line');
    const entries = sets.flatMap((s) => s ?? []);
    const own = [];
    for (const p of P) {
      if (!p.startsWith('backlog/tasks/')) continue;
      const h = showAt(head, p); const t2 = showAt(T, p);
      if (h === null && t2 === null) return bad(`card unreadable at ${p}`);
      if (`${h ?? ''}\n${t2 ?? ''}`.includes(`@lane-${w.lane}`)) own.push(p);
    }
    const ps = [...new Set([...[...P].filter((p) => coveredBy(entries, p)), ...own])];
    if (ps.length) hits.push({ w, ps });
  }
  // the four keys, read only when the fold touches the table
  if (P.has(TABLE)) {
    if (conflicts.includes(TABLE)) return `R5: the fold conflicts in ${TABLE} while lane(s) are in the review-to-close window: ${names(win)}; the four keys cannot be compared (resolve by hand in a merge commit of the same form; Spec 137 7.4)`;
    const read = (text, where) => { try { const j = JSON.parse(text ?? ''); if (!j || typeof j !== 'object') throw new Error('not an object'); return { j }; } catch (e) { return { err: unread(`${TABLE} at ${where}`, e.message) }; } };
    const a = read(showAt(head, TABLE), 'head');
    if (a.err) return a.err;
    const b = read(showAt(tree, TABLE), 'the merged tree');
    if (b.err) return b.err;
    const changed = CLOSE_KEYS.filter((k) => JSON.stringify(a.j[k]) !== JSON.stringify(b.j[k]));
    if (changed.length) return `R5: this fold changes ${changed.join(', ')} of ${TABLE} while lane(s) are in the review-to-close window: ${names(win)} (their close compares these keys with the board's, check-lane-close.mjs:1060; Spec 137 7.4; fold after their close)`;
  }
  if (hits.length) return `R5: lane(s) in the review-to-close window whose covered paths this fold changes: ${hits.map(({ w, ps }) => `${w.lane} ${w.task} ${w.stage}${w.folder ? ` (${path.relative(w.worktree, w.folder)})` : ''}: ${ps.slice(0, 5).join(', ')}${ps.length > 5 ? ', ...' : ''}`).join('; ')} (Spec 137 7.4; fold after their close)`;
  return null;
}

// ---- task-527 (RR-0936; PLAN-527-v4): the fold's own paths, the conflicted generated files, R6 and R9 as functions the close check also calls
const inG = (p, gs) => [...gs.set, ...gs.family].some((w) => inSet(p, w));
/**
 * R6: the card blob at the board head against the merge base; an empty blob at either side refuses (fail closed). Returns a refusal line or null.
 * task-528 C (grounder Sonnet-Rule-F519): with T given and several merge bases, mb is the fold base, and a landing merge must be found (the first-parent commit of the head whose second
 * parent is mb) with no first-parent commit of B..<landing>^1 touching the card for every other base B, so a hand landing never hides a board card edit. Any doubt refuses.
 */
function cardEditRefusal({ cwd, head, mb, cardRel, task, T = null }) {
  const blob = (rev) => gitIn(cwd, 'rev-parse', '--verify', '--quiet', `${rev}:${cardRel}`).stdout.trim();
  const h = blob(head); const b = blob(mb);
  if (!h) return `R6: ${task}: its card ${cardRel} cannot be read at the board head ${String(head).slice(0, 9)} (fail closed)`;
  if (!b || h !== b) return `R6: ${task} was edited on the board after the branch point ${String(mb).slice(0, 9)}${b ? '' : ` (its card ${cardRel} is not at that path there)`}: merge the board into the lane first, or fold by hand`;
  if (T === null) return null;
  const bases = mergeBases(cwd, head, T);
  if (bases === null) return `R6: ${task}: the merge bases of ${String(head).slice(0, 9)} and ${String(T).slice(0, 9)} cannot be read (fail closed)`;
  if (bases.length < 2) return null;
  const fp = gitIn(cwd, 'rev-list', '--first-parent', '--parents', head);
  if (fp.status !== 0) return `R6: ${task}: the first-parent chain of the board head cannot be read (${first(fp.stderr) || 'no output'}; fail closed)`;
  const landing = fp.stdout.split('\n').map((l) => l.trim().split(' ')).find((ps) => ps[2] === mb)?.[0] ?? null;
  if (!landing) return `R6: ${task}: the fold base ${String(mb).slice(0, 9)} is one of ${bases.length} merge bases and no first-parent merge of the board head lands it, so no board edit of the card can be proved kept (fail closed): fold by hand`;
  for (const B of bases.filter((x) => x !== mb)) {
    const lg = gitIn(cwd, 'log', '--first-parent', '--format=%H', `${B}..${landing}^1`, '--', cardRel);
    if (lg.status !== 0) return `R6: ${task}: the board history of its card before the landing ${landing.slice(0, 9)} cannot be read (${first(lg.stderr) || 'no output'}; fail closed)`;
    const hit = lg.stdout.split('\n').filter(Boolean);
    if (hit.length) return `R6: ${task} was edited on the board at ${hit[0].slice(0, 9)} before the landing ${landing.slice(0, 9)} of ${String(mb).slice(0, 9)}, which may have overwritten that edit: merge the board into the lane first, or fold by hand`;
  }
  return null;
}
/** R9 (changes no ref, index or work tree; git merge-tree --write-tree adds unreferenced tree objects): git merge-tree of head and T; conflicts outside G refuse; each conflict inside G is resolved by resolveGenerated on the base mb, and a both-sides authored change refuses. */
function mergeRefusal({ cwd, head, T, mb, gs }) {
  const mt = gitIn(cwd, 'merge-tree', '--write-tree', '--name-only', '--no-messages', head, T);
  if (mt.status > 1) return { refuse: `R9: git merge-tree failed: ${first(mt.stderr)}` };
  const conflicts = mt.status === 1 ? [...new Set(mt.stdout.split('\n').slice(1).filter(Boolean))] : [];
  const outside = conflicts.filter((p) => !inG(p, gs));
  if (outside.length) return { refuse: `R9: the merge conflicts outside the generated set: ${outside.slice(0, 5).join(', ')}${outside.length > 5 ? ', ...' : ''} (resolve by hand in a merge commit of the same form)` };
  const show = (rev, p) => { const x = gitIn(cwd, 'show', `${rev}:${p}`); return x.status === 0 ? x.stdout : null; };
  const resolved = []; const both = [];
  for (const p of conflicts) { const r = resolveGenerated({ path: p, gs, base: show(mb, p), head: show(head, p), lane: show(T, p) }); if (r.refuse) both.push(p); else resolved.push({ path: p, side: r.side }); }
  if (both.length) return { refuse: `R9: the board and the lane both changed the authored members of generated file(s): ${both.slice(0, 5).join(', ')}${both.length > 5 ? ', ...' : ''} (resolve by hand in a merge commit of the same form)` };
  return { conflicts, resolved };
}
/**
 * The members each capture writer rebuilds rather than copies from the old file (report-capture.ts:26-31, report-page-capture.ts:38-43 and :142-153, the props goldens :179-199);
 * every other member is authored. A props golden authors only `props` (its writer is the mobile binding). Test FQ-M reads the capture sources and pins this map.
 */
export const REBUILT_MEMBERS = { golden: ['rendered_tree', 'fingerprint'], landing: ['rendered_tree', 'fingerprint'], props: ['harness', 'spec', 'surface', 'state', 'target', 'response_fixture', 'view', 'lifecycle', 'screen', 'elapsed_ms', 'checked'], whole: [] };
const familyOf = (p, gs) => {
  if (gs.landing && p === gs.landing) return 'landing';
  const dirs = (gs.family ?? []).filter((w) => w.name === 'report-capture' || w.name === 'report-page-capture').flatMap((w) => w.dirs ?? []).map((d) => d.replace(/\/+$/, ''));
  for (const d of dirs) {
    if (!p.startsWith(`${d}/`) || !p.endsWith('.json')) continue;
    const rest = p.slice(d.length + 1);
    if (/^props\/[^/]+\.json$/.test(rest)) return 'props';
    return /^[^/]+\.[^/.]+\.json$/.test(rest) ? 'golden' : 'whole';
  }
  return null;
};
/** task-527 D2: the side a conflicted generated file takes, from the texts at the merge base, the board and the lane (null when absent): { side: 'board'|'lane' } or { refuse }. */
export function resolveGenerated({ path: p, gs, base, head, lane }) {
  const fam = familyOf(p, gs);
  if (!fam) return { side: 'board' }; // any other generated output: its writer rebuilds it from the merged sources
  const drop = new Set(REBUILT_MEMBERS[fam]);
  const authored = (t) => {
    if (t === null || t === undefined) return 'absent';
    let j; try { j = JSON.parse(t); } catch { return `text ${t}`; }
    if (!j || typeof j !== 'object' || Array.isArray(j)) return JSON.stringify(j);
    return JSON.stringify(Object.keys(j).filter((k) => !drop.has(k)).sort().map((k) => [k, j[k]]));
  };
  if (authored(lane) === authored(base)) return { side: 'board' };
  if (authored(head) === authored(base)) return { side: 'lane' };
  return { refuse: `${p}: both the board and the lane changed its authored members (${fam})` };
}
/** At a step, right after git merge --no-commit: each unmerged path of G takes its side (git show and git add; a path absent on that side is removed). No checkout or restore. */
function applyResolution({ board, sha, gs, paths }) {
  const g = (...a) => gitIn(board, ...a);
  const fb = foldBase({ cwd: board, head: 'HEAD', T: sha }); // task-528 C: the step resolves on the fold base, the one mergeRefusal named
  if (!fb) return { refuse: `the merge base of HEAD and ${sha.slice(0, 9)} cannot be read (fail closed)` };
  const show = (rev, p) => { const x = g('show', `${rev}:${p}`); return x.status === 0 ? x.stdout : null; };
  const done = [];
  for (const p of paths.filter((x) => inG(x, gs))) {
    const texts = { base: show(fb, p), head: show('HEAD', p), lane: show(sha, p) };
    const r = resolveGenerated({ path: p, gs, ...texts });
    if (r.refuse) return { refuse: `the conflicted generated file ${r.refuse}; the plan did not refuse it, so the board moved since the plan; no writer ran` };
    const text = r.side === 'board' ? texts.head : texts.lane;
    const abs = path.join(board, p);
    if (text === null) {
      const rm = g('rm', '--cached', '-q', '--ignore-unmatch', '--', p);
      if (rm.status !== 0) return { refuse: `git rm --cached ${p} failed: ${first(rm.stderr)}` };
      fs.rmSync(abs, { force: true });
    } else {
      fs.mkdirSync(path.dirname(abs), { recursive: true }); fs.writeFileSync(abs, text);
      const ad = g('add', '--', p);
      if (ad.status !== 0) return { refuse: `git add ${p} failed: ${first(ad.stderr)}` };
    }
    done.push({ path: p, side: r.side });
  }
  return { done };
}
/** task-527 D1: a new untracked path is the run's own unless it is under backlog/ or docs/reports/reviews/ and outside G (another board writer's file). */
const madeIsOurs = (p, gs) => inG(p, gs) || !(p.startsWith('backlog/') || p.startsWith('docs/reports/reviews/'));
/** task-527 D1: stage the generated paths whose work tree differs from the index (deletions included), then git merge --abort. On a refusal, `blocking` names the merge's own paths outside G still unstaged (a person's edit). */
function abortOwn({ board, gs, own }) {
  const g = (...a) => gitIn(board, ...a);
  const dirty = () => g('diff', '--name-only', '--no-renames').stdout.split('\n').filter(Boolean);
  const mine = [...new Set(dirty().filter((p) => inG(p, gs)))];
  if (mine.length) { const ad = g('add', '-A', '--', ...mine); if (ad.status !== 0) return { status: ad.status, stderr: `git add failed: ${ad.stderr}`, blocking: [] }; }
  const ab = g('merge', '--abort');
  if (ab.status === 0) return { status: 0, stderr: '', blocking: [] };
  return { status: ab.status, stderr: ab.stderr, blocking: [...new Set(dirty().filter((p) => own.has(p) && !inG(p, gs)))] };
}

/** task-527 D3: a first-parent commit is walked past when it has two parents, its second parent is an ancestor of the board head, and its tree equals git merge-tree of its parents. */
export function walkPast({ board, c, head }) {
  const ps = gitIn(board, 'rev-list', '--parents', '-n', '1', c).stdout.trim().split(' ').slice(1);
  if (ps.length !== 2) return false;
  if (gitIn(board, 'merge-base', '--is-ancestor', ps[1], head).status !== 0) return false;
  const mt = gitIn(board, 'merge-tree', '--write-tree', ps[0], ps[1]);
  if (mt.status !== 0) return false;
  return mt.stdout.split('\n')[0].trim() === gitIn(board, 'rev-parse', `${c}^{tree}`).stdout.trim();
}
/** task-528 C: every merge base of head and T (git merge-base --all), or null when git fails for another reason than no base; [] when there is none. */
function mergeBases(cwd, head, T) {
  const r = gitIn(cwd, 'merge-base', '--all', head, T);
  if (r.status !== 0 && (r.status !== 1 || r.stderr.trim())) return null;
  return r.stdout.split('\n').map((x) => x.trim()).filter(Boolean);
}
/**
 * task-528 C (grounder Sonnet-Rule-F519; PLAN-528-v3 section 1): the base the fold reads for R6, R9, the resolution of conflicted generated files and the pre-registration walk.
 * No base: null (refused, fail closed). One base: it (today's result). Several (a lane whose leading step already landed, with a board commit merged into the lane): the base on T's
 * first-parent chain nearest T; when none lies on that chain, the one `git merge-base head T` prints. R8 keeps the plain base.
 */
export function foldBase({ cwd, head, T }) {
  const bases = mergeBases(cwd, head, T);
  if (!bases || !bases.length) return null;
  if (bases.length === 1) return bases[0];
  const chain = gitIn(cwd, 'rev-list', '--first-parent', T);
  if (chain.status === 0) { const set = new Set(bases); const hit = chain.stdout.split('\n').map((x) => x.trim()).find((c) => set.has(c)); if (hit) return hit; }
  const one = gitIn(cwd, 'merge-base', head, T);
  return one.status === 0 && one.stdout.trim() ? one.stdout.trim() : null;
}

// ---- task-527 section 2: --next, the run lock, the dated output file and the summary line (never pushes, never writes queue rows, never runs the station)
/** Derived constants (no ruling gives them; pending the operator's view, a no changes the constants only): the lock age before an unreadable lock is taken over, and the child bounds of a --next run. */
export { LOCK_STALE_MS }; // task-528 D4: the constant moved to rule-lists.mjs with foldLockState, re-exported here
export const CHILD_MAX_MS = { child: 30 * 60 * 1000, commit: 60 * 60 * 1000 };
const FOLDS = () => home('~/Buildo-scratch/folds');
const pad = (n) => String(n).padStart(2, '0');
const stamp = (d) => ({ day: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, hms: `${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}` });
const ageOf = (p, now) => { try { return `${Math.round((now - fs.statSync(p).mtimeMs) / 1000)} s`; } catch { return 'unknown age'; } };
const startOf = (pid) => spawnSync('ps', ['-o', 'lstart=', '-p', String(pid)], { encoding: 'utf8' }).stdout?.trim() ?? '';
const gitPath = (board, k) => path.resolve(board, gitIn(board, 'rev-parse', '--git-path', k).stdout.trim());
/** Bound one child of a --next run: on expiry state.signal is TIMEOUT, the child gets SIGTERM and after 10 seconds SIGKILL; the step's stop() path then backs the merge out (D1). */
function boundChild(c, state, argv) {
  if (!state.bounds) return { clear: () => {} };
  const ms = argv[0] === 'git' && argv[1] === 'commit' ? state.bounds.commit : state.bounds.child;
  let kill = null;
  const t = setTimeout(() => { state.signal = 'TIMEOUT'; c.kill('SIGTERM'); kill = setTimeout(() => c.kill('SIGKILL'), 10 * 1000); }, ms);
  return { clear: () => { clearTimeout(t); if (kill) clearTimeout(kill); } };
}
/** Every child's argv, exit code and full output, kept for the dated output file. */
const noteChild = (state, argv, code, out, err) => { state.out?.push(`$ ${argv.join(' ')}\nexit ${code}\n${out}${err ? `${out && !out.endsWith('\n') ? '\n' : ''}${err}` : ''}`); };
/** The run lock <board git dir>/backlog-fold.lock: one exclusive create holding the pid and its ps start time. Held or taken over by the one lock rule, rule-lists.mjs foldLockState (task-528 D4), which plan-prep and save-report read too: taken over when the text holds no pid and the file is older than LOCK_STALE_MS, when the pid is dead, or when the pid's start time differs (a recycled pid); a live pid with no start time written is held (round 1 fold p1#2, grounder Sonnet-Rule-OG527), and so is a live pid whose start time cannot be read now (never taken over as a recycled pid). */
export function takeLock(board, now = Date.now()) {
  const p = gitPath(board, 'backlog-fold.lock');
  const mine = `${process.pid} ${startOf(process.pid)}\n`;
  for (let i = 0; i < 3; i++) {
    try { fs.writeFileSync(p, mine, { flag: 'wx' }); return { path: p, release: () => { try { if (fs.readFileSync(p, 'utf8') === mine) fs.rmSync(p, { force: true }); } catch { /* already gone */ } } }; } catch (e) { if (e.code !== 'EEXIST') return { refuse: `N4: the run lock ${p} cannot be written (${e.code ?? e.message})` }; }
    const st = foldLockState(p, now);
    if (st.held) return { refuse: st.pid === null ? `N4: the run lock ${p} is held (no pid read yet, ${st.age} old)` : `N4: the run lock ${p} is held by pid ${st.pid} (${st.age} old): ${st.unread ? 'its start time could not be read, retry in a minute' : 'another fold is running'}` };
    fs.rmSync(p, { force: true }); // taken over: dead, recycled or unreadable and old
  }
  return { refuse: `N4: the run lock ${p} could not be taken` };
}
/** The start refusals of --next: a merge or index lock on the board, the operator's STOP file (RR-0945 item 1), a station suite on the board (rule-lists.mjs stationLockError, fail closed). */
export function startRefusal(board, now = Date.now()) {
  const stop = path.join(board, '.board', 'STOP');
  if (fs.existsSync(stop)) return `N8: the operator's hold file ${stop} exists (${ageOf(stop, now)} old); no fold starts until it is removed`;
  for (const k of ['MERGE_HEAD', 'index.lock']) { const p = gitPath(board, k); if (fs.existsSync(p)) return `N3: ${p} exists (${ageOf(p, now)} old): ${k === 'MERGE_HEAD' ? 'a merge is in progress on the board' : 'another git command holds the index'}`; }
  const st = stationLockError(board);
  if (st) return `N6: ${st}`;
  return null;
}
const markerOf = (l) => path.join(FOLDS(), 'failed', `${l.lane}-${String(l.tip).slice(0, 9)}.txt`);
/** The close commit time of a lane (the R4 search: the first commit of head..tip whose card is finished), for the order oldest first. */
function closeTime(board, head, l) {
  const range = gitIn(board, 'rev-list', '--reverse', `${head}..${l.tip}`).stdout.split('\n').filter(Boolean);
  const C = range.find((c) => { const x = gitIn(board, 'show', `${c}:${l.cardFile}`); return x.status === 0 && FINISHED.includes(statusOf(x.stdout)); });
  return C ? Number(gitIn(board, 'log', '-1', '--format=%ct', C).stdout.trim()) : Number.MAX_SAFE_INTEGER;
}
/** Land a plan: the F11 re-read, then each merge step through the real hooks. Returns { code, last, lines }. */
async function landPlan({ board, p, state, say, err }) {
  if (gitIn(board, 'status', '--porcelain', '--untracked-files=all').stdout !== p.status || gitIn(board, 'rev-parse', 'HEAD').stdout.trim() !== p.head) { err('backlog-fold: refused: the board moved or changed while the refusals ran; run the command again'); return { code: 3, last: p.head }; }
  let last = p.head;
  for (const [k, m] of p.merges.entries()) {
    const r = await foldStep({ board, step: { k: k + 1, sha: m.sha, message: m.message }, plan: p, state });
    for (const l of r.lines) (r.code ? err : say)(l);
    if (r.code) { if (k > 0) err(`backlog-fold: landed before the failure: ${p.merges.slice(0, k).map((x, j) => `step ${j + 1} (${x.sha.slice(0, 9)})`).join(', ')} up to ${last}`); return { code: 1, last }; }
    last = r.sha;
  }
  return { code: 0, last };
}
/** The plan lines printed for a fold (live and dry alike). */
function planLines(p) {
  const out = [`backlog-fold: lanes in the review-to-close window: ${p.window.length ? p.window.map((l) => `${l.lane} ${l.task} ${l.stage}`).join('; ') : 'none'}`];
  out.push(`backlog-fold: fold ${p.task} (${p.branch} ${p.T.slice(0, 9)}, close commit ${p.C.slice(0, 9)}) into ${BOARD_BRANCH} at ${p.head.slice(0, 9)} in ${p.merges.length} merge(s)`);
  for (const [k, m] of p.merges.entries()) out.push(`--- merge ${k + 1} of ${p.merges.length}: ${m.sha}\n${m.message}`);
  const resolvedLine = `conflicted generated: ${p.resolved.length} (board's copy ${p.resolved.filter((x) => x.side === 'board').length}, lane's copy ${p.resolved.filter((x) => x.side === 'lane').length})`; // task-527 D2, in place of "landing sample from HEAD"
  const writers = [...(p.resolved.length ? [resolvedLine] : []), ...p.gs.set.map((w) => w.run.join(' ')), ...(p.paths.some((x) => p.gs.family.some((w) => inSet(x, w))) || p.conflicts.some((x) => p.gs.family.some((w) => inSet(x, w))) ? p.gs.family.flatMap((w) => [w.run.join(' '), w.check.join(' ')]) : [])];
  out.push(`backlog-fold: writers (each only when its output is tracked): ${writers.join('; ') || 'none'}`);
  return out;
}
const queueLineOf = (p) => (p.queue.length ? `backlog-fold: queue row owed: ${p.queue.join('; ')} (the orchestrator writes it on the board)` : 'backlog-fold: no queue row owed (the card has no MB or MF id)');
/** Write the dated output file and the one summary line (a run with no candidate writes only its summary line). */
function writeRun({ when, lines, seen, summary }) {
  const s = stamp(when);
  let file = null;
  try {
    fs.mkdirSync(FOLDS(), { recursive: true });
    if (seen) { const dir = path.join(FOLDS(), s.day); fs.mkdirSync(dir, { recursive: true }); file = path.join(dir, `fold-${s.hms}-${process.pid}.txt`); fs.writeFileSync(file, `${lines.join('\n')}\n`, { flag: 'wx' }); }
    if (summary !== null) fs.appendFileSync(path.join(FOLDS(), 'fold-next.log'), `${when.toISOString()} ${summary}${file ? ` (${file})` : ''}\n`);
  } catch (e) { process.stderr.write(`backlog-fold: the run output could not be written (${e.code ?? e.message})\n`); }
  return file;
}
/**
 * --next: fold each closed lane in turn (stage "closed, fold owed"), oldest close first, each on the then-current board, through the real hooks; a refused candidate is skipped and logged;
 * the first failure is backed out (D1), its marker written, and the run stops. Exit 3 for a refused start (nothing merged), 1 for a failure, 0 otherwise.
 */
export async function foldNext({ board, dry = false, childMaxMs = CHILD_MAX_MS, now = () => new Date(), signals = { signal: null }, refreshBin = null }) {
  const lines = []; const refusals = []; let landed = 0; let seen = false; let ran = false;
  const say = (m) => { lines.push(m); process.stdout.write(`${m}\n`); };
  const err = (m) => { lines.push(m); process.stderr.write(`${m}\n`); };
  const when = now();
  const finish = (code) => { if (!dry) writeRun({ when, lines, seen, summary: `exit ${code} landed ${landed}${refusals.length ? `; refused: ${refusals.join(' | ')}` : ''}` }); return code; };
  const start = startRefusal(board, when.getTime());
  if (start) { refusals.push(start); err(`backlog-fold: refused: ${start}`); return finish(3); }
  const lock = dry ? null : takeLock(board, when.getTime());
  if (lock?.refuse) { refusals.push(lock.refuse); err(`backlog-fold: refused: ${lock.refuse}`); return finish(3); }
  try {
    const live = liveLanes(board);
    for (const e of live.errors) { refusals.push(`cannot read lane ${e.lane}: ${e.error}`); err(`backlog-fold: cannot read lane ${e.lane} (${e.worktree}): ${e.error}; skipped`); }
    const head = gitIn(board, 'rev-parse', 'HEAD').stdout.trim();
    const cands = live.lanes.filter((l) => l.stage === 'closed, fold owed').map((l) => ({ ...l, at: closeTime(board, head, l) })).sort((a, b) => a.at - b.at || a.lane.localeCompare(b.lane));
    seen = cands.length > 0;
    for (const l of cands) {
      if (fs.existsSync(markerOf(l))) { say(`backlog-fold: ${l.lane} skipped: it failed at its tip ${l.tip.slice(0, 9)} (${markerOf(l)}); it is tried again when its tip changes`); continue; }
      const p = planFold({ board, lane: l.lane, branchArg: null, bodyText: null });
      if (p.refuse) {
        if (/^R[12]:/.test(p.refuse)) { refusals.push(p.refuse); err(`backlog-fold: refused: ${p.refuse}`); return finish(3); }
        refusals.push(`${l.lane}: ${p.refuse}`); err(`backlog-fold: ${l.lane} skipped: ${p.refuse}`); continue;
      }
      for (const m of planLines(p)) say(m);
      if (dry) { say('backlog-fold: dry run: nothing written'); continue; }
      const state = { signal: signals.signal, child: null, bounds: childMaxMs, out: [] };
      signals.current = state;
      const r = await landPlan({ board, p, state, say, err });
      for (const o of state.out) lines.push(o);
      if (r.code === 3) { // task-528 commit 7, pile (a): landPlan's re-read refused (nothing merged): that lane is a refused candidate, logged, with no marker, and the run goes on
        const why = [...lines].reverse().find((x) => x.startsWith('backlog-fold: refused: '))?.slice('backlog-fold: refused: '.length) ?? 'refused before the merge (exit 3)';
        refusals.push(`${l.lane}: ${why}`); err(`backlog-fold: ${l.lane} skipped: ${why}`); continue;
      }
      if (r.code) {
        let unwritten = null; // task-528 commit 7, pile (b): only EEXIST means the marker is there; any other error is said, and the same failing merge is retried on the next run
        try { fs.mkdirSync(path.dirname(markerOf(l)), { recursive: true }); fs.writeFileSync(markerOf(l), `${lines.join('\n')}\n`, { flag: 'wx' }); } catch (e) { if (e?.code !== 'EEXIST') { unwritten = e?.code ?? first(e?.message ?? e); err(`backlog-fold: ${l.lane}: the marker ${markerOf(l)} was not written (${unwritten}); the same failing merge is tried again on the next run`); } }
        refusals.push(`${l.lane}: ${[...lines].reverse().find((x) => x.startsWith('backlog-fold: FAILED')) ?? `failed (exit ${r.code})`}`);
        if (unwritten) refusals.push(`${l.lane}: marker not written, will retry (${unwritten})`);
        return finish(r.code);
      }
      landed++;
      say(`backlog-fold: ${l.lane} landed ${p.task} at ${r.last}`); say(`backlog-fold: station owed on ${r.last}`); say(queueLineOf(p));
    }
    ran = true;
  } catch (e) { // round 1 fold p1#4: a throw that escapes foldStep's own back-out is kept, said and counted
    for (const o of signals.current?.out ?? []) lines.push(o);
    const why = `threw: ${first(e && e.stack ? e.stack : e, 3)}`;
    err(`backlog-fold: ${why}`); refusals.push(why);
    return finish(1);
  } finally { lock?.release?.(); }
  // task-528 E1 (PLAN-528-v3 section 5): every run that did not refuse its start or fail refreshes the waiting cards after the lock is released (a dry run writes nothing)
  if (ran && !dry && (await afterRun({ board, signals, childMaxMs, refreshBin, say, err, lines })) > 0) seen = true;
  return finish(0);
}

/**
 * task-527 section 3 (RR-0936 item 3; grounder point 5): the fold a lane's close proves; it changes no ref, index or work tree (git merge-tree --write-tree adds unreferenced tree objects), with every git call through gitIn (gitFreeEnv, so a hook's GIT_INDEX_FILE never reaches it).
 * R6 (the card blob at the board head against the merge base; empty at either side refuses) and R9 (merge-tree conflicts outside G, a both-sides authored change inside it), the code planFold runs.
 * Returns one refusal line or null. check-lane-close.mjs imports it; this file never imports the close check statically (the refresh step below imports planGateAt at run time, as backlog-next.mjs:59 does).
 */
export function foldProof({ cwd, head, tip, cardRel }) {
  const mb = foldBase({ cwd, head, T: tip }); // task-528 C: the close proves the base the fold reads
  if (!mb) return `the merge base of ${head} and ${tip} cannot be read (no merge base, or git failed; fail closed)`;
  const task = /^(task-\d+)/i.exec(path.posix.basename(String(cardRel ?? '')))?.[1]?.toLowerCase() ?? String(cardRel);
  const r6 = cardEditRefusal({ cwd, head, mb, cardRel, task, T: tip });
  if (r6) return r6;
  const gs = generatedSet((p) => { const x = gitIn(cwd, 'show', `${head}:${p}`); return x.status === 0 ? x.stdout : null; });
  const r9 = mergeRefusal({ cwd, head, T: tip, mb, gs });
  return r9.refuse ?? null;
}

// ---- task-528 E1 (PLAN-528-v3 sections 4 E1 and 5; Spec 137 7.7): the refresh step after a run, outside the fold lock, and the board status file. The tool rules nothing: a refused card's
// owed ids and lenses go to one separate grounder (Spec 08 section 7 rule 4). The status file is a view rewritten whole by a rename; it never changes the run's exit code.
const STATUS_FILE = () => home('~/Buildo-scratch/backlog-pilot/BOARD-STATUS-FOLD.txt');
const REFRESH_BIN = path.join(path.dirname(fileURLToPath(import.meta.url)), 'rule-lists.mjs');
/** The waiting cards (LATER or WAITS) with docs/reports/reviews/<id>/GROUNDER-PLAN.md at HEAD, each with the lane of that file's Lane header (first 25 lines, the backlog-next.mjs:72-73 form), or an error. One function serves the refresh and the status file (Q3). */
export function waitingCards(board) {
  const out = [];
  for (const t of readItems(board)) {
    if (t.draft || !['LATER', 'WAITS'].includes(String(t.fm.status ?? '').toUpperCase())) continue;
    const rel = `docs/reports/reviews/${t.id}/GROUNDER-PLAN.md`;
    const gp = gitIn(board, 'show', `HEAD:${rel}`);
    if (gp.status !== 0) { if (!/does not exist|exists on disk, but not in/.test(gp.stderr)) out.push({ id: t.id, lane: null, error: `${rel} cannot be read at HEAD: ${first(gp.stderr)}` }); continue; }
    const lane = /^\s*Lane:\s*(.+?)\s*$/m.exec(gp.stdout.split('\n').slice(0, 25).join('\n'))?.[1] ?? null;
    out.push(lane ? { id: t.id, lane } : { id: t.id, lane: null, error: `no "Lane:" header in the first 25 lines of ${rel}` });
  }
  return out;
}
/** The push verdict of the board with pushCheck's reads (pushCheck itself is unchanged): "clear", "blocked: <lane task stage>; ..." or "unread: <lane (error)>; ...". It prints nothing. */
export function pushState(board) {
  const { lanes, errors } = liveLanes(board);
  const unread = errors.map((e) => `${e.lane} (${e.error})`);
  const blocked = [];
  for (const l of lanes) {
    const lg = gitIn(board, 'log', '--format=%x00%H', '--name-only', '--no-renames', `HEAD..${l.tip}`);
    if (lg.status !== 0) { unread.push(`${l.lane} (${first(lg.stderr)})`); continue; }
    const paths = lg.stdout.split('\0').map((x) => x.trim()).filter(Boolean).flatMap((x) => x.split('\n').filter(Boolean).slice(1));
    if (paths.some((x) => !x.startsWith('docs/reports/') && !x.startsWith('backlog/'))) blocked.push(`${l.lane} ${l.task} ${l.stage}`);
  }
  if (unread.length) return `unread: ${unread.join('; ')}`;
  return blocked.length ? `blocked: ${blocked.join('; ')}` : 'clear';
}
/** The result of one refresh child, from its own output lines (rule-lists.mjs refreshPhase): owed ids and lenses, a committed record, nothing, or the first refusal line. */
function refreshResult({ code, out, err, timedOut, ms }) {
  if (timedOut) return `timed out after ${ms} ms`;
  const owed = /^plan-prep refresh: owed: (.*)$/m.exec(err)?.[1];
  if (owed) { const ids = [...owed.matchAll(/(?:^|; )(lens \S+|[^\s;()]+#\d+) \(/g)].map((m) => m[1]); return `owed: ${ids.join(', ') || first(owed)}`; }
  const done = /^plan-prep refresh: committed (\S+)/m.exec(out)?.[1];
  if (done) return `committed ${done}`;
  if (code === 0) return 'nothing';
  const lines = `${err}\n${out}`.split('\n').map((x) => x.trim()).filter(Boolean);
  return `refused: ${lines.find((x) => x.startsWith('plan-prep')) ?? lines[0] ?? `exit ${code}`}`;
}
/** One detached child in its own process group, bounded by `ms`: on expiry the group gets SIGTERM and after 10 seconds SIGKILL. Its argv, exit and output go to `children`. */
function refreshChild({ board, id, lane, bin, ms, children }) {
  const argv = [process.execPath, bin, 'plan-prep', 'refresh', '--task', id, '--lane', lane, '--board', board];
  return new Promise((resolve) => {
    let out = ''; let err = ''; let timedOut = false; let kill = null; let t = null;
    const end = (code) => { clearTimeout(t); if (kill) clearTimeout(kill); children.push(`$ ${argv.join(' ')}\nexit ${code}\n${out}${err}`); resolve(refreshResult({ code, out, err, timedOut, ms })); };
    let c;
    try { c = spawn(argv[0], argv.slice(1), { cwd: board, detached: true, stdio: ['ignore', 'pipe', 'pipe'], env: gitFreeEnv() }); } catch (e) { err = String(e?.message ?? e); end(1); return; }
    const group = (sig) => { try { process.kill(-c.pid, sig); } catch { /* the group has ended */ } };
    t = setTimeout(() => { timedOut = true; group('SIGTERM'); kill = setTimeout(() => group('SIGKILL'), 10 * 1000); }, ms);
    c.stdout.on('data', (d) => { out += d; }); c.stderr.on('data', (d) => { err += d; });
    c.on('error', (e) => { err += `${e.message}\n`; end(1); });
    c.on('close', (code, sig) => end(code ?? sig));
  });
}
/**
 * The refresh step: for each waiting card whose launch gate (planGateAt, imported at run time) refuses, one child `node rule-lists.mjs plan-prep refresh --task <id> --lane <lane> --board <board>`,
 * never --remake (Q1), one at a time, bounded by childMaxMs.commit; a signal (signals.signal) stops further children. Returns { before, after, header, lines, children }; it never throws.
 * refreshBin is a test-only seam (unset: rule-lists.mjs beside this file).
 */
export async function refreshWaiting({ board, signals = { signal: null }, childMaxMs = CHILD_MAX_MS, refreshBin = null, now = () => new Date() }) {
  const head = () => gitIn(board, 'rev-parse', 'HEAD').stdout.trim();
  const before = head();
  let verdict;
  try { verdict = pushState(board); } catch (e) { verdict = `unread: ${first(e?.message ?? e)}`; }
  const header = `board ${before} at ${now().toISOString()} push ${verdict}`;
  const lines = []; const children = [];
  let cards = [];
  try { cards = waitingCards(board); } catch (e) { lines.push(`(board) read error: ${first(e?.message ?? e)}`); }
  let gateAt = null;
  for (const c of cards) {
    if (c.error) { lines.push(`${c.id} - read error: ${c.error}`); continue; }
    try {
      gateAt ??= (await import('../hooks/check-lane-close.mjs')).planGateAt;
      const g0 = gateAt({ board, taskId: c.id, lane: c.lane });
      let refresh = 'nothing';
      // task-541 P4: a gate that refuses only for claimed ids starts no child (refresh cannot repair an id claim)
      if (g0.errors.length) refresh = signals.signal ? `not run: stopped by ${signals.signal}` : g0.errors.every((e) => e.startsWith('ids: ')) ? 'not run: ids only' : await refreshChild({ board, id: c.id, lane: c.lane, bin: refreshBin ?? REFRESH_BIN, ms: childMaxMs.commit, children });
      const g = refresh === 'nothing' || refresh.startsWith('not run') ? g0 : gateAt({ board, taskId: c.id, lane: c.lane });
      lines.push(`${c.id} ${c.lane} ${g.errors.length ? `refused ${g.errors.length}: ${first(g.errors[0])}` : 'gate ok'} refresh: ${refresh}`);
    } catch (e) { lines.push(`${c.id} ${c.lane} read error: ${first(e?.message ?? e)}`); }
  }
  return { before, after: head(), header, lines, children };
}
/** Write the status file whole: a temp name, then a rename. Returns null, or the first line of the error (the temp is unlinked and the old file left). */
function writeStatus(body) {
  const file = STATUS_FILE();
  const tmpF = path.join(path.dirname(file), `.BOARD-STATUS-FOLD.${process.pid}.tmp`);
  try { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(tmpF, `${body.join('\n')}\n`); fs.renameSync(tmpF, file); return null; } catch (e) {
    try { fs.rmSync(tmpF, { force: true }); } catch { /* nothing to remove */ }
    return first(e?.message ?? e);
  }
}
/** After a run (--next or --lane): the refresh step, "board head after refresh" when it committed, the status file, and the same lines (with every child's output) in the run's lines. Returns the child count. */
async function afterRun({ board, signals, childMaxMs, refreshBin, say, err, lines }) {
  try {
    const r = await refreshWaiting({ board, signals, childMaxMs, refreshBin });
    lines.push(...r.children);
    if (r.after !== r.before) say(`backlog-fold: board head after refresh ${r.after}`);
    const body = [r.header, `head after refresh ${r.after}`, ...r.lines];
    lines.push(...body);
    const e = writeStatus(body);
    if (e) err(`backlog-fold: status not written: ${e}`);
    return r.children.length;
  } catch (e) { err(`backlog-fold: the refresh step threw: ${first(e && e.stack ? e.stack : e, 3)}`); return 0; }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().then((c) => { process.exitCode = c; }, (e) => { process.stderr.write(`backlog-fold: ${e && e.stack ? e.stack.split('\n').slice(0, 3).join(' ') : e}\n`); process.exitCode = 1; });
