#!/bin/sh
# task-538 (RR-1054, RR-1059, RR-1060): the ONE list of the pre-commit checks, in order; the && chain stops at the first failure.
# It is sourced, never run (mode 100644, as .husky/pre-push-checks.sh). The caller sets SV_EXTRA and sources this file:
#   .husky/pre-commit sets SV_EXTRA empty itself, so nothing in a commit's environment reaches the step check's flags;
#   the push station's precommit mode (station.sh precommit <worktree>, outside the repo) sets SV_EXTRA=--pre-capture, the
#   named pre-capture form of the step check, and runs this list on a lane's staged build before a capture job may start.
# The lines below are the checks .husky/pre-commit held before task-538, byte for byte, except that the step check line
# carries $SV_EXTRA. Pinned by src/tests/hooks-composition.infra.test.ts (task-538, one pre-commit list).
bash scripts/hooks/check-partial-staging.sh && \
# MB-67 (R-KM, R-KP): the McBylaws gate, file-only, AFTER the partial-staging refusal (so the staged files are the
# worktree files) and before any other check; no flag or environment variable turns it off.
node scripts/analysis/mcbylaws/gate.mjs --staged && \
node scripts/analysis/step-churn-complexity.mjs --check && \
  node scripts/steps/_schema/generate-template-freeze.mjs --check && \
  node scripts/analysis/generate-target-files.mjs --check && \
  node scripts/analysis/src-sql-ledger.mjs --check && \
  node scripts/analysis/generate-chain-args.mjs --check && \
  node scripts/generate-bylaw-provisions.mjs --check && \
  node scripts/generate-ingest-batch.js --check && \
  node scripts/generate-sharing-phase.js --check && \
  node scripts/generate-logic-variable-groups.mjs --check && \
  node scripts/generate-logic-vars-docs.mjs --check && \
  node scripts/generate-assert-schema-probe-lists.js --check && \
  node scripts/generate-assert-parcel-sanity-descriptor.js --check && \
  node scripts/generate-assert-global-coverage-descriptor.js --check && \
  node scripts/generate-assert-data-bounds-descriptor.js --check && \
  node scripts/analysis/generate-last-measured.mjs --check && \
  node scripts/analysis/report-fields.mjs --check && \
  node scripts/violations/generate-conversion-roadmap.mjs --check && \
  node scripts/violations/generate-programme-backlog.mjs --check && \
  node scripts/violations/generate-surface-registry.mjs --check && \
  node scripts/generate-step-handbook.mjs --check && \
  node scripts/generate-bylaw-handbook.mjs --check && \
  node scripts/analysis/decision-log.mjs --check && \
  node scripts/analysis/report-schema.mjs --check && \
  node scripts/generate-bylaw-layer2-input.mjs --check && \
  node scripts/analysis/rule-lists.mjs page --check && \
  node scripts/analysis/spec-split-check.mjs --check && \
  node scripts/violations/schema-to-vocab.mjs --check docs/reports/generated/122-vocabulary.md && \
  npx vitest src/tests/system-map.infra.test.ts --run && \
  node scripts/analysis/gates/generated-docs.mjs && \
  node scripts/analysis/step-validate.mjs --staged --fast $SV_EXTRA && \
  npx lint-staged --allow-empty && \
  bash scripts/hooks/validate-migrations.sh && \
  bash scripts/hooks/check-migration-down-comments.sh && \
  bash scripts/hooks/ast-grep-leads.sh && \
  npm run typecheck && \
  npm run lint && \
  RELATED_FILES="$(git diff --cached --name-only --diff-filter=ACMR | grep -E '^(src|scripts)/.*\.(ts|tsx|js|mjs)$' || true)" && \
  STAGED_LIB="$(git diff --cached --name-only --diff-filter=ACMR | grep -E '^scripts/lib/(step|compute)/' || true)" && \
  # task-540 A (RR-1084 item 1; the pin route): the related run follows imports only, so it cannot see a test that pins a count
  # or a line of a file it reads as text. scripts/hooks/pin-tests.mjs names each such test and the paths it reads; a staged path
  # (deletions included) selects them and they run here, at the related run's four forks. A table test that does not exist
  # refuses (pin-tests exits 2) and stops the chain. In the untimed tail (the budget times only the stages before RELATED_FILES=).
  PIN_TESTS="$(git diff --cached --name-only --diff-filter=ACMRD | node scripts/hooks/pin-tests.mjs)" && \
  if [ -n "$PIN_TESTS" ]; then
    echo "pre-commit: a staged file a drifting pin reads, running the pin route: $(printf '%s' "$PIN_TESTS" | tr '\n' ' ')" && \
    printf '%s\n' "$PIN_TESTS" | tr '\n' '\0' | VITEST_MIN_FORKS=4 VITEST_MAX_FORKS=4 xargs -0 npx vitest --run || exit 1
  fi && \
  if [ -n "$STAGED_LIB" ]; then
    # Gate J2 (Spec 124 §5 R-BA, WF2 "standardized gates", 2026-09-26) — a
    # scripts/lib/step/** or scripts/lib/compute/** change can break a
    # text-reading lock `vitest related`'s import-graph analysis cannot see
    # (lesson 2026-09-23: cb21b6f3 broke load_ravines' F2 fence and the
    # lander's `vitest related` run never caught it — it surfaced only at a
    # later full run). Run every converted step's violation suite too.
    echo "pre-commit: scripts/lib/step|compute staged — running the full src/tests/steps/ suite (gate J2)" && \
    VITEST_MIN_FORKS=4 VITEST_MAX_FORKS=4 npx vitest src/tests/steps/ --run || exit 1
  fi && \
  if [ -z "$RELATED_FILES" ]; then
    # Code Reviewer 2026-09-14: `vitest related` on a non-source file (package.json, a
    # .md report, a JSON registry) falls back to a WIDE run of unrelated suites, not a
    # skip — so only src/** and scripts/** source files are ever passed to it.
    echo "pre-commit: no staged src/ or scripts/ source files — skipping the related-tests run"
  else
    # One path per line, converted to NUL-separated for `xargs -0`, keeps paths with spaces intact
    # (POSIX sh has no arrays). WF3 B1 (2026-10-15, Mac mini): was `xargs -d '\n'`, which BSD/macOS
    # xargs rejects (`xargs: invalid option -- d`); `tr | xargs -0` works on GNU and BSD.
    # VITEST_MAX_FORKS is the real cap for vitest's default `forks` pool — VITEST_MAX_WORKERS
    # is not read by vitest at all (measured 2026-09-14; a 4-fork run was OS-killed for memory).
    # VITEST_MIN_FORKS is required alongside the cap: vitest derives its default minForks from
    # the CPU count (12 here) and throws "minThreads and maxThreads must not conflict" otherwise.
    # History: ONE fork for `related` from 2026-09-16 (I5 commit 9: at two forks the step-conformance
    # suite died on `[vitest-worker]: Timeout calling "onTaskUpdate"`; suite-speed step 1 removed that
    # cause, R-BV). R-CQ (Spec 124, 2026-10-15, Mac mini): FOUR forks here and for the J2 steps run
    # above; pre-push runs eight; never above ten.
    printf '%s\n' "$RELATED_FILES" | tr '\n' '\0' | VITEST_MIN_FORKS=4 VITEST_MAX_FORKS=4 xargs -0 npx vitest related --run
  fi
