// SPEC LINK: Spec 08 §11.9 TKT-1 (08_agents.md:504), Spec 08 §7 rule 10 (a) (:341), Spec 137 §4 rule 3 (137_mcqueue.md:84); plan v8.1 section 3 gate G1 (RR-0207, RR-0212).
// Test 4 of 11: scripts/analysis/backlog-brief.mjs --task task-N --lane <name> emits the brief from the Backlog task, on a hand-built fixture project (no loader).
import { describe, expect, it } from 'vitest';
import * as crypto from 'node:crypto';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { backlog, makeProject, mk, ROOT, run, script } from './helpers';

const AC1 = 'Pre-register the expected moves, committed alone — "Pre-register the task\'s `rules[]` and expected moves" (MBQ:109)';
const AC2 = 'Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (08:490)';

function fixture() {
  const d = makeProject();
  const plan = mk(d, 'Plan item CHK.5 scope check', ['-l', 'plan:CHK.5,F', '--type', 'build', '--ac', AC1, '--ac', AC2, '-d', 'Scope text for the plan item.']);
  const row = mk(d, 'MB-77 queue row item', ['-l', 'queue-row', '--ref', 'ROW:MB-77', '--ac', AC2]);
  backlog(d, ['decision', 'create', 'RR-0101 Backlog is the home', '-s', 'accepted', '--plain']);
  return { d, plan, row };
}
const brief = (d: string, task: string, extra: string[] = []) => script('scripts/analysis/backlog-brief.mjs', ['--task', task, '--lane', 'BL-R1', '--stage', '2', '--root', d, '--date', '2026-11-19', ...extra]);

describe('G1 backlog-brief (test 4)', () => {
  it('emits the exact TKT-1 form for a plan item: Ticket: task-N (<plan id>) · lane X · stage N', () => {
    const { d, plan } = fixture();
    const r = brief(d, plan);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toContain(`Ticket: ${plan} (CHK.5) · lane BL-R1 · stage 2`);
  });

  it('emits the exact TKT-1 form for a queue-row item: Ticket: task-N (MB-nn) · lane X · stage N', () => {
    const { d, row } = fixture();
    const r = brief(d, row);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toContain(`Ticket: ${row} (MB-77) · lane BL-R1 · stage 2`);
  });

  it('carries the rule quotes, the AC list as the done-condition, scope, max_fix_rounds and the Spec 137 rule 3 line', () => {
    const { d, plan } = fixture();
    const r = brief(d, plan);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toMatch(/^Rule:/m);
    expect(r.stdout).toContain('Red tests first, then the code, through the real hooks.');
    expect(r.stdout).toContain("Pre-register the task's `rules[]` and expected moves");
    expect(r.stdout).toMatch(/^Scope:/m);
    expect(r.stdout).toMatch(/^Done-condition:/m);
    expect(r.stdout).toContain(AC1);
    expect(r.stdout).toMatch(/max_fix_rounds: 2/);
    expect(r.stdout).toMatch(/Spec 137 rule 3/);
  });

  it('carries the Spec 08 substrate lines (08:334 and :339), the take order, the review command with the provider note, and the close step', () => {
    const { d, plan } = fixture();
    const r = brief(d, plan);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toMatch(/08_agents\.md:334/);
    expect(r.stdout).toMatch(/08_agents\.md:339/);
    expect(r.stdout).toContain(`task edit ${plan} -s RUNNING -a @lane-BL-R1`);
    expect(r.stdout).toMatch(/--plan/);
    expect(r.stdout).not.toMatch(/Review \(plan or output\)/); // task-423 D2: the brief orders no plan review (RR-0374)
    expect(r.stdout).not.toContain('plan-review-deepseek.md');
    expect(r.stdout).toMatch(/Review \(output only\):/);
    expect(r.stdout).toMatch(/provider claude/i);
    expect(r.stdout).toMatch(/bash_allow/);
    expect(r.stdout).toMatch(/--final-summary/);
    expect(r.stdout).toMatch(/--check-ac/);
    expect(r.stdout).toMatch(/--append-final-summary/);
    expect(r.stdout).toMatch(/-s BUILT/);
    expect(r.stdout).toMatch(/from round 2 on use only --append-final-summary/);
    expect(r.stdout).toMatch(/check-lane-close\.mjs --outcomes/);
    expect(r.stdout).toMatch(/do NOT run --plan/);
    // task-375 D6: what the brief tells a lane about the plan that the launch gate checked
    expect(r.stdout).toMatch(/The plan is the task text at launch, checked before launch/);
    expect(r.stdout).toMatch(/do not edit the Description, Acceptance or Plan/);
    expect(r.stdout).toMatch(/record deviations in Implementation Notes/);
    expect(r.stdout).toMatch(/plan findings were ruled once, at the plan: the lane runs no plan lens and its GROUNDER\.md rules the output findings only/);
    expect(r.stdout).not.toMatch(/still runs at least one plan-stage lens/);
    expect(r.stdout).toMatch(/STATUS: ready\|blocked\|failed\|dropped/);
  });

  it('writes the review context file from the task, its docs and its decisions, and the brief carries its sha256', () => {
    const { d, plan } = fixture();
    const r = brief(d, plan);
    expect(r.status, r.stderr).toBe(0);
    const ctx = path.join(d, `docs/reports/reviews/${plan}/context-r1.md`);
    expect(fs.existsSync(ctx), ctx).toBe(true);
    const body = fs.readFileSync(ctx, 'utf8');
    expect(body).toContain('Plan item CHK.5 scope check');
    expect(body).toContain(AC2);
    expect(body).toMatch(/RR-0101 Backlog is the home/);
    const sha = crypto.createHash('sha256').update(fs.readFileSync(ctx)).digest('hex');
    expect(r.stdout).toContain(sha.slice(0, 12));
  });

  it('refuses a task that does not exist (exit 1, names the id)', () => {
    const { d } = fixture();
    const r = brief(d, 'task-999');
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/task-999/);
    expect(r.stderr).toMatch(/not found|no such task|does not exist/i);
  });
});

// task-453 (SEARCHFIX.5 T1, T8; GROUNDER-C, Spec 137 Rule 3 as amended, 137_mcqueue.md:98): a build or fix ticket names the two-commit close; an empty AC block says so
describe('task-453: the two-commit Status line and the empty AC block', () => {
  it('T1: a build task ticket names the amended Rule 3 (137_mcqueue.md:98) and the closing commit limits; a queue-row task keeps the old line', () => {
    const { d, plan, row } = fixture();
    const r = brief(d, plan);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toMatch(/Spec 137 rule 3/);
    expect(r.stdout).toContain('Status line (Spec 137 rule 3 as amended by its note of 2026-11-20, 137_mcqueue.md:98): the work lands first; the closing commit carries only the lane report dir, the review context dir, the task file and the decision record');
    const q = brief(d, row);
    expect(q.status, q.stderr).toBe(0);
    expect(q.stdout).toContain('Status line (Spec 137 rule 3, docs/specs/00-architecture/137_mcqueue.md:84)');
  });
  it('T8: a task with no acceptance criteria prints "(none found in <task file>)" under the Done-condition', () => {
    const d = makeProject();
    const t = mk(d, 'No criteria here', ['--type', 'build', '-d', 'Scope text.']);
    const r = brief(d, t);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toMatch(/^Done-condition:.*\n {2}\(none found in .*task-\d+ - No-criteria-here\.md\)$/m);
  });
});

// task-493 D7, D8, D13 (F7, F15, F17; RR-0711, RR-0699): Spec 137 section 7, the known traps for planners, and the planner brief.
const S137 = 'docs/specs/00-architecture/137_mcqueue.md';
const sectionOf = (text: string, head: string) => { const i = text.indexOf(head); if (i < 0) return null; const rest = text.slice(i + head.length); const j = rest.search(/\n#{2,3} /); return j < 0 ? rest : rest.slice(0, j); };
/** The cap of 7.6 (KT1): 1..15 numbered lines in order, each at most 320 characters and each with a source path:line. */
const trapsProblems = (sec: string) => {
  const items = sec.split('\n').filter((l) => /^\d+\. /.test(l));
  const p: string[] = [];
  if (items.length < 1 || items.length > 15) p.push(`${items.length} items`);
  items.forEach((l, k) => { if (!l.startsWith(`${k + 1}. `)) p.push(`item ${k + 1} out of order`); if (l.length > 320) p.push(`item ${k + 1} is ${l.length} characters`); if (!/\S+:\d+/.test(l)) p.push(`item ${k + 1} has no source path:line`); });
  return p;
};
const withSpec = (d: string) => { fs.mkdirSync(path.join(d, 'docs/specs/00-architecture'), { recursive: true }); fs.copyFileSync(path.join(ROOT, S137), path.join(d, S137)); };
const listing = (d: string): string[] => fs.readdirSync(d, { recursive: true }).map(String).filter((n) => !n.startsWith('.git')).sort();

describe('task-493 KT1: Spec 137 7.6 is capped', () => {
  it('the real Spec 137 has "### 7.6 Known traps for planners" with 1..15 numbered lines, each at most 320 characters with a source; a planted 16th line fails the cap', () => {
    const sec = sectionOf(fs.readFileSync(path.join(ROOT, S137), 'utf8'), '### 7.6 Known traps for planners');
    expect(sec).not.toBeNull();
    expect(trapsProblems(sec!)).toEqual([]);
    const many = Array.from({ length: 16 }, (_, k) => `${k + 1}. a trap line with its source docs/x.md:${k + 1}`).join('\n');
    expect(trapsProblems(many)).toContain('16 items');
    expect(trapsProblems('1. a trap with no source at all')).toContain('item 1 has no source path:line');
  });
});

describe('task-493 SP1, SP2: Spec 137 7.4 states the fold rule for a fold made by hand', () => {
  const sec = () => sectionOf(fs.readFileSync(path.join(ROOT, S137), 'utf8'), '### 7.4 Fold') ?? '';
  it('SP1: 7.4 holds BUILT or DONE and names the fold command; it is no longer policy only (task-498 C6)', () => {
    expect(sec()).toContain('BUILT or DONE');
    expect(sec()).toContain('backlog-fold.mjs');
    expect(sec()).not.toContain('policy only');
  });
  it('SP2: 7.4 says a merge concluded by git commit runs the whole pre-commit and only a merge made by git merge itself skips it', () => {
    expect(sec()).toContain('whole .husky/pre-commit');
    expect(sec()).toContain('only a merge made by git merge itself skips');
  });
  // task-509 C2 (plan section 1(c)): the merge sentence at the end of 7.4, for whoever makes the merge
  it('SP4: 7.4 says a board merge into a lane carries the Task and the one McBylaws-Task and McFrontend-Task id, is judged by its combined diff, and is made with --no-commit', () => {
    expect(sec()).toContain('A merge of a named board commit into a lane, whoever makes it, carries Task: task-N and the one McBylaws-Task and McFrontend-Task id the lane');
    expect(sec()).toContain('the commit-time gate judges the merge by its combined diff, as the station does');
    expect(sec()).toContain('Make the merge with git merge --no-ff --no-commit <commit>, then git commit, as backlog-fold.mjs:292 does');
    expect(sec()).toContain('a message that begins Merge and is committed with no MERGE_HEAD is judged as an ordinary commit and refused with this remedy');
  });
});

describe('task-493 KT2, TY3: backlog-brief --planner', () => {
  it('KT2: prints every 7.6 line verbatim, the board HEAD, the card view command, the Files-once rule and the line equal to knownTraps(root).line, and writes no file', async () => {
    const { d, plan } = fixture();
    withSpec(d);
    const before = listing(d);
    const r = brief(d, plan, ['--planner']);
    expect(r.status, r.stderr).toBe(0);
    const m = await import(path.join(ROOT, 'scripts/analysis/rule-lists.mjs')) as { knownTraps: (root: string) => { line: string; items: string[] } | null };
    const kt = m.knownTraps(d)!;
    expect(kt.line).toMatch(/^Known traps: Spec 137 §7\.6 sha256:[0-9a-f]{12}$/);
    expect(r.stdout).toContain(kt.line);
    for (const l of sectionOf(fs.readFileSync(path.join(d, S137), 'utf8'), '### 7.6 Known traps for planners')!.split('\n').filter((x) => /^\d+\. /.test(x))) expect(r.stdout).toContain(l);
    expect(r.stdout).toContain(`backlog task view ${plan} --plain`);
    expect(r.stdout).toMatch(/Files line is written once/);
    expect(r.stdout).toMatch(/Board HEAD: /);
    expect(listing(d)).toEqual(before);
  });
  it('TY3: --planner on a typeless card refuses with the --type command; a board with no 7.6 is refused (fail closed)', () => {
    const { d } = fixture();
    withSpec(d);
    const t = mk(d, 'A typeless card', ['-d', 'Files: scripts/analysis/x.mjs']);
    const r = brief(d, t, ['--planner']);
    expect(r.status).not.toBe(0);
    expect(r.stderr).toMatch(/backlog task edit task-\d+ --type build/);
    const e = fixture();
    const n = brief(e.d, e.plan, ['--planner']);
    expect(n.status).not.toBe(0);
    expect(n.stderr).toMatch(/7\.6/);
  });
});

// task-498 C1 (RR-0751, "yes to both": every grounder brief carries the current form from the close check; orchestrator item 41 part i): backlog-brief --grounder plan|out prints the form from
// the close check's own exports and the folder's own outputs, and writes no file; a lens output whose strict and loose finding counts differ is refused before the prompt is printed.
type Clc = {
  GROUNDER_RULES: string[]; GROUNDER_RULES_TEXT: string; VERDICT_FORM: string; SEAT_FORM: string; FOLD_CHECK_FORM: string; VALIDATION_LABELS: string[]; planHash: (t: string) => string;
  seatReportErrors: (t: string, o?: { name?: string; path?: string }) => string[]; lensCountErrors: (f: { name: string; text: string }[], id: string) => string[];
  foldCheckErrors: (fc: string, o: { form?: string; line: string; laneName: string; assignees?: string[]; id: string }) => string[];
  grounderErrors: (a: { g: string; lensFiles: { name: string; text: string }[]; findings: { id: string; line: string }[]; laneName: string; assignees: string[]; id: string; readRepo: (p: string) => string | null }) => { errors: string[] };
  outcomeErrors: (a: Record<string, unknown>) => { errors: string[] };
};
const clc = async () => await import(path.join(ROOT, 'scripts/hooks/check-lane-close.mjs')) as Clc;
const RL = async () => await import(path.join(ROOT, 'scripts/analysis/rule-lists.mjs')) as { findingsReport: (d: string) => string[] };
const LENS_OUT = `REVIEW template=lens-code-review.md model=m at=2026-12-04T00:00:00Z file_sha256=${'a'.repeat(64)} prompt_sha256=${'b'.repeat(64)}\nBUG severity=HIGH — clause "x" — src/a.ts:1 "y" — claim — fix\nVERDICT: FAIL\n`;
const laneFolder = (d: string, task: string, out = LENS_OUT) => { const dir = path.join(d, 'docs/reports/lanes/2026-12-04/BL-R1'); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'TASK'), `${task}\n`); fs.writeFileSync(path.join(dir, 'out-code-review.txt'), out); return dir; };

describe('task-498 C1: backlog-brief --grounder prints the close check form', () => {
  it('GF1: --grounder out prints the rules, the Ruled lines of findingsReport, the six labels and the verdict form, and writes no file', async () => {
    const { d, plan } = fixture();
    const dir = laneFolder(d, plan);
    const before = listing(d);
    const r = brief(d, plan, ['--grounder', 'out']);
    expect(r.status, r.stderr).toBe(0);
    const m = await clc();
    for (const x of m.GROUNDER_RULES) expect(r.stdout).toContain(x);
    expect(r.stdout).toContain(m.GROUNDER_RULES_TEXT);
    for (const l of (await RL()).findingsReport(dir)) expect(r.stdout).toContain(l);
    expect(r.stdout).toContain(m.VALIDATION_LABELS.join(', '));
    expect(r.stdout).toContain(m.VERDICT_FORM);
    expect(r.stdout).toContain('Lane: BL-R1');
    expect(listing(d)).toEqual(before);
  });
  it('E3 (task-540 E, B): --grounder out prints the dry-run command before the save command, and the FIX-CHECK.md form from the close check', async () => {
    const { d, plan } = fixture();
    laneFolder(d, plan);
    const r = brief(d, plan, ['--grounder', 'out']);
    expect(r.status, r.stderr).toBe(0);
    const m = await clc() as Clc & { FIX_CHECK_FORM: string };
    const dry = r.stdout.indexOf(`node scripts/analysis/rule-lists.mjs save-report --task ${plan} --name GROUNDER.md --lane-dir docs/reports/lanes/2026-12-04/BL-R1 --root <lane worktree> --dry-run`);
    const save = r.stdout.indexOf(`node scripts/analysis/rule-lists.mjs save-report --task ${plan} --name GROUNDER.md --lane-dir docs/reports/lanes/2026-12-04/BL-R1 --root <lane worktree> < `);
    expect(dry).toBeGreaterThan(-1);
    expect(save).toBeGreaterThan(dry);
    expect(r.stdout).toContain(`FIX-CHECK.md (after a round-1 fix of non-test code; any agent that is not the lane): ${m.FIX_CHECK_FORM}`);
  });
  it('G5 (task-540 G): --reviewer prints the headers, the range command, the blindness rule with the red-n.out exception and the save commands, writes nothing; exit 3 under lens or for another type', () => {
    const gq = (d: string, ...a: string[]) => run('git', ['-c', 'user.email=t@t', '-c', 'user.name=t', ...a], { cwd: d });
    const setup = (form: string) => {
      const { d, plan, row } = fixture();
      fs.mkdirSync(path.join(d, 'scripts/hooks'), { recursive: true });
      fs.writeFileSync(path.join(d, 'scripts/hooks/check-lane-close.mjs'), `// the close check at the launch commit\nexport const REVIEW_FORM = '${form}';\n`);
      backlog(d, ['task', 'edit', plan, '-a', '@lane-BL-R1']);
      backlog(d, ['task', 'edit', row, '-a', '@lane-BL-R1']);
      gq(d, 'add', '-A'); gq(d, 'commit', '-qm', 'launch'); gq(d, 'branch', 'wf2/board');
      return { d, plan, row };
    };
    const { d, plan, row } = setup('single');
    const before = listing(d);
    const r = brief(d, plan, ['--reviewer']);
    expect(r.status, r.stderr).toBe(0);
    for (const h of ['Form: single', 'Reviewed: <40-hex commit>', 'Diff-sha256: <64 hex>', 'Findings: <n>', 'Dropped after verifying: <m>']) expect(r.stdout).toContain(h);
    expect(r.stdout).toContain(`node scripts/hooks/check-lane-close.mjs --review-diff ${plan}`);
    expect(r.stdout).toMatch(/Blindness: [^\n]*red-n\.out/);
    expect(r.stdout).toMatch(/Read-only: run no test, suite or job/);
    const dry = r.stdout.indexOf('--dry-run < <your file>');
    expect(dry).toBeGreaterThan(-1);
    expect(r.stdout.indexOf('Then the lane saves it: node scripts/analysis/rule-lists.mjs save-report')).toBeGreaterThan(dry);
    expect(r.stdout).toContain('FIX-CHECK.md, signed by any agent that is not the lane (the reviewer included)');
    expect(listing(d)).toEqual(before);
    expect(brief(d, row, ['--reviewer']).status).toBe(3);
    const lens = setup('lens');
    const rl = brief(lens.d, lens.plan, ['--reviewer']);
    expect(rl.status).toBe(3);
    expect(rl.stderr).toMatch(/the review form at the launch commit [0-9a-f]{9} is lens/);
  });
  it('GF2: --grounder plan prints a Seat line form for integration and reality-check, the fold-check form and the Plan line equal to planHash of the card', async () => {
    const { d, plan } = fixture();
    const ev = path.join(d, 'docs/reports/reviews', plan);
    fs.mkdirSync(ev, { recursive: true });
    fs.writeFileSync(path.join(ev, 'plan-compliance-x.txt'), LENS_OUT.replace('lens-code-review.md', 'lens-compliance.md'));
    const before = listing(d);
    const r = brief(d, plan, ['--grounder', 'plan']);
    expect(r.status, r.stderr).toBe(0);
    const m = await clc();
    expect(r.stdout).toMatch(new RegExp(`^Seat: integration docs/reports/reviews/${plan}/seat-integration-<n>\\.md sha256:<12 hex>$`, 'm'));
    expect(r.stdout).toMatch(/^Seat: reality-check /m);
    expect(r.stdout).toContain(m.FOLD_CHECK_FORM);
    expect(r.stdout).toContain(m.SEAT_FORM);
    const card = fs.readdirSync(path.join(d, 'backlog/tasks')).find((n) => n.startsWith(`${plan} `))!;
    expect(r.stdout).toContain(`Plan: ${plan} sha256:${m.planHash(fs.readFileSync(path.join(d, 'backlog/tasks', card), 'utf8'))}`);
    expect(listing(d)).toEqual(before);
  });
  it('GF4: seatReportErrors passes a report with a finding line in SEAT_FORM and refuses one with none, with the close text', async () => {
    const m = await clc();
    expect(m.seatReportErrors('# Seat\n### integration#1 HIGH: the gate reads the wrong ref\n', { name: 'integration', path: 'docs/x.md' })).toEqual([]);
    expect(m.seatReportErrors('# Seat\nno findings at all\n', { name: 'integration', path: 'docs/x.md' })).toEqual([`Seat integration: docs/x.md holds no finding line (form: "${m.SEAT_FORM}"); a seat file with no finding line is not a seat report`]);
  });
  it('FW1: each exported form is the text inside its refusal (verdict, seat, fold check)', async () => {
    const m = await clc();
    const ge = m.grounderErrors({ g: 'Grounder: Oak\nLane: BL-R1\n', lensFiles: [], findings: [{ id: 'out-a#1', line: 'BUG severity=HIGH — x' }], laneName: 'BL-R1', assignees: [], id: 'task-1', readRepo: () => null });
    expect(ge.errors.join('\n')).toContain(`(form: ${m.VERDICT_FORM})`);
    const text = 'no finding line here\n';
    const oc = m.outcomeErrors({ verdicts: new Map(), triageText: '', lensKinds: new Map(), facts: {}, seats: [{ name: 'integration', path: 'p.md', sha: crypto.createHash('sha256').update(text).digest('hex').slice(0, 12), text }] });
    expect(oc.errors.join('\n')).toContain(`(form: "${m.SEAT_FORM}")`);
    const fc = m.foldCheckErrors('Checked by: Oak\nVerdict: FAIL\n', { line: 'Plan: task-1 sha256:000000000000', laneName: 'BL-R1', id: 'task-1' });
    expect(fc.join('\n')).toContain(`(${m.FOLD_CHECK_FORM})`);
  });
  // task-509 C5 (plan section 4; the card's gap line (4) of 2026-12-05): rule (9) says where the severity is read (the first word of the reason) and the fallback, so a grounder
  // brief prints the form the outcome check holds; outcomeErrors agrees with the printed words
  it('FW3: GROUNDER_RULES (9) says the severity is the FIRST word of the reason, and outcomeErrors reads it so', async () => {
    const m = await clc();
    expect(m.GROUNDER_RULES[8]).toContain('a reason of 30 or more characters');
    expect(m.GROUNDER_RULES[8]).toContain('the severity is the FIRST word of the reason');
    expect(m.GROUNDER_RULES[8]).toContain('a severity word later in the reason (severity=LOW) is not read');
    expect(m.GROUNDER_RULES[8]).toContain('takes the severity of the lens or seat finding (CRITICAL if it has none)');
    expect(m.GROUNDER_RULES[8]).toContain('pile or wontfix closes only a LOW or NIT');
    const pile = (reason: string, lensSev: string) => m.outcomeErrors({
      verdicts: new Map([['out-code-review#1', { word: 'CONFIRMED', file: 'src/a.ts', line: 1, quote: 'q', reason }]]),
      triageText: 'out-code-review#1 pile:"recorded for later, it changes no verdict of the gate"\n',
      lensKinds: new Map([['out-code-review#1', { kind: 'BUG', sev: lensSev }]]), facts: {},
    }).errors;
    expect(pile('LOW because the guard only renames a local variable', 'MED')).toEqual([]);
    expect(pile('the guard only renames a local variable, severity=LOW', 'MED').join('\n')).toContain('pile is not allowed for a MED BUG finding');
    expect(pile('the guard only renames a local variable here', 'LOW')).toEqual([]);
    expect(pile('the guard only renames a local variable here', 'MED').join('\n')).toContain('pile is not allowed for a MED BUG finding');
  });
  it('LC1: a lens output with a decorated working-notes finding line makes --grounder out exit 3 with the close check line', async () => {
    const { d, plan } = fixture();
    const bad = `${LENS_OUT}**BUG** severity=HIGH (a working note the model kept)\n`;
    const dir = laneFolder(d, plan, bad);
    const r = brief(d, plan, ['--grounder', 'out']);
    expect(r.status).toBe(3);
    const want = (await clc()).lensCountErrors([{ name: 'out-code-review.txt', text: fs.readFileSync(path.join(dir, 'out-code-review.txt'), 'utf8') }], plan);
    expect(want).toHaveLength(1);
    expect(r.stderr.split('\n')[0]).toBe(want[0]);
    expect(r.stderr).toContain('re-run that lens with the review tool on the unchanged input before the grounder (orchestrator item 41)');
    expect(r.stdout).toBe('');
  });
});

// task-498 C1 (task-493 round 2 p1#3): --planner reads Spec 137 7.6 and the HEAD from --board when it is given
describe('task-498 KB1: backlog-brief --planner reads the board', () => {
  it('KB1: with --root holding another 7.6 than --board, the printed line equals knownTraps(board)', async () => {
    const { d, plan } = fixture();
    withSpec(d);
    const b = fixture().d;
    withSpec(b);
    const p = path.join(b, S137);
    const s0 = fs.readFileSync(p, 'utf8'); const at = s0.indexOf('### 7.6 Known traps for planners'); fs.writeFileSync(p, s0.slice(0, at) + s0.slice(at).replace(/\n1\. /, '\n1. (board copy) '));
    const m = await import(path.join(ROOT, 'scripts/analysis/rule-lists.mjs')) as { knownTraps: (root: string) => { line: string } | null };
    expect(m.knownTraps(b)!.line).not.toBe(m.knownTraps(d)!.line);
    const r = brief(d, plan, ['--planner', '--board', b]);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toContain(m.knownTraps(b)!.line);
    expect(r.stdout).not.toContain(m.knownTraps(d)!.line);
    expect(r.stdout).toContain(`(${b})`);
  });
});

// task-498 C6: Spec 137 7.2, 7.5 and the 2026-12-02 practices note name the tools this card builds (RR-0751, RR-0762 D2 wide)
describe('task-498 SP3: Spec 137 7.2, 7.5 and practice 4', () => {
  const text = () => fs.readFileSync(path.join(ROOT, S137), 'utf8');
  it('SP3: 7.2 holds the station before the review inputs, save-report and --grounder; 7.5 holds --push-check and any live lane, not the by-hand reading; the 2026-12-02 note holds practice 4', () => {
    const s72 = sectionOf(text(), '### 7.2 What a close contains') ?? '';
    expect(s72).toContain('before the review inputs');
    expect(s72).toContain('save-report');
    expect(s72).toContain('--grounder');
    const s75 = sectionOf(text(), '### 7.5 Push') ?? '';
    expect(s75).toContain('--push-check');
    expect(s75).toContain('any live lane');
    expect(s75).not.toContain('by hand until');
    expect(text().split('\n').find((l) => l.startsWith('Dated note 2026-12-02 (M-246, prior text kept; task-483 item 5a'))).toContain('(4) the orchestrator runs the station suite');
  });
});

// task-498 round 1 fix out-code-review-p1#7 (LOW, grounder Pine-Rule-K4): a valueless --dir is refused, never read as "no folder given"
describe('task-498 round 1: backlog-brief --grounder --dir needs a folder', () => {
  it('GF5: --grounder out --dir with no value exits non-zero naming --dir; with the folder it prints the form', () => {
    const { d, plan } = fixture();
    const dir = laneFolder(d, plan);
    const r = brief(d, plan, ['--grounder', 'out', '--dir']);
    expect(r.status).not.toBe(0);
    expect(r.stderr).toContain('--dir needs a folder');
    const ok = brief(d, plan, ['--grounder', 'out', '--dir', dir]);
    expect(ok.status, ok.stderr).toBe(0);
  });
});

// task-528 B (grounder Sonnet-Rule-R79; RR-0945 item 2): the grounder brief names the next free file through rule-lists.mjs nextRecord, and today's names when no base exists
describe('task-528 B: the grounder brief names the next numbered file', () => {
  it('BR-S1: a plan folder holding GROUNDER-PLAN.md and FOLD-CHECK.md names GROUNDER-PLAN-2.md and FOLD-CHECK-2.md; a lane folder holding GROUNDER.md names GROUNDER-2.md', () => {
    const { d, plan } = fixture();
    const ev = path.join(d, 'docs/reports/reviews', plan);
    fs.mkdirSync(ev, { recursive: true });
    fs.writeFileSync(path.join(ev, 'plan-compliance-x.txt'), LENS_OUT.replace('lens-code-review.md', 'lens-compliance.md'));
    fs.writeFileSync(path.join(ev, 'GROUNDER-PLAN.md'), 'Grounder: Oak\nLane: BL-R1\n');
    fs.writeFileSync(path.join(ev, 'FOLD-CHECK.md'), 'Checked by: Fold-G1\n');
    const r = brief(d, plan, ['--grounder', 'plan']);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toContain(`write docs/reports/reviews/${plan}/GROUNDER-PLAN-2.md`);
    expect(r.stdout).toMatch(/^FOLD-CHECK-2\.md \(after the fold is checked\): /m);
    expect(r.stdout).toContain('The last line of GROUNDER-PLAN-2.md:');
    const dir = laneFolder(d, plan);
    fs.writeFileSync(path.join(dir, 'GROUNDER.md'), 'Grounder: Oak\nLane: BL-R1\n');
    const o = brief(d, plan, ['--grounder', 'out']);
    expect(o.status, o.stderr).toBe(0);
    expect(o.stdout).toContain('/GROUNDER-2.md');
  });
  it('BR-S2: with no base the brief keeps today\'s names', () => {
    const { d, plan } = fixture();
    const ev = path.join(d, 'docs/reports/reviews', plan);
    fs.mkdirSync(ev, { recursive: true });
    fs.writeFileSync(path.join(ev, 'plan-compliance-x.txt'), LENS_OUT.replace('lens-code-review.md', 'lens-compliance.md'));
    const r = brief(d, plan, ['--grounder', 'plan']);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toContain(`write docs/reports/reviews/${plan}/GROUNDER-PLAN.md`);
    expect(r.stdout).toMatch(/^FOLD-CHECK\.md \(after the fold is checked\): /m);
    expect(r.stdout).toContain('The last line of GROUNDER-PLAN.md:');
  });
});

// task-541 (RR-1084 "1-4 yes", RR-1085 "CArd 2 plan stage tools"): the planner brief prints the plan-stage tools; the plan grounder brief names the readers list; each rule line sits once in Spec 137
describe('task-541 PB1, PB2, SP5: the plan-stage tools in the briefs and in Spec 137', () => {
  it('PB1 (AC#4): --planner prints every failure case line of the real 7.6, the plan-readers command, the Ids claimed form and the quote command, and writes no file', () => {
    const { d, plan } = fixture();
    withSpec(d);
    const before = listing(d);
    const r = brief(d, plan, ['--planner']);
    expect(r.status, r.stderr).toBe(0);
    const cases = (sectionOf(fs.readFileSync(path.join(ROOT, S137), 'utf8'), '### 7.6 Known traps for planners') ?? '').split('\n').filter((l) => l.startsWith('- failure case: '));
    expect(cases).toHaveLength(7);
    for (const c of cases) expect(r.stdout).toContain(c);
    expect(r.stdout).toContain(`node scripts/analysis/plan-readers.mjs --task ${plan}`);
    expect(r.stdout).toContain('<path>: not changed, <reason of 30 or more characters>');
    expect(r.stdout).toContain('"Ids claimed: none" or "Ids claimed: MF-141, FE-70, MB-122, migration 347"');
    expect(r.stdout).toContain('node scripts/analysis/rule-lists.mjs quote (--ruling RR-NNNN | --mock <file>) --find "<text>"');
    expect(listing(d)).toEqual(before);
  });
  it('PB2: --grounder plan names READERS-PLAN.md when the file is in the evidence folder, before the last Plan line; with no file no line is printed', () => {
    const { d, plan } = fixture();
    const dir = path.join(d, 'docs/reports/reviews', plan);
    fs.mkdirSync(dir, { recursive: true });
    const none = brief(d, plan, ['--grounder', 'plan']);
    expect(none.status, none.stderr).toBe(0);
    expect(none.stdout).not.toContain('READERS-PLAN.md');
    fs.writeFileSync(path.join(dir, 'READERS-PLAN.md'), 'READERS at HEAD\n');
    const r = brief(d, plan, ['--grounder', 'plan']);
    expect(r.status, r.stderr).toBe(0);
    const lines = r.stdout.split('\n');
    const at = lines.findIndex((l) => l.includes(`docs/reports/reviews/${plan}/READERS-PLAN.md`));
    expect(at).toBeGreaterThan(-1);
    expect(at).toBeLessThan(lines.findIndex((l) => /^Plan: task-\d+ sha256:/.test(l)));
  });
  it('SP5 (AC#8): each new 7.6 rule fragment occurs exactly once in the real Spec 137', () => {
    const text = fs.readFileSync(path.join(ROOT, S137), 'utf8');
    const once = (s: string) => text.split(s).length - 1;
    for (const frag of ['Dated note 2026-12-11 (M-246, prior text kept; task-541, lane mctools541; operator, verbatim, RR-1084', 'every plan also carries a failure-path block, one line per case below', '- failure case: null', '- failure case: link expired, including a cached link that lapses later', '- failure case: request fails', '- failure case: row absent', '- failure case: user not entitled', '- failure case: Reduce Motion', '- failure case: read error', 'and is copied with `node scripts/analysis/rule-lists.mjs quote`', "'Table <name>: REVOKE ALL ON <name> FROM anon, authenticated; ENABLE ROW LEVEL SECURITY'"])
      expect(once(frag), frag).toBe(1);
  });
  it('SP5 (AC#8, the 7.1 sentence): the readers list and the id re-check sentence sits once in the real Spec 137, in 7.1', () => {
    const text = fs.readFileSync(path.join(ROOT, S137), 'utf8');
    const lead = 'Dated note 2026-12-11 (M-246, prior text kept; task-541, lane mctools541; operator, verbatim, RR-1085';
    expect(text.split(lead).length - 1).toBe(1);
    expect(sectionOf(text, '### 7.1 Launch and brief') ?? '').toContain(lead);
    for (const frag of ['plan-prep review runs `node scripts/analysis/plan-readers.mjs` on the Files line at the board head, writes READERS-PLAN.md into the plan evidence folder', 'every plan carries `Ids claimed: none` or the MF, FE and MB ids and migration numbers it claims']) expect(text.split(frag).length - 1, frag).toBe(1);
  });
});

// task-547 (TOOLS.LIGHT; RR-1118, RR-1126, RR-1127; Spec 137 7.1): the reviewer prompt and the lane brief of a card marked Path: light
describe('task-547 B1: the light path in the briefs', () => {
  const RISKS = ['honest-state text or a label on a removed element', 'a removal that strands an action', 'Reduce Motion and still-frame states', "a drawn value against the page's own value", 'a weakened or skipped test', 'a pin raised without an added element', 'a wrong position against the mock', 'a changed unit word or honest-state word', 'a removed node whose content key stays used or whose table part is still sent', 'a new animation, as against a scene, zoom or rotation added to an existing one (RR-1118)'];
  const LIGHT_FILES = 'mobile/src/constants/reportPage.ts, mobile/__tests__/reportScreens.golden.test.ts';
  const STEP2 = '  2. This card is marked Path: light (Spec 137 7.1): it has no plan stage and no plan review, whatever a standing rule says. Build from the Description and its Files line, run no --plan, go to red tests, then the single output review. After a report words edit regenerate in the order Spec 137 7.1 gives.';
  const setup = () => {
    const { d, plan } = fixture();
    const light = mk(d, 'Light card the report label', ['--type', 'build', '--ac', AC2, '-d', `A phone page fix.\n\nPath: light\n\nFiles: ${LIGHT_FILES}`]);
    const gq = (...a: string[]) => run('git', ['-c', 'user.email=t@t', '-c', 'user.name=t', ...a], { cwd: d });
    fs.mkdirSync(path.join(d, 'scripts/hooks'), { recursive: true });
    fs.writeFileSync(path.join(d, 'scripts/hooks/check-lane-close.mjs'), "// the close check at the launch commit\nexport const REVIEW_FORM = 'single';\n");
    backlog(d, ['task', 'edit', plan, '-a', '@lane-BL-R1']);
    backlog(d, ['task', 'edit', light, '-a', '@lane-BL-R1']);
    gq('add', '-A'); gq('commit', '-qm', 'launch'); gq('branch', 'wf2/board');
    return { d, plan, light };
  };
  it('B1: --reviewer on a marked card prints the Files line and the light paragraph with all ten risks; an unmarked card prints neither', () => {
    const { d, plan, light } = setup();
    const r = brief(d, light, ['--reviewer']);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toContain(`Files: ${LIGHT_FILES}`);
    expect(r.stdout).toContain("Light path (Path: light; RR-1126, RR-1127): no plan was reviewed. Judge the change against the card's one-line intent (its title), its Files line and each ruling the card quotes in its Description, and say where it does not match.");
    for (const x of RISKS) expect(r.stdout, x).toContain(x);
    const u = brief(d, plan, ['--reviewer']);
    expect(u.status, u.stderr).toBe(0);
    expect(u.stdout).not.toContain('Light path (Path: light');
    expect(u.stdout).not.toMatch(/^Files: /m);
  });
  it('B1: the lane brief of a marked card holds the one Path: light line in place of the two plan lines; an unmarked card keeps both byte for byte', () => {
    const { d, plan, light } = setup();
    const r = brief(d, light);
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toContain(`${STEP2}\n`);
    expect(r.stdout).not.toContain('If the task\'s Implementation Plan field already holds a plan');
    const u = brief(d, plan);
    expect(u.status, u.stderr).toBe(0);
    expect(u.stdout).not.toContain(STEP2);
    expect(u.stdout).toContain(`  2. If the task's Implementation Plan field already holds a plan (reviewed, ruled and checked before launch), build that plan and do NOT run --plan; only a task with no plan runs: backlog task edit ${plan} --plan "<numbered steps, one per acceptance criterion>"\n  The plan is the task text at launch, checked before launch (plan evidence folder, grounder file and seat reports on the board; the launch gate refuses otherwise): do not re-plan, do not edit the Description, Acceptance or Plan, record deviations in Implementation Notes; plan findings were ruled once, at the plan: the lane runs no plan lens and its GROUNDER.md rules the output findings only.\n`);
  });
});

// task-547 (AC #8, #9): the one dated note of the light path in Spec 137 7.1
describe('task-547 S1: the light path note in Spec 137 7.1', () => {
  it('S1: the note sits once, inside 7.1, dated 2026-12-dd, and names LIGHT-TIMES.txt, launch to fold, the output review time and the last ten page cards', () => {
    const text = fs.readFileSync(path.join(ROOT, S137), 'utf8');
    const lead = /Dated note 2026-12-\d{2} \(M-246, prior text kept; task-547, lane mctools547;/g;
    expect(text.match(lead) ?? []).toHaveLength(1);
    const sec = sectionOf(text, '### 7.1 Launch and brief') ?? '';
    const note = sec.split('\n').find((l) => /^Dated note 2026-12-\d{2} \(M-246, prior text kept; task-547, lane mctools547;/.test(l)) ?? '';
    expect(note).not.toBe('');
    for (const x of ['Path: light', 'LIGHT-TIMES.txt', 'launch to fold', 'output review time', 'last ten page cards', 'pauses the path until he rules', 'not at this card\'s close', 'wordsOnly', 'STATION.pass']) expect(note, x).toContain(x);
  });
});
