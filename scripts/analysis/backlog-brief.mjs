#!/usr/bin/env node
// G1 brief from the task (Backlog-home plan v8.1 section 3): emits the lane brief from the Backlog task file, so a brief is never hand-written
// in scratch. Prints the TKT-1 header (Spec 08 11.9, 08_agents.md:504), the quoted rules from the task's acceptance criteria and decisions,
// scope, done-condition (the AC list), max_fix_rounds, the Spec 137 rule 3 line, the Spec 08 substrate lines, the take order, the review
// command and the close step; and writes the review context file docs/reports/reviews/<task>/context-rN.md (sha256 in the brief).
// Usage: node scripts/analysis/backlog-brief.mjs --task task-N --lane <name> [--stage N] [--root <dir>] [--board <dir>] [--date YYYY-MM-DD]
// --board <dir>: read the decisions from that board checkout (<dir>/backlog/decisions) instead of <root>; a lane re-runs the brief each review round so the context holds the rulings as they are then (task-432, RR-0378 step 5).
// --planner (task-493 D8, RR-0711): print the planner brief (board HEAD, the card view command, the Files-once rule, the known traps of Spec 137 section 7.6 and the line the plan carries) and write NO file;
// a card with no type, or a non-code type naming code files, is refused first (F4).
// --grounder plan|out [--dir <folder>] (task-498 C1, RR-0751): print the grounder and seat form from the close check's own exports (headers, Ruled lines, verdict form, cite rules, the Validation labels
// (out), the Seat, fold-check and Plan lines (plan), the outcome forms) and write NO file; a lens output whose strict and loose finding counts differ is refused first (exit 3, orchestrator item 41).
// --planner and --grounder read Spec 137 7.6 and the HEAD from --board when it is given (task-493 round 2 p1#3).
// Rules: Spec 08 TKT-1 (08_agents.md:504), Spec 08 section 7 rule 10 (a) (:341), Spec 137 rule 3 (137_mcqueue.md:84); RR-0207, RR-0212.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { args, asList, descriptionOf, die, parseFM, planLabels, readItems, REPO, sha256, today } from './backlog-lib.mjs';
import { codeTypeError, filesText, findingsReport, gitFreeEnv, isLensOutput, isLight, knownTraps, nextRecord } from './rule-lists.mjs';

// task-375 A3: the committed context file is passed to the review tool with one --section per CONTEXT_SECTIONS entry
const sectionFlags = createRequire(import.meta.url)('../lib/review-template.js').CONTEXT_SECTIONS.map((x) => `--section "${x}"`).join(' ');
const a = args();
const root = path.resolve(a.root || REPO);
// task-432: --board given must be a board checkout with backlog/decisions; a bare --board or a missing directory dies, never a silent fallback to <root>
if (a.board === true || a.board === '') die('backlog-brief: --board needs a directory (the board checkout whose backlog/decisions is read)');
const boardDir = a.board === undefined ? null : path.resolve(a.board);
if (boardDir && !fs.existsSync(path.join(boardDir, 'backlog/decisions'))) die(`backlog-brief: --board ${boardDir} has no backlog/decisions directory`);
const date = a.date && a.date !== true ? a.date : today();
const taskId = String(a.task === true ? '' : a.task ?? '').toLowerCase();
const lane = String(a.lane === true ? '' : a.lane ?? '');
const stage = a.stage && a.stage !== true ? a.stage : '1';
if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date)) || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/.test(lane) || !/^\d{1,3}$/.test(String(stage))) die('backlog-brief: --date must be YYYY-MM-DD, --lane a plain name (letters, digits, . _ -), --stage a number');
if (!/^task-\d+$/.test(taskId) || !lane) die('backlog-brief: usage: --task task-N --lane <name> [--stage N] [--root <dir>] [--board <dir>] [--date YYYY-MM-DD] [--planner] [--grounder plan|out [--dir <folder>]]');
const t = readItems(root).find((x) => x.id === taskId);
if (!t) die(`backlog-brief: ${taskId} not found: no such task file under ${path.join(root, 'backlog/tasks')}`);
// task-493 round 2 p1#3: the board's 7.6 and HEAD when --board is given, else the root's
const headRoot = boardDir ?? root;
if (a.grounder !== undefined) process.exit(await grounderBrief());
if (a.reviewer !== undefined) process.exit(await reviewerBrief()); // task-540 G
if (a.planner !== undefined) {
  const ty = String(t.fm.type ?? '').toLowerCase();
  if (!ty) die(`backlog-brief: ${taskId} has no type: set it first with backlog task edit ${taskId} --type build (or fix); a card with no type gets no plan review and no launch gate`);
  const cte = codeTypeError(taskId, ty, t.body);
  if (cte) die(`backlog-brief: ${cte}`);
  const kt = knownTraps(headRoot);
  if (!kt) die(`backlog-brief: ${headRoot} holds no Spec 137 section 7.6 (Known traps for planners): the planner brief cannot carry the traps`);
  const hd = spawnSync('git', ['rev-parse', 'HEAD'], { cwd: headRoot, encoding: 'utf8', env: gitFreeEnv() });
  await new Promise((r) => process.stdout.write(`${[
    `PLANNER BRIEF: ${taskId} (${String(t.fm.title)}), type ${ty}, planned lane ${lane}`,
    `Board HEAD: ${hd.status === 0 ? hd.stdout.trim() : 'unknown (not a git checkout)'} (${headRoot}); read every cite at this head`,
    `Read the card first: backlog task view ${taskId} --plain`,
    'The Files line is written once, in the Description, and names every path the work changes, generated outputs included (scripts/hooks/check-task-files.mjs); the plan refers to it and never repeats it.',
    'Check every trap below. The plan carries the line below and a Known traps block, one line per trap: "n: applies, <where in the plan>" or "n: not applicable, <reason of 30 or more characters>"; plan-prep review refuses a plan without both.',
    kt.text,
    // task-541 (RR-1085): the plan-stage tools the planner runs; the failure cases, the quote forms and the Table line are printed above from 7.6 itself
    `Readers of the Files line (plan-prep review refuses a reader that is neither on the Files line nor named in the plan): node scripts/analysis/plan-readers.mjs --task ${taskId}; a reader the work does not change is named "<path>: not changed, <reason of 30 or more characters>" (a folder line "<folder>/: not changed, <reason>" covers tests, goldens and count or pin tests under it)`,
    'Ids the plan claims, one line (the launch gate re-checks each against the ids ledger and migrations/): "Ids claimed: none" or "Ids claimed: MF-141, FE-70, MB-122, migration 347"',
    'Copy a mock value or ruling text by script: node scripts/analysis/rule-lists.mjs quote (--ruling RR-NNNN | --mock <file>) --find "<text>"',
    'The line the plan carries:',
    kt.line,
  ].join('\n')}\n`, r)); // round 1 fix p1#2 (the same pattern): the exit waits for the flush
  process.exit(0);
}

const title = String(t.fm.title);
const refs = asList(t.fm.references);
const rowId = refs.map((r) => /(?:^|\s)ROW:((?:MB|MF)-\d+[a-z]?)/.exec(r)?.[1]).find(Boolean) ?? /^((?:MB|MF)-\d+[a-z]?)\b/.exec(title)?.[1];
const planId = planLabels(t)[0];
const label = asList(t.fm.labels).includes('queue-row') && rowId ? rowId : (planId ?? rowId ?? 'no plan id');

// Acceptance criteria: the checkbox lines between the AC markers.
const acBlock = /<!-- AC:BEGIN -->([\s\S]*?)<!-- AC:END -->/.exec(t.body)?.[1] ?? '';
const ac = acBlock.split('\n').map((l) => /^- \[[ x]\] #(\d+) (.*)$/.exec(l)).filter(Boolean).map((m) => ({ n: m[1], text: m[2] }));
// Rules: every `"quote" (cite)` found in the AC lines, plus the decisions the task names.
const rules = [];
for (const c of ac) for (const m of c.text.matchAll(/"([^"]+)"\s*\(([^)]+)\)/g)) rules.push(`"${m[1]}" (${m[2]})`);
const decDir = path.join(boardDir ?? root, 'backlog/decisions');
const decisions = (fs.existsSync(decDir) ? fs.readdirSync(decDir).filter((f) => f.endsWith('.md')).sort() : []).map((f) => {
  const text = fs.readFileSync(path.join(decDir, f), 'utf8'); const { fm, body } = parseFM(text);
  const q = /verbatim, [^:]*: "([^"]+)"/.exec(body)?.[1]; const cite = /^Cite: (.*)$/m.exec(body)?.[1];
  return { title: String(fm.title), body, quote: q, cite };
});
const named = decisions.filter((d) => { const rr = /^(RR-\d+)/.exec(d.title)?.[1]; return rr && t.body.includes(rr); });
for (const d of named) if (d.quote) rules.push(`${d.title}: "${d.quote}" (${d.cite ?? 'cite in the decision'})`);

// The review context file (written from the task, its docs and its decisions; sha256 goes in the brief).
// task-375 A5: one context file per review round, context-rN.md, N = the context-r*.md files already there + 1; an earlier round's file is never overwritten.
const ctxDir = path.join(root, 'docs/reports/reviews', taskId);
const round = createRequire(import.meta.url)('../lib/review-template.js').contextRound(ctxDir);
const ctxRel = `docs/reports/reviews/${taskId}/context-r${round}.md`;
const docs = asList(t.fm.documentation);
// task-375 A1: the Implementation Plan and Implementation Notes fields of the task, headings inside the text demoted so they cannot end the section.
const fieldOf = (name) => (new RegExp(`<!-- SECTION:${name}:BEGIN -->\\n?([\\s\\S]*?)\\n?<!-- SECTION:${name}:END -->`).exec(t.body)?.[1] ?? '').trim().replace(/^#{1,6} /gm, '#### ') || '(none)';
// ---- McLane context pack (task-309 R8d, RR-0235 "linked with all the relevant data"): milestone text, document sections, decisions, prior reviews, dependencies.
const CAP_TOTAL = 120 * 1024; const CAP_BLOCK = 12 * 1024; const CAP_SUMMARY = 4000;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const namesId = (text, id, flags = '') => !!id && new RegExp(`(?<![\\w.-])${esc(String(id))}(?![\\w-]|\\.\\d)`, flags).test(text);
const safeDecode = (s) => { try { return decodeURIComponent(s); } catch { return s; } };
const rel = (p) => path.relative(root, p) || p;
const ls = (dir) => { try { return fs.readdirSync(dir); } catch { return []; } };
const readText = (p) => { try { return fs.readFileSync(p, 'utf8'); } catch { return null; } };

// (1) milestone: the file whose id or title is the task's milestone.
const msKey = String(t.fm.milestone ?? '').trim().toLowerCase();
const msDir = path.join(root, 'backlog/milestones');
const ms = msKey ? ls(msDir).filter((f) => f.endsWith('.md')).sort().map((f) => parseFM(readText(path.join(msDir, f)) ?? '')).find((m) => [m.fm.id, m.fm.title].some((v) => String(v ?? '').trim().toLowerCase() === msKey)) : undefined;
const msSection = ms
  ? [`${ms.fm.id} ${ms.fm.title}`, '', ms.body.trim().replace(/^## /gm, '### ')]
  : [`(no milestone file for "${t.fm.milestone ?? 'none'}" under backlog/milestones)`];

// (2) documents: links from the task's documentation list and the milestone's Documents section; "path#L10-20", "path#Section title" or bare path.
const linkOf = (s) => (/\]\(([^)]+)\)/.exec(String(s))?.[1] ?? String(s)).trim();
const msLinks = ms ? (/^##+ Documents[^\n]*\n([\s\S]*?)(?=\n## |(?![\s\S]))/im.exec(ms.body)?.[1] ?? '').split('\n').map((l) => /^\s*[-*]\s+(.+)$/.exec(l)?.[1]).filter(Boolean).map(linkOf) : [];
const links = [...new Set([...docs.map(linkOf), ...msLinks].filter(Boolean))];
const fence = (body) => { const n = Math.max(2, ...[...body.matchAll(/^~+/gm)].map((m) => m[0].length)) + 1; return '~'.repeat(n); };
function docBlock(link) {
  const [p0, ...fr] = link.split('#'); const p = p0.trim(); const frag = safeDecode(fr.join('#')).trim();
  if (/^https?:\/\//i.test(p)) return `### ${p}\n(not a local file; read it at ${p})`;
  const abs = p.startsWith('~/') ? path.join(os.homedir(), p.slice(2)) : path.resolve(root, p.replace(/^origin:/, ''));
  let text; try { text = fs.readFileSync(abs, 'utf8'); } catch (e) { return `### ${p} (not readable: ${e.code ?? e.message}; read it at ${p})`; }
  const all = text.split('\n'); if (all.at(-1) === '') all.pop();
  if (!all.length) return `### ${p} (empty file)`;
  let from = 1; let to = all.length; let note = '';
  const lr = /^L(\d+)(?:-L?(\d+))?$/.exec(frag);
  if (lr) { from = Number(lr[1]); to = lr[2] ? Number(lr[2]) : from; if (from > to) [from, to] = [to, from]; from = Math.max(1, from); to = Math.min(to, all.length); if (from > to) { from = 1; to = all.length; note = ` (range ${frag} is outside the file)`; } else if (Number(lr[2] ?? lr[1]) > all.length) note = ` (range ${frag} runs past the end of the file)`; }
  else if (frag) {
    const head = (l) => /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(l);
    const i = all.findIndex((l) => head(l)?.[2].toLowerCase() === frag.toLowerCase());
    if (i < 0) note = ` (section "${frag}" not found)`;
    else { const lvl = head(all[i])[1].length; let e = all.length; for (let k = i + 1; k < all.length; k++) { const h = head(all[k]); if (h && h[1].length <= lvl) { e = k; break; } } from = i + 1; to = e; }
  }
  let bytes = 0; let last = from - 1; const kept = [];
  for (let k = from; k <= to; k++) { const line = all[k - 1].slice(0, 4000); bytes += Buffer.byteLength(line) + 1; if (bytes > CAP_BLOCK && k > from) break; kept.push(line); last = k; }
  const body = kept.join('\n'); const f = fence(body);
  return `### ${p} lines ${from}-${last} of ${all.length}${note}${last < to ? ' (cut at 12 KB)' : ''}\n${f}\n${body}\n${f}\n(read the rest at ${p})`;
}
const docSection = [`Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.`, ''];
let used = 0;
for (const l of links) {
  const b = docBlock(l); const size = Buffer.byteLength(b) + 2;
  if (used + size > CAP_TOTAL) { const o = `### ${l.split('#')[0]}\n(omitted: total cap of 120 KB reached; read it at ${l.split('#')[0]})`; used += Buffer.byteLength(o) + 2; docSection.push(o, ''); continue; }
  used += size; docSection.push(b, '');
}
if (!links.length) docSection.push('(no linked documents)', '');

// (3) decisions whose title or body names the task id, a plan id, the ROW id, or an RR id the task body names (today's rule); the operator quote and cite for each.
const keys = [taskId, ...planLabels(t), rowId].filter(Boolean);
const hits = decisions.map((d) => {
  const why = keys.filter((k) => namesId(`${d.title}\n${d.body}`, k, k === taskId ? 'i' : ''));
  const rr = /^(RR-\d+)/.exec(d.title)?.[1]; if (rr && t.body.includes(rr)) why.push(rr);
  return { d, why };
}).filter((h) => h.why.length);
const decSection = hits.length ? hits.map(({ d, why }) => `- ${d.title} (names ${why.join(', ')}) — ${d.quote ? `"${d.quote}" (${d.cite ?? 'cite in the decision'})` : '(no operator quote recorded)'}`) : ['- (none)'];

// (4) prior reviews and lane reports for the task and each dependency.
const depAll = asList(t.fm.dependencies).map((x) => String(x).toLowerCase());
const depIds = depAll.filter((x) => /^task-\d+(\.\d+)*$/.test(x));
const lanesDir = path.join(root, 'docs/reports/lanes');
const laneReports = ls(lanesDir).flatMap((a) => ls(path.join(lanesDir, a)).map((b) => path.join(lanesDir, a, b, 'REPORT.md'))).map((p) => ({ p, text: readText(p) })).filter((r) => r.text !== null);
const priorSection = [];
for (const id of [taskId, ...depIds]) {
  const rd = path.join(root, 'docs/reports/reviews', id);
  const revs = ls(rd).filter((f) => f.endsWith('.md') && !/^context-.*\.md$/.test(f)).sort();
  const reps = laneReports.filter((r) => namesId(r.text, id, 'i')).map((r) => rel(r.p)).sort();
  priorSection.push(`### ${id}${id === taskId ? ' (this task)' : ' (dependency)'}`, ...revs.map((f) => `- ${rel(path.join(rd, f))}`), ...reps.map((f) => `- ${f} (lane report naming ${id})`));
  if (!revs.length && !reps.length) priorSection.push('- (none)');
}

// (5) dependencies: id, title, status and the Final Summary.
const everyItem = readItems(root, { drafts: true });
const finalOf = (x) => (/<!-- SECTION:FINAL_SUMMARY:BEGIN -->\n?([\s\S]*?)\n?<!-- SECTION:FINAL_SUMMARY:END -->/.exec(x.body)?.[1] ?? /^##+ Final Summary\s*\n([\s\S]*?)(?=\n## |(?![\s\S]))/im.exec(x.body)?.[1] ?? '').trim();
const depSection = depIds.length ? depIds.flatMap((id) => {
  const x = everyItem.find((y) => y.id === id);
  if (!x) return [`- ${id}: (no such task or draft file)`];
  const fin = finalOf(x);
  return [`- ${id} ${x.fm.title} · status: ${x.fm.status}`, `  final summary: ${fin ? (fin.length > CAP_SUMMARY ? `${fin.slice(0, CAP_SUMMARY)} ... (cut; read the rest in ${rel(x.file)})` : fin) : '(none yet)'}`];
}).concat(depAll.filter((x) => !depIds.includes(x)).map((x) => `- ${JSON.stringify(x)}: (not a task id; skipped)`)) : ['- (none)'];

const ctx = [
  `# Review context for ${taskId} (${label}) written ${date} by backlog-brief.mjs (round ${round})`, '',
  `## Task`, `${taskId} ${title}`, `status: ${t.fm.status} · milestone: ${t.fm.milestone ?? 'none'} · assignee: ${asList(t.fm.assignee).join(', ') || 'none'} · labels: ${asList(t.fm.labels).join(', ')}`, '',
  `## Description`, descriptionOf(t).trim() || '(none)', '',
  `## Acceptance criteria`, ...ac.map((c) => `- #${c.n} ${c.text}`), '',
  `## Implementation Plan`, fieldOf('PLAN'), '',
  `## Implementation Notes`, fieldOf('NOTES'), '',
  `## References`, ...(refs.length ? refs.map((r) => `- ${r}`) : ['- (none)']), '',
  `## Documents`, ...(docs.length ? docs.map((d) => `- ${d}`) : ['- (none)']), '',
  `## Decisions in force (titles; the ones this task names carry the operator's words)`,
  ...decisions.map((d) => `- ${d.title}${named.includes(d) && d.quote ? ` — "${d.quote}" (${d.cite})` : ''}`), '',
  `## Milestone`, ...msSection, '',
  `## Document sections`, ...docSection,
  `## Decisions naming this task`, ...decSection, '',
  `## Prior reviews and lane reports`, ...priorSection, '',
  `## Dependencies`, ...depSection, '',
].join('\n');
fs.mkdirSync(path.dirname(path.join(root, ctxRel)), { recursive: true });
fs.writeFileSync(path.join(root, ctxRel), ctx);
const ctxSha = sha256(Buffer.from(ctx)).slice(0, 12);

const laneArg = `@lane-${lane}`;
const out = [
  `Ticket: ${taskId} (${label}) · lane ${lane} · stage ${stage}`,
  `Rule: ${rules.length ? rules.map((r) => `\n  - ${r}`).join('') : 'none quoted in the task (the task is a card for the missing rule, MBQ:107)'}`,
  `Scope: ${taskId} only: ${title}${t.fm.milestone ? ` (milestone ${t.fm.milestone})` : ''}. Wider scope is a new task, not a longer brief (TKT-1, Spec 08 section 11.9).`, // task-540: by id, no line number (the Spec 08 note of task-540 moves the lines below section 7)
  `Done-condition: every acceptance criterion below is checked with evidence, and the definition of done of the config holds:`,
  ...(ac.length ? ac.map((c) => `  #${c.n} ${c.text}`) : [`  (none found in ${t.file})`]), // T8 (task-453): an empty AC block is said, not left blank
  `max_fix_rounds: 2`,
  '',
  // T1 (task-453): a lane build or fix task closes in two commits (Spec 137 Rule 3 as amended, 137_mcqueue.md:98); another type keeps the line as it was
  ['build', 'fix'].includes(String(t.fm.type ?? '').toLowerCase())
    ? `Status line (Spec 137 rule 3 as amended by its note of 2026-11-20, 137_mcqueue.md:98): the work lands first; the closing commit carries only the lane report dir, the review context dir, the task file and the decision record. Every code commit carries "Task: ${taskId}" and the task file in the same diff (hook check-backlog-task.mjs).`
    : `Status line (Spec 137 rule 3, docs/specs/00-architecture/137_mcqueue.md:84): "The status line changes in the same commit as the work." Every code commit carries "Task: ${taskId}" and the task file in the same diff (hook check-backlog-task.mjs).`,
  `Substrate (Spec 08 08_agents.md:334): "NEVER run one generic pass" - run the lens set in parallel, each a narrow prompt; and (08_agents.md:339): "spend tool-bearing Claude only when live tree / DB / git tools are strictly required".`,
  '',
  `Take order:`,
  `  1. backlog task edit ${taskId} -s RUNNING -a ${laneArg}`,
  // task-547 (Spec 137 7.1): a card marked Path: light gets one line in place of the two plan lines; an unmarked card keeps both byte for byte
  ...(isLight(t.body) ? ['  2. This card is marked Path: light (Spec 137 7.1): it has no plan stage and no plan review, whatever a standing rule says. Build from the Description and its Files line, run no --plan, go to red tests, then the single output review. After a report words edit regenerate in the order Spec 137 7.1 gives.'] : [
  `  2. If the task's Implementation Plan field already holds a plan (reviewed, ruled and checked before launch), build that plan and do NOT run --plan; only a task with no plan runs: backlog task edit ${taskId} --plan "<numbered steps, one per acceptance criterion>"`,
  `  The plan is the task text at launch, checked before launch (plan evidence folder, grounder file and seat reports on the board; the launch gate refuses otherwise): do not re-plan, do not edit the Description, Acceptance or Plan, record deviations in Implementation Notes; plan findings were ruled once, at the plan: the lane runs no plan lens and its GROUNDER.md rules the output findings only.`]),
  `Review (output only): the output lens set and its commands are in the lens line of this brief; no plan lens is run (plan findings were ruled once, at the plan).`,
  `  Run by the tool-bearing Claude lane with provider claude: scripts/deepseek-review.js is not in exec-policy.json bash_allow, which governs only the DeepSeek execution engine (Spec 08 section 7 rule 10 (b), 08_agents.md:341). Context file ${ctxRel} sha256=${ctxSha}.`,
  `Context pack sections: ${ctxRel} also carries Milestone, Document sections, Decisions naming this task, Prior reviews and lane reports, Dependencies (RR-0235): read it, not only the references above.`,
  `Close:`,
  `  backlog task edit ${taskId} --check-ac <n> (each criterion, with its evidence) --final-summary "<what landed, commit sha, hook result>" --append-final-summary "<the outcome block the close check prints: Review round N line and one line per CRITICAL, HIGH or MED finding>" -s BUILT (round 1 only; from round 2 on use only --append-final-summary so the earlier round lines stay on the page; one command; every CONFIRMED or CONFLICT finding of GROUNDER.md has an outcome line in TRIAGE.md first: node scripts/hooks/check-lane-close.mjs --outcomes <lane dir>)`,
  `  End the report with one line: STATUS: ready|blocked|failed|dropped`,
  `Standing rules: attach the lane standing rules file; no push, no DB, no --no-verify.`,
  '',
].join('\n');
process.stdout.write(out);

/**
 * task-540 G (RR-1086): the prompt of the single reviewer of a build or fix task whose launch commit names REVIEW_FORM single, printed from the close check's exports; writes no file.
 * Exit 3 under the lens form, for another task type, or when the launch commit cannot be found.
 */
async function reviewerBrief() {
  // task-547: the paragraph of the reviewer of a card marked Path: light (the risk words are acceptance #5 verbatim)
  const LIGHT_REVIEW = 'Light path (Path: light; RR-1126, RR-1127): no plan was reviewed. Judge the change against the card\'s one-line intent (its title), its Files line and each ruling the card quotes in its Description, and say where it does not match. Look for: honest-state text or a label on a removed element; a removal that strands an action; Reduce Motion and still-frame states; a drawn value against the page\'s own value; a weakened or skipped test; a pin raised without an added element; a wrong position against the mock; a changed unit word or honest-state word; a removed node whose content key stays used or whose table part is still sent; a new animation, as against a scene, zoom or rotation added to an existing one (RR-1118).';
  process.chdir(root); // the close check's git reads run in the working directory, as save-report does (rule-lists.mjs saveReport)
  const clc = await import('../hooks/check-lane-close.mjs');
  const refuse = (m) => { process.stderr.write(`backlog-brief: --reviewer: ${m}\n`); return 3; };
  const type = String(t.fm.type ?? '').toLowerCase();
  if (!['build', 'fix'].includes(type)) return refuse(`${taskId} is a ${type || 'typeless'} task: the single reviewer is for a build or fix task only (any other type keeps the lens form)`);
  const gx = (...x) => spawnSync('git', ['-c', 'core.quotepath=false', ...x], { cwd: root, encoding: 'utf8', env: gitFreeEnv(), maxBuffer: 1 << 26 });
  const boardRef = clc.BOARD_REFS.find((r) => gx('rev-parse', '--verify', '--quiet', `${r}^{commit}`).status === 0);
  const bf = boardRef ? gx('ls-tree', '--name-only', boardRef, 'backlog/tasks/').stdout.split('\n').find((n) => clc.isOwnTaskFile(taskId.replace(/^task-/, ''), n)) : null;
  const L = bf ? clc.launchCommitOf({ ref: boardRef, laneAssign: `@lane-${lane}`, file: bf }) : null;
  if (!L) return refuse(`no launch commit of ${taskId} for @lane-${lane} on the board (the review form is read at the launch commit)`);
  const P = 'scripts/hooks/check-lane-close.mjs';
  const ls = gx('ls-tree', L, '--', P);
  const form = clc.reviewFormAt(ls, ls.status === 0 && ls.stdout.trim() ? gx('show', `${L}:${P}`) : null);
  if (form !== 'single') return refuse(`the review form at the launch commit ${L.slice(0, 9)} is ${form ?? 'unreadable'}: no single reviewer (the lens form uses --grounder out)`);
  const lanes = path.join(root, 'docs/reports/lanes');
  const dates = fs.existsSync(lanes) ? fs.readdirSync(lanes).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x)).sort().reverse() : [];
  const found = dates.map((x) => path.join(lanes, x, lane)).find((x) => { try { return fs.readFileSync(path.join(x, 'TASK'), 'utf8').trim().toLowerCase() === taskId; } catch { return false; } });
  const rel = found ? path.relative(root, found).split(path.sep).join('/') : `docs/reports/lanes/<date>/${lane}`;
  const ctxDir = path.join(root, 'docs/reports/reviews', taskId);
  const ctxs = fs.existsSync(ctxDir) ? fs.readdirSync(ctxDir).map((n) => /^context-r(\d+)\.md$/.exec(n)).filter(Boolean).sort((x, y) => Number(x[1]) - Number(y[1])) : [];
  const ctx = ctxs.length ? `docs/reports/reviews/${taskId}/${ctxs[ctxs.length - 1][0]}` : `docs/reports/reviews/${taskId}/context-rN.md (none yet: run backlog-brief.mjs for the round)`;
  const hd = gx('rev-parse', 'HEAD');
  const acs = String(t.body).split('\n').filter((x) => /^- \[[ x]\] #\d+/.test(x));
  const save = `node scripts/analysis/rule-lists.mjs save-report --task ${taskId} --name GROUNDER.md --lane-dir ${rel} --root <lane worktree>`;
  const lines = [
    `REVIEWER BRIEF (single form, task-540, RR-1086): ${taskId} (${String(t.fm.title)}), lane ${lane}. You are the one separate reviewer and the output grounder of record. Read-only: run no test, suite or job and write no file; hand your text back.`,
    `The diff (the whole task range, what the close demands): node scripts/hooks/check-lane-close.mjs --review-diff ${taskId}; the lane saved it as ${rel}/in-out-single.txt before you started. Reviewed: ${hd.status === 0 ? hd.stdout.trim() : 'unknown'}`,
    `The context: ${ctx}. The acceptance criteria:`,
    ...acs,
    // task-547 (RR-1126, RR-1127, RR-1118; Spec 137 7.1): a card marked Path: light had no plan review, so the reviewer judges the change against the card itself and names this path's risks
    ...(isLight(t.body) ? [`Files: ${filesText(t.body)}`, LIGHT_REVIEW] : []),
    'Blindness: do not read docs/reports/lanes, docs/reports/reviews, the scratch folder, card notes or commits after Reviewed; the one exception is the lane\'s red-n.out files, evidence for the red-green label (never a review output).',
    'Report only what you verified against the code: each finding with the line that shows it; drop what you could not verify, each with its reason.',
    `Headers (first lines, in order): ${clc.SINGLE_HEADERS.join(' | ')}`,
    `Verdict line form (ids review#1..review#n; the severity is the first word of the reason): ${clc.VERDICT_FORM}`,
    clc.GROUNDER_RULES_TEXT,
    `Dropped: ${clc.DROPPED_FORM}`,
    `End the file with a section headed "## Validation": one line "- <label>: <what it read (file:line), or none>" per label: ${clc.VALIDATION_LABELS.join(', ')}`,
    `Outcome forms (TRIAGE.md, written by the lane): ${clc.FORM_WORDS.close.map((w) => clc.OUTCOME_FORMS[w]).join(' | ')}`,
    `Check your file first (writes nothing): ${save} --dry-run < <your file>`,
    `Then the lane saves it: ${save} < <your file>`,
    `After a fix of non-test code: FIX-CHECK.md, signed by any agent that is not the lane (the reviewer included): ${clc.FIX_CHECK_FORM}`,
  ];
  await new Promise((r) => process.stdout.write(`${lines.join('\n')}\n`, r));
  return 0;
}

/**
 * task-498 C1 (RR-0751, "yes to both": the grounder brief carries the current form from the close check; orchestrator item 41 part i): the prompt form of a separate grounder, printed from the
 * close check's exports and the folder's own outputs; it writes no file. plan: the plan evidence folder docs/reports/reviews/<task>/ of --board (else --root); out: the lane folder
 * docs/reports/lanes/<date>/<lane>/ of --root whose TASK names the task, newest date first. --dir names the folder instead. Exit 3 on a lens count refusal, 1 on a missing folder.
 */
async function grounderBrief() {
  const clc = await import('../hooks/check-lane-close.mjs');
  const mode = String(a.grounder);
  if (mode !== 'plan' && mode !== 'out') die('backlog-brief: --grounder takes plan or out: --grounder plan|out --task task-N --lane <name> [--dir <folder>] [--board <dir>] [--root <dir>]');
  const base = mode === 'plan' ? headRoot : root;
  if (a.dir === true) die('backlog-brief: --dir needs a folder (--grounder plan|out --dir <folder>)'); // round 1 fix p1#7
  let dir = a.dir ? path.resolve(String(a.dir)) : null;
  if (!dir && mode === 'plan') dir = path.join(base, 'docs/reports/reviews', taskId);
  if (!dir) {
    const lanes = path.join(base, 'docs/reports/lanes');
    const dates = fs.existsSync(lanes) ? fs.readdirSync(lanes).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x)).sort().reverse() : [];
    dir = dates.map((x) => path.join(lanes, x, lane)).find((x) => { try { return fs.readFileSync(path.join(x, 'TASK'), 'utf8').trim().toLowerCase() === taskId; } catch { return false; } }) ?? null;
    if (!dir) die(`backlog-brief: no lane folder docs/reports/lanes/<date>/${lane}/ under ${base} holds a TASK file naming ${taskId} (pass --dir <folder>)`);
  }
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) die(`backlog-brief: ${dir} is not a folder`);
  const rel = path.relative(base, dir).split(path.sep).join('/');
  const outs = fs.readdirSync(dir).filter(isLensOutput).sort().map((name) => ({ name, text: fs.readFileSync(path.join(dir, name), 'utf8') }));
  const counts = clc.lensCountErrors(outs, taskId);
  if (counts.length) {
    for (const e of counts) process.stderr.write(`${e}\n`);
    process.stderr.write('backlog-brief: re-run that lens with the review tool on the unchanged input before the grounder (orchestrator item 41)\n');
    return 3;
  }
  const card = mode === 'plan' ? readItems(base).find((x) => x.id === taskId) ?? t : t;
  const hd = spawnSync('git', ['rev-parse', 'HEAD'], { cwd: base, encoding: 'utf8', env: gitFreeEnv() });
  const file = nextRecord(fs.readdirSync(dir), mode === 'plan' ? 'GROUNDER-PLAN' : 'GROUNDER'); // task-528 B: the next free name (today's name when none exists), saved through save-report
  const words = clc.FORM_WORDS[mode === 'plan' ? 'plan' : 'close'];
  const lines = [
    `GROUNDER BRIEF (${mode}): ${taskId} (${String(card.fm.title)}), lane ${lane}; write ${rel}/${file}`,
    `Board HEAD: ${hd.status === 0 ? hd.stdout.trim() : 'unknown (not a git checkout)'} (${base}); read every cite at this head`,
    'Headers (first lines of the file):',
    `Grounder: <your name; not the lane ${lane} and not an assignee of ${taskId}>`,
    `Lane: ${lane}`,
    'Ruled lines, one per output, then the findings to rule (one verdict line per id):',
    ...findingsReport(dir),
    `Verdict line form: ${clc.VERDICT_FORM}`,
    clc.GROUNDER_RULES_TEXT,
  ];
  if (mode === 'out') lines.push(`End the file with a section headed "## Validation": one line "- <label>: <what it read (file:line), or none>" per label: ${clc.VALIDATION_LABELS.join(', ')}`,
    // task-540 B: the fix confirmation that lets a round-1 output stand after a fix of non-test code (no second round)
    `${nextRecord(fs.readdirSync(dir), 'FIX-CHECK')} (after a round-1 fix of non-test code; any agent that is not the lane): ${clc.FIX_CHECK_FORM}`);
  else {
    lines.push('Seat lines (one per seat report in this folder; regression when the Files line names a path tracked at the board head):',
      ...[...clc.PLAN_SEATS.always, ...clc.PLAN_SEATS.conditional].map((n) => `Seat: ${n} ${rel}/seat-${n}-<n>.md sha256:<12 hex>`),
      `Seat report form (one finding per line): ${clc.SEAT_FORM}`,
      `${nextRecord(fs.readdirSync(dir), 'FOLD-CHECK')} (after the fold is checked): ${clc.FOLD_CHECK_FORM}`,
      ...(fs.existsSync(path.join(dir, 'READERS-PLAN.md')) ? [`The readers list plan-prep review wrote (task-541; every reader the plan changes is on the Files line, the others are named not changed): ${rel}/READERS-PLAN.md`] : []),
      `The last line of ${file}:`,
      `Plan: ${taskId} sha256:${clc.planHash(fs.readFileSync(card.file, 'utf8'))}`);
  }
  lines.push(`Outcome forms (${mode === 'plan' ? 'TRIAGE-PLAN.md' : 'TRIAGE.md'}, one line "<id> <form>" per CONFIRMED or CONFLICT id): ${words.map((w) => clc.OUTCOME_FORMS[w]).join(' | ')}`);
  // task-540 E (RR-1084 item 1): the dry run first (every check of the save, nothing written), then the save
  const saveCmd = `node scripts/analysis/rule-lists.mjs save-report --task ${taskId} --name ${file}${mode === 'out' ? ` --lane-dir ${rel} --root <lane worktree>` : ' --root <board checkout>'}`;
  lines.push(`Check your file first (writes nothing): ${saveCmd} --dry-run < <your file>`, `Then save it: ${saveCmd} < <your file>`);
  await new Promise((r) => process.stdout.write(`${lines.join('\n')}\n`, r)); // round 1 fix p1#2: the caller exits after the flush
  return 0;
}
