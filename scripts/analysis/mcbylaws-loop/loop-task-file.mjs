// SPEC LINK: docs/specs/01-pipeline/69a_mcbylaw_register.md M-321 (the prereg is committed alone and before the round) with the dated note of 2026-12-01 (task-488, RR-0666, backlog/decisions/decision-341)
// SPEC LINK: scripts/hooks/check-backlog-task.mjs:25-29 (G3: the Task: trailer regex and the task-file test this module holds its own copy of; the hook is NOT edited and does not import this file)
// PURE. RR-0666: "the loop check accepts a pre-registration commit that also holds the card's own task file, and nothing else"; the trailer hook stays strict.
// "Own" means exactly this: the ONE backlog/tasks file named by the first commit's own `Task: task-N` trailer (the hook's parse). Nothing stronger is proved:
// a prereg names an MB id, not a card, so the link from prereg to card is the trailer plus check-task-files.mjs, which at commit time makes the prereg path
// appear in that task's Files line. A `Task: draft-N` trailer is refused here (refuse-closed limit: the ruling says the task file).
// The three copies (this file, check-backlog-task.mjs, check-task-files.mjs) are pinned equal by a parity test in src/tests/mcbylaws-loop-prereg.logic.test.ts.

/** The hook's trailer parse (check-backlog-task.mjs:25, :27): the first whole line `Task: task-N` or `Task: draft-N`, lowercased; null when absent or not a string. */
export function trailerTaskId(text) {
  if (typeof text !== 'string') return null;
  const m = /^Task:\s*((?:task|draft)-\d+)\s*$/im.exec(text);
  return m ? m[1].toLowerCase() : null;
}

/** The hook's task-file test (check-backlog-task.mjs:28-29): `f` is the file of `id` (backlog/tasks/ for task-N, backlog/drafts/ for draft-N). */
export function isTaskFileOf(id, f) {
  if (typeof id !== 'string' || typeof f !== 'string' || !id) return false;
  const dir = id.startsWith('task') ? 'backlog/tasks/' : 'backlog/drafts/';
  return f.toLowerCase().startsWith(`${dir}${id} -`) || f.toLowerCase() === `${dir}${id}.md`;
}

/**
 * The prereg-alone test with the RR-0666 allowance. True when `files` is exactly [sole], or when it holds exactly two strings, one is `sole`,
 * `message` carries a `Task: task-N` trailer (never draft-N) and the other file is that task's own backlog/tasks file. Order does not matter
 * (git lists backlog/ before scripts/). Never throws: a non-array, a non-string entry or a missing message gives the strict answer.
 */
export function soleOrWithOwnTaskFile(files, sole, message) {
  if (!Array.isArray(files) || typeof sole !== 'string' || !sole) return false;
  if (files.length === 1) return files[0] === sole;
  if (files.length !== 2 || !files.every((f) => typeof f === 'string')) return false;
  const i = files.indexOf(sole);
  if (i === -1) return false;
  const other = files[1 - i];
  const id = trailerTaskId(message);
  if (!id || !id.startsWith('task-')) return false;
  return isTaskFileOf(id, other);
}
