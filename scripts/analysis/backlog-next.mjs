#!/usr/bin/env node
// backlog-next: what to take next, read from the task files (Backlog-home plan v8.1 section 3, "Also kept").
// Backlog's own `task list --ready` excludes only the final status and tasks with a non-DONE dependency, and `task list --json` carries no
// dependencies (FLAGS.md findings 4 and 5), so this reads the files: LATER or WAITS, not a draft, every dependency DONE (a MERGED dependency
// counts when its `merged-into: task-N` target is DONE; FROZEN and everything else blocks), every `when: <ids> DONE` id DONE. Due and overdue
// tasks are listed in their own sections. Usage: node scripts/analysis/backlog-next.mjs [--root <dir>] [--today YYYY-MM-DD]
// OPERATOR section (advisory, exit code unchanged): tasks in status OPERATOR with their milestone, marked `ok` or `MISSING Grounded:` / `MISSING Recommendation:`
// (a line counts only at the start of a description line; Spec 137 rule 13 dated note 2026-11-19, RR-0232, RR-0233).
// --lanes (task-498 C5, RR-0754 "can we add something to Task 498 to help with this"): one line per LANE-* label: the running card and its stage (liveLanes of backlog-fold.mjs) and whether the
// next card of the label (its LATER or WAITS card with the lowest ordinal) has a plan that passes the launch gate (planGateAt, with the lane of its GROUNDER-PLAN.md Lane header), read at call time
// from the card files, the live worktrees and the plan evidence at HEAD. The default output is built first and is unchanged; --lanes prints only the lane lines.
// Rules: Spec 137 section 4 rule 7 (137_mcqueue.md:98) and rule 12 (:115); RR-0205, RR-0212.
import path from 'node:path';
import { args, asList, descriptionOf, planLabels, readItems, REPO, today } from './backlog-lib.mjs';

const a = args();
const root = path.resolve(a.root || REPO);
const now = a.today && a.today !== true ? a.today : today();
const items = readItems(root, { drafts: true });
const byId = new Map(items.map((t) => [t.id, t]));
const byPlan = new Map(items.flatMap((t) => planLabels(t).map((p) => [p, t])));
const status = (t) => String(t.fm.status ?? '');
const mergedInto = (t) => /^merged-into:\s*(task-\d+)/im.exec(descriptionOf(t) || t.body)?.[1].toLowerCase();

/** DONE, or MERGED into a task that is (transitively) DONE. */
function isDone(t, hops = 0) {
  if (!t || hops > 10) return false;
  if (status(t) === 'DONE') return true;
  if (status(t) === 'MERGED') return isDone(byId.get(mergedInto(t) ?? ''), hops + 1);
  return false;
}
const ref = (token) => byId.get(token.toLowerCase()) ?? byPlan.get(token);
function whenIds(t) {
  const m = /^when:\s*(.*?)\s+DONE\s*$/im.exec(descriptionOf(t) || t.body);
  return m ? m[1].split(/[\s,]+/).filter((x) => x && x.toLowerCase() !== 'and') : [];
}
const ready = (t) => !t.draft && ['LATER', 'WAITS'].includes(status(t))
  && asList(t.fm.dependencies).every((d) => isDone(byId.get(d.toLowerCase())))
  && whenIds(t).every((w) => isDone(ref(w)));

const line = (t) => `  ${t.id}  ${String(t.fm.title)}  [${status(t)}${t.fm.due_date ? `, due ${t.fm.due_date}` : ''}]`;
const open = items.filter((t) => !t.draft && !['DONE', 'DROPPED', 'MERGED'].includes(status(t)));
const day = (s) => Date.parse(`${String(s).slice(0, 10)}T00:00:00Z`);
const overdue = open.filter((t) => t.fm.due_date && day(t.fm.due_date) < day(now));
const due = open.filter((t) => t.fm.due_date && day(t.fm.due_date) >= day(now) && day(t.fm.due_date) <= day(now) + 7 * 86400000);
const byDue = (x, y) => day(x.fm.due_date) - day(y.fm.due_date) || x.id.localeCompare(y.id, 'en', { numeric: true });
const rd = items.filter(ready);
const byNum = (x, y) => x.id.localeCompare(y.id, 'en', { numeric: true });
const out = [`READY: ${rd.length}`, ...rd.map(line), `OVERDUE: ${overdue.length}`, ...overdue.sort(byDue).map(line), `DUE: ${due.length}`, ...due.sort(byDue).map(line)];
const operator = items.filter((t) => !t.draft && status(t) === 'OPERATOR').sort(byNum);
const lacks = (t) => ['Grounded:', 'Recommendation:'].filter((w) => !new RegExp(`^${w}`, 'm').test((descriptionOf(t) || t.body).replace(/\r\n/g, '\n'))).map((w) => `MISSING ${w}`);
const opLine = (t) => `  ${t.id}  ${String(t.fm.title)}  [${t.fm.milestone ?? 'no milestone'}]  ${lacks(t).join(' ') || 'ok'}`;
out.push(`OPERATOR (waiting on the operator): ${operator.length}`, ...operator.map(opLine));
if (a.lanes === true) process.stdout.write(`${(await laneLines()).join('\n')}\n`);
else process.stdout.write(`${out.join('\n')}\n`);

async function laneLines() {
  const { liveLanes } = await import('./backlog-fold.mjs');
  const { planGateAt } = await import('../hooks/check-lane-close.mjs');
  const { spawnSync } = await import('node:child_process');
  const cards = items.filter((t) => !t.draft);
  const labels = [...new Set(cards.flatMap((t) => asList(t.fm.labels).map(String)).filter((l) => /^LANE-/.test(l)))].sort();
  const live = liveLanes(root);
  const ord = (t) => (Number.isFinite(Number(t.fm.ordinal)) ? Number(t.fm.ordinal) : Infinity);
  const { gitFreeEnv } = await import('./rule-lists.mjs');
  const headOf = (p) => { const r = spawnSync('git', ['show', `HEAD:${p}`], { cwd: root, encoding: 'utf8', env: gitFreeEnv() }); return r.status === 0 ? r.stdout : null; }; // round 1 fix p1#4: a hook-set GIT_DIR cannot point it elsewhere
  return labels.map((label) => {
    const running = live.lanes.filter((l) => l.label === label);
    const head = running.length ? running.map((l) => `${l.task} ${l.stage}`).join(', ') : 'no running card';
    const next = cards.filter((t) => asList(t.fm.labels).map(String).includes(label) && ['LATER', 'WAITS'].includes(status(t))).sort((x, y) => ord(x) - ord(y) || byNum(x, y))[0];
    if (!next) return `${label}: ${head}; no next card of this label`;
    const gp = headOf(`docs/reports/reviews/${next.id}/GROUNDER-PLAN.md`);
    const lane = gp === null ? null : /^\s*Lane:\s*(.+?)\s*$/m.exec(gp.split('\n').slice(0, 25).join('\n'))?.[1];
    const gate = lane ? planGateAt({ board: root, taskId: next.id, lane }) : null;
    return gate && gate.errors.length === 0
      ? `${label}: ${head}; next ${next.id}: plan reviewed (${gate.line.replace(/^Plan: \S+ /, 'Plan ')})`
      : `${label}: ${head}; next ${next.id}: NO reviewed plan; start its plan review now (RR-0754)`;
  });
}
