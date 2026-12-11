// SPEC LINK: docs/specs/01-pipeline/124_step_standard_policy.md R-AG
//
// WF2 "conversion velocity" (2026-09-14): pins the R-AG hook re-composition —
// pre-commit runs only the cheap/staged-scoped gates (stages 1-8 unchanged +
// typecheck + lint + `vitest related <staged>`), NEVER the full suite;
// pre-push runs the full suite once per push. `.husky/pre-commit` and
// `.husky/pre-push` are static shell files, not a generated artifact, so —
// mirroring template-freeze.infra.test.ts's own "pure function, unit-tested
// with fixtures" pattern (Spec 121 §12b.6) rather than that file's AJV/git
// machinery — this suite exercises two pure predicates directly against the
// live hook text AND against tampered string fixtures, proving both
// directions without ever writing to the real `.husky/` files.

import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import * as budget from '../../scripts/analysis/precommit-budget.mjs';

const REPO_ROOT = path.resolve(__dirname, '../../');
const PRE_COMMIT_PATH = path.join(REPO_ROOT, '.husky/pre-commit');
const PRE_PUSH_PATH = path.join(REPO_ROOT, '.husky/pre-push');
const COMMIT_MSG_PATH = path.join(REPO_ROOT, '.husky/commit-msg');
// task-424 (RR-0370 option C): the ONE list of the non-interactive pre-push checks, sourced by .husky/pre-push and the push station.
const PRE_PUSH_CHECKS_PATH = path.join(REPO_ROOT, '.husky/pre-push-checks.sh');
// task-538 (RR-1054, RR-1059, RR-1060): the ONE list of the pre-commit checks, sourced by .husky/pre-commit and by the push
// station's precommit mode. Every pre-commit content pin below reads the list text; a check that moves back into the hook turns them red.
const PRE_COMMIT_CHECKS_PATH = path.join(REPO_ROOT, '.husky/pre-commit-checks.sh');

const PRE_COMMIT = fs.readFileSync(PRE_COMMIT_PATH, 'utf8');
const PRE_PUSH = fs.readFileSync(PRE_PUSH_PATH, 'utf8');
const COMMIT_MSG = fs.readFileSync(COMMIT_MSG_PATH, 'utf8');
// A missing list fails the named cases instead of crashing the file (task-424 plan section 5).
const PRE_PUSH_CHECKS = fs.existsSync(PRE_PUSH_CHECKS_PATH) ? fs.readFileSync(PRE_PUSH_CHECKS_PATH, 'utf8') : '';
const PRE_COMMIT_CHECKS = fs.existsSync(PRE_COMMIT_CHECKS_PATH) ? fs.readFileSync(PRE_COMMIT_CHECKS_PATH, 'utf8') : '';
// task-538: the budget API as this card shapes it (the list text beside the hook text; the stages it read), typed here once.
const budgetApi = budget as unknown as {
  budgetDecision: (i: { evidence: unknown; hookText: string; listText: string; budgets: Record<string, number | Error> }) => { pass: boolean; problems: string[] };
  checkPrecommitBudget: (root: string) => { pass: boolean; problems: string[]; detail: string; stages: string[] };
};

/** Strips `#`-comment lines (and shebang) so a prose mention inside a comment
 * never trips a predicate meant to catch a real, executable invocation. */
function stripComments(hookText: string): string {
  return hookText
    .split('\n')
    .map((line) => (line.trim().startsWith('#') ? '' : line))
    .join('\n');
}

/**
 * PURE — does this hook's EXECUTABLE text invoke the full Vitest suite
 * (`npm run test`, or a bare `vitest run` with no path/related scoping)?
 * Comment-blind (see stripComments) so R-AG's own header prose describing
 * the change is never mistaken for a live invocation.
 */
function invokesFullSuite(hookText: string): boolean {
  const code = stripComments(hookText);
  return /\bnpm run test\b/.test(code) || /\bvitest run\b/.test(code);
}

/** PURE — does this hook's executable text invoke `vitest related`? */
function invokesVitestRelated(hookText: string): boolean {
  return /\bvitest related\b/.test(stripComments(hookText));
}

const STAGE_1_TO_8_COMMANDS = [
  'step-churn-complexity.mjs --check',
  'generate-template-freeze.mjs --check',
  'spec-split-check.mjs --check',
  'step-validate.mjs --staged --fast',
  'lint-staged',
  'validate-migrations.sh',
  'check-migration-down-comments.sh',
  'ast-grep-leads.sh',
];

describe('hooks-composition (R-AG) — pre-commit', () => {
  it('contains all 8 stage-1-8 commands, unchanged', () => {
    for (const cmd of STAGE_1_TO_8_COMMANDS) {
      expect(PRE_COMMIT_CHECKS, `pre-commit missing stage command: ${cmd}`).toContain(cmd);
    }
  });

  it('also runs typecheck and lint', () => {
    expect(PRE_COMMIT_CHECKS).toMatch(/\bnpm run typecheck\b/);
    expect(PRE_COMMIT_CHECKS).toMatch(/\bnpm run lint\b/);
  });

  it('GREEN — does NOT invoke the full suite (moved to pre-push)', () => {
    expect(invokesFullSuite(PRE_COMMIT_CHECKS)).toBe(false);
  });

  it('GREEN — both hooks cap vitest with VITEST_MAX_FORKS (the variable vitest reads) and never the no-op VITEST_MAX_WORKERS; pre-commit passes only src/ + scripts/ source files, NUL-separated via `tr | xargs -0` (portable: BSD xargs has no -d)', () => {
    // Code Reviewer 2026-09-14: VITEST_MAX_WORKERS is not read by vitest 2.x (forks pool) —
    // every "capped" run was uncapped; a 4-fork suite was OS-killed for memory. And
    // `vitest related <non-source file>` falls back to a WIDE run, so the filter is load-bearing.
    // 2026-09-16 (I5 commit 9): pre-commit `related` runs at ONE fork — at two forks the
    // 498-test step-conformance suite died on `[vitest-worker]: Timeout calling "onTaskUpdate"`
    // four times running with zero test failures; at one fork it passed 498/498 in 281 s.
    // Pre-push followed the same day: the full suite at two forks hit the same timeout on the
    // same file (push of 7853342f, 2 errors / 0 failures), so BOTH hooks pin one fork.
    // 2026-10-11 R-BV: pre-push back to TWO forks (measured on the Windows PC).
    // 2026-10-15 R-CQ (Amends R-BV, Mac mini 24 GB / 12 cores): pre-push EIGHT, pre-commit FOUR
    // (both `related` and the J2 steps run), never above TEN (cores − 2) — measured, see .husky/pre-push.
    const preCommitCaps = [...stripComments(PRE_COMMIT_CHECKS).matchAll(/\bVITEST_MIN_FORKS=(\d+) VITEST_MAX_FORKS=(\d+)\b/g)];
    // task-540 A: 2 -> 3, the pin route runs at the same four forks (related, J2, pin route).
    expect(preCommitCaps.length).toBe(3);
    for (const [, min, max] of preCommitCaps) {
      expect([min, max]).toEqual(['4', '4']);
    }
    // task-424: the pre-push suite line lives in the one check list .husky/pre-push-checks.sh (pin moved, same strength).
    expect(stripComments(PRE_PUSH_CHECKS)).toMatch(/\bVITEST_MIN_FORKS=8 VITEST_MAX_FORKS=8 npm run test\b/);
    for (const hook of [PRE_COMMIT, PRE_COMMIT_CHECKS, PRE_PUSH, PRE_PUSH_CHECKS]) {
      expect(stripComments(hook)).not.toMatch(/\bVITEST_MAX_FORKS=(1[1-9]|[2-9]\d|\d{3,})\b/); // R-CQ: never above 10
    }
    for (const hook of [PRE_COMMIT, PRE_COMMIT_CHECKS, PRE_PUSH, PRE_PUSH_CHECKS]) {
      expect(stripComments(hook)).not.toMatch(/VITEST_MAX_WORKERS/);
    }
    expect(stripComments(PRE_COMMIT_CHECKS)).toMatch(/grep -E '\^\(src\|scripts\)\/\.\*\\\.\(ts\|tsx\|js\|mjs\)\$'/);
    // WF3 B1 (2026-10-15, Mac mini): BSD/macOS xargs rejects -d (`xargs: invalid option -- d`), so the
    // related run is NUL-separated — `tr '\n' '\0' | xargs -0` keeps paths with spaces intact on GNU and BSD.
    expect(stripComments(PRE_COMMIT_CHECKS)).toMatch(/tr '\\n' '\\0' \| VITEST_MIN_FORKS=\d+ VITEST_MAX_FORKS=\d+ xargs -0 npx vitest related --run/);
    expect(stripComments(PRE_COMMIT_CHECKS)).not.toMatch(/xargs -d/);
    expect(stripComments(PRE_COMMIT_CHECKS)).not.toMatch(/vitest related \$[A-Z_]+/); // no unquoted word-split expansion
  });

  it('GREEN — invokes `vitest related`, scoped to staged files', () => {
    expect(invokesVitestRelated(PRE_COMMIT_CHECKS)).toBe(true);
  });

  it('GREEN — a comment merely mentioning the full suite in prose does not trip invokesFullSuite (comment-blind, mirrors template-freeze\'s comment-blind phase-order extractor)', () => {
    const commentOnly = '# see npm run test in the CI docs, and a bare vitest run example\necho ok\n';
    expect(invokesFullSuite(commentOnly)).toBe(false);
  });

  it('RED — a tampered pre-commit that reintroduces `npm run test` is caught by invokesFullSuite', () => {
    const tampered = `${PRE_COMMIT_CHECKS.trimEnd()} && npm run test\n`;
    expect(invokesFullSuite(tampered)).toBe(true);
  });

  it('RED — a tampered pre-commit that reintroduces a bare `vitest run` is caught by invokesFullSuite', () => {
    const tampered = PRE_COMMIT_CHECKS.replace(/VITEST_MAX_FORKS=\d+ xargs -0 npx vitest related --run/, 'npx vitest run');
    expect(invokesFullSuite(tampered)).toBe(true);
  });

  it('RED — a tampered pre-commit with `vitest related` stripped out entirely is caught by invokesVitestRelated', () => {
    const tampered = PRE_COMMIT_CHECKS.replace(/VITEST_MAX_FORKS=\d+ xargs -0 npx vitest related --run/, 'true');
    expect(invokesVitestRelated(tampered)).toBe(false);
  });
});

// task-424 (RR-0370 option C): the pre-push checks below are read from the one list .husky/pre-push-checks.sh, which
// .husky/pre-push sources; the pins moved from the hook text to the list text with the same strength.
describe('hooks-composition (R-AG) — pre-push', () => {
  it('re-runs step-validate --staged --fast, spec-split-check, and typecheck (Spec 123 R-R, unchanged)', () => {
    expect(PRE_PUSH_CHECKS).toContain('step-validate.mjs --staged --fast');
    expect(PRE_PUSH_CHECKS).toContain('spec-split-check.mjs --check');
    expect(PRE_PUSH_CHECKS).toMatch(/\bnpm run typecheck\b/);
  });

  it('RED — a tampered pre-push raised to twelve forks trips the R-CQ never-above-10 lock', () => {
    const tampered = PRE_PUSH_CHECKS.replace(/VITEST_MAX_FORKS=8\b/, 'VITEST_MAX_FORKS=12');
    expect(stripComments(tampered)).toMatch(/\bVITEST_MAX_FORKS=(1[1-9]|[2-9]\d|\d{3,})\b/);
  });

  it('GREEN — invokes the full suite exactly once per push', () => {
    expect(invokesFullSuite(PRE_PUSH_CHECKS)).toBe(true);
    expect(stripComments(PRE_PUSH_CHECKS).split('npm run test').length - 1).toBe(1);
  });

  it('RED — a tampered pre-push with the full-suite invocation stripped is caught', () => {
    const tampered = PRE_PUSH_CHECKS.replace(/VITEST_MAX_FORKS=8 npm run test\b/, 'true');
    expect(invokesFullSuite(tampered)).toBe(false);
  });

  // -------------------------------------------------------------------------
  // Gate J2b (Fold GC-4, Spec 124 §5 R-BA gate G Ask 2 ruling, WF2
  // "standardized gates", 2026-09-26) — pre-push also runs the FLEET-WIDE
  // `step-validate.mjs --all --fast`, not just `--staged --fast`: a
  // `scripts/lib/step/**` change can mismatch a golden capture's
  // `lib_fingerprint` on a step this push's own commits never touched (gate
  // G #39), and `--staged` alone cannot see that.
  // -------------------------------------------------------------------------
  it('GREEN — also re-runs step-validate --all --fast (Fold GC-4, fleet-wide freshness sweep)', () => {
    expect(stripComments(PRE_PUSH_CHECKS)).toMatch(/step-validate\.mjs --all --fast/);
  });

  it('RED — a tampered pre-push with the --all --fast sweep stripped is caught', () => {
    const tampered = PRE_PUSH_CHECKS.replace(/step step-validate-all node scripts\/analysis\/step-validate\.mjs --all --fast &&\n/, '');
    expect(stripComments(tampered)).not.toMatch(/step-validate\.mjs --all --fast/);
  });
});

describe('hooks-composition (R-AG gate J) — commit-msg', () => {
  it('runs the pre-existing commit-msg + lesson-routing checks, unchanged', () => {
    expect(COMMIT_MSG).toContain('validate-commit-msg.sh');
    expect(COMMIT_MSG).toContain('check-lesson-routing.sh');
  });

  // -------------------------------------------------------------------------
  // Gate J1 (Spec 124 §5 R-BA gate J, Rule 13, WF2 "standardized gates",
  // 2026-09-26) — a commit touching the step contract must stage a spec or
  // declare `Spec-diff: N-A <why>`; check-spec-diff.mjs is the enforcer.
  // -------------------------------------------------------------------------
  it('GREEN — invokes check-spec-diff.mjs with the commit-msg file argument', () => {
    expect(stripComments(COMMIT_MSG)).toMatch(/check-spec-diff\.mjs "\$1"/);
  });

  it('RED — a tampered commit-msg with the spec-diff check stripped is caught', () => {
    const tampered = COMMIT_MSG.replace(/&& \\\nnode scripts\/hooks\/check-spec-diff\.mjs "\$1"/, '');
    expect(stripComments(tampered)).not.toMatch(/check-spec-diff\.mjs/);
  });
});

describe('hooks-composition (R-AG gate J) — pre-commit generated-doc + system-map + J2 lib-suite gates', () => {
  // -------------------------------------------------------------------------
  // Gate J (half 2): every committed docs/reports/generated/*.md is either
  // regenerated-and-drift-checked or explicitly retired — generated-docs.mjs
  // enforces it at commit time. system-map.infra.test.ts + schema-to-vocab.mjs
  // are the pre-existing generated-doc drift checks gate J now sits beside.
  // -------------------------------------------------------------------------
  it('GREEN — runs schema-to-vocab --check, the system-map test, and generated-docs.mjs', () => {
    const code = stripComments(PRE_COMMIT_CHECKS);
    expect(code).toMatch(/schema-to-vocab\.mjs --check docs\/reports\/generated\/122-vocabulary\.md/);
    expect(code).toMatch(/system-map\.infra\.test\.ts/);
    expect(code).toMatch(/gates\/generated-docs\.mjs/);
  });

  it('GREEN — the system-map test invocation is SCOPED (--run after the path), never a bare `vitest run` (would trip invokesFullSuite)', () => {
    expect(invokesFullSuite(PRE_COMMIT_CHECKS)).toBe(false);
    expect(stripComments(PRE_COMMIT_CHECKS)).toMatch(/vitest src\/tests\/system-map\.infra\.test\.ts --run/);
  });

  // -------------------------------------------------------------------------
  // Gate J2 (Spec 124 §5 R-BA gate G Ask 2 ruling, WF2 "standardized gates",
  // 2026-09-26) — a staged scripts/lib/step/** or scripts/lib/compute/**
  // path runs the full src/tests/steps/ suite too, not just `vitest related`
  // (lesson 2026-09-23: `related`'s import-graph analysis cannot see a
  // text-reading lock a library change breaks).
  // -------------------------------------------------------------------------
  it('GREEN — a staged scripts/lib/step|compute path triggers the full src/tests/steps/ suite', () => {
    const code = stripComments(PRE_COMMIT_CHECKS);
    expect(code).toMatch(/STAGED_LIB=.*scripts\/lib\/\(step\|compute\)\//);
    expect(code).toMatch(/vitest src\/tests\/steps\/ --run/);
  });

  it('RED — a tampered pre-commit with the J2 lib-suite invocation stripped is caught', () => {
    const tampered = PRE_COMMIT_CHECKS.replace(/VITEST_MIN_FORKS=4 VITEST_MAX_FORKS=4 npx vitest src\/tests\/steps\/ --run \|\| exit 1/, 'true');
    expect(stripComments(tampered)).not.toMatch(/vitest src\/tests\/steps\/ --run/);
  });

  // WF2 generated Target Files, Amendment 1 (2026-09-29): the drift check is its OWN pre-commit
  // line — `fastInvariants()` is never reached by a spec-, census- or snapshot-only commit
  // (step-validate --staged returns early), so it cannot live there.
  it('GREEN — runs the generated Target Files drift check right after the template-freeze check (Amendment 1)', () => {
    const code = stripComments(PRE_COMMIT_CHECKS);
    const at = code.indexOf('node scripts/analysis/generate-target-files.mjs --check');
    expect(at).toBeGreaterThan(-1);
    expect(at).toBeGreaterThan(code.indexOf('generate-template-freeze.mjs --check'));
    expect(at).toBeLessThan(code.indexOf('step-validate.mjs --staged --fast'));
  });

  it('RED — a tampered pre-commit with the Target Files drift check stripped is caught', () => {
    const tampered = PRE_COMMIT_CHECKS.replace(/node scripts\/analysis\/generate-target-files\.mjs --check && \\\n\s*/, '');
    expect(stripComments(tampered)).not.toContain('generate-target-files.mjs --check');
  });

  // Registry-truth P1-C-src (plan Fold 14): the generated src/ SQL ledger
  // (scripts/steps/_schema/src-sql-ledger.json) is drift-checked on EVERY commit,
  // together with its closed interpolated-file growth lock — its own line, for the
  // same reason as the Target Files check (step-validate --staged returns early on
  // a commit that stages no step file, so a src/-only commit would never reach it).
  it('GREEN — runs the src/ SQL ledger drift + closed-set check right after the Target Files check (P1-C-src)', () => {
    const code = stripComments(PRE_COMMIT_CHECKS);
    const at = code.indexOf('node scripts/analysis/src-sql-ledger.mjs --check');
    expect(at).toBeGreaterThan(-1);
    expect(at).toBeGreaterThan(code.indexOf('generate-target-files.mjs --check'));
    expect(at).toBeLessThan(code.indexOf('step-validate.mjs --staged --fast'));
  });

  it('RED — a tampered pre-commit with the src/ SQL ledger check stripped is caught', () => {
    const tampered = PRE_COMMIT_CHECKS.replace(/node scripts\/analysis\/src-sql-ledger\.mjs --check && \\\n\s*/, '');
    expect(stripComments(tampered)).not.toContain('src-sql-ledger.mjs --check');
  });

  // WF3 chain_args generated (2026-10-03, Spec 124 R-AZ): the manifest's chain_args for every CONVERTED
  // step are derived from the descriptor's execution.invocation; the drift check is its own pre-commit
  // line after the Target Files and src/ SQL ledger checks.
  it('GREEN — runs the generated chain_args drift check after the Target Files and src/ SQL ledger checks (R-AZ)', () => {
    const code = stripComments(PRE_COMMIT_CHECKS);
    const at = code.indexOf('node scripts/analysis/generate-chain-args.mjs --check');
    expect(at).toBeGreaterThan(-1);
    expect(at).toBeGreaterThan(code.indexOf('node scripts/analysis/generate-target-files.mjs --check'));
    expect(at).toBeGreaterThan(code.indexOf('node scripts/analysis/src-sql-ledger.mjs --check'));
    expect(at).toBeLessThan(code.indexOf('step-validate.mjs --staged --fast'));
  });

  it('RED — a tampered pre-commit with the chain_args drift check stripped is caught', () => {
    const tampered = PRE_COMMIT_CHECKS.replace(/node scripts\/analysis\/generate-chain-args\.mjs --check && \\\n\s*/, '');
    expect(tampered).not.toBe(PRE_COMMIT_CHECKS);
    expect(stripComments(tampered)).not.toContain('generate-chain-args.mjs --check');
  });

  // Spec 69 M-32 (RATIFIED 2026-10-06; McBylaw S8): the by-law table `--check` is its own pre-commit line,
  // because authoring batches are data-only commits that `vitest related` never selects and step-validate
  // --staged returns early on. Positional lock: after the chain_args check, before step-validate.
  it('GREEN — runs the McBylaw generator --check after the chain_args check and before step-validate (M-32)', () => {
    const code = stripComments(PRE_COMMIT_CHECKS);
    const at = code.indexOf('node scripts/generate-bylaw-provisions.mjs --check');
    expect(at).toBeGreaterThan(-1);
    expect(at).toBeGreaterThan(code.indexOf('node scripts/analysis/generate-chain-args.mjs --check'));
    expect(at).toBeLessThan(code.indexOf('step-validate.mjs --staged --fast'));
    expect(code.split('generate-bylaw-provisions.mjs --check').length).toBe(2);
  });

  it('RED — a tampered pre-commit with the McBylaw --check stripped is caught', () => {
    const tampered = PRE_COMMIT_CHECKS.replace(/node scripts\/generate-bylaw-provisions\.mjs --check && \\\n\s*/, '');
    expect(tampered).not.toBe(PRE_COMMIT_CHECKS);
    expect(stripComments(tampered)).not.toContain('generate-bylaw-provisions.mjs --check');
  });

  // CHAIN-TOOLING part 1/2 (Spec 124 R-DJ, R-BC (e)(1)–(2), McDonald's Airtight V3, 2026-10-17): every
  // chain-era generator drift check runs at pre-commit (a data-only commit that `vitest related` never
  // selects would otherwise reach pre-push with a stale generated artifact), each exactly once, after the
  // McBylaw check and before step-validate; and pre-commit stays file-only — no DB, no network.
  const CHAIN_ERA_GENERATOR_CHECKS = [
    'node scripts/generate-ingest-batch.js --check',
    'node scripts/generate-sharing-phase.js --check',
    'node scripts/generate-logic-variable-groups.mjs --check',
    'node scripts/generate-logic-vars-docs.mjs --check',
    'node scripts/generate-assert-schema-probe-lists.js --check',
    'node scripts/generate-assert-parcel-sanity-descriptor.js --check',
    'node scripts/generate-assert-global-coverage-descriptor.js --check',
    'node scripts/generate-assert-data-bounds-descriptor.js --check',
    // R-GQ (operator y 2026-10-20): descriptor last_measured drift, against its closed shrink-only baseline.
    'node scripts/analysis/generate-last-measured.mjs --check',
    'node scripts/analysis/report-fields.mjs --check',
    'node scripts/violations/generate-conversion-roadmap.mjs --check',
    'node scripts/violations/generate-programme-backlog.mjs --check',
    'node scripts/violations/generate-surface-registry.mjs --check',
    // Operator y 2026-10-20 consolidation 1-4: the generated step-standard handbook (rule-map.json → Spec 132, docs/specs/01-pipeline/132_step_standard_handbook.md; Spec 124 R-GU).
    'node scripts/generate-step-handbook.mjs --check',
    // Spec 69a M-260 / Spec 124 R-IY (operator y 2026-10-21, CHAT-43): the generated by-law handbook (the registers → Spec 133, docs/specs/01-pipeline/133_bylaw_handbook.md).
    'node scripts/generate-bylaw-handbook.mjs --check',
    // Spec 124 R-HK (operator 2026-10-20): every approved operator decision in docs/reports/decisions/*.json has a register row citing it.
    'node scripts/analysis/decision-log.mjs --check',
    // Spec 124 R-HM (operator CHAT-4, 2026-10-20; integrate-13): the v2 report declaration's gates RS-0…RS-11 and output drift.
    'node scripts/analysis/report-schema.mjs --check',
    // Spec 124 R-IL (operator chat batch J, 2026-10-21): the resolve_bylaws Layer 1 input file is current (file-only hashes).
    'node scripts/generate-bylaw-layer2-input.mjs --check',
    // task-406 (V2.LIST; operator "yes to all", MORNING-DECISIONS.md:1504, item 2): the generated page of what each kind of work receives (rule-lists.json and the documents it names) is current.
    'node scripts/analysis/rule-lists.mjs page --check',
  ];

  it('GREEN — runs all 19 chain-era generator --check arms once each, after the McBylaw check and before step-validate (R-DJ)', () => {
    // integrate-12: handbook-1 (generate-step-handbook) and tooling-fix-1 (generate-last-measured, R-GQ) each took 12 -> 13; merged, 14.
    // layer2-spec (R-HK): decision-log --check, 15. integrate-13 (R-HM): report-schema --check, 16.
    // layer2-build-2 (R-IL): generate-bylaw-layer2-input --check, 17.
    // spec-133 (R-IY): generate-bylaw-handbook --check, 18.
    // task-406 (V2.LIST): rule-lists page --check, 19.
    expect(CHAIN_ERA_GENERATOR_CHECKS).toHaveLength(19);
    const code = stripComments(PRE_COMMIT_CHECKS);
    const bylaw = code.indexOf('node scripts/generate-bylaw-provisions.mjs --check');
    const sv = code.indexOf('step-validate.mjs --staged --fast');
    for (const cmd of CHAIN_ERA_GENERATOR_CHECKS) {
      const at = code.indexOf(cmd);
      expect(at, `pre-commit missing ${cmd}`).toBeGreaterThan(bylaw);
      expect(at, `${cmd} must run before step-validate`).toBeLessThan(sv);
      expect(code.split(cmd).length, `${cmd} must appear exactly once`).toBe(2);
    }
  });

  it('RED — a tampered pre-commit with one chain-era --check stripped is caught (R-DJ)', () => {
    const tampered = PRE_COMMIT_CHECKS.replace(/node scripts\/analysis\/report-fields\.mjs --check && \\\n\s*/, '');
    expect(tampered).not.toBe(PRE_COMMIT_CHECKS);
    const code = stripComments(tampered);
    expect(CHAIN_ERA_GENERATOR_CHECKS.filter((c) => !code.includes(c))).toEqual(['node scripts/analysis/report-fields.mjs --check']);
  });

  it('RED — a tampered pre-commit with the last_measured --check stripped is caught (R-GQ)', () => {
    const tampered = PRE_COMMIT_CHECKS.replace(/node scripts\/analysis\/generate-last-measured\.mjs --check && \\\n\s*/, '');
    expect(tampered).not.toBe(PRE_COMMIT_CHECKS);
    const code = stripComments(tampered);
    expect(CHAIN_ERA_GENERATOR_CHECKS.filter((c) => !code.includes(c))).toEqual(['node scripts/analysis/generate-last-measured.mjs --check']);
  });

  // File-only (R-BC (e)(2)): DB checks live in test:db / cloud:pre, never in a commit hook.
  function preCommitTouchesDbOrNetwork(hookText: string): boolean {
    return /DATABASE_URL|-r dotenv\/config|\bpsql\b|\bcurl\b|\bwget\b|test:db|cloud:pre/.test(stripComments(hookText));
  }

  it('GREEN — pre-commit is file-only: no DB URL, dotenv preload, psql, curl, test:db or cloud:pre (R-DJ)', () => {
    expect(preCommitTouchesDbOrNetwork(PRE_COMMIT_CHECKS)).toBe(false);
  });

  it('RED — a tampered pre-commit that preloads the DB env is caught (R-DJ)', () => {
    const tampered = PRE_COMMIT_CHECKS.replace('node scripts/generate-ingest-batch.js --check', 'node -r dotenv/config scripts/generate-ingest-batch.js --check');
    expect(preCommitTouchesDbOrNetwork(tampered)).toBe(true);
  });
});

// Spec 124 R-EC (McDonald's Airtight V3, operator y 2026-10-18): the R-DJ (2) budget is registered and
// observed. Two pinned tooling variables; committed per-stage evidence keyed to the hook's sha256; checked
// file-only by fast invariant #52. Timing never runs at commit, so machine load cannot flake it.
// task-538: the stages are read from the one list .husky/pre-commit-checks.sh and the evidence is keyed to both files.
describe('pre-commit budget (R-EC) — registered, observed, keyed to the hook text', () => {
  const evidence = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, budget.EVIDENCE_REL_PATH), 'utf8'));
  const budgets = { docs_only_s: 25.3, registry_s: 37.5 }; // registry_s re-pinned 27.5 to 33.2 on 2026-11-20 (task-406; migration 334), then 33.2 to 37.5 on 2026-12-10 (RR-1074; task-539; migration 344)

  it('GREEN — live: the committed evidence matches the live hook and is inside both pinned budgets', () => {
    const r = budget.checkPrecommitBudget(REPO_ROOT);
    expect(r.problems).toEqual([]);
    expect(r.pass).toBe(true);
  });

  it('the evidence times every file-only hook stage, one command at a time, and none of the staged-dependent tail', () => {
    const stages = budget.hookStages(PRE_COMMIT_CHECKS);
    expect(evidence.stages.map((x: { command: string }) => x.command)).toEqual(stages);
    expect(stages.some((c: string) => /lint-staged|vitest related/.test(c))).toBe(false);
    expect(stages).toContain('node scripts/analysis/step-validate.mjs --staged --fast $SV_EXTRA'); // task-538: the list line carries the caller's SV_EXTRA
  });

  it('RED — a hook edited after the measurement (hook_sha256 mismatch) owes a re-measure', () => {
    const tampered = PRE_COMMIT_CHECKS.replace('npm run lint', 'npm run lint -- --max-warnings 0');
    expect(budgetApi.budgetDecision({ evidence, hookText: PRE_COMMIT, listText: tampered, budgets }).pass).toBe(false);
    expect(budgetApi.budgetDecision({ evidence, hookText: PRE_COMMIT, listText: PRE_COMMIT_CHECKS, budgets }).pass).toBe(true);
  });

  it('RED — missing evidence, an over-budget total, or an unpinned variable', () => {
    expect(budgetApi.budgetDecision({ evidence: null, hookText: PRE_COMMIT, listText: PRE_COMMIT_CHECKS, budgets }).pass).toBe(false);
    expect(budgetApi.budgetDecision({ evidence: { ...evidence, docs_only_s: 26 }, hookText: PRE_COMMIT, listText: PRE_COMMIT_CHECKS, budgets }).pass).toBe(false);
    expect(budgetApi.budgetDecision({ evidence, hookText: PRE_COMMIT, listText: PRE_COMMIT_CHECKS, budgets: { ...budgets, registry_s: new Error('unpinned') } }).pass).toBe(false);
  });

  it('the budget tool itself stays file-only at --check (no DB URL, dotenv preload, psql or curl)', () => {
    const src = fs.readFileSync(path.join(REPO_ROOT, 'scripts/analysis/precommit-budget.mjs'), 'utf8');
    expect(/DATABASE_URL|dotenv|\bpsql\b|\bcurl\b/.test(src)).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// WF2 hygiene H6 (2026-09-27) — hooks run in EVERY worktree. `core.hooksPath`
// used to be `.husky/_`, a husky-GENERATED, gitignored directory that
// `npm ci --ignore-scripts` never creates, so a fresh worktree silently ran NO
// hooks (21 hookless commits on 2026-09-27). The hooks path is now the TRACKED
// `.husky` directory, so each tracked hook must be directly executable by git:
// a `#!/bin/sh` first line (Git for Windows reads the shebang) AND mode 100755
// in the index (git on Linux ignores a non-executable hook, with only a hint).
// ---------------------------------------------------------------------------
describe('hooks path (H6) — every worktree runs the tracked .husky hooks', () => {
  const PKG = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'package.json'), 'utf8')) as { scripts: Record<string, string> };
  const HOOK_NAMES = ['pre-commit', 'pre-push', 'commit-msg', 'prepare-commit-msg'];

  it('GREEN — `prepare` sets core.hooksPath via install-hooks.mjs (never the generated `husky` wrapper); worktree:setup verifies', () => {
    expect(PKG.scripts.prepare).toBe('node scripts/hooks/install-hooks.mjs');
    expect(PKG.scripts['worktree:setup']).toMatch(/npm ci --ignore-scripts/);
    expect(PKG.scripts['worktree:setup']).toMatch(/npm rebuild @ast-grep\/cli/);
    expect(PKG.scripts['worktree:setup']).toMatch(/node scripts\/hooks\/install-hooks\.mjs --verify$/);
    const installer = fs.readFileSync(path.join(REPO_ROOT, 'scripts/hooks/install-hooks.mjs'), 'utf8');
    expect(installer).toContain("'core.hooksPath', HOOKS_PATH");
    expect(installer).toContain("const HOOKS_PATH = '.husky';");
  });

  it('GREEN — every tracked hook starts `#!/bin/sh` and is mode 100755 in the index', () => {
    const r = spawnSync('git', ['ls-files', '-s', '--', ...HOOK_NAMES.map((n) => `.husky/${n}`)], { cwd: REPO_ROOT, encoding: 'utf8' });
    expect(r.status).toBe(0);
    const modes = new Map(r.stdout.trim().split('\n').map((l) => [l.split('\t')[1], l.split(/\s+/)[0]]));
    for (const name of HOOK_NAMES) {
      expect(modes.get(`.husky/${name}`), `.husky/${name} index mode`).toBe('100755');
      const first = fs.readFileSync(path.join(REPO_ROOT, '.husky', name), 'utf8').split('\n', 1)[0];
      expect(first, `.husky/${name} shebang`).toBe('#!/bin/sh');
    }
  });
});

// ---------------------------------------------------------------------------
// MB-67 (R-KM, R-KP, R-LF; plan section 10 W2) — the McBylaws gate line in each hook. Pins are ADDED only; no
// existing expectation above is weakened. The gate runs ONCE per hook, file-only; in pre-commit it comes AFTER
// check-partial-staging.sh (the staged files are then the worktree files) and before step-validate; in pre-push
// it comes FIRST, because it reads the ref pairs git writes on stdin; in commit-msg it gets the message file.
// ---------------------------------------------------------------------------
describe('hooks-composition (MB-67) — the McBylaws gate lines', () => {
  const GATE = 'scripts/analysis/mcbylaws/gate.mjs';
  const count = (text: string, needle: string) => stripComments(text).split(needle).length - 1;

  it('GREEN — pre-commit runs gate --staged exactly once, after check-partial-staging.sh and before step-validate', () => {
    const code = stripComments(PRE_COMMIT_CHECKS);
    expect(count(PRE_COMMIT_CHECKS, `${GATE} --staged`)).toBe(1);
    expect(code.indexOf('check-partial-staging.sh')).toBeGreaterThanOrEqual(0);
    expect(code.indexOf(`${GATE} --staged`)).toBeGreaterThan(code.indexOf('check-partial-staging.sh'));
    expect(code.indexOf(`${GATE} --staged`)).toBeLessThan(code.indexOf('step-validate.mjs --staged --fast'));
  });

  it('RED — a tampered pre-commit with the gate line stripped is caught', () => {
    const tampered = PRE_COMMIT_CHECKS.replace(/node scripts\/analysis\/mcbylaws\/gate\.mjs --staged && \\\n/, '');
    expect(count(tampered, `${GATE} --staged`)).toBe(0);
  });

  it('GREEN — pre-push runs gate --push exactly once, before step-validate (it reads the ref pairs on stdin)', () => {
    // task-424: the gate line is in the one list as `${GATE} $GATE_MODE`; the hook sets GATE_MODE=--push, never --ci.
    const code = stripComments(PRE_PUSH_CHECKS);
    expect(count(PRE_PUSH_CHECKS, `${GATE} $GATE_MODE`)).toBe(1);
    expect(code.indexOf(`${GATE} $GATE_MODE`)).toBeLessThan(code.indexOf('step-validate.mjs --staged --fast'));
    expect(count(PRE_PUSH, 'GATE_MODE=--push')).toBe(1);
    expect(stripComments(PRE_PUSH)).not.toContain('--ci');
  });

  it('RED — a tampered pre-push with the gate stripped is caught', () => {
    const tampered = PRE_PUSH_CHECKS.replace(/step mcbylaws-gate node scripts\/analysis\/mcbylaws\/gate\.mjs \$GATE_MODE &&\n/, '');
    expect(count(tampered, `${GATE} $GATE_MODE`)).toBe(0);
  });

  it('GREEN — commit-msg runs gate --commit-msg with the message file exactly once', () => {
    expect(count(COMMIT_MSG, `${GATE} --commit-msg "$1"`)).toBe(1);
  });

  it('RED — a tampered commit-msg with the gate stripped is caught', () => {
    const tampered = COMMIT_MSG.replace(/ && \\\nnode scripts\/analysis\/mcbylaws\/gate\.mjs --commit-msg "\$1"/, '');
    expect(count(tampered, `${GATE} --commit-msg`)).toBe(0);
  });

  it('no hook sets an environment switch, flag or skip word for the gate (R-KM: no exception path)', () => {
    // task-424: the one list is checked too, and so are the hook's GATE_MODE and SUITE_ARGS assignment lines.
    for (const hook of [PRE_COMMIT, PRE_COMMIT_CHECKS, PRE_PUSH, PRE_PUSH_CHECKS, COMMIT_MSG]) {
      const gateLines = stripComments(hook).split('\n').filter((l) => l.includes(GATE) || /\b(GATE_MODE|SUITE_ARGS)=/.test(l));
      for (const l of gateLines) expect(l).not.toMatch(/SKIP|BYPASS|MCBYLAWS_|HUSKY=|--no-|\|\| true/);
    }
  });
});

// ---------------------------------------------------------------------------
// task-424 STATION.ONELIST (RR-0370 option C, operator: "one list of push checks kept in the repo, used by both the
// hook and the station"). The eight non-interactive pre-push checks live in ONE file, .husky/pre-push-checks.sh: eight
// `step <name> <command>` lines joined by `&&`, no function and no branch (task-462, RR-0462: the phone typecheck and
// phone tests). Each caller defines step(), GATE_MODE
// and SUITE_ARGS and sources it; .husky/pre-push supplies a plain step(), GATE_MODE=--push and an empty SUITE_ARGS.
// ---------------------------------------------------------------------------
describe('task-424 — one list of pre-push checks', () => {
  const CHECKS = [
    /mcbylaws\/gate\.mjs/,
    /step-validate\.mjs/,
    /spec-split-check\.mjs/,
    /\bnpm run typecheck\b/,
    /\bnpm run test\b/,
    /\bvitest\b/,
    /\btsc\b/,
  ];
  /** PURE — which check commands does this text's executable (comment-stripped) part carry? */
  const checksIn = (text: string) => CHECKS.filter((re) => re.test(stripComments(text)));
  /** PURE — the non-blank executable lines of a shell text (comments and shebang stripped). */
  const execLines = (text: string) => stripComments(text).split('\n').filter((l) => l.trim() !== '');

  const HOOK_LINES = ['step() { shift; "$@"; }', 'GATE_MODE=--push', 'SUITE_ARGS=', '. ./.husky/pre-push-checks.sh'];
  const LIST_LINES = [
    'step mcbylaws-gate node scripts/analysis/mcbylaws/gate.mjs $GATE_MODE &&',
    'step step-validate-staged node scripts/analysis/step-validate.mjs --staged --fast &&',
    'step step-validate-all node scripts/analysis/step-validate.mjs --all --fast &&',
    'step spec-split node scripts/analysis/spec-split-check.mjs --check &&',
    'step typecheck npm run typecheck &&',
    'step mobile-typecheck npm --prefix mobile run typecheck &&',
    'step mobile-tests npm --prefix mobile run test:ci -- --coverage=false --silent &&',
    'step suite env VITEST_MIN_FORKS=8 VITEST_MAX_FORKS=8 npm run test $SUITE_ARGS',
  ];
  const STEP_NAMES = ['mcbylaws-gate', 'step-validate-staged', 'step-validate-all', 'spec-split', 'typecheck', 'mobile-typecheck', 'mobile-tests', 'suite'];

  it('T1 — .husky/pre-push runs no check itself: its executable lines are only the step runner, the gate mode, the suite arguments and the source line', () => {
    expect(checksIn(PRE_PUSH)).toEqual([]);
    expect(execLines(PRE_PUSH)).toEqual(HOOK_LINES);
  });

  it('T2 — the list holds exactly the eight chain lines, in order, each but the last ending in ` &&`, and the suite once', () => {
    const lines = execLines(PRE_PUSH_CHECKS);
    expect(lines).toEqual(LIST_LINES);
    lines.slice(0, -1).forEach((l) => expect(l.endsWith(' &&'), l).toBe(true));
    expect(lines[lines.length - 1]?.endsWith(' &&')).toBe(false);
    expect(lines.join('\n').split('npm run test').length - 1).toBe(1);
  });

  it('T3 (planted) — the predicates catch a check added to the hook, a gate line removed from the list and a broken `&&`', () => {
    expect(checksIn(`${PRE_PUSH}&& npm run typecheck\n`)).not.toEqual([]);
    const noGate = PRE_PUSH_CHECKS.split('\n').filter((l) => !l.startsWith('step mcbylaws-gate')).join('\n');
    expect(execLines(noGate)).not.toEqual(LIST_LINES);
    const semicolon = PRE_PUSH_CHECKS.replace(' &&', ';');
    expect(execLines(semicolon)).not.toEqual(LIST_LINES);
  });

  it('T4 (behaviour, hermetic) — sourced with a recording step(), the chain stops at the first failing step and passes when none fails', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'task424-'));
    try {
      const run = (failAt: string | undefined) => {
        const calls = path.join(dir, 'calls.log');
        fs.rmSync(calls, { force: true });
        const env: NodeJS.ProcessEnv = { ...process.env, LIST: PRE_PUSH_CHECKS_PATH, CALLS: calls };
        delete env.FAIL_AT;
        if (failAt !== undefined) env.FAIL_AT = failAt;
        const r = spawnSync('sh', ['-c', 'step() { echo "$1" >> "$CALLS"; [ "$1" != "$FAIL_AT" ]; }; GATE_MODE=x; SUITE_ARGS=; . "$LIST"'], { cwd: dir, env, encoding: 'utf8' });
        const logged = fs.existsSync(calls) ? fs.readFileSync(calls, 'utf8').split('\n').filter(Boolean) : [];
        return { status: r.status, logged };
      };
      STEP_NAMES.forEach((name, i) => {
        const { status, logged } = run(name);
        expect(status, `FAIL_AT=${name}`).toBe(1);
        expect(logged, `FAIL_AT=${name}`).toEqual(STEP_NAMES.slice(0, i + 1));
      });
      const ok = run(undefined);
      expect(ok.status).toBe(0);
      expect(ok.logged).toEqual(STEP_NAMES);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it('T5 (fork cap, pure) — each fork assignment occurs once in the whole list text, and the parse of the full text equals the parse of its comment-stripped text', async () => {
    expect(PRE_PUSH_CHECKS.split('VITEST_MIN_FORKS=').length - 1).toBe(1);
    expect(PRE_PUSH_CHECKS.split('VITEST_MAX_FORKS=').length - 1).toBe(1);
    const { parseForkCapFromHookText } = (await import('../../scripts/analysis/step-validate.mjs')) as unknown as {
      parseForkCapFromHookText: (hookText: string) => { min: string; max: string };
    };
    expect(parseForkCapFromHookText(PRE_PUSH_CHECKS)).toEqual(parseForkCapFromHookText(stripComments(PRE_PUSH_CHECKS)));
  });

  it('task-463 (RR-0462) — no phone lint step: mobile/package.json has no lint script; Spec 98 §5 lists no `npm run lint` and carries the dated note', () => {
    const scripts = (JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'mobile/package.json'), 'utf8')) as { scripts: Record<string, string> }).scripts;
    expect(Object.keys(scripts)).not.toContain('lint');
    expect(Object.keys(scripts)).toEqual(expect.arrayContaining(['typecheck', 'test:ci', 'safe-start']));
    const s5 = fs.readFileSync(path.join(REPO_ROOT, 'docs/specs/03-mobile/98_mobile_testing_protocol.md'), 'utf8').split('## 5. ')[1]!.split('## 6. ')[0]!;
    expect(s5).not.toContain('npm run lint');
    expect(s5.split('> Dated note 2026-11-24 (task-463, RR-0462').length - 1).toBe(1);
  });
});

// ---------------------------------------------------------------------------
// task-538 T1 (RR-1054, RR-1059, RR-1060; plan PLAN-538-v2 section 1): the pre-commit checks live in ONE list,
// .husky/pre-commit-checks.sh, which .husky/pre-commit sources after setting SV_EXTRA empty and the push station's
// precommit mode sources with SV_EXTRA=--pre-capture. The hook sets the value itself, so nothing in a commit's
// environment can reach the pre-capture tolerance.
// ---------------------------------------------------------------------------
describe('task-538, one pre-commit list', () => {
  const HOOK_EXEC = ['SV_EXTRA=', '. ./.husky/pre-commit-checks.sh'];
  const SV_LINE = 'node scripts/analysis/step-validate.mjs --staged --fast $SV_EXTRA &&';
  /** PURE: the non-blank executable lines of a shell text (comments and shebang stripped, each trimmed). */
  const execLines = (text: string) => stripComments(text).split('\n').map((l) => l.trim()).filter((l) => l !== '');
  /** PURE: the hook form holds (its executable lines are exactly the empty SV_EXTRA and the source line). */
  const hookFormOk = (hook: string) => JSON.stringify(execLines(hook)) === JSON.stringify(HOOK_EXEC);
  /** PURE: the list form holds (the step check carries $SV_EXTRA once; no assignment of SV_EXTRA; no --pre-capture). */
  const listFormOk = (list: string) => {
    const code = stripComments(list);
    return code.split(SV_LINE).length - 1 === 1 && !/\bSV_EXTRA=/.test(code) && !code.includes('--pre-capture');
  };

  it('PC1: .husky/pre-commit runs no check itself: its executable lines are exactly SV_EXTRA= and the source line', () => {
    expect(execLines(PRE_COMMIT)).toEqual(HOOK_EXEC);
    expect(hookFormOk(PRE_COMMIT)).toBe(true);
  });

  it('PC2: the list holds the step check with $SV_EXTRA once, never assigns SV_EXTRA and never names --pre-capture; it is sourced, mode 100644', () => {
    expect(PRE_COMMIT_CHECKS).not.toBe('');
    expect(listFormOk(PRE_COMMIT_CHECKS)).toBe(true);
    const r = spawnSync('git', ['ls-files', '-s', '--', '.husky/pre-commit-checks.sh'], { cwd: REPO_ROOT, encoding: 'utf8' });
    expect(r.stdout.split(/\s+/)[0]).toBe('100644');
  });

  it('PC3 (planted): a list with the step check removed, a list that sets the flag, and a hook that sets SV_EXTRA=--pre-capture are caught', () => {
    const noStep = PRE_COMMIT_CHECKS.split('\n').filter((l) => !l.includes('step-validate.mjs')).join('\n');
    expect(listFormOk(noStep)).toBe(false);
    expect(listFormOk(PRE_COMMIT_CHECKS.replace('--fast $SV_EXTRA', '--fast --pre-capture'))).toBe(false); // the step check line itself (a header comment names $SV_EXTRA first)
    expect(listFormOk(`SV_EXTRA=--pre-capture\n${PRE_COMMIT_CHECKS}`)).toBe(false);
    expect(hookFormOk(PRE_COMMIT.replace(/^SV_EXTRA=$/m, 'SV_EXTRA=--pre-capture'))).toBe(false);
    expect(hookFormOk(`${PRE_COMMIT.trimEnd()}\nnpm run lint\n`)).toBe(false);
  });

  it('PB1: the budget stages are the list stages, and a one-byte change to either file turns the budget RED', () => {
    const live = budgetApi.checkPrecommitBudget(REPO_ROOT);
    expect(live.stages).toEqual(budget.hookStages(PRE_COMMIT_CHECKS));
    expect(live.stages).toContain('node scripts/analysis/step-validate.mjs --staged --fast $SV_EXTRA');
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'task538-pb1-'));
    try {
      fs.mkdirSync(path.join(dir, '.husky'), { recursive: true });
      fs.mkdirSync(path.dirname(path.join(dir, budget.EVIDENCE_REL_PATH)), { recursive: true });
      fs.copyFileSync(path.join(REPO_ROOT, budget.EVIDENCE_REL_PATH), path.join(dir, budget.EVIDENCE_REL_PATH));
      const put = (hook: string, list: string) => {
        fs.writeFileSync(path.join(dir, '.husky/pre-commit'), hook);
        fs.writeFileSync(path.join(dir, '.husky/pre-commit-checks.sh'), list);
        return budgetApi.checkPrecommitBudget(dir).pass;
      };
      expect(put(PRE_COMMIT, PRE_COMMIT_CHECKS)).toBe(live.pass);
      expect(put(`${PRE_COMMIT} `, PRE_COMMIT_CHECKS)).toBe(false);
      expect(put(PRE_COMMIT, `${PRE_COMMIT_CHECKS} `)).toBe(false);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});

// task-540 A (RR-1084 item 1 "1-4 yes", A built on the tooling card): a staged file that a named drifting pin or count test reads runs
// that test in the commit's quick run (the pin route), after STAGED_LIB= and before the J2 lib-suite gate, in the untimed tail.
// scripts/hooks/pin-tests.mjs holds the closed table PIN_TESTS ({ test, reads, why }) and the pure pinTestsFor(paths).
describe('task-540 A, the pin route', () => {
  type PinRow = { test: string; reads: string[]; why: string };
  type PinMod = { PIN_TESTS: PinRow[]; pinTestsFor: (paths: string[], table?: PinRow[], exists?: (p: string) => boolean) => string[] };
  const PIN_MOD = path.join(REPO_ROOT, 'scripts/hooks/pin-tests.mjs');
  const load = async (): Promise<PinMod> => (await import(PIN_MOD)) as PinMod;
  const FLOOR = 'src/tests/report-page-expiry-floor.logic.test.ts';

  it('PT1: ReportPage.tsx selects the renderer pin, the colour count and the no-maths walk (its DIRS hold src/components/report); globals.css the colour count; a report-page fixture the expiry floor; docs/x.md nothing', async () => {
    const m = await load();
    expect(m.pinTestsFor(['src/components/report/ReportPage.tsx'])).toEqual([
      'src/tests/surfaces/report-colours.logic.test.ts',
      'src/tests/surfaces/report-no-maths.logic.test.ts',
      'src/tests/surfaces/surface-conformance.logic.test.ts',
    ]);
    expect(m.pinTestsFor(['src/app/globals.css'])).toEqual(['src/tests/surfaces/report-colours.logic.test.ts']);
    expect(m.pinTestsFor(['src/tests/fixtures/report-page/gallery.web.json'])).toEqual([FLOOR]);
    expect(m.pinTestsFor(['docs/x.md'])).toEqual([]);
    expect(m.pinTestsFor([])).toEqual([]);
  });

  it('PT2: every table test exists and has a why; the table names the expiry floor; pinTestsFor refuses a table test that does not exist', async () => {
    const m = await load();
    expect(m.PIN_TESTS.length).toBeGreaterThan(0);
    for (const row of m.PIN_TESTS) {
      expect(fs.existsSync(path.join(REPO_ROOT, row.test)), row.test).toBe(true);
      expect(row.why.trim().length, row.test).toBeGreaterThan(20);
      expect(row.reads.length, row.test).toBeGreaterThan(0);
    }
    expect(m.PIN_TESTS.map((r) => r.test)).toContain(FLOOR);
    const table = [{ test: 'src/tests/nope.logic.test.ts', reads: ['docs/'], why: 'a planted row that names a missing test file' }];
    expect(() => m.pinTestsFor(['docs/x.md'], table, () => false)).toThrow(/src\/tests\/nope\.logic\.test\.ts/);
  });

  // PURE: the pin route holds in a list text: the PIN_TESTS= line once, after STAGED_LIB= and before the J2 if, fed by the staged
  // names (with deletions) through pin-tests.mjs, and the run in the related line's form (tr, xargs -0, forks 4/4, --run, || exit 1).
  const pinRouteOk = (list: string): boolean => {
    const code = stripComments(list);
    const line = /PIN_TESTS="\$\(git diff --cached --name-only --diff-filter=ACMRD \| node scripts\/hooks\/pin-tests\.mjs\)" && \\/;
    const run = /printf '%s\\n' "\$PIN_TESTS" \| tr '\\n' '\\0' \| VITEST_MIN_FORKS=4 VITEST_MAX_FORKS=4 xargs -0 npx vitest --run \|\| exit 1/;
    const j2 = code.indexOf('if [ -n "$STAGED_LIB" ]');
    const at = code.search(line);
    return at > -1 && code.split('PIN_TESTS="$(').length - 1 === 1 && run.test(code)
      && at > code.indexOf('STAGED_LIB=') && at < j2 && code.search(run) < j2
      && /if \[ -n "\$PIN_TESTS" \]; then/.test(code);
  };

  it('PT3: the list holds the pin route once, in place and in form; the fork caps go 2 to 3; a tampered list is caught; no full suite', () => {
    expect(pinRouteOk(PRE_COMMIT_CHECKS)).toBe(true);
    expect([...stripComments(PRE_COMMIT_CHECKS).matchAll(/\bVITEST_MIN_FORKS=(\d+) VITEST_MAX_FORKS=(\d+)\b/g)].length).toBe(3);
    expect(invokesFullSuite(PRE_COMMIT_CHECKS)).toBe(false);
    expect(pinRouteOk(PRE_COMMIT_CHECKS.replace('--diff-filter=ACMRD | node scripts/hooks/pin-tests.mjs', '--diff-filter=ACMR | node scripts/hooks/pin-tests.mjs'))).toBe(false);
    expect(pinRouteOk(PRE_COMMIT_CHECKS.replace('xargs -0 npx vitest --run || exit 1', 'xargs -0 npx vitest --run'))).toBe(false);
    expect(pinRouteOk(PRE_COMMIT_CHECKS.split('\n').filter((l) => !l.includes('PIN_TESTS="$(')).join('\n'))).toBe(false);
    expect(budget.hookStages(PRE_COMMIT_CHECKS).some((c: string) => c.includes('pin-tests'))).toBe(false); // the untimed tail
  });

  it('PT4: the CLI on a table naming a missing file exits non-zero and prints its refusal line on stderr', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'task540-pt4-'));
    try {
      const table = path.join(dir, 'table.json');
      fs.writeFileSync(table, JSON.stringify([{ test: 'src/tests/nope.logic.test.ts', reads: ['docs/'], why: 'a planted row that names a missing test file' }]));
      const r = spawnSync('node', [PIN_MOD, '--table', table], { cwd: REPO_ROOT, input: 'docs/x.md\n', encoding: 'utf8' });
      expect(r.status).not.toBe(0);
      expect(r.stdout).toBe('');
      expect(r.stderr).toMatch(/^pin-tests: REFUSED: the table names src\/tests\/nope\.logic\.test\.ts, which does not exist/m);
      const ok = spawnSync('node', [PIN_MOD], { cwd: REPO_ROOT, input: 'src/app/globals.css\ndocs/x.md\n', encoding: 'utf8' });
      expect(ok.status).toBe(0);
      expect(ok.stdout).toBe('src/tests/surfaces/report-colours.logic.test.ts\n');
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});
