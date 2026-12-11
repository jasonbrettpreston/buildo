#!/usr/bin/env node
/**
 * step:validate — Spec 123 integrated validation (operator ruling R-R, 2026-08-29).
 * Also the mechanism behind Spec 124 Rule 13 "A step validates itself."
 *
 * "Validation is part of the standard step and ENFORCED — never a separate track"
 * (Spec 120's validator drifted on a separate track; Spec 123's scorecard was not
 * produced for pilots 4-5). This is the ONE command that, for a converted (or
 * pending) step:
 *   (i)   runs validateDescriptor (AJV + grandfathered + semantic) on its descriptor
 *   (ii)  runs the shape gate for its file + compute module
 *   (iii) runs vitest for step-conformance + golden-fingerprint + src/tests/steps/<slug>/
 *   (iv)  checks golden captures: post/ present for every declared invocation,
 *         AND pre/ present for every declared invocation (GOLD-PRE, WF1
 *         "conversion roadmap" commit 3 — modulo any declared, cited
 *         GOLD_PRE_KNOWN_GAPS pin), fingerprint current, --compare of newest
 *         post vs pre shows only explained-bucket diffs
 *   (v)   computes the Spec 123 SS6 SCORECARD G0-G9 from ARTIFACTS, never prose
 *   (vi)  prints the Spec 124 POLICY COVERAGE MATRIX (Rules 1-13) for this step
 *
 * PLUS the fast invariants (the "fast descriptor gate" followup, subsumed here
 * per the operator's instruction) — always run, always cheap, no vitest/DB needed.
 * Ids 1/2/3/7/8/20/21 are per-row (one result per converted/pending slug); ids
 * 4/5/9/22/23/24/25 are registry-scoped (one result for the whole fleet — a fleet-integrity
 * fact, not a property of any single step; 22 = GOLD-PRE-FRESH, C4 step H
 * 2026-09-11; 23 = COMPRESSED-FORM-ELIGIBLE, Spec 124 R-PACE-1, 2026-09-13;
 * 24 = COMPRESSED-FORM-DEFAULT, Spec 124 R-AH, 2026-09-14; 25 = ARCHETYPE-PARITY,
 * Spec 124 R-AO, 2026-09-15 — all hard-stop
 * scoped to their own `blockedSlugs` exactly like id 9; 26 = COUNTER-ROOT, WF3
 * 2026-09-17, same scoping). Id 6 is retired (superseded by G8/
 * item iv, never reused). HIGH-2 (output-panel remediation, 2026-09-10): ids
 * 20/21 (not 10/11) — 1-13 is reserved so a fast invariant id can NEVER
 * collide with a Policy Coverage Matrix Rule number in a naive stdout scrape
 * (both tables render one row per "| N | ..." and the Fast Invariants table
 * comes first in the output). Currently 19 invariants, ids 1-5,7-9,20-31 (the
 * count read "13"/"14" while the id list already said 1-5,7-9,20-24/26 — an
 * off-by-one that predates this line's last edits; corrected 2026-09-17
 * against an actual `--fast` run, which renders 15 rows; the +1 is id 28,
 * CLOSED-BOUND, WF2 §5 R-BA gate A, 2026-09-25, and +1 more is id 29,
 * ON-INVALID-CLOSED, WF2 §5 R-BA gate B, 2026-09-26, and +1 more is id 30,
 * EMITS-EQUIV, WF2 §5 R-BA gate C, 2026-09-27, and +1 more is id 31,
 * CONSUMER-REGISTRY, WF2 §5 R-BA gate D, 2026-09-26):
 *   1. database.min_migration <= migrations/*.sql COUNT (LW-D8 — a COUNT floor,
 *      never a filename number)
 *   2. every declared config.logic_variables[].name has a scripts/seeds/logic_variables.json entry
 *   3. config.retired[].name INTERSECT config.logic_variables[].name === empty
 *   4. converted.json: converted INTERSECT pending === empty
 *   5. every real `it.fails(` call site under src/tests/steps/ sits under a slug
 *      that is in converted.json's `pending` list AND carries a "flips at" comment
 *   [6. retired]
 *   7. the step file carries a `SPEC LINK:` header comment
 *   8. G-4 (Rule 3) — a verdict-affecting logic variable (named by some check's
 *      `limit_from_config`) has `on_invalid:"fail"`, unless `deviations[]` names a
 *      reviewed, dated exception (the `load_ravines` cloud-seed-timing precedent)
 *   9. programme-items.json (R-T): no converted slug is blocked by an unmet
 *      cutover_prereq item that names it (registry-scoped; scoped per-run by
 *      `blockedSlugs` so an unrelated step's own --fast run is not hard-stopped
 *      by another step's own unmet prereq)
 *   20. HB-1 (Rule 12, WF1 "conversion roadmap" commit 3): heartbeat covers the
 *      WHOLE step for an ENRICHER-shaped descriptor (EP-D15) — applies_when
 *      execution.shape=="enrich", vacuous (pass, not-applicable) otherwise
 *   21. CEIL-1 (Rule 12, same commit): statement/lock ceiling token presence on
 *      the runner incl. the post_commit client (EP-D16) — same applies_when
 *      scoping as HB-1; MED-6 scopes this as a token-presence check, not a
 *      per-phase proof (see docs/reports/review_followups.md)
 *   22. GOLD-PRE-FRESH (C4 step H, Spec 124 R-AC): every PRE golden capture of
 *      every converted step is git-recoverable (tracked + worktree clean)
 *   23. COMPRESSED-FORM-ELIGIBLE (Spec 124 R-PACE-1): a pending slug whose
 *      assessment report declares the compressed 3-commit form (the literal
 *      marker `**Commit form: compressed (R-PACE-1)**`) is eligible only when
 *      its archetype's `template-freeze.json.archetype_profiles[A].proven`
 *      is `true` AND >=2 `converted.json` entries already share archetype A;
 *      not-applicable (vacuous pass) when the marker is absent or the pending
 *      slug has no descriptor yet
 *   24. COMPRESSED-FORM-DEFAULT (Spec 124 R-AH, 2026-09-14): the inverse of
 *      #23 — a pending slug whose archetype is ALREADY eligible (proven AND
 *      >=2 converted.json members, same eligibility #23 checks) but whose
 *      assessment report declares NEITHER the compressed marker NOR a
 *      literal `**Full form reason:**` line is FAIL — R-PACE-1 restated as
 *      the default, not an option; not-applicable when no pending slug's
 *      archetype has matured past the two-member threshold yet
 *   25. ARCHETYPE-PARITY (Spec 124 R-AO, 2026-09-15): a step's archetype is
 *      PROVISIONAL until PH-0 re-derives it from the code — so once the step
 *      IS converted, its census row and its own descriptor's
 *      identity.archetype must agree, the census row may no longer read
 *      UNDECLARED, the archetype must have a declared template-freeze.json
 *      profile, and a converted slug may not also be a declared census
 *      exemption (R-AP). Provenance: assert_engine_health, censused ASSERT,
 *      measured RECORDER at PH-0 (R-AE) — which forced I3's mid-flight revert
 *      from the compressed form to the full nine-commit form (331f97ad)
 *   26. COUNTER-ROOT (WF3 2026-09-17; Spec 47 §11, Spec 48 §3.6, Spec 79 C11):
 *      every declared `counters.<slot>.source` must ROOT in a key the runner's
 *      own `const counterScope =` ternary actually builds for that descriptor's
 *      shape, plus `records_meta` (which `deriveCounters` spreads in for every
 *      shape). The roots are PARSED out of `scripts/lib/step/index.js`, never
 *      copied here. Provenance: `enrich_parcels` declared a bare `compute.*`
 *      root from conversion (`07afb862`) while the enrich branch builds
 *      `{matched, written}` and the block lives at `matched.compute.*` — so all
 *      three of its counters emitted NULL on every run for 13 days, with the
 *      real numbers sitting in `records_meta` and nothing testing it either way
 *   28. CLOSED-BOUND (Spec 124 §5 R-BA gate A, Rule 1, Rule 3; WF2 "standardized
 *      gates", 2026-09-25): every `checks[].limit` (and `checks[].warn_limit`
 *      when present) is drawn from the closed answer set — `limit_from_config` /
 *      `warn_limit_from_config` naming a DECLARED `config.logic_variables[].name`
 *      in the SAME descriptor, the exact string `viol == 0` (limit only — no
 *      number to tune), or a `{gate:'A'}` ledger row; anything else is RED, and
 *      an ORPHAN row (its violation since fixed) is RED too (R-X). Fleet DERIVED
 *      from converted.json (R-AN). `scripts/analysis/gates/closed-bounds.mjs`
 *      owns the answer set; `gates/ledger.mjs` owns the row shape + the match
 *   29. ON-INVALID-CLOSED (Spec 124 §5 R-BA gate B, Rule 3, §5 R-G; WF2
 *      "standardized gates", 2026-09-26): every `config.logic_variables[].on_invalid`
 *      is drawn from the closed answer set — `fail`, or `default`/`clamp` WITH a
 *      `deviations[]` entry that names that exact variable and is dated a valid
 *      ISO date, or a `{gate:'B'}` ledger row; a BLANKET deviation naming no
 *      variable is RED, and an ORPHAN row is RED too (R-X). Closes §5 R-G's G-4
 *      WRITE-affecting half (ANY non-`fail` needs a dated, named why — stricter
 *      than the verdict-half #8). Fleet DERIVED from converted.json (R-AN).
 *      `scripts/analysis/gates/on-invalid.mjs` owns the answer set
 *   30. EMITS-EQUIV (Spec 124 §5 R-BA gate C) — declared `emits[]` == emitted
 *      `records_meta` keys, both sides minus RUNNER_META_KEYS. `gates/emits-equiv.mjs`
 *   31. CONSUMER-REGISTRY (Spec 124 §5 R-BA gate D) — generated consumer
 *      registry present+typed against producer POST goldens. `gates/consumer-registry.mjs`
 *   32. COMPUTE-LITERALS (Spec 124 §5 R-BA gate E, Rule 2, Rule 3; WF2
 *      "standardized gates", 2026-09-26): 5 ast-grep rules over
 *      `scripts/lib/compute/**` ban a hard-coded SQL INTERVAL/date literal, an
 *      UPPER_SNAKE_CASE numeric constant, a `violations:` comparison against a
 *      non-zero literal, and a literal numeric SQL bound. A finding is allowed
 *      only by a `{gate:'E'}` ledger row keyed on `<rule-id>@<line text>`; an
 *      ORPHAN row is RED too (R-X). `scripts/analysis/gates/compute-literals.mjs`
 *      owns the answer set; `scripts/hooks/check-step-shape.mjs` applies the
 *      same allowlist at commit time (only these 5 rule ids are filterable)
 *   37. LF-ONLY (Spec 124 §5 R-BA gate F, WF2 "standardized gates", 2026-09-26):
 *      every file a converted step owns is committed LF (the git INDEX blob,
 *      never the working tree); `i/crlf`/`i/mixed`/`i/-text`-on-text is RED
 *      unless ledger-allowed. The 14/17 scorecard floor (gate F1) is wired
 *      separately, inside `computeScorecard(`'s per-step hard-stop (not a
 *      fast invariant — the score is only known once that step's own report
 *      is computed). `scripts/analysis/gates/score-floor.mjs` owns both
 *      answer sets
 *   38-40. CAPTURE-NONZERO/FRESHNESS/EXPLAINED (Spec 124 §5 R-BA gate G, R-C;
 *      Spec 122 §5.3; Spec 123 §6 G8; WF2 "standardized gates", 2026-09-26):
 *      #38 a declared write table needs a golden POST capture proving
 *      records_new+records_updated>0 (or a cohort.json target for a
 *      multi-write step); #39 every post capture's `lib_fingerprint` (stamped
 *      by `capture-step-golden.js`) is fresh against `scripts/lib/step/**`,
 *      `missing` (legacy) ledger-allowed, `mismatch` always RED; #40 a step's
 *      G8 diff-explanation channel is `explained-diffs.json` only (R-DA) —
 *      `checkCaptures(`'s own diff loop applies the per-key decision live. `scripts/analysis/gates/captures.mjs` owns all
 *      three answer sets
 *   54. SWAP-ORDER (Spec 124 R-EQ, P4-SWAP, operator y 2026-10-19): a pending step
 *      at runner_wired / shape_clean* has every declared upstream converted or swapped
 *      (`scripts/analysis/gates/swap-order.mjs`)
 *   53. VARIABLE-EFFECT (Spec 124 R-EO, operator Q6 y 2026-10-19): the admin
 *      in-effect badge file (src/features/admin-controls/generated/
 *      logic-variable-effect.json) equals the derivation in
 *      `scripts/analysis/gates/variable-effect.mjs` — FAIL on a declared variable
 *      the live step does not read with no badge, and on a stale badge
 *
 * SPEC LINK: docs/specs/01-pipeline/123_step_opt_assessment_validation.md SS6 (gates),
 *            SS5.2 (per-step checklist), SS4.4 (checker self-test doctrine, SS12b.6)
 * SPEC LINK: docs/specs/01-pipeline/124_step_standard_policy.md SS2 (Rules 1-13)
 * SPEC LINK: docs/specs/01-pipeline/122_pipeline_step_optimization.md ruling R-C (fingerprint lockfile)
 *
 * Usage:
 *   node scripts/analysis/step-validate.mjs --step=link_massing
 *   node scripts/analysis/step-validate.mjs --all
 *   node scripts/analysis/step-validate.mjs --all --write      (backfill the scorecard into each report)
 *   node scripts/analysis/step-validate.mjs --all --fast       (skip the vitest spawn — pre-commit/pre-push)
 *
 * Exit codes: 0 = clean · 1 = a hard stop fired (G6/G7/G8 == 0, G9 fails, or a fast
 * invariant fails) on any validated step, or the built-in self-test did not fire as
 * expected · 2 = bad setup.
 *
 * ---------------------------------------------------------------------------------
 * POLICY-COVERAGE MAP (item vi) — describe title (regex) -> Spec 124 Rule, scoped to
 * a test whose title also names THIS step's slug/file/compute-path where the describe
 * loops per-step. A rule with no line here, or whose matched tests never ran for this
 * step, prints PROSE-ONLY (never silently "green"). Documented here because the task
 * itself requires the map to live in this file's header, not to be inferred.
 *
 *   Rule 1  (nothing hidden)        -> (i) AJV `checks` minItems + (ii) compute-shape scan clean +
 *                                       G-1's schema-baseline `--check` (new fields need x-ruling).
 *   Rule 2  (compute is just compute) -> (ii) compute-shape ast-grep + describe /§5\.5.*compute shape/i,
 *                                       scoped to a title containing the step's compute path.
 *   Rule 3  (tunables externalized) -> (ii) compute-no-literal-* ast-grep rules + describes
 *                                       /§1\.2a P4/i, /LW-D10/i, /R-A —/i (scoped to slug/file where present)
 *                                       + Rule 4-closing G-4 lock (on_invalid:fail binding — validate.js).
 *   Rule 4  (compute rule declared) -> G-2: checkPreservedInComputeHasWhy(report) — every
 *                                       preserved-in-compute Intent Ledger row names where the
 *                                       rule is written down (why/notes.json/checks[] in the same row).
 *   Rule 5  (checks != "none")      -> (i) AJV `checks` minItems:1.
 *   Rule 6  (omission fails)        -> (i) AJV top-level `required` (20 categories — schema-canonical, Spec 122 §1.3 amendment 2026-09-09; label corrected 2026-09-11, FREEZE-1 phase 2 commit 6).
 *   Rule 7  (archetype gates categories) -> (i) AJV allOf archetype profiles.
 *   Rule 8  (per-target write discipline) -> (i) AJV write_discipline if/then blocks.
 *   Rule 9  (banned write needs ledger) -> (i) assertGrandfathered + assertNoRetraction (V7 no_retraction,
 *                                       validate.js semanticFindings).
 *   Rule 10 (verdict row-derived)   -> checkVerdictSingleSource(report) — two halves: (a) a static scan
 *                                       of the closed VERDICT_LIBRARY_CORPUS (scripts/lib/step/*.js +
 *                                       pipeline.js + source-version.js) for an unsanctioned second
 *                                       PASS/WARN/FAIL cascade (SANCTIONED_VERDICT_SITES is the declared,
 *                                       cited exemption list); (b) a SELF_SKIPPED terminal's audit rows
 *                                       must fold to verdict != PASS AND be genuinely row-derived off a
 *                                       declared non-INFO row — CLOSED 2026-09-09 (Spec 124 §2 Rule 10
 *                                       rung b, VRD-SKIP BUILT): `skipRecordsMeta`'s 'status' row now
 *                                       declares severity WARN (threshold 'ran'), so this rule prints
 *                                       `enforced-green` on every step, never `prose-only` and never a
 *                                       false green from a hardcoded sentinel. Same result for every step
 *                                       (a corpus-level check, not per-step), by design.
 *   Rule 11 (phase-order re-derive) -> checkOrderGuaranteesCited(descriptor) — DECLARED half only:
 *                                       every when:"pre_write" check's order_guarantee.spec_ref
 *                                       resolves under docs/specs/, its anchor is found literally in
 *                                       that file, and spec_ref agrees with identity.spec. GAP G-3's
 *                                       completeness half (does the declaration cover EVERY "before X"
 *                                       the spec states?) stays open — noted in the row's own detail.
 *   Rule 12 (truthful crash posture) -> checkInterruptedPostureTruthful(descriptor) — R-B half: static +
 *                                       runner-derived (declaration truthfulness + REACHABILITY, scanning
 *                                       scripts/lib/step/index.js's actual runner for the descriptor's
 *                                       execution.shape — a runner behind a gated-skip early return must
 *                                       fold interruptedRetraction into `bypassed`, else "unreachable") +
 *                                       describe /R-M\/LG-17/i (before-image; scoped to slug, hyphen-normalized).
 *   Rule 13 (a step validates itself) -> (i)-(vi) all ran successfully for this step, this run
 *                                       (this tool IS Rule 13's mechanism — a step with no scorecard
 *                                       block or a stale one violates it; see the conformance lock).
 *   (extra, not a numbered Rule) P3 (Spec 122 §1.2a disk-I/O cost adjudication) -> NOT a schema
 *                                       field (Spec 122's own text: "programme mechanics... not a
 *                                       property of a finished step"). measureP3Footprint reports
 *                                       descriptor/notes bytes, checks[] count, and the newest post/
 *                                       capture's records_meta bytes — a MEASUREMENT, never pass/fail
 *                                       ("visibility wins by default; the cost is stated").
 * ---------------------------------------------------------------------------------
 */
'use strict';

import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

const CONVERTED_PATH = path.join(REPO_ROOT, 'scripts/steps/_schema/converted.json');
const MANIFEST_PATH = path.join(REPO_ROOT, 'scripts/manifest.json');
const GOLDEN_ROOT = path.join(REPO_ROOT, 'docs/reports/golden');
const DEFECT_LEDGER_PATH = path.join(REPO_ROOT, 'docs/reports/defect-ledger.md');
const TEMPLATE_FREEZE_PATH = path.join(REPO_ROOT, 'scripts/steps/_schema/template-freeze.json');

const validateLib = require(path.join(REPO_ROOT, 'scripts/lib/step/validate.js'));
const harness = require(path.join(REPO_ROOT, 'scripts/analysis/capture-step-golden.js'));
// P1-C5 (plan Fold 9 D-B/D-E) — the CROSS-STEP ledger (scripts/lib/ledger.js; not the
// standard-gates ledger imported below as `loadLedger`). Gate #44 (e) compares each
// descriptor's inputs.reads.steps with `derivedReadsSteps` over `effectiveLedger()`,
// built once per process.
const crossStepLedger = require(path.join(REPO_ROOT, 'scripts/lib/ledger.js'));
let effectiveLedgerMemo = null;
function effectiveCrossStepLedger() {
  if (!effectiveLedgerMemo) effectiveLedgerMemo = crossStepLedger.effectiveLedger();
  return effectiveLedgerMemo;
}
// WF2 §5 R-BA (gate A) — the closed-bound registry + the ONE shared ledger
// lookup. Imported, never re-implemented: the row shape and the match live in
// ledger.mjs so every gate in the standard shares them.
import { checkClosedBounds, loadConvertedDescriptors, loadVocabularyContext, selfTest as closedBoundsSelfTest } from './gates/closed-bounds.mjs';
import { loadRuleMap, unenforcedReportLine } from './gates/rule-map.mjs';
import { setAsConverted, readConvertedJson } from './gates/converted-set.mjs';
import { checkOnInvalidClosed, selfTest as onInvalidSelfTest } from './gates/on-invalid.mjs';
import { checkEmitsEquiv, loadEmitsFleet, selfTest as emitsEquivSelfTest } from './gates/emits-equiv.mjs';
import { checkConsumerRegistry, selfTest as consumerRegistrySelfTest } from './gates/consumer-registry.mjs';
import { checkNotesCap, loadDeclaringNotes, selfTest as notesCapSelfTest } from './gates/notes-cap.mjs';
import { homesReport, loadConvertedFleetDescriptors, selfTest as schemaHomesSelfTest } from './gates/schema-homes.mjs';
import { checkModeEmitsType, loadModeEmitsFleet, selfTest as modeEmitsTypeSelfTest } from './gates/mode-emits-type.mjs';
import { checkLogicVersion, loadLogicVersionFleet, selfTest as logicVersionSelfTest } from './gates/logic-version.mjs';
import { checkTerminalsRecordsMeta, loadTerminalsFleet, selfTest as terminalsRecordsMetaSelfTest } from './gates/terminals-records-meta.mjs';
import { checkAdminRegistration, loadAdminRegistration, selfTest as adminRegistrationSelfTest } from './gates/admin-registration.mjs';
import { checkVariableEffect, loadVariableEffect, EFFECT_REL } from './gates/variable-effect.mjs';
import { checkComputeLiterals, loadComputeFiles, filterGateELedgerFindings, standardFor, standardLabel, selfTest as computeLiteralsSelfTest } from './gates/compute-literals.mjs';
import { tableDataRows, ledgerTableRows } from './gates/markdown-table.mjs';
import { exceptionsSignal, whyOnlySignal, whyOnlyAdvisoryLine, loadRatchet, ratchetFindings, cutoverFindings, hardGateFindings, hardGateEnabled } from './gates/v3-label.mjs';
import { checkEstateLiterals, selfTest as estateLiteralsSelfTest } from './gates/estate-literals.mjs';
import { selfTest as gateVariablesSelfTest } from './gates/variables.mjs';
import { checkPrecommitBudget, selfTest as precommitBudgetSelfTest } from './precommit-budget.mjs';
import { scanPurity } from './gates/compute-purity.mjs';
import { floorDecision, checkEol, parseLsFilesEol, lsFilesEol, stepFileCandidates, loadConvertedSlugs as loadScoreFloorSlugs, selfTest as scoreFloorSelfTest } from './gates/score-floor.mjs';
import { checkNonzero, loadCapturesFleet, fleetFreshness, computeLibFingerprint, loadExplained, explainedDecision, explainedChannelDecision, LIB_FINGERPRINT_ITEM, selfTest as capturesSelfTest } from './gates/captures.mjs';
import {
  bannedCoverage, checkStalenessDisposition, censusParity, checkDefectIdUniqueness,
  loadConvertedSlugs as loadRegistrySlugs,
  SCHEMA_REL_PATH as REGISTRIES_SCHEMA_REL_PATH,
  VALIDATE_REL_PATH as REGISTRIES_VALIDATE_REL_PATH,
  CENSUS_REL_PATH as REGISTRIES_CENSUS_REL_PATH,
  selfTest as registriesSelfTest,
} from './gates/registries.mjs';
import { loadLedger, matchLedger } from './gates/ledger.mjs';
import { checkRedEvidence, selfTest as redEvidenceSelfTest } from './gates/red-evidence.mjs';
import { loadNetNew, headDoc, NET_NEW_TAG, selfTest as netNewSelfTest } from './gates/net-new.mjs';
import { evaluateWitness, ownMeasurementSql, buildWitnessFleet, selfTest as witnessSelfTest } from './gates/witness.mjs';
import { checkSwapOrder, loadSwapOrderInput, selfTest as swapOrderSelfTest } from './gates/swap-order.mjs';
import { ldg10Status, selfTest as ldg10SelfTest } from './gates/ldg10.mjs';
import { buildRunnerFingerprints, sqlFingerprinter } from './gates/witness-runner-set.mjs';

// R-DO #44 (i) + R-DI h:undeclared + R-ES copy window: the #44 fleet (declared invalidators, pin readers, run_at
// watermark writers and the pins OWED on producers still awaiting captures), computed once per process (file-only).
// One derivation for --all and --staged: buildWitnessFleet sees every converted descriptor and every pending entry
// with a descriptor at its declared stage; `member` = in this run's converted view (the --staged / --step overlay).
let WITNESS_FLEET = null;
function witnessFleet() {
  if (WITNESS_FLEET) return WITNESS_FLEET;
  const descriptorOf = (relFile) => JSON.parse(readFileSync(path.join(REPO_ROOT, String(relFile).replace(/\.(js|py)$/, '') + '.descriptor.json'), 'utf8'));
  const raw = JSON.parse(readFileSync(path.join(REPO_ROOT, 'scripts/steps/_schema/converted.json'), 'utf8'));
  const stageOf = new Map((raw.pending || []).map((p) => [typeof p === 'string' ? p : p.file, typeof p === 'string' ? null : p.stage || null]));
  const view = readConvertedJson(REPO_ROOT);
  const members = new Set(Array.isArray(view.converted) ? view.converted : []);
  const entries = [...members].map((relFile) => ({ descriptor: descriptorOf(relFile), stage: stageOf.get(relFile) || null, member: true }));
  for (const [relFile, stage] of stageOf) {
    if (members.has(relFile) || !stage) continue;
    const rel = String(relFile).replace(/\.(js|py)$/, '') + '.descriptor.json';
    if (existsSync(path.join(REPO_ROOT, rel))) entries.push({ descriptor: descriptorOf(relFile), stage, member: false });
  }
  WITNESS_FLEET = buildWitnessFleet(entries, stageAwaitsCaptures);
  return WITNESS_FLEET;
}
import { checkOwnerSpecDiff, readCommitChangeSet, convertedFilesOf } from './gates/owner-spec-diff.mjs';
// R-T addendum (Spec 124 §2 Rule 13, commit 3) — the SAME invariants[]/plausibility[]
// executor the run-end hook uses (scripts/lib/step/index.js:1834). `--write`'s cutover/
// backfill context calls it directly for BOTH frequencies (every_run AND validate_only —
// frequency gating is a run-end-hook-only concern; the cutover context validates the DATA,
// not just the cheap subset). Lazily required (only when a descriptor actually declares
// invariants/plausibility) so a plain --write scorecard-only run never pays for pg/resolve-db.

const STEP_SHAPE_RULE = 'scripts/ast-grep-rules/step-shape.yml';
const COMPUTE_SHAPE_RULE = 'scripts/ast-grep-rules/compute-shape.yml';
const MIGRATIONS_DIR = path.join(REPO_ROOT, 'migrations');
const SEEDS_PATH = path.join(REPO_ROOT, 'scripts/seeds/logic_variables.json');
const STEPS_TEST_ROOT = path.join(REPO_ROOT, 'src/tests/steps');

const DISPOSITION_VOCAB = [
  'preserved-in-runner',
  'preserved-in-validator',
  'preserved-in-compute',
  'encoded-as-descriptor-field',
  'encoded-as-deviation',
  'knowingly-retired',
];

// The G6 closed vocabulary for a defect-ledger row's STATUS column (Rule/G6 normalisation,
// WF1 commit 1 fix). A DEFECT-classified row's status must be exactly one of these buckets;
// free text like "OPEN · fix scheduled commit 7" is not machine-checkable — the row itself
// must carry one of these tokens.
const LEDGER_STATUS_VOCAB = /\b(CLOSED|PIN)\b/i;

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------
function parseArgs(argv) {
  const out = { fast: false, write: false, all: false, staged: false, step: null, selfTestOnly: false, v3Json: null, preCapture: false };
  for (const a of argv) {
    if (a === '--all') out.all = true;
    else if (a === '--staged') out.staged = true;
    else if (a === '--write') out.write = true;
    else if (a === '--fast') out.fast = true;
    else if (a === '--self-test-only') out.selfTestOnly = true;
    else if (a === '--pre-capture') out.preCapture = true; // task-538: the push station's pre-capture form (preCaptureTolerance)
    else if (a.startsWith('--step=')) out.step = a.slice('--step='.length);
    else if (a.startsWith('--v3-json=')) out.v3Json = a.slice('--v3-json='.length); // R-EY: the E1 generator's input
    else throw new Error(`unrecognised argument: ${a}`);
  }
  if (out.preCapture && !out.staged) throw new Error("usage: --pre-capture needs --staged (the push station's pre-capture form; a commit never passes it)");
  if (!out.all && !out.staged && !out.step && !out.selfTestOnly) {
    throw new Error('usage: --step=<slug> | --all | --staged [--write] [--fast] [--v3-json=<path>]');
  }
  return out;
}

/**
 * `--staged` — the git hooks' mode, and NOT the same thing as `--all`.
 *
 * A hard stop is meant to gate a PILOT'S OWN cutover ("you may not land commit
 * 9 with G6/G7/G8 red"), per Spec 123 §6's own wording — never to permanently
 * block every future commit repo-wide until every HISTORICAL pilot report is
 * perfect. Measured 2026-08-29, building this exact tool: wiring `--all` into
 * `.husky/pre-commit` bricked the repo — four of five pilots pre-date this
 * scorecard and score below 14/17, so EVERY commit (including the one adding
 * this tool) failed the hook, forever, until all four were individually fixed.
 * `--staged` fixes the SCOPE, not the SEVERITY: it still hard-stops, but only
 * for a step whose OWN files (descriptor/notes/compute/script/report/tests)
 * are part of THIS commit. `--all` stays available, unchanged, for a full-fleet
 * CI/manual audit that is explicitly allowed to report red without blocking
 * anything — that is `review_followups.md`'s job, not a commit gate's.
 */
function gitDiffNameOnly(args) {
  const res = spawnSync('git', ['diff', '--name-only', ...args], { cwd: REPO_ROOT, encoding: 'utf8' });
  if (res.status !== 0) return null;
  return (res.stdout || '').split('\n').map((l) => l.trim()).filter(Boolean).map((l) => l.replace(/\\/g, '/'));
}

/**
 * The index (`git diff --cached`) at pre-commit time; at pre-push time the
 * index is normally clean (the commit already landed), so that call returns
 * empty and we fall back to the LAST commit's own changed files
 * (`git diff HEAD~1 HEAD`) — "what did the thing about to be pushed change."
 * A repo with only one commit ever (no `HEAD~1`) falls back again to nothing
 * staged, which `main()` already treats as a clean no-op exit, never a crash.
 */
function gitStagedFiles() {
  const cached = gitDiffNameOnly(['--cached']);
  if (cached && cached.length > 0) return cached;
  return gitDiffNameOnly(['HEAD~1', 'HEAD']) || [];
}

/**
 * `blocking: true` — the step's own CODE moved (script/descriptor/notes/compute)
 * in this commit: a hard stop is a real gate here.
 * `blocking: false` — only the REPORT or its `violations.test.ts` moved (a
 * doc/scorecard/test-wording fix). Still scored and printed for visibility,
 * but never counted toward `anyHardStop` — a step's OWN pre-existing red score
 * must never block a commit that merely documents it honestly (measured
 * 2026-08-29 building this tool: the very commit backfilling all five pilots'
 * scorecards would otherwise be permanently unable to land, since backfilling
 * IS touching every report on purpose).
 */
/**
 * Gate G2 (Spec 124 §5 R-BA gate G, Fold GC-4, WF2 "standardized gates",
 * 2026-09-26) — a `scripts/lib/step/**` change is a RUNNER change: it can
 * affect every converted step's captures (the very `lib_fingerprint` gate G
 * checks), so `--staged` must select the WHOLE registry, not just the steps
 * whose own files happen to be staged alongside it. PURE — one closed
 * predicate, self-testable with no git invocation.
 *
 * CHAIN-TOOLING part 1 (Spec 124 R-DJ, McDonald's Airtight V3, extends R-BC (e)(1)):
 * the same selection for every REGISTRY INPUT — a file the fleet-wide fast
 * invariants (#22, #36, #38–#42, #45–#49) read. Without it a commit that touches
 * only the gates ledger, a golden, recapture.json, explained-diffs.json, the
 * defect ledger, red evidence or a gate module skips every invariant until
 * pre-push. Closed prefix list; anything else keeps the per-step selection.
 * @param {string[]} stagedPaths
 * @returns {boolean}
 */
export const REGISTRY_INPUT_PREFIXES = Object.freeze([
  'scripts/lib/step/',
  'scripts/lib/sql-witness/',
  'scripts/steps/_schema/',
  'scripts/analysis/gates/',
  'scripts/analysis/step-validate.mjs',
  'scripts/manifest.json',
  'scripts/seeds/logic_variables.json',
  'docs/reports/golden/',
  'docs/reports/red-evidence/',
  'docs/reports/defect-ledger.md',
]);

function libStagedSelectsAll(stagedPaths) {
  return (Array.isArray(stagedPaths) ? stagedPaths : []).some((p) =>
    REGISTRY_INPUT_PREFIXES.some((prefix) => String(p).startsWith(prefix)),
  );
}

/**
 * The --staged selection (Spec 124 R-K doc-only rule; R-DJ whole-registry selection), PURE over
 * `stagedPaths` and an injected `exists(relPath)` so a lock can drive it with no git and no files.
 * `filterToStaged` below is its one live caller.
 *
 * R-DU (McDonald's Airtight V3, operator y 2026-10-18; amends R-DJ): in the whole-registry branch a
 * PENDING row whose descriptor file is ABSENT does not block. Keyed on the file, never the stage
 * label. Reason, already stated at the overlayRows site in main(): a pending step with no descriptor
 * yet (early ①) has nothing a registry gate reads — so its red ① scorecard is the expected red
 * suite, not a registry regression. Once the descriptor exists (②) the row blocks again, and a
 * converted row always blocks. Lock: `step-validate-staged-rdu.logic`.
 * @param {Array<{slug: string, relFile: string, stage: string, report?: string|null}>} registry
 * @param {string[]} stagedPaths repo-relative, forward slashes
 * @param {{ exists: (relPath: string) => boolean }} io
 */
/**
 * Which targets are judged as-converted (setAsConverted). `--step` and `--staged` (own code staged) as before; `--all`
 * none, EXCEPT the E1 generator run (`--all --v3-json`), which uses the strict view so the V3 ratchet counts only steps
 * converted or passing as-converted (Spec 124 R-IK, operator CHAT-37 2026-10-21). PURE.
 */
export function overlayRowsFor(targets, opts) {
  if (opts.all) return opts.v3Json ? targets : [];
  return targets.filter((r) => opts.step || r.ownCodeStaged);
}

export function stagedRowsFor(registry, stagedPaths, { exists }) {
  const staged = new Set(Array.isArray(stagedPaths) ? stagedPaths : []);
  if (staged.size === 0) return [];
  const notesPathFor = (row) => path.dirname(row.relFile) + '/' + path.basename(row.relFile).replace(/\.(js|py)$/, '') + '.notes.json';
  const codeCandidatesFor = (row) =>
    [row.relFile, harness.descriptorPathFor(row.relFile), notesPathFor(row), harness.computePathFor(row.relFile)].filter(Boolean);
  if (libStagedSelectsAll([...staged])) {
    return registry.map((row) => {
      const ownCodeStaged = codeCandidatesFor(row).some((c) => staged.has(c));
      const noDescriptorPending = row.stage === 'pending' && !exists(harness.descriptorPathFor(row.relFile));
      return { ...row, blocking: !noDescriptorPending, ownCodeStaged };
    });
  }
  const out = [];
  for (const row of registry) {
    const codeCandidates = codeCandidatesFor(row);
    const docCandidates = [
      row.report ? path.relative(REPO_ROOT, row.report).replace(/\\/g, '/') : null,
      `src/tests/steps/${row.slug}/violations.test.ts`,
    ].filter(Boolean);
    const codeTouched = codeCandidates.some((c) => staged.has(c));
    const docTouched = docCandidates.some((c) => staged.has(c));
    if (codeTouched || docTouched) out.push({ ...row, blocking: codeTouched, ownCodeStaged: codeTouched });
  }
  return out;
}

function filterToStaged(registry) {
  return stagedRowsFor(registry, gitStagedFiles(), { exists: (rel) => existsSync(path.join(REPO_ROOT, rel)) });
}

/**
 * task-538 (RR-1054, RR-1059, RR-1060; plan PLAN-538-v2 1.3 (c)): the pre-capture tolerance. PURE.
 * Read only under --pre-capture, which parseArgs accepts only with --staged and only the push station's precommit mode
 * passes (.husky/pre-commit sets SV_EXTRA empty itself). A #44 result is tolerated when it has no attribution and every
 * row is FAIL:STALE:<slug>:<invocation>: the capture that follows rewrites those traces. Every other #44 kind, the #44
 * attribution and every registry row stay hard; a real commit never reaches this.
 * @param {{witness44: {rows?: string[], attributed?: string[]}|null}} input
 * @returns {boolean}
 */
export function preCaptureTolerance({ witness44 }) {
  if (!witness44 || typeof witness44 !== 'object') return false;
  if ((witness44.attributed || []).length > 0) return false;
  const rows = Array.isArray(witness44.rows) ? witness44.rows : [];
  return rows.length > 0 && rows.every((r) => /^FAIL:STALE:[^:\s]+:[^:\s]+$/.test(String(r)));
}

/**
 * Whether a row's own hard stop gates the run. PURE over an injected `exists(relPath)`.
 * `--staged` sets `row.blocking` (stagedRowsFor) and that answer stands. For `--all` / `--step`
 * (pre-push, fleet runs) Spec 124 R-DU (amended 2026-10-18, operator y: "extend R-DU to --all")
 * applies the same rule: a `pending` row whose descriptor FILE is absent (an early ①) prints its
 * red scorecard but does not gate. Every other row blocks on its own hard stop.
 */
export function rowBlocks(row, { exists }) {
  if (row.blocking !== undefined) return row.blocking;
  return !(row.stage === 'pending' && !exists(harness.descriptorPathFor(row.relFile)));
}

// ---------------------------------------------------------------------------
// Step registry — derived from converted.json + pending + manifest.json, never
// hand-maintained (a hardcoded list would drift the moment pilot 6 lands).
// ---------------------------------------------------------------------------
function loadConverted() {
  const parsed = JSON.parse(readFileSync(CONVERTED_PATH, 'utf8'));
  const pendingRaw = parsed.pending || [];
  // pendingStages: relFile -> declared `stage` string, straight from the JSON,
  // UNVALIDATED here (a legacy string-only pending entry carries no stage at
  // all, which stageExclusions() below treats as "no exclusion" — today's
  // behaviour). Validation against the closed vocabulary happens where the
  // stage is actually CONSUMED (stageExclusions), so a bad value REDs loudly
  // at the row that needs it rather than aborting the whole registry load.
  const pendingStages = {};
  for (const p of pendingRaw) {
    if (typeof p === 'string' || !p || !p.stage) continue;
    pendingStages[String(p.file).replace(/\\/g, '/')] = p.stage;
  }
  return {
    converted: convertedFilesOf(parsed),
    pending: pendingRaw.map((p) => (typeof p === 'string' ? p : p.file)).map((f) => String(f).replace(/\\/g, '/')),
    pendingStages,
  };
}

function loadManifest() {
  return JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
}

/** slug for a manifest step file — throws rather than silently skipping (mirrors golden-fingerprint's own rule). */
function slugFor(manifest, relFile) {
  const found = Object.entries(manifest.scripts).find(([, e]) => e.file === relFile)?.[0];
  if (!found) throw new Error(`no manifest.scripts entry points at ${relFile}`);
  return found;
}

// ---------------------------------------------------------------------------
// Programme backlog (R-T, 2026-08-29) — Spec 122 §10.3.
// scripts/steps/_schema/programme-items.json is the cross-cutting items no
// single pilot owns (batching prerequisites, per-slug cutover prerequisites,
// nice-to-haves). This section is what makes that data ENFORCED rather than
// merely generated: a cutover (a slug landing in converted.json) must not be
// able to silently ignore a declared cutover_prereq item that names it.
// ---------------------------------------------------------------------------
// BUILDO_PROGRAMME_ITEMS_PATH is a TEST-ONLY override (same shape as
// check-step-shape.mjs's BUILDO_COMPUTE_DIR) so the conformance suite can
// point this at a fixture file and prove the cutover-prereq lock fires RED,
// without importing this module (which unconditionally runs its own CLI
// main() as a side effect of import — see the try{main()} at file end).
const PROGRAMME_ITEMS_PATH = process.env.BUILDO_PROGRAMME_ITEMS_PATH
  ? path.join(REPO_ROOT, process.env.BUILDO_PROGRAMME_ITEMS_PATH)
  : path.join(REPO_ROOT, 'scripts/steps/_schema/programme-items.json');

/** Every declared programme item, or [] if the file is genuinely absent (never for a partial/corrupt read — that throws). */
function loadProgrammeItems() {
  if (!existsSync(PROGRAMME_ITEMS_PATH)) return [];
  const parsed = JSON.parse(readFileSync(PROGRAMME_ITEMS_PATH, 'utf8'));
  return Array.isArray(parsed.items) ? parsed.items : [];
}

/**
 * How many declared items still block "batching" (Spec 122 §8.2 freeze-after-
 * the-eighth). G9 defect (WF2 "template freeze" C1, 2026-09-04): this used to
 * count every item whose gate.blocks names "batching", regardless of status —
 * a BUILT item (its promise already delivered) still counted as an open
 * blocker forever, meaning §8.2's "empty set" precondition could never be
 * satisfied except by deleting the row. A BUILT or SUPERSEDED item is closed;
 * it does not block anything.
 */
function blocksBatchingCount(items) {
  return items.filter((it) => it.gate?.blocks?.includes('batching') && it.status !== 'BUILT' && it.status !== 'SUPERSEDED').length;
}

/**
 * Every programme item whose gate.blocks names THIS slug directly — a
 * cutover_prereq that names the step being validated. Deliberately does NOT
 * fold in the "batching" (freeze-after-the-eighth) set: those items block
 * the programme-wide freeze DECLARATION, not any one step's own cutover, so
 * conflating them here would misleadingly report an already-shipped pilot
 * (e.g. compute_centroids) as "blocked" by items that have nothing to do
 * with its own conversion. The "batching" count is printed once, globally,
 * by blocksBatchingCount — see main()'s top-of-run line. Exported so both
 * the fast invariant below and src/tests/programme-backlog.infra.test.ts
 * exercise the exact same predicate (never a re-implementation the test
 * could drift from).
 */
export function blockingItemsFor(slug, items) {
  return items.filter((it) => it.gate?.blocks?.includes(slug));
}

// ---------------------------------------------------------------------------
// G2 — churn×complexity, PH-2 BATCH artifact (Spec 123 §2/§6, S6b — R-T
// followup review_followups.md:2994). scripts/analysis/step-churn-complexity.mjs
// is the ONE generator (run once, deterministic at a recorded `window_end`
// SHA); this file only CONSUMES its output. Parsed ONCE upstream in main()
// into `churnFindings` (mirrors `checkCaptures(row,…)` -> `scoreG8(captureFindings)`
// below), never re-read per row and never read inside scoreG2 itself.
// ---------------------------------------------------------------------------
// BUILDO_CHURN_TABLE_PATH is a TEST-ONLY override, same convention as
// BUILDO_PROGRAMME_ITEMS_PATH above — src/tests/step-conformance.infra.test.ts
// points this at a fixture/nonexistent file to exercise the loader in a
// spawned child process without importing this module.
const CHURN_TABLE_PATH = process.env.BUILDO_CHURN_TABLE_PATH
  ? path.join(REPO_ROOT, process.env.BUILDO_CHURN_TABLE_PATH)
  : path.join(REPO_ROOT, 'docs/reports/generated/122-churn-complexity.md');

/**
 * Pure parse of a rendered `122-churn-complexity.md` table into
 * `{windowEnd, bySlug: Map<slug, {quadrant}>}`. Split out from disk I/O
 * (mirrors `validateNotesFences`/`parseDefectLedgerRow` below) so it is
 * self-testable in-memory. `quadrant` is `null` for an excluded row (e.g.
 * `reconcile`, marked `excluded: chain-head (A3)`) or a genuinely empty
 * cell — both must read as "no quadrant" to `scoreG2`, never as a hit.
 */
export function parseChurnTable(text) {
  const windowMatch = /window_end:\s*`([0-9a-f]{40})`/.exec(text);
  const windowEnd = windowMatch ? windowMatch[1] : null;
  const bySlug = new Map();
  for (const { text: line } of tableDataRows(text)) { // R-FA: header + separator rows are never data rows
    const cells = splitTableRow(line);
    const [, slug, , , , , , quadrantRaw] = cells;
    if (!slug || slug === 'slug') continue; // header row guard
    const quadrant = quadrantRaw && quadrantRaw.length > 0 && !quadrantRaw.startsWith('excluded') ? quadrantRaw : null;
    bySlug.set(slug, { quadrant });
  }
  return { windowEnd, bySlug };
}

const EMPTY_CHURN_FINDINGS = { windowEnd: null, bySlug: new Map() };

/**
 * Disk-reading wrapper over parseChurnTable. A missing table is a legitimate
 * "not yet generated" state (returns the empty findings, never throws) — G2
 * falls through to its pre-existing report-driven paths, exactly the
 * "unhappy path: missing generated table -> not a crash, not a free pass"
 * requirement. `filePath` defaults to CHURN_TABLE_PATH but takes an explicit
 * override so main()'s self-test can prove the RED (hidden-file) direction
 * in-process without spawning a child process or mutating process.env.
 */
function loadChurnFindings(filePath = CHURN_TABLE_PATH) {
  if (!existsSync(filePath)) return EMPTY_CHURN_FINDINGS;
  return parseChurnTable(readFileSync(filePath, 'utf8'));
}

/**
 * Generic dot-path lookup (e.g. "recovery.reset") into a plain object — no
 * step names, no special-casing. Returns undefined on any missing segment.
 */
function getByPath(obj, dotPath) {
  return dotPath.split('.').reduce((acc, key) => (acc && typeof acc === 'object' ? acc[key] : undefined), obj);
}

/**
 * GOLD-PRE-FRESH predicate (fast invariant #22, C4 step H, Spec 124 R-AC).
 * PURE — takes the already-probed git state of every converted step's `pre/`
 * captures and decides; the probe itself is the harness's `captureGitState`
 * (ONE definition of "recoverable": tracked in the INDEX + worktree == index).
 *
 * @param {Array<{slug:string, files:Array<{file:string, exists:boolean, tracked:boolean, worktreeClean:boolean}>}>} preStates
 * @returns {{pass:boolean, blockedSlugs:string[], detail:string, violations:Array<{slug:string,file:string,why:string}>}}
 *
 * A converted step with NO `pre/` capture at all is a violation too (the worst
 * case — a differential with no reference — is never a vacuous pass).
 * Spec 124 R-DK (McDonald's Airtight V3): the one exception is an ACCEPTED net-new step
 * (`netNew.get(slug).ok`, gates/net-new.mjs) — it has no legacy script to capture, and its
 * reference is its own committed POST; a row that declares `legacy: "none"` without the
 * evidence is a violation naming why. Any PRE file that does exist is still checked.
 */
export function checkPreCapturesRecoverable(preStates, netNew = new Map()) {
  const violations = [];
  const netNewSlugs = [];
  for (const s of preStates) {
    const nn = netNew.get(s.slug);
    if (nn && !nn.ok) violations.push({ slug: s.slug, file: CENSUS_REL_FOR_NET_NEW, why: nn.why });
    if (nn && nn.ok && s.files && s.files.length > 0) {
      // R-CS: no PRE is ever made by copying the step's own POST — a net-new step never has one.
      violations.push({ slug: s.slug, file: `docs/reports/golden/${s.slug}/pre/`, why: `a ${NET_NEW_TAG} step has a PRE file (R-CS forbids a PRE copied from the POST; delete it)` });
      continue;
    }
    if (!s.files || s.files.length === 0) {
      if (nn && nn.ok) {
        netNewSlugs.push(s.slug);
        continue;
      }
      if (!nn) violations.push({ slug: s.slug, file: `docs/reports/golden/${s.slug}/pre/`, why: 'no PRE capture on disk at all' });
      continue;
    }
    for (const f of s.files) {
      if (!f.tracked) violations.push({ slug: s.slug, file: f.file, why: 'untracked (or ignored) — nothing can restore it' });
      else if (!f.worktreeClean) violations.push({ slug: s.slug, file: f.file, why: 'worktree differs from the index — the local edit is unrecoverable' });
    }
  }
  const blockedSlugs = [...new Set(violations.map((v) => v.slug))];
  const total = preStates.reduce((n, s) => n + (s.files ? s.files.length : 0), 0);
  return {
    pass: violations.length === 0,
    blockedSlugs,
    violations,
    detail: violations.length
      ? `GOLD-PRE-FRESH: ${violations.length} unrecoverable PRE capture(s): ${violations.map((v) => `${v.file} (${v.why})`).join('; ')}`
      : `GOLD-PRE-FRESH: ${total} PRE capture(s) across ${preStates.length - netNewSlugs.length} converted step(s) all tracked + clean (git can restore every reference)${netNewSlugs.length ? `; ${NET_NEW_TAG}: ${netNewSlugs.join(', ')}` : ''}`,
  };
}
const CENSUS_REL_FOR_NET_NEW = 'scripts/steps/_schema/step-archetype-census.json';

let NET_NEW_MEMO = null;
/** Spec 124 R-DK: every census row declaring legacy:"none", decided once per process. */
function netNewMap() {
  if (!NET_NEW_MEMO) NET_NEW_MEMO = loadNetNew(REPO_ROOT);
  return NET_NEW_MEMO;
}

/**
 * COMPRESSED-FORM-ELIGIBLE predicate (fast invariant #23, Spec 124 R-PACE-1,
 * 2026-09-13). PURE — takes each pending slug's already-probed eligibility
 * facts; the probes themselves (does a sibling descriptor exist? does the
 * report declare the compressed-form marker? is the slug's archetype proven?
 * how many converted.json entries already share it?) are done by the caller
 * (fastInvariants), mirroring checkPreCapturesRecoverable's own split.
 *
 * A pending slug whose descriptor doesn't exist yet, or whose report never
 * declares the marker, is NOT APPLICABLE (vacuous pass) — the compressed
 * form is a choice a step's own assessment report makes, never assumed on
 * its behalf. Only a DECLARED compressed-form slug is checked against the
 * archetype-maturity precondition (Spec 124 R-PACE-1: >=2 converted.json
 * entries share the archetype AND template-freeze.json declares it proven).
 *
 * @param {Array<{slug:string, descriptorExists:boolean, marker:boolean, archetypeProven:boolean, archetypeConvertedCount:number}>} rows
 * @returns {{pass:boolean, blockedSlugs:string[], detail:string, violations:Array<{slug:string,why:string}>}}
 */
export function checkCompressedFormEligible(rows) {
  const applicable = rows.filter((r) => r.descriptorExists && r.marker);
  const violations = [];
  for (const r of applicable) {
    if (r.archetypeProven !== true) {
      violations.push({ slug: r.slug, why: 'archetype_profiles[A].proven is not true' });
    } else if (!(r.archetypeConvertedCount >= 2)) {
      violations.push({ slug: r.slug, why: `only ${r.archetypeConvertedCount} converted.json entr${r.archetypeConvertedCount === 1 ? 'y' : 'ies'} share its archetype (<2)` });
    }
  }
  const blockedSlugs = violations.map((v) => v.slug);
  return {
    pass: violations.length === 0,
    blockedSlugs,
    violations,
    detail: violations.length
      ? `COMPRESSED-FORM-ELIGIBLE: ${violations.length} pending slug(s) declare the compressed form (R-PACE-1) without eligibility: ${violations.map((v) => `${v.slug} (${v.why})`).join('; ')}`
      : applicable.length
        ? `COMPRESSED-FORM-ELIGIBLE: ${applicable.length} compressed-form declaration(s), all eligible (proven archetype, >=2 converted members)`
        : `COMPRESSED-FORM-ELIGIBLE: not applicable (0 pending slugs declare the compressed form)`,
  };
}

/**
 * COMPRESSED-FORM-DEFAULT predicate (fast invariant #24, Spec 124 R-AH,
 * 2026-09-14). PURE — the inverse of checkCompressedFormEligible above: once
 * a pending slug's archetype has matured (proven AND >=2 converted.json
 * members share it — the SAME eligibility test #23 enforces), R-AH restates
 * the compressed form (R-PACE-1) as the DEFAULT, not an option — a full-form
 * plan is legal only when the assessment report names a reason. A slug whose
 * archetype has not yet matured, or that has no descriptor yet, is NOT
 * APPLICABLE (vacuous pass) — this invariant only fires once the choice is
 * genuinely live.
 *
 * @param {Array<{slug:string, descriptorExists:boolean, archetypeProven:boolean, archetypeConvertedCount:number, marker:boolean, reasonStated:boolean}>} rows
 * @returns {{pass:boolean, blockedSlugs:string[], detail:string, violations:Array<{slug:string,why:string}>}}
 */
export function checkCompressedFormDefault(rows) {
  const eligible = rows.filter((r) => r.descriptorExists && r.archetypeProven === true && r.archetypeConvertedCount >= 2);
  const violations = eligible
    .filter((r) => !r.marker && !r.reasonStated)
    .map((r) => ({ slug: r.slug, why: 'archetype eligible for the compressed form (R-PACE-1) but the report declares neither the compressed marker nor a stated full-form reason' }));
  const blockedSlugs = violations.map((v) => v.slug);
  return {
    pass: violations.length === 0,
    blockedSlugs,
    violations,
    detail: violations.length
      ? `COMPRESSED-FORM-DEFAULT: ${violations.length} eligible pending slug(s) plan full-form with no stated reason: ${violations.map((v) => v.slug).join(', ')}`
      : eligible.length
        ? `COMPRESSED-FORM-DEFAULT: ${eligible.length} eligible pending slug(s), all either compressed or carry a stated full-form reason`
        : 'COMPRESSED-FORM-DEFAULT: not applicable (0 pending slugs whose archetype is eligible)',
  };
}

/**
 * ARCHETYPE-PARITY predicate (fast invariant #25, Spec 124 R-AO, batch-2
 * Phase 0.8, 2026-09-15). PURE.
 *
 * R-AO rules that a step's archetype is PROVISIONAL until PH-0 re-derives it
 * from the code, and that the plan's commit-form declaration is provisional
 * with it. This is the lock on the OTHER end of that rule: once the step is
 * converted, the provisional value must have been reconciled. Four ways a
 * converted slug fails, each a real, measured failure mode:
 *
 *   (a) no descriptor archetype at all — a converted step with no identity;
 *   (b) a census row that still says UNDECLARED — the provisional value was
 *       never reconciled after PH-0 measured the real one;
 *   (c) a census row that disagrees with the descriptor — the `assert_engine_
 *       health` case (censused ASSERT, measured RECORDER at PH-0, R-AE), which
 *       cost I3 a mid-flight revert from the compressed form (331f97ad);
 *   (d) an archetype with no declared `template-freeze.json` profile — a step
 *       converted onto an archetype the freeze does not know about.
 *
 * A converted slug that is ALSO a declared census exemption (Spec 124 R-AP) is
 * a contradiction and fails too — a RUNNER-owned concern has no descriptor.
 *
 * @param {Array<{slug:string, descriptorArchetype:string|null, censusArchetype:string|null, exempted:boolean, knownArchetype:boolean}>} rows
 * @returns {{pass:boolean, blockedSlugs:string[], detail:string, violations:Array<{slug:string,why:string}>}}
 */
export function checkArchetypeParity(rows) {
  const violations = [];
  for (const r of rows) {
    if (r.exempted) {
      violations.push({ slug: r.slug, why: 'is registered in converted.json AND declared a census exemption (R-AP) — a converted step has a descriptor; an exempted one does not' });
      continue;
    }
    if (!r.descriptorArchetype) {
      violations.push({ slug: r.slug, why: 'is converted but its descriptor declares no identity.archetype' });
      continue;
    }
    if (r.censusArchetype === 'UNDECLARED') {
      violations.push({ slug: r.slug, why: 'is converted but its census row still reads archetype "UNDECLARED" — the provisional value was never reconciled against PH-0 (R-AO)' });
      continue;
    }
    if (r.censusArchetype && r.censusArchetype !== r.descriptorArchetype) {
      violations.push({ slug: r.slug, why: `census archetype "${r.censusArchetype}" disagrees with the descriptor's "${r.descriptorArchetype}" (R-AO: PH-0 re-derives, the census follows)` });
      continue;
    }
    if (!r.knownArchetype) {
      violations.push({ slug: r.slug, why: `descriptor archetype "${r.descriptorArchetype}" has no template-freeze.json archetype_profiles[] entry` });
    }
  }
  const blockedSlugs = violations.map((v) => v.slug);
  return {
    pass: violations.length === 0,
    blockedSlugs,
    violations,
    detail: violations.length
      ? `ARCHETYPE-PARITY: ${violations.length} converted slug(s) whose archetype does not reconcile: ${violations.map((v) => `${v.slug} (${v.why})`).join('; ')}`
      // Honest about REACH, not just about pass/fail: a slug with no retained
      // census row (R-AO retention post-dates pilots 1-9 / batch 1) is checked
      // for the descriptor/freeze-profile arms only — its census arm is
      // not-applicable, and saying "census and descriptor agree" for it would be
      // the vacuous-green claim this invariant exists to stop.
      : `ARCHETYPE-PARITY: ${rows.length} converted slug(s) — ${rows.filter((r) => r.censusArchetype).length} compared against a retained census row (all agree), ${rows.filter((r) => !r.censusArchetype).length} with no retained row (census arm n/a, pre-R-AO cutovers); every archetype has a declared freeze profile`,
  };
}

/**
 * The cutover-prereq lock: for every slug already registered in
 * converted.json, every cutover_prereq item that names it (by gate.blocks)
 * must be status BUILT. A registered-but-still-blocked slug means a cutover
 * commit landed while a declared precondition for it was left unmet — the
 * exact "promise with no owner and no gate" failure this whole mechanism
 * exists to catch. batching_prereq items are NOT checked here (they gate
 * the programme-wide freeze declaration, not an individual slug's cutover —
 * see STD-8/PRG-10) — only cutover_prereq.
 *
 * RS-D-STA (pilot 8 commit 9, 2026-09-03, operator ruling) — a gate declared
 * before its target archetype was ever measured (STA-2/STA-3, authored
 * against Spec 120 §6b's generic "reset generated per archetype" promise,
 * pre-dating any RECORDER descriptor to check it against) may carry an
 * OPTIONAL `gate.applies_when: {descriptor_path, equals}`: the item only
 * blocks a slug whose OWN descriptor's value at `descriptor_path` (dot
 * notation, resolved via `getByPath`) equals `equals`. A slug whose
 * descriptor doesn't match is not blocked by that item at all — the gate's
 * applicability becomes declared data, not a hand-adjudicated exemption. An
 * item with no `applies_when` keeps the unconditional behaviour this lock
 * always had. `descriptorsBySlug` is an optional slug -> parsed-descriptor
 * map; a slug missing from it (or an item with no matching descriptor) is
 * treated conservatively — still blocked — never silently exempted for lack
 * of wiring.
 */
export function checkCutoverPrereqs(convertedSlugs, items, descriptorsBySlug = {}) {
  const violations = [];
  for (const slug of convertedSlugs) {
    for (const it of items) {
      if (it.gate?.kind !== 'cutover_prereq') continue;
      if (!it.gate.blocks?.includes(slug)) continue;
      if (it.gate.applies_when) {
        const descriptor = descriptorsBySlug[slug];
        // A descriptor genuinely resolved for this slug is trusted to answer the
        // condition (match -> still block; mismatch -> skip, the whole point of
        // this feature). A descriptor we could NOT resolve is NOT evidence of a
        // mismatch — falling through here keeps the pre-applies_when behaviour
        // (still block) rather than silently exempting a slug for lack of wiring.
        if (descriptor !== undefined) {
          const actual = getByPath(descriptor, it.gate.applies_when.descriptor_path);
          if (actual !== it.gate.applies_when.equals) continue; // condition genuinely unmet — this item does not block this slug
        }
      }
      if (it.status !== 'BUILT') {
        violations.push({ slug, id: it.id, status: it.status, title: it.title });
      }
    }
  }
  return violations;
}

/**
 * DECLARED defect-prefix overrides, slug -> prefix. The initials convention
 * below collides whenever two slugs share initials: `load_wsib` and
 * `link_wsib` both resolve to `LW`, so G6 scored `link_wsib`'s `LW-D1..22` as
 * `load_wsib`'s (measured 2026-09-29, batch-2 row 3.5 ②). An entry here is the
 * DECLARED prefix for that slug (operator-approved 2026-09-29);
 * `checkDefectPrefixCollisions` (fast invariant #42) fails any new collision.
 * permits -> PM (phase-4 wave 1 commit ①, operator 2026-10-17): its initials `P` collide with `parcels`
 * (`P-D1..`); the permits rows are `PM-D*`.
 * coa -> COA (phase-4 wave 1 commit ①, operator y 2026-10-17): the initials convention gives the single
 * letter `C`; the coa rows are `COA-D*`.
 * enrich_permits -> EPM (phase-4 wave 4 commit ①, 2026-10-18): its initials `EP` collide with the converted
 * `enrich_parcels` (`EP-D*`); the enrich_permits rows are `EPM-D*`.
 * link_coa -> LCOA (V3-COA package H commit ①, 2026-10-23): its initials `LC` collide with the converted
 * `load_centreline` (`LC-D*`); the link_coa rows are `LCOA-D*`.
 */
export const DEFECT_PREFIX_OVERRIDES = Object.freeze({ load_wsib: 'WS', link_parcel_abutments: 'LAB', enrich_ravines: 'RV', permits: 'PM', coa: 'COA', enrich_permits: 'EPM', assert_staleness: 'AST', link_coa: 'LCOA' });

/** The estate's initials convention (AS/LR/LM/LW/LPA) — one letter per underscore-separated word, uppercased. */
export function defectPrefixFor(slug, overrides = DEFECT_PREFIX_OVERRIDES) {
  if (Object.prototype.hasOwnProperty.call(overrides, slug)) return overrides[slug];
  return slug.split('_').map((w) => w[0].toUpperCase()).join('');
}

/**
 * DEFECT-PREFIX-UNIQUE predicate (fast invariant #42, Spec 123 §6 G6 ledger /
 * Spec 124 §5 R-BA closed answers, 2026-09-29). PURE — takes the slugs to
 * check plus the override map; grouping and comparison only, no I/O.
 *
 * The estate's initials convention (see `defectPrefixFor`) maps two distinct
 * slugs onto the SAME prefix whenever their initials agree (`load_wsib` and
 * `link_wsib` -> `LW`), which silently makes one step score another's ledger
 * rows. Every prefix claimed by >=2 distinct slugs is therefore a collision;
 * the fix is to declare a distinct prefix for one of them in
 * `DEFECT_PREFIX_OVERRIDES`.
 *
 * @param {string[]} slugs
 * @param {Record<string, string>} [overrides]
 * @returns {{pass:boolean, blockedSlugs:string[], detail:string}}
 */
export function checkDefectPrefixCollisions(slugs, overrides = DEFECT_PREFIX_OVERRIDES) {
  const unique = [...new Set(slugs)];
  const byPrefix = new Map();
  for (const slug of unique) {
    const prefix = defectPrefixFor(slug, overrides);
    if (!byPrefix.has(prefix)) byPrefix.set(prefix, []);
    byPrefix.get(prefix).push(slug);
  }
  const groups = [...byPrefix.entries()]
    .filter(([, groupSlugs]) => groupSlugs.length >= 2)
    .map(([prefix, groupSlugs]) => ({ prefix, slugs: [...groupSlugs].sort() }));
  const blockedSlugs = groups.flatMap((g) => g.slugs).sort();
  return {
    pass: groups.length === 0,
    blockedSlugs,
    detail: groups.length
      ? `DEFECT-PREFIX-UNIQUE: ${groups.length} collision(s): ${groups.map((g) => `"${g.prefix}" <- ${g.slugs.join(' + ')}`).join('; ')} — declare a distinct prefix for one slug in DEFECT_PREFIX_OVERRIDES (scripts/analysis/step-validate.mjs)`
      : `DEFECT-PREFIX-UNIQUE: ${unique.length} slug(s), every defect prefix unique`,
  };
}

/**
 * A single filename's eligibility for `slug` (dash-form), split out of
 * `reportPathFor` so `selfTest()` can drive it against a SYNTHETIC file list —
 * no real report on disk needs to exist to prove the collision fix both ways.
 *
 * Two conditions, both required:
 *  (1) the whole-filename shape: `YYYY-MM-DD-<locator>-<anything>-assessment.md`,
 *      `<locator>` one of the three accepted conventions (see `reportPathFor`'s
 *      own doc comment).
 *  (2) a NUMERIC TOKEN BOUNDARY immediately before the slug segment — the
 *      filename must end in a DIGIT (the last character of the locator: the
 *      `N` of `pilotN`, the `M` of `i<M>`, or the `<row>` of `p<M>-<row>`)
 *      followed by `-<dash-slug>-assessment.md`. A plain `.includes()` on
 *      `-<dash-slug>-assessment.md` (the pre-fix check) is not enough: slug
 *      `parcels` (dash-form `parcels`) is a SUFFIX of `link-parcels`, so
 *      `2026-08-30-pilot7-link-parcels-assessment.md` also `.includes()`s
 *      `-parcels-assessment.md` and — sorting before the real
 *      `…-batch2-p3-7-parcels-assessment.md` — WON, resolving `parcels` to
 *      pilot 7's report (invariant #24 then scored pilot 7's PH-0/PH-3/PH-5
 *      content against `parcels`'s own descriptor). The character right
 *      before `-link-parcels-assessment.md`'s `-link` is `7` (from `pilot7`,
 *      a digit) — so `link_parcels` (dash-form `link-parcels`) legitimately
 *      resolves there; the character right before `-parcels-assessment.md`'s
 *      `-parcels` is `k` (from `link`, a LETTER) — so bare `parcels` must
 *      NOT resolve there, and now doesn't.
 */
function reportFileMatchesSlug(filename, dashSlug) {
  if (!/^\d{4}-\d{2}-\d{2}-(pilot\d+|batch\d+-i\d+|batch\d+-p\d+-\d+)-.*-assessment\.md$/.test(filename)) {
    return false;
  }
  const escapedDashSlug = dashSlug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`\\d-${escapedDashSlug}-assessment\\.md$`).test(filename);
}

/**
 * The assessment report for a slug, found by dash-form filename match — never hand-mapped.
 *
 * THREE naming conventions, all accepted: pilots 1-9 named their reports
 * `YYYY-MM-DD-pilotN-<dash-slug>-assessment.md`; the C4 "batching" programme (batch
 * 1 onward, 2026-09-11) renamed the unit to `YYYY-MM-DD-batchN-i<M>-<dash-slug>-
 * assessment.md` (`.cursor/c4_batching_entry_active_task.md` §3.2) — e.g.
 * `2026-09-11-batch1-i1-assert-global-coverage-assessment.md`. The original regex
 * only matched `pilot\d+`, so every batch-1+ step's G0/G1/G3/G4/G5/G7/G9 scored a
 * SPURIOUS 0 (report path = null, not "report has no PH-0/PH-3/PH-5 content") the
 * first time one reached this gate (batch 1 I1, commit 7) — found and fixed here
 * rather than worked around per-step, since it is shared, batch-wide infrastructure.
 *
 * batch 2's own "row" numbering (2026-09-18, `.cursor/batch2_p1_1_assert_parcel_sanity_active_task.md`)
 * widens the unit a THIRD time to `YYYY-MM-DD-batchN-p<M>-<row>-<dash-slug>-
 * assessment.md` — e.g. `2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md`
 * (batch 2, phase 1, row 1). Same spurious-0 failure mode as the batch-1 fix above
 * would otherwise recur for every batch-2 row; widened here for the same reason.
 *
 * `files` defaults to the real `docs/reports` listing and exists as a parameter
 * ONLY so `selfTest()` can drive `reportFileMatchesSlug` against a synthetic
 * collision fixture without a matching file on disk (see that function's doc
 * comment for the `parcels` vs `link_parcels` collision this guards against).
 */
function reportPathFor(slug, files = readdirSync(path.join(REPO_ROOT, 'docs/reports'))) {
  const dashSlug = slug.replace(/_/g, '-');
  const dir = path.join(REPO_ROOT, 'docs/reports');
  const hit = files.find((f) => reportFileMatchesSlug(f, dashSlug));
  return hit ? path.join(dir, hit) : null;
}

function buildRegistry() {
  const manifest = loadManifest();
  const { converted, pending, pendingStages } = loadConverted();
  const rows = [];
  for (const relFile of converted) {
    const slug = slugFor(manifest, relFile);
    rows.push({ slug, relFile, stage: 'converted', prefix: defectPrefixFor(slug), report: reportPathFor(slug) });
  }
  for (const relFile of pending) {
    let slug;
    try {
      slug = slugFor(manifest, relFile);
    } catch {
      continue; // a pending entry not (yet) reachable from any chain is not this tool's problem
    }
    // `pendingStage` (R-K amendment, distinct from the `stage: 'pending'`
    // registry-membership field two lines below — that one only ever says
    // pending-vs-converted) is the DECLARED converted.json.pending[].stage
    // value (red_suite | descriptor_only | compute_ported | runner_wired |
    // shape_clean), read here so computeScorecard can gate hardStop by it.
    rows.push({ slug, relFile, stage: 'pending', pendingStage: pendingStages[relFile], prefix: defectPrefixFor(slug), report: reportPathFor(slug) });
  }
  return rows;
}

// ---------------------------------------------------------------------------
// (i) validateDescriptor
// ---------------------------------------------------------------------------
function checkDescriptor(row) {
  const descriptorPath = harness.descriptorPathFor(row.relFile);
  const abs = path.join(REPO_ROOT, descriptorPath);
  if (!existsSync(abs)) return { ok: false, descriptorPath, error: `${descriptorPath} does not exist` };
  let descriptor;
  try {
    descriptor = JSON.parse(readFileSync(abs, 'utf8'));
  } catch (err) {
    return { ok: false, descriptorPath, error: `not valid JSON: ${err.message}` };
  }
  try {
    validateLib.validateDescriptor(descriptor);
    return { ok: true, descriptorPath, descriptor };
  } catch (err) {
    return { ok: false, descriptorPath, descriptor, error: err.message };
  }
}

// ---------------------------------------------------------------------------
// (ii) shape gate — "for its file + compute" (the task's own words): a NARROW
// ast-grep scan over only the targets being validated, not the full ~66-file
// manifest corpus scripts/hooks/check-step-shape.mjs sweeps (which is already
// enforced, full-corpus, later in the SAME pre-commit hook via
// scripts/hooks/ast-grep-leads.sh). Measured 2026-08-29: the full-corpus
// driver alone costs ~1.5s; a scan scoped to N converted files is the
// difference between step:validate meeting its own <1s --fast budget and not.
// Same rule files, same ast-grep binary resolution — narrower scope only.
// ---------------------------------------------------------------------------
function astGrepBinary() {
  const candidates =
    process.platform === 'win32'
      ? [
          path.join(REPO_ROOT, 'node_modules', '@ast-grep', 'cli-win32-x64-msvc', 'ast-grep.exe'),
          path.join(REPO_ROOT, 'node_modules', '@ast-grep', 'cli', 'ast-grep.exe'),
        ]
      : [path.join(REPO_ROOT, 'node_modules', '.bin', 'ast-grep')];
  const found = candidates.find((c) => existsSync(c));
  if (!found) throw new Error(`ast-grep binary not found (looked in ${candidates.join(', ')}) — run npm ci`);
  return found;
}

function scanFiles(files, rule) {
  const byFile = new Map(files.map((f) => [f, []]));
  if (files.length === 0) return byFile;
  const res = spawnSync(astGrepBinary(), ['scan', '--rule', rule, '--report-style=short', '--color=never', ...files], {
    cwd: REPO_ROOT,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  if (res.error) throw res.error;
  const stdout = res.stdout || '';
  if (!stdout.trim() && res.status !== 0 && res.status !== 1) {
    throw new Error(`ast-grep failed (exit ${res.status}): ${res.stderr}`);
  }
  const LINE = /^(.+?):(\d+):(\d+): (?:error|warning|note|info)\[([\w-]+)\]:/;
  for (const line of stdout.split(/\r?\n/)) {
    const m = LINE.exec(line);
    if (!m) continue;
    const rel = path.relative(REPO_ROOT, path.resolve(REPO_ROOT, m[1])).replace(/\\/g, '/');
    if (!byFile.has(rel)) byFile.set(rel, []);
    byFile.get(rel).push({ rule: m[4], line: Number(m[2]) });
  }
  return byFile;
}

/** Batched across every target so --all pays exactly 2 ast-grep spawns total, not 2xN. */
function checkShapeBatch(rows) {
  const stepFiles = rows.filter((r) => r.stage === 'converted').map((r) => r.relFile);
  const computeFiles = [...new Set(rows.map((r) => harness.computePathFor(r.relFile)).filter(Boolean))];
  const stepResults = scanFiles(stepFiles, STEP_SHAPE_RULE);
  const computeResults = scanFiles(computeFiles, COMPUTE_SHAPE_RULE);
  // Gate E (Spec 124 §5 R-BA, WF2 "standardized gates", 2026-09-26) — the same
  // ledger-allowlist filter check-step-shape.mjs applies at commit time, so a
  // ledger-allowed compute literal does not also RED the step's own G-shape
  // check and policy-matrix rule 2 (`compute is just compute`).
  filterGateELedgerFindings(computeResults, REPO_ROOT, loadLedger(REPO_ROOT).rows);
  const out = new Map();
  for (const row of rows) {
    const computePath = harness.computePathFor(row.relFile);
    const fileViolations = row.stage === 'converted' ? stepResults.get(row.relFile) || [] : [];
    const computeViolations = computePath ? computeResults.get(computePath) || [] : [];
    out.set(row.slug, {
      fileClean: row.stage === 'converted' ? fileViolations.length === 0 : null,
      computeClean: computePath ? computeViolations.length === 0 : null,
      fileViolations,
      computeViolations,
    });
  }
  return out;
}

/**
 * The vitest entry point, resolved WITHOUT a shell and WITHOUT the npm-generated
 * .cmd shim.
 *
 * ⚠️ `spawnSync('npx.cmd'|'npx', …)` fails EINVAL on Node 20+/Windows (the
 * shell-less .cmd restriction from CVE-2024-27980) — the exact gotcha already
 * documented in `scripts/hooks/check-step-shape.mjs`'s `astGrepBinary()` for
 * ast-grep, reproduced here because this file spawned `npx.cmd` independently.
 * `vitest`'s package.json `bin` points at a real `.mjs` entry (`vitest.mjs`),
 * so run that directly under the current `node` — no shell, no shim, works
 * identically on win32/posix. Filed: docs/reports/review_followups.md (vitest
 * spawn EINVAL, 2026-08-29).
 */
function vitestEntry() {
  const entry = path.join(REPO_ROOT, 'node_modules', 'vitest', 'vitest.mjs');
  if (!existsSync(entry)) throw new Error(`vitest entry not found at ${entry} — run npm ci`);
  return entry;
}

// ---------------------------------------------------------------------------
// (iii) vitest — one spawn for the whole run, not one per step (the shared
// suites already loop over converted.json internally).
// ---------------------------------------------------------------------------
/**
 * The FLEET-WIDE target set item (iii) harvests — one spawn per process, the
 * same number in every step's report. Deliberately NOT narrowed to
 * `src/tests/steps/<slug>/` as Spec 124 `:115` words the scope (VAL-9 Ask Q2,
 * ruled 2026-09-15): `step-conformance` and `golden-fingerprint` are fleet-wide
 * regardless, narrowing would cost one vitest spawn per step in `--all`, and a
 * per-step number would be incomparable across reports. The rendered line says
 * "fleet-wide" out loud instead of leaving a reader to infer it.
 */
export const VITEST_TARGETS = Object.freeze([
  'src/tests/step-conformance.infra.test.ts',
  'src/tests/golden-fingerprint.infra.test.ts',
  'src/tests/steps/',
]);

/**
 * VAL-9 (Spec 123 §6 + R-R `:317`; Spec 124 R-AG `:214`, 2026-09-15) — DERIVE
 * the live-DB exclusion list from `package.json`'s own `scripts.test` string;
 * never re-type it here.
 *
 * R-AG puts the live-DB tier under `npm run test:db` and excludes it from
 * `npm run test` STRUCTURALLY, through that script's `--exclude` flags —
 * "never merely conditional on whether a developer happens to have
 * BUILDO_TEST_DB/DATABASE_URL exported". `runVitest()` passed no `--exclude` at
 * all, so its positional DIRECTORY target `src/tests/steps/` straddled that
 * tier boundary and harvested all five live-DB step suites. Measured 2026-09-15
 * (`vitest list --filesOnly`, A/B over the identical positional targets): 22
 * files without the exclusions, 17 with them, the 5 removed being exactly
 * `link_massing/{metamorphic,nearest-determinism,rung1-inline-wkt}` and
 * `link_parcel_addresses/{metamorphic,rung1-inline-wkt}` — which contribute 23
 * tests and ALL 16 of the run's skips. So `--exclude` does bite for a directory
 * target, and it removes the live-DB tier and nothing else.
 *
 * A second hand-maintained copy of that list living in this file is the
 * cross-layer duplicate the engineering standards forbid: `package.json` stays
 * the one owner, and `src/tests/step-conformance.infra.test.ts` asserts the
 * tier boundary both directions.
 *
 * PURE over the script string, so `selfTest()` proves both directions in-memory
 * with no spawn — and specifically with NO recursion: the non-`--fast` mode
 * spawns `step-conformance.infra.test.ts` itself, so a lock that shelled this
 * tool from inside that suite would recurse into itself (the measured hazard
 * recorded in that file's own R-R/Rule 13 scope note).
 *
 * @param {string} testScript — `package.json`'s `scripts.test` string
 * @returns {string[]} every `--exclude` pattern it declares, in declaration order
 */
export function deriveVitestExclusions(testScript) {
  const out = [];
  const re = /--exclude(?:=|\s+)(?:"([^"]*)"|'([^']*)'|([^\s"']+))/g;
  let m;
  while ((m = re.exec(String(testScript ?? '')))) {
    const pattern = m[1] ?? m[2] ?? m[3];
    if (pattern) out.push(pattern);
  }
  return out;
}

/**
 * The child argv `runVitest()` spawns, built in ONE place so `selfTest()`
 * exercises the same construction the real run uses rather than a parallel
 * reimplementation of the same list. PURE.
 *
 * The WHOLE derived list is passed to the child, not only the patterns that
 * intersect `VITEST_TARGETS`: that makes the harvested set "the tier
 * `npm run test` owns" by construction, instead of by a filtering judgement in
 * this file that could itself drift. The intersecting subset is returned
 * separately as `scoped` because it — and only it — is the count worth
 * rendering (the rest are inert against these targets).
 *
 * @param {string} testScript — `package.json`'s `scripts.test` string
 * @param {string} outFile — the JSON report path the child writes
 */
export function vitestSpawnArgs(testScript, outFile) {
  const exclusions = deriveVitestExclusions(testScript);
  // B5 (V3, McDonald's Airtight V3): the live-DB tier is ONE suffix rule, `--exclude "**/*.db.test.ts"`
  // (122a §A27 trap 13) — a `**/` pattern reaches every target directory, so it is scoped.
  const scoped = exclusions.filter((p) => p.startsWith('**/') || VITEST_TARGETS.some((t) => (t.endsWith('/') ? p.startsWith(t) : p === t)));
  return {
    targets: [...VITEST_TARGETS],
    exclusions,
    scoped,
    argv: [
      'run',
      ...VITEST_TARGETS,
      ...exclusions.flatMap((p) => ['--exclude', p]),
      '--reporter=json',
      `--outputFile=${outFile}`,
    ],
  };
}

function packageTestScript() {
  const pkg = JSON.parse(readFileSync(path.join(REPO_ROOT, 'package.json'), 'utf8'));
  return pkg.scripts?.test ?? '';
}

const PRE_PUSH_HOOK_PATH = path.join(REPO_ROOT, '.husky/pre-push-checks.sh');

/**
 * PURE over an already-read hook string. Operator ruling 2026-09-21: the
 * step-validate default fork cap must EQUAL the pre-push check list's own
 * `VITEST_MIN_FORKS`/`VITEST_MAX_FORKS` values, parsed out rather than
 * re-typed, so the two can never drift apart (single source of truth). Throws
 * if either var is missing from the hook text — a silent fallback would
 * defeat that contract by masking the exact drift it exists to prevent.
 */
export function parseForkCapFromHookText(hookText) {
  const minMatch = /\bVITEST_MIN_FORKS=(\d+)\b/.exec(String(hookText ?? ''));
  const maxMatch = /\bVITEST_MAX_FORKS=(\d+)\b/.exec(String(hookText ?? ''));
  if (!minMatch || !maxMatch) {
    throw new Error(`vitestChildEnv: could not parse VITEST_MIN_FORKS/VITEST_MAX_FORKS out of .husky/pre-push-checks.sh — single-source-of-truth contract broken (hook text: ${String(hookText ?? '').slice(0, 300)})`);
  }
  return { min: minMatch[1], max: maxMatch[1] };
}

/**
 * The fork cap `runVitest()`'s spawned child inherits. Uncapped, vitest's
 * `forks` pool defaults to one fork per CPU (~12 on this host); `--all --write`
 * over 18 steps was OS/harness-killed for memory twice (2026-09-21, worked
 * around by 17 sequential single-step runs). The pre-push check list already solved
 * this for the full suite the same way — `VITEST_MIN_FORKS`/`VITEST_MAX_FORKS`
 * are the variables vitest's forks pool actually reads; `VITEST_MAX_WORKERS`
 * is ignored (CLAUDE.md Prime Directive 5, `hooks-composition.infra.test.ts`).
 * The cap is whatever the pre-push check list carries — MIN=8/MAX=8 since Spec 124
 * R-CQ (2026-10-15, Amends R-BV, Mac mini 24 GB / 12 cores; never above ten).
 * Before that, MIN=2/MAX=2 under R-BV (2026-10-11) on the Windows PC, whose
 * "never above two" came from the 2026-09-21 WSL memory kill.
 * DEFAULT only — an operator (or CI) who already set either var in the env this
 * process inherited is never clobbered, so a caller can still widen the cap.
 * `hookText` is injectable (default: a live read of the pre-push check list) so
 * `selfTest()`/a vitest suite can exercise both directions — including a
 * tampered hook fixture — without touching `process.env` or the real file.
 * Never mutates `baseEnv`.
 */
export function vitestChildEnv(baseEnv, hookText = readFileSync(PRE_PUSH_HOOK_PATH, 'utf8')) {
  const cap = parseForkCapFromHookText(hookText);
  const env = { ...baseEnv };
  if (env.VITEST_MIN_FORKS === undefined) env.VITEST_MIN_FORKS = cap.min;
  if (env.VITEST_MAX_FORKS === undefined) env.VITEST_MAX_FORKS = cap.max;
  return env;
}

// Harvest spawn ceiling. The fleet harvest is single-fork (R-AG) and grows with
// every converted step; at 600 s it overran on 2026-09-27 (21 steps) and wrote
// "SKIPPED" into every scorecard. 30 min keeps a wedged run bounded.
const VITEST_HARVEST_TIMEOUT_MS = 30 * 60 * 1000;

function runVitest() {
  const outFile = path.join(os.tmpdir(), `step-validate-vitest-${process.pid}.json`);
  const plan = vitestSpawnArgs(packageTestScript(), outFile);
  const targets = plan.targets;
  // WF3 "Rules 10-12 output panel remediation" commit 4 (found en route, not
  // filed further — the same class LW-D15's "found and fixed en route"
  // precedent covers). `step-validate.mjs` itself is routinely invoked as
  // `node -r dotenv/config scripts/analysis/step-validate.mjs` (this repo's
  // own sanctioned invocation, e.g. this spec's Rule 4 grounding commit),
  // which loads `.env`'s `DATABASE_URL` into THIS process's env — and
  // `spawnSync` inherits the full parent env into the child by default.
  // None of `targets` above is a `.db.test.ts` file, but `vitest.config.ts`'s
  // `globalSetup` (`src/tests/db/setup-testcontainer.ts`) checks
  // `process.env.DATABASE_URL` FIRST, unconditionally of which files are
  // actually selected, and (believing itself to be in CI) attempts to run
  // real migrations/seeding against whatever `DATABASE_URL` points at —
  // measured live: a real local dev DB, refused with "permission denied for
  // schema auth" (the connecting role correctly lacks the elevated grants a
  // CI/testcontainer superuser would have) — a SAFE refusal this time, but
  // never an intended one, and the resulting vitest run silently produces a
  // 0-test, `success:true` report (see the `numTotalTests` guard below) —
  // exactly the "green because it never looked" class this whole file exists
  // to retire, one layer up. Strip both URL forms from the CHILD's env only
  // (never step-validate.mjs's own — `runDataValidatorsForWrite` still needs
  // a real pool) so this scoped, DB-test-free target set can never trip
  // globalSetup's CI-path at all.
  const strippedEnv = { ...process.env };
  delete strippedEnv.DATABASE_URL;
  delete strippedEnv.SUPABASE_DATABASE_URL;
  const childEnv = vitestChildEnv(strippedEnv);
  const run = spawnSync(
    process.execPath,
    [vitestEntry(), ...plan.argv],
    { cwd: REPO_ROOT, encoding: 'utf8', timeout: VITEST_HARVEST_TIMEOUT_MS, maxBuffer: 256 * 1024 * 1024, env: childEnv },
  );
  if (!existsSync(outFile)) {
    return { ranOk: false, error: `vitest produced no JSON report (exit ${run.status}); stderr: ${(run.stderr || '').slice(0, 2000)}`, tests: [] };
  }
  const parsed = JSON.parse(readFileSync(outFile, 'utf8'));
  // A genuine run of these 3 targets is never 0 tests — this repo's own
  // conformance/golden-fingerprint/per-step suites are never empty. Treat a
  // 0-test "success" the same as no report at all: a checker that reports
  // clean because it silently ran nothing is the exact defect class this
  // guard exists to catch (found live via the DATABASE_URL issue above,
  // closed structurally rather than only by removing that one cause).
  if (parsed.numTotalTests === 0) {
    return { ranOk: false, error: `vitest collected 0 tests across ${targets.join(', ')} minus ${plan.scoped.length} R-AG live-DB exclusion(s) (exit ${run.status}) — treated as a failed run, never a vacuous pass; stderr: ${(run.stderr || '').slice(0, 2000)}`, tests: [] };
  }
  const tests = [];
  for (const file of parsed.testResults || []) {
    for (const a of file.assertionResults || []) {
      tests.push({
        file: file.name,
        ancestorTitles: a.ancestorTitles || [],
        title: a.title,
        fullName: [...(a.ancestorTitles || []), a.title].join(' > '),
        status: a.status, // 'passed' | 'failed' | 'pending'
      });
    }
  }
  return {
    ranOk: true,
    numTotalTests: parsed.numTotalTests,
    numPassedTests: parsed.numPassedTests,
    numFailedTests: parsed.numFailedTests,
    // VAL-9 — everything below exists so the rendered line is SELF-DESCRIBING.
    // A bare "N/M passed (success=false)" told a reader nothing about which
    // tests those were, how many files were looked at, or which tier was in
    // scope; the Regression Guardian who filed this (review_followups.md
    // "Test suite (item iii) line is not reproducible", 2026-09-14) could only
    // say the numbers disagreed, never why.
    numSkippedTests: parsed.numPendingTests ?? 0,
    harvestedFiles: (parsed.testResults || []).length,
    targets,
    exclusions: plan.exclusions,
    scopedExclusions: plan.scoped,
    failing: tests
      .filter((t) => t.status === 'failed')
      .map((t) => ({ file: path.relative(REPO_ROOT, t.file).split(path.sep).join('/'), fullName: t.fullName })),
    success: parsed.success,
    tests,
  };
}

// ---------------------------------------------------------------------------
// (iv) captures — invocation coverage + fingerprint currency + compare
// (deliberately re-derives the SAME logic golden-fingerprint.infra.test.ts
// proves, off the SAME exported harness functions, so a red here and a red
// there always agree — never two independent implementations of one gate).
// ---------------------------------------------------------------------------
/**
 * R-AI (Spec 124, programme-items VEL-3) — the capture-set expectation reads
 * the descriptor's `sharing.varies_by_chain` instead of blindly expecting
 * every manifest chain. When ALL FOUR fields (checks/phase/audit_table/
 * scope) are the literal `"none"`, the step's own checks/phase/audit/scope
 * are declared identical no matter which chain invoked it, so ONE
 * representative chain (the first, in `manifest.chains` declaration order,
 * that includes this slug) + standalone covers the same ground a full
 * per-chain sweep would. Any other combination — today, EVERY real
 * descriptor, since `phase` is always a genuine per-chain map (the schema's
 * `phase: "none"` const is legal but unexercised live) — keeps every chain,
 * unchanged. PURE over the already-derived chain list, so `selfTest()` can
 * exercise both arms in-memory without a live descriptor that happens to
 * qualify.
 *
 * @param {string[]} chains — every manifest chain that includes this slug, in manifest.chains declaration order
 * @param {{checks?:string, phase?:*, audit_table?:string, scope?:string}|undefined} variesByChain
 * @returns {string[]}
 */
export function expectedCaptureChains(chains, variesByChain) {
  if (chains.length <= 1) return chains;
  const noChainVariance = !!variesByChain
    && variesByChain.checks === 'none'
    && variesByChain.phase === 'none'
    && variesByChain.audit_table === 'none'
    && variesByChain.scope === 'none';
  return noChainVariance ? chains.slice(0, 1) : chains;
}

function derivedInvocations(manifest, slug, descriptor) {
  const allChains = Object.entries(manifest.chains).filter(([, slugs]) => slugs.includes(slug)).map(([id]) => id);
  const chains = expectedCaptureChains(allChains, descriptor && descriptor.sharing && descriptor.sharing.varies_by_chain);
  const scriptEntry = manifest.scripts[slug];
  const out = chains.map((chain) => ({ chain, args: [...((scriptEntry?.chain_args || {})[chain] || [])] }));
  out.push({ chain: 'none', args: [] });
  return out;
}
function invocationKey(inv) {
  return `${inv.chain}::${inv.args.join(',')}`;
}
function capturesIn(slug, sub) {
  const dir = path.join(GOLDEN_ROOT, slug, sub);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => {
      const abs = path.join(dir, f);
      let doc = null;
      try {
        doc = JSON.parse(readFileSync(abs, 'utf8'));
      } catch {
        doc = null;
      }
      return { file: f, abs, mtime: statSync(abs).mtimeMs, doc };
    });
}

/**
 * GOLD-PRE (Spec 122 §5.3, programme-items.json GOLD-PRE row, WF1 "conversion
 * roadmap" commit 3, 2026-09-10) — the ONE currently-real gap this checker's
 * own both-directions proof found live against the committed golden tree:
 * `link_wsib`'s `sources --full` invocation has a POST capture
 * (`post/sources-full-forced-4.json`) but no matching PRE capture. Pinned
 * here explicitly (Spec 123 §3.1 KNOWN-DEFECT — cited in
 * docs/reports/review_followups.md, "GOLD-PRE's own live finding") so the
 * checker can land without a false regression on an already-shipped step.
 * Declared data, never silent: remove the row the moment the PRE capture is
 * taken, and GOLD-PRE reds again if it isn't.
 */
const GOLD_PRE_KNOWN_GAPS = [
  { slug: 'link_wsib', chain: 'sources', args: ['--full'] },
  // MED-3 (WF1 "conversion roadmap" output-panel remediation, 2026-09-10) —
  // enrich_parcels' `chain:"none", args:[]` invocation has no matching PRE
  // capture: pre/ holds sources::--full ×2 (sources_run1/run2.json) and
  // standalone.json (chain:"none", args:["--full"] — a FORCED-full manual
  // run, not the plain none::[] invocation derivedInvocations() derives).
  // Fold A I-8 (this plan's own §1 ground-truth row) already named this
  // class of gap as a pre-existing, accepted G8 half-gap for the pending
  // ENRICHER pilot; cited explicitly here rather than left to accidentally
  // ride on `shape_clean_pending_recapture`'s own G8 stage-exclusion (a
  // DIFFERENT reason it doesn't hard-stop today) — see
  // docs/reports/review_followups.md "GOLD-PRE's own live finding" for the
  // fix-after (recapture at the consolidated C6 golden pass).
  { slug: 'enrich_parcels', chain: 'none', args: [] },
];
function isGoldPreKnownGap(slug, invocationKeyStr) {
  return GOLD_PRE_KNOWN_GAPS.some((g) => g.slug === slug && invocationKey(g) === invocationKeyStr);
}

/**
 * R-BD (Spec 124 §5; amends Spec 122 §5.3 / R-C / G8). A PRE capture with a
 * retired input argv (load_wsib `--file <csv>`, WS-D4) stands in for key
 * `chain::<declared args>` ONLY when: (a) same chain, args = declared + ONE
 * [flag, path] pair, flag verbatim in a `deviations[].from`; (b) exactly one
 * filesystem external whose `path` basename matches; (c) every table_state
 * content_hash equals the paired POST's. No md5 clause; `--full` never.
 */
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function filesystemPatternMatchesBasename(pattern, basename) {
  // Mirrors acquire.js resolveLocalSource: stem case-INSENSITIVE, `.ext` case-SENSITIVE.
  const base = path.posix.basename(pattern);
  const dot = base.lastIndexOf('.');
  const stem = dot === -1 ? base : base.slice(0, dot);
  const ext = dot === -1 ? '' : base.slice(dot);
  if (ext && !basename.endsWith(ext)) return false;
  const stemRe = new RegExp('^' + stem.split('*').map(escRe).join('.*') + '$', 'i');
  return stemRe.test(ext ? basename.slice(0, basename.length - ext.length) : basename);
}
export function retiredInputPreMatch(invocation, preDoc, postDoc, descriptor) {
  const no = (reason) => ({ match: false, reason });
  if (!preDoc || String(preDoc.chain) !== invocation.chain) return no('chain');
  const args = Array.isArray(preDoc.args) ? preDoc.args.map(String) : [];
  const declared = invocation.args.map(String);
  if (args.length !== declared.length + 2) return no('args');
  const fsExternals = ((descriptor && descriptor.inputs && descriptor.inputs.reads && descriptor.inputs.reads.externals) || [])
    .filter((e) => e && e.kind === 'filesystem');
  if (fsExternals.length !== 1 || typeof fsExternals[0].path !== 'string') return no('externals');
  const froms = ((descriptor && descriptor.deviations) || []).map((d) => (d && typeof d.from === 'string' ? d.from : ''));
  let pairOk = false;
  for (let i = 0; i + 1 < args.length && !pairOk; i += 1) {
    const rest = [...args.slice(0, i), ...args.slice(i + 2)];
    if (rest.length !== declared.length || !rest.every((a, j) => a === declared[j])) continue;
    const flag = args[i];
    if (!/^--?[A-Za-z]/.test(flag)) continue;
    const flagRe = new RegExp('(?<![\\w-])' + escRe(flag) + '(?![\\w-])');
    if (!froms.some((f) => flagRe.test(f))) continue;
    const basename = args[i + 1].split(/[\\/]/).pop() || '';
    if (filesystemPatternMatchesBasename(fsExternals[0].path, basename)) pairOk = true;
  }
  if (!pairOk) return no('pair');
  const preTs = preDoc.table_state;
  const postTs = postDoc && String(postDoc.chain) === invocation.chain ? postDoc.table_state : null;
  if (!Array.isArray(preTs) || !Array.isArray(postTs) || preTs.length === 0 || preTs.length !== postTs.length) return no('table_state');
  const postByTable = new Map(postTs.map((t) => [t && t.table, t && t.content_hash]));
  const same = preTs.every((t) => t && typeof t.content_hash === 'string' && t.content_hash.length > 0 && postByTable.get(t.table) === t.content_hash);
  return same ? { match: true, reason: 'R-BD' } : no('content_hash');
}
export function computePreInvocationsMissing(slug, invocations, preDocs, postDocs, descriptor, netNew = new Map()) {
  // Spec 124 R-DK: an accepted net-new step has no PRE half (its reference is its own committed POST).
  if (netNew.get(slug) && netNew.get(slug).ok) return [];
  const keyOf = (d) => invocationKey({ chain: String(d.chain), args: d.args || [] });
  const preKeys = new Set(preDocs.filter(Boolean).map(keyOf));
  const postByKey = new Map(postDocs.filter(Boolean).map((d) => [keyOf(d), d]));
  return invocations
    .filter((inv) => !preKeys.has(invocationKey(inv)))
    .filter((inv) => !preDocs.some((d) => d && retiredInputPreMatch(inv, d, postByKey.get(invocationKey(inv)), descriptor).match))
    .map(invocationKey)
    .filter((key) => !isGoldPreKnownGap(slug, key));
}

function checkCaptures(row, descriptorInfo, computePath) {
  const manifest = loadManifest();
  const findings = { invocationsMissing: [], preInvocationsMissing: [], staleFingerprints: [], compareRan: false, diffs: [], unexplainedDiffs: [] };
  // Gate G3 (Spec 124 §5 R-BA gate G, Spec 123 §6 G8) — the ONLY explanation channel is a
  // committed `explained-diffs.json` entry (`explainedDecision(`, normalised-key match, a
  // `why` of >= 20 chars). Spec 124 R-DA (McDonald's Airtight V3, 2026-10-17): the legacy
  // report-substring citation (a diff key's leaf name anywhere in the prose, or an
  // "N differences" blanket) is deleted with its transition ledger rows.
  const explainedRegistry = loadExplained(REPO_ROOT, row.slug);

  const invocations = derivedInvocations(manifest, row.slug, descriptorInfo && descriptorInfo.descriptor);
  const posts = capturesIn(row.slug, 'post');
  const postKeys = new Set(posts.filter((p) => p.doc).map((p) => invocationKey({ chain: String(p.doc.chain), args: p.doc.args || [] })));
  findings.invocationsMissing = invocations.filter((inv) => !postKeys.has(invocationKey(inv))).map(invocationKey);

  // GOLD-PRE — mirror the POST-side completeness check above for the PRE
  // side (Spec 122 §5.3). G8 only ever checked `capturesIn(slug, 'pre')` for
  // `--compare` PAIRING (below); it never asked whether every DECLARED chain
  // invocation has a pre-image at all. `preInvocationsMissing` excludes any
  // row pinned in `GOLD_PRE_KNOWN_GAPS` (declared, cited, both-directions —
  // removing the pin without also taking the capture makes this red again).
  // Spec 124 R-BD: a PRE doc captured with a retired input argv mapped to the
  // descriptor's one declared filesystem input (content_hash-equal to the
  // paired POST) also counts as present — see `retiredInputPreMatch`.
  const presAll = capturesIn(row.slug, 'pre');
  findings.preInvocationsMissing = computePreInvocationsMissing(
    row.slug,
    invocations,
    presAll.map((p) => p.doc).filter(Boolean),
    posts.map((p) => p.doc).filter(Boolean),
    descriptorInfo && descriptorInfo.descriptor,
    netNewMap(),
  );
  const netNew = netNewMap().get(row.slug);
  findings.netNew = Boolean(netNew && netNew.ok);

  let expected = null;
  if (descriptorInfo.ok || existsSync(path.join(REPO_ROOT, descriptorInfo.descriptorPath))) {
    try {
      expected = harness.computeSourceFingerprint({
        step: row.relFile,
        descriptorPath: descriptorInfo.descriptorPath,
        notesPath: harness.notesPathFor(descriptorInfo.descriptor, descriptorInfo.descriptorPath),
        computePath,
      });
    } catch (err) {
      findings.fingerprintError = err.message;
    }
  }
  if (expected) {
    for (const p of posts) {
      if (!p.doc) continue;
      if (p.doc.source_fingerprint !== expected.source_fingerprint) findings.staleFingerprints.push(p.file);
    }
  }

  // --compare: newest pre vs newest post, matched by SHARED FILENAME (the
  // scenario-label convention every step's golden/ directory already follows).
  const pres = capturesIn(row.slug, 'pre');
  const postByName = new Map(posts.map((p) => [p.file, p]));
  for (const pre of pres) {
    const post = postByName.get(pre.file);
    if (!post || !pre.doc || !post.doc) continue;
    findings.compareRan = true;
    const preNorm = pre.doc.normalised ?? pre.doc;
    const postNorm = post.doc.normalised ?? post.doc;
    let diffs = [];
    try {
      diffs = harness.diffNormalised(preNorm, postNorm) || [];
    } catch (err) {
      findings.diffError = err.message;
      continue;
    }
    for (const d of diffs) {
      const key = typeof d === 'string' ? d : d.path || JSON.stringify(d);
      findings.diffs.push({ scenario: pre.file, key });
      if (!explainedDecision(key, explainedRegistry).explained) findings.unexplainedDiffs.push({ scenario: pre.file, key });
    }
  }
  // Spec 124 R-DK: a net-new step's stability half — each POST against the COMMITTED POST of the
  // same file (two distinct observations, never a copied PRE); diffs explained only by
  // explained-diffs.json (R-DA). A POST with no HEAD predecessor (its first commit) compares nothing.
  if (findings.netNew) {
    for (const post of posts) {
      if (!post.doc) continue;
      const rel = path.relative(REPO_ROOT, post.abs).replace(/\\/g, '/');
      const prior = headDoc(REPO_ROOT, rel);
      if (!prior) continue;
      findings.compareRan = true;
      let diffs = [];
      try {
        diffs = harness.diffNormalised(prior.normalised ?? prior, post.doc.normalised ?? post.doc) || [];
      } catch (err) {
        findings.diffError = err.message;
        continue;
      }
      for (const d of diffs) {
        const key = typeof d === 'string' ? d : d.path || JSON.stringify(d);
        findings.diffs.push({ scenario: post.file, key });
        if (!explainedDecision(key, explainedRegistry).explained) findings.unexplainedDiffs.push({ scenario: post.file, key });
      }
    }
  }
  return findings;
}

// ---------------------------------------------------------------------------
// Fast invariants — the "fast descriptor gate" followup, subsumed here.
// Always run (not only under --fast): cheap, no DB, no vitest.
// ---------------------------------------------------------------------------
function fastMigrationCount() {
  return readdirSync(MIGRATIONS_DIR).filter((f) => f.endsWith('.sql')).length;
}
function fastSeeds() {
  if (!existsSync(SEEDS_PATH)) return {};
  return JSON.parse(readFileSync(SEEDS_PATH, 'utf8'));
}
function fastInvariants(rows, converted, pending, puritySites = []) {
  const results = [];
  const migCount = fastMigrationCount();
  const seeds = fastSeeds();
  const seedNames = new Set(Object.keys(seeds));

  for (const row of rows) {
    const descPath = harness.descriptorPathFor(row.relFile);
    const abs = path.join(REPO_ROOT, descPath);
    if (!existsSync(abs)) continue;
    let descriptor;
    try {
      descriptor = JSON.parse(readFileSync(abs, 'utf8'));
    } catch {
      continue;
    }

    // 1. database.min_migration <= migrations/*.sql COUNT (LW-D8).
    const db = descriptor.database;
    if (db && db !== 'none' && db.min_migration !== undefined && db.min_migration !== 'none') {
      const pass = db.min_migration <= migCount;
      results.push({ id: 1, slug: row.slug, pass, detail: `min_migration=${db.min_migration} <= migrations count=${migCount}` });
    }

    // 2. declared logic_variables SUBSET OF seeds.
    const cfg = descriptor.config;
    const declared = cfg && cfg !== 'none' && Array.isArray(cfg.logic_variables) ? cfg.logic_variables.map((v) => v.name) : [];
    const missingSeeds = declared.filter((n) => !seedNames.has(n));
    results.push({ id: 2, slug: row.slug, pass: missingSeeds.length === 0, detail: `${declared.length} declared, missing from seeds: ${missingSeeds.join(', ') || 'none'}` });

    // 3. retired INTERSECT declared === empty.
    const retired = cfg && cfg !== 'none' && Array.isArray(cfg.retired) ? cfg.retired.map((r) => r.name) : [];
    const overlap = retired.filter((n) => declared.includes(n));
    results.push({ id: 3, slug: row.slug, pass: overlap.length === 0, detail: `retired=${retired.length} overlap-with-declared=${overlap.join(', ') || 'none'}` });

    // 7. SPEC LINK header exists.
    const stepAbs = path.join(REPO_ROOT, row.relFile);
    const hasSpecLink = existsSync(stepAbs) && /SPEC LINK:/.test(readFileSync(stepAbs, 'utf8'));
    results.push({ id: 7, slug: row.slug, pass: hasSpecLink, detail: `SPEC LINK header present=${hasSpecLink}` });

    // 8. G-4 (Rule 3) — a verdict-affecting logic variable's on_invalid must be "fail",
    // unless a deviations[] entry names a reviewed, dated exception (load_ravines precedent).
    const g4 = checkOnInvalidFail(descriptor);
    results.push({ id: 8, slug: row.slug, pass: g4.pass, detail: `G-4: ${g4.detail}` });

    // 20. HB-1 (Rule 12, programme-items.json) — heartbeat covers the WHOLE
    // step for an ENRICHER-shaped descriptor (EP-D15). applies_when
    // execution.shape=="enrich" — vacuous (pass, applicable:false) for every
    // other shape; 0 converted steps are "enrich" today, so this is currently
    // a standing GREEN-by-inapplicability, armed the moment one converts.
    // Numbered 20 (NOT 10) — HIGH-2 output-panel finding: ids 1-13 collide
    // with the Policy Matrix's OWN Rule 1-13 numbering in every `/^\|\s*N\s*\|/`
    // stdout-scrape test in step-conformance.infra.test.ts (the Fast
    // Invariants table renders BEFORE the Policy Matrix table, so a naive
    // scrape for "row 10" or "row 11" would find THIS table's row first).
    // 20/21 are deliberately outside the 1-13 range so no future Rule can
    // collide with them either.
    const hb1 = checkHeartbeatWholeStep(descriptor);
    results.push({ id: 20, slug: row.slug, pass: hb1.pass, detail: `HB-1: ${hb1.detail}` });

    // 21. CEIL-1 (Rule 12, programme-items.json) — statement/lock ceiling
    // bound on EVERY phase incl. post_commit for an ENRICHER-shaped
    // descriptor (EP-D16). Same applies_when scoping as HB-1. Numbered 21
    // for the same collision-avoidance reason as HB-1 above.
    const ceil1 = checkStatementCeilingEveryPhase(descriptor);
    results.push({ id: 21, slug: row.slug, pass: ceil1.pass, detail: `CEIL-1: ${ceil1.detail}` });
  }

  // 4. converted INTERSECT pending === empty (whole-registry, one row).
  const overlap4 = converted.filter((f) => pending.includes(f));
  results.push({ id: 4, slug: '(registry)', pass: overlap4.length === 0, detail: `overlap: ${overlap4.join(', ') || 'none'}` });

  // 5. every real `it.fails(` call site sits under a pending slug and carries "flips at".
  const pendingSlugs = new Set();
  {
    const manifest = loadManifest();
    for (const f of pending) {
      try {
        pendingSlugs.add(slugFor(manifest, f));
      } catch {
        /* unreachable pending entry — item 5 has nothing to scope it to below */
      }
    }
  }
  const badCallSites = [];
  if (existsSync(STEPS_TEST_ROOT)) {
    for (const slugDir of readdirSync(STEPS_TEST_ROOT)) {
      const f = path.join(STEPS_TEST_ROOT, slugDir, 'violations.test.ts');
      if (!existsSync(f)) continue;
      const text = readFileSync(f, 'utf8');
      const lines = text.split('\n');
      lines.forEach((line, i) => {
        const trimmed = line.trim();
        if (!/^it\.fails\s*\(/.test(trimmed)) return; // real call sites only, never a backticked mention in prose
        const carriesFlip = /flips at/i.test(line);
        if (!pendingSlugs.has(slugDir) || !carriesFlip) {
          badCallSites.push(`${slugDir}/violations.test.ts:${i + 1}`);
        }
      });
    }
  }
  results.push({ id: 5, slug: '(registry)', pass: badCallSites.length === 0, detail: badCallSites.length ? `bad call sites: ${badCallSites.join(', ')}` : 'clean (0 it.fails( call sites outside a declared pending slug)' });

  // 9. Programme backlog (R-T) — a converted slug may not carry an unmet
  // cutover_prereq item naming it. Registry-scoped (one row for the whole
  // fleet, mirrors items 4/5's shape) since a violation is a fleet-integrity
  // fact, not a property of the ONE step currently being validated.
  const programmeItems = loadProgrammeItems();
  const manifestForCutover = loadManifest();
  const descriptorsBySlug = {};
  for (const relFile of converted) {
    const slug = slugFor(manifestForCutover, relFile);
    const descAbs = path.join(REPO_ROOT, harness.descriptorPathFor(relFile));
    if (!existsSync(descAbs)) continue;
    try {
      descriptorsBySlug[slug] = JSON.parse(readFileSync(descAbs, 'utf8'));
    } catch {
      /* unparsable descriptor — leave the slug undefined, checkCutoverPrereqs blocks conservatively */
    }
  }
  const cutoverViolations = checkCutoverPrereqs(converted.map((f) => slugFor(manifestForCutover, f)), programmeItems, descriptorsBySlug);
  results.push({
    id: 9,
    slug: '(registry)',
    pass: cutoverViolations.length === 0,
    // EP-D13-adjacent fix (pilot 9 commit 8 P9, 2026-09-08) — `blockedSlugs` names
    // EXACTLY which converted slug(s) an unmet cutover_prereq blocks, so the hard-stop
    // computation below can scope this invariant to the step actually being validated
    // rather than treating ANY other step's own unmet prereq as this step's own
    // hard-stop. `checkCutoverPrereqs` is honoured LITERALLY (a `gate.blocks` entry
    // names specific slugs, e.g. CLOUDPARITY blocks `enrich_parcels` alone) — a
    // completely unrelated step (e.g. `compute_centroids`) must not hard-stop on
    // `enrich_parcels`'s own CLOUDPARITY-pending state.
    blockedSlugs: cutoverViolations.map((v) => v.slug),
    detail: cutoverViolations.length
      ? `unmet cutover_prereq blocking an already-converted slug: ${cutoverViolations.map((v) => `${v.slug} <- ${v.id} (${v.status})`).join('; ')}`
      : `clean (0 converted slugs blocked by an unmet cutover_prereq item; blocks batching: ${blocksBatchingCount(programmeItems)})`,
  });

  // 22. GOLD-PRE-FRESH (C4 step H commit 2, Spec 124 R-AC, Fold A D-1 —
  // 2026-09-11). Every PRE capture of every CONVERTED step is recoverable by
  // git: tracked in the INDEX and worktree == index. A PRE reference that is
  // untracked or locally modified is one nothing can restore once
  // `capture-step-golden.js --out` (now guarded, commit 1) or a stray edit
  // touches it — and the whole G8 differential rests on it. Registry-scoped
  // over `converted[]` (never per-row over the staged targets — a step joins
  // `converted[]` only at commit 9, by which time its PRE files landed at
  // commit 5; Fold A item 2), with `blockedSlugs` so the hard-stop scopes to
  // the slug(s) whose references are actually at risk (id 9's own shape).
  // The predicate is `checkPreCapturesRecoverable`; the git probe is the
  // harness's `captureGitState` — ONE definition of "recoverable" shared with
  // the --out guard, never re-implemented here (Fold A item 3).
  {
    const manifestForPre = loadManifest();
    const preStates = [];
    for (const relFile of converted) {
      const slug = slugFor(manifestForPre, relFile);
      const dir = path.join(GOLDEN_ROOT, slug, 'pre');
      const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => path.join(dir, f)) : [];
      preStates.push({ slug, files: files.map((abs) => ({ file: path.relative(REPO_ROOT, abs).replace(/\\/g, '/'), ...harness.captureGitState(abs, { cwd: REPO_ROOT }) })) });
    }
    const fresh = checkPreCapturesRecoverable(preStates, netNewMap());
    results.push({
      id: 22,
      slug: '(registry)',
      pass: fresh.pass,
      blockedSlugs: fresh.blockedSlugs,
      detail: fresh.detail,
    });
  }

  // 23. COMPRESSED-FORM-ELIGIBLE (Spec 124 R-PACE-1, 2026-09-13). A pending
  // slug's assessment report may declare the compressed 3-commit form only
  // once its archetype has matured — proven AND >=2 converted[] entries
  // share it. Registry-scoped (mirrors ids 4/5/9/22's shape): this is a
  // fleet-wide eligibility fact keyed off EACH pending slug, not a property
  // of the ONE step currently being validated; `blockedSlugs` scopes the
  // hard-stop to the offending slug(s) only (`registryFailureBlocks` already
  // honours any `(registry)` result shaped this way — no new special-case).
  {
    const manifestForPace = loadManifest();
    const freezeProfiles = existsSync(TEMPLATE_FREEZE_PATH) ? (JSON.parse(readFileSync(TEMPLATE_FREEZE_PATH, 'utf8')).archetype_profiles || []) : [];
    const provenByArchetype = new Map(freezeProfiles.map((p) => [p.archetype, p.proven === true]));
    const archetypeCounts = new Map();
    for (const relFile of converted) {
      const descAbs = path.join(REPO_ROOT, harness.descriptorPathFor(relFile));
      if (!existsSync(descAbs)) continue;
      try {
        const arch = (JSON.parse(readFileSync(descAbs, 'utf8')).identity || {}).archetype;
        if (arch) archetypeCounts.set(arch, (archetypeCounts.get(arch) || 0) + 1);
      } catch {
        /* unparsable converted descriptor — not this invariant's concern, ids 9/others already cover descriptor shape */
      }
    }
    const paceRows = [];
    for (const relFile of pending) {
      let slug;
      try {
        slug = slugFor(manifestForPace, relFile);
      } catch {
        continue; // unreachable pending entry — not this invariant's concern (mirrors id 5's guard)
      }
      const descAbs = path.join(REPO_ROOT, harness.descriptorPathFor(relFile));
      const descriptorExists = existsSync(descAbs);
      let archetype = null;
      if (descriptorExists) {
        try {
          archetype = (JSON.parse(readFileSync(descAbs, 'utf8')).identity || {}).archetype || null;
        } catch {
          /* unparsable descriptor — archetype stays null, treated as not-proven below */
        }
      }
      const reportPath = reportPathFor(slug);
      const reportText = reportPath && existsSync(reportPath) ? readFileSync(reportPath, 'utf8') : '';
      const marker = /\*\*Commit form: compressed \(R-PACE-1\)\*\*/.test(reportText);
      const reasonStated = /\*\*Full form reason:\*\*/.test(reportText);
      paceRows.push({
        slug,
        descriptorExists,
        marker,
        reasonStated,
        archetypeProven: archetype ? provenByArchetype.get(archetype) === true : false,
        archetypeConvertedCount: archetype ? (archetypeCounts.get(archetype) || 0) : 0,
      });
    }
    const compressedEligible = checkCompressedFormEligible(paceRows);
    results.push({
      id: 23,
      slug: '(registry)',
      pass: compressedEligible.pass,
      blockedSlugs: compressedEligible.blockedSlugs,
      detail: compressedEligible.detail,
    });

    // 24. COMPRESSED-FORM-DEFAULT (Spec 124 R-AH, 2026-09-14) — the inverse
    // of #23, reusing the SAME paceRows probe (descriptorExists/marker/
    // archetypeProven/archetypeConvertedCount + the new reasonStated field):
    // a pending slug whose archetype is already eligible but whose report
    // declares neither the marker nor a stated full-form reason is FAIL.
    const compressedDefault = checkCompressedFormDefault(paceRows);
    results.push({
      id: 24,
      slug: '(registry)',
      pass: compressedDefault.pass,
      blockedSlugs: compressedDefault.blockedSlugs,
      detail: compressedDefault.detail,
    });

    // 25. ARCHETYPE-PARITY (Spec 124 R-AO, batch-2 Phase 0.8, 2026-09-15) —
    // a step's archetype is PROVISIONAL until PH-0 re-derives it from the
    // code, and the commit-form declaration is provisional with it. Once a
    // step IS converted, the census and its own descriptor must agree, and
    // the descriptor's archetype must be one the freeze actually declares a
    // profile for. Provenance: `assert_engine_health` was censused ASSERT and
    // measured RECORDER at PH-0 (R-AE) — which made RECORDER a 1-member
    // archetype, made R-PACE-1 ineligible, and forced I3 to revert from the
    // compressed form to the full nine-commit form mid-flight (331f97ad).
    const knownArchetypes = new Set(freezeProfiles.map((p) => p.archetype).filter(Boolean));
    let censusEntries = [];
    let censusExemptions = [];
    try {
      const censusRaw = JSON.parse(readFileSync(path.join(REPO_ROOT, 'scripts/steps/_schema/step-archetype-census.json'), 'utf8'));
      censusEntries = Array.isArray(censusRaw.entries) ? censusRaw.entries : [];
      censusExemptions = Array.isArray(censusRaw.exemptions) ? censusRaw.exemptions : [];
    } catch {
      /* census unreadable — conversion-roadmap.infra.test.ts owns that failure; this invariant reports what it can see */
    }
    const censusBySlug = new Map(censusEntries.map((e) => [e.slug, e.archetype]));
    const exemptSlugs = new Set(censusExemptions.map((e) => e.slug));
    const parityRows = [];
    for (const relFile of converted) {
      let slug;
      try {
        slug = slugFor(manifestForPace, relFile);
      } catch {
        continue;
      }
      const descAbs = path.join(REPO_ROOT, harness.descriptorPathFor(relFile));
      let descriptorArchetype = null;
      if (existsSync(descAbs)) {
        try {
          descriptorArchetype = (JSON.parse(readFileSync(descAbs, 'utf8')).identity || {}).archetype || null;
        } catch {
          /* unparsable — reported below as a null archetype, never a silent pass */
        }
      }
      parityRows.push({
        slug,
        descriptorArchetype,
        censusArchetype: censusBySlug.has(slug) ? censusBySlug.get(slug) : null,
        exempted: exemptSlugs.has(slug),
        knownArchetype: descriptorArchetype ? knownArchetypes.has(descriptorArchetype) : false,
      });
    }
    const parity = checkArchetypeParity(parityRows);
    results.push({
      id: 25,
      slug: '(registry)',
      pass: parity.pass,
      blockedSlugs: parity.blockedSlugs,
      detail: parity.detail,
    });
  }

  // 26. COUNTER-ROOT (WF3 2026-09-17, Spec 47 §11 / Spec 48 §3.6 / Spec 79 C11)
  // — every declared `counters.<slot>.source` must ROOT in something the runner's
  // own `counterScope` actually builds for that descriptor's shape (+ records_meta,
  // which deriveCounters spreads in unconditionally). Registry-scoped with
  // `blockedSlugs` (the id-9/22/25 shape), so an unrelated step's `--fast` run is not
  // hard-stopped by another step's own mis-rooted source — but the offending step's
  // own run is. The roots are PARSED from `scripts/lib/step/index.js`, never copied:
  // see parseCounterScopeRoots' header for why a hardcoded allowlist was refused.
  //
  // ⚠️ SCOPED OVER THE WHOLE CONVERTED REGISTRY, NEVER OVER THIS RUN'S `rows`
  // (PLAN-panel Integration finding, 2026-09-17, measured before it could bite).
  // This invariant's detail string embeds its own counts, and every registry row
  // is rendered into EVERY step's scorecard block. Had it counted only `rows`, a
  // `--step=X --fast` run would render "3 … across 1 descriptor(s)" while
  // `--all --write` stamped "32 … across 11" into all 14 committed blocks — and
  // `step-conformance.infra.test.ts`'s R-R drift lock re-runs the PER-STEP form
  // and compares byte-for-byte, so all 14 would have stayed RED with no way to
  // regenerate them. #22 and #25 are scope-independent for exactly this reason.
  {
    const parsed = parseCounterScopeRoots(readFileSync(path.join(REPO_ROOT, 'scripts/lib/step/index.js'), 'utf8'));
    const manifestForCounters = loadManifest();
    const counterRows = [];
    for (const relFile of converted) {
      let slug;
      try {
        slug = slugFor(manifestForCounters, relFile);
      } catch {
        continue;
      }
      const abs = path.join(REPO_ROOT, harness.descriptorPathFor(relFile));
      if (!existsSync(abs)) continue;
      let descriptor;
      try {
        descriptor = JSON.parse(readFileSync(abs, 'utf8'));
      } catch {
        continue; // unparsable — checkDescriptor owns that failure, never silently passed here
      }
      const counters = descriptor.counters;
      if (!counters || counters === 'none') continue; // declares it counts nothing (§1.10) — nothing to root
      const { shape, inferred } = counterShapeOf(descriptor);
      const sources = [];
      for (const slot of ['records_total', 'records_new', 'records_updated']) {
        const c = counters[slot];
        if (!c || c === 'none' || typeof c.source !== 'string') continue; // "none" = deliberately not counted
        sources.push({ slot, source: c.source });
      }
      if (sources.length) counterRows.push({ slug, shape, inferred, sources });
    }
    const counterRoot = checkCounterSourceRoots(counterRows, parsed.rootsByShape, parsed.error);
    results.push({
      id: 26,
      slug: '(registry)',
      pass: counterRoot.pass,
      blockedSlugs: counterRoot.blockedSlugs,
      detail: counterRoot.detail,
    });
  }

  // 27. ROW-ERROR-GATE (Spec 124 R-AX, WF2 "runner row-error policy", 2026-09-21) —
  // every descriptor declaring execution.on_row_error skip|quarantine must cite, via
  // on_row_error_why.liveness{kind:"check", ref} (RE-FREEZE #12), a checks[] id IN THE
  // SAME DESCRIPTOR that is FAIL-severity and carries a limit. The schema conditional
  // (step.schema.json, on_row_error/on_row_error_why) already REQUIRES the field to
  // exist for skip|quarantine (F-1's fix); this invariant proves the CITATION
  // RESOLVES to a real bound — AJV cannot reach into a sibling checks[] array, so this
  // is a genuinely different mechanism, not a restatement of the schema requirement.
  // Registry-scoped with `blockedSlugs` (the id-9/22/25/26 shape).
  {
    const manifestForRowError = loadManifest();
    const rowErrorRows = [];
    for (const relFile of converted) {
      let slug;
      try {
        slug = slugFor(manifestForRowError, relFile);
      } catch {
        continue;
      }
      const abs = path.join(REPO_ROOT, harness.descriptorPathFor(relFile));
      if (!existsSync(abs)) continue;
      let descriptor;
      try {
        descriptor = JSON.parse(readFileSync(abs, 'utf8'));
      } catch {
        continue; // unparsable — checkDescriptor owns that failure, never silently passed here
      }
      const exec = descriptor.execution;
      const onRowError = exec && exec !== 'none' ? exec.on_row_error : undefined;
      if (onRowError !== 'skip' && onRowError !== 'quarantine') continue; // fail_fast is not applicable — nothing to bound
      const why = exec.on_row_error_why;
      const hasWhy = !!(why && typeof why === 'object');
      const liveness = hasWhy ? why.liveness : null;
      const livenessKindOk = !!(liveness && typeof liveness === 'object' && liveness.kind === 'check' && typeof liveness.ref === 'string');
      const ref = livenessKindOk ? liveness.ref : null;
      const checksArr = Array.isArray(descriptor.checks) ? descriptor.checks : [];
      const cited = ref ? checksArr.find((c) => c && c.id === ref) : null;
      rowErrorRows.push({
        slug,
        onRowError,
        hasWhy,
        livenessKindOk,
        ref,
        refFound: !!cited,
        refSeverity: cited ? cited.severity : null,
        refHasLimit: !!(cited && cited.limit),
      });
    }
    const gate = checkRowErrorGate(rowErrorRows);
    results.push({
      id: 27,
      slug: '(registry)',
      pass: gate.pass,
      blockedSlugs: gate.blockedSlugs,
      detail: gate.detail,
    });
  }

  // 28. CLOSED-BOUND (Spec 124 §5 R-BA gate A, Rule 1, Rule 3, WF2 "standardized
  // gates", 2026-09-25) — every `checks[].limit` (and `checks[].warn_limit` when
  // declared) must be drawn from the CLOSED answer set: `limit_from_config` naming
  // a DECLARED `config.logic_variables[].name` in the same descriptor, the exact
  // string `viol == 0` (zero tolerance — no number to tune), or a gate-A ledger
  // row. A bare number (or a `limit_from_config` naming an UNDECLARED variable)
  // is RED; a ledger row whose violation has since been fixed is an ORPHAN and is
  // RED too (R-X closing-row posture — the remediation commit deletes its own row).
  // Registry-scoped with `blockedSlugs` (the id-9/22/25/26/27 shape). The fleet is
  // DERIVED from converted.json (R-AN), never a retyped list.
  {
    // + Spec 124 R-DE clauses (i)/(ii)/(v)/(vi) (McDonald's Airtight V3).
    const bounds = checkClosedBounds(loadConvertedDescriptors(REPO_ROOT), loadLedger(REPO_ROOT).rows, loadVocabularyContext(REPO_ROOT));
    results.push({
      id: 28,
      slug: '(registry)',
      pass: bounds.pass,
      blockedSlugs: bounds.blockedSlugs,
      detail: bounds.detail,
    });
  }

  // 29. ON-INVALID-CLOSED (Spec 124 §5 R-BA gate B, Rule 3, §5 R-G, WF2
  // "standardized gates", 2026-09-26) — every `config.logic_variables[].on_invalid`
  // must be drawn from the CLOSED answer set: `fail` (the standard posture), or
  // `default`/`clamp` BACKED BY a `deviations[]` entry that carries `/on_invalid/i`
  // in its `from`, NAMES that exact variable (in `from` or `why.text`) and is dated
  // a valid ISO date, or a gate-B ledger row. A BLANKET deviation naming no variable
  // does NOT count (assert_schema/load_ravines/link_massing carry only blanket ones
  // and stay RED); an ORPHAN row (its violation since fixed) is RED too (R-X). This
  // closes §5 R-G's G-4 WRITE-affecting half — ANY non-`fail` needs a dated, named
  // why, stricter than the pre-existing verdict-half `checkOnInvalidFail`. Registry-
  // scoped with `blockedSlugs` (the id-9/22/25/26/27/28 shape); fleet DERIVED from
  // converted.json (R-AN). `scripts/analysis/gates/on-invalid.mjs` owns the answer set.
  {
    const onInvalid = checkOnInvalidClosed(loadConvertedDescriptors(REPO_ROOT), loadLedger(REPO_ROOT).rows);
    results.push({
      id: 29,
      slug: '(registry)',
      pass: onInvalid.pass,
      blockedSlugs: onInvalid.blockedSlugs,
      detail: onInvalid.detail,
    });
  }

  // 30. EMITS-EQUIV (Spec 124 §5 R-BA gate C, Rule 1, §5 R-X, WF2 "standardized
  // gates", 2026-09-27) — a converted step's DECLARED `emits[]` must EQUAL the
  // `records_meta` keys its own golden POST captures actually emit (Spec 122 §6.2
  // "records_meta contracts"), both sets minus the runner-owned RUNNER_META_KEYS
  // (`scripts/lib/step/index.js`). `E \ G` (declared-not-emitted) and `G \ E`
  // (emitted-not-declared) are RED, as is a `staleness.trigger[].emit_key` that no
  // golden persists (`trigger-baseline-missing` — B3: a self-consumed baseline
  // reads "unchanged" forever). A converted step with NO golden POST dir is RED
  // (`no-golden-dir`), never vacuous. Each RED is allowed only by a gate-C ledger
  // row; an ORPHAN row (its drift since fixed) is RED too (R-X). Registry-scoped
  // with `blockedSlugs` (the id-9/22/25/26/27/28/29 shape); fleet DERIVED from
  // converted.json (R-AN). `scripts/analysis/gates/emits-equiv.mjs` owns the
  // answer set.
  {
    const emits = checkEmitsEquiv(loadEmitsFleet(REPO_ROOT), loadLedger(REPO_ROOT).rows);
    results.push({
      id: 30,
      slug: '(registry)',
      pass: emits.pass,
      blockedSlugs: emits.blockedSlugs,
      detail: emits.detail,
    });
  }

  // 31. CONSUMER-REGISTRY (Spec 124 §5 R-BA gate D, §5 R-T, Rule 10, WF2
  // "standardized gates", 2026-09-26) — OBSERVABLE-only (GC-3): a GENERATED
  // registry (`scripts/steps/_schema/consumer-registry.json`, built from
  // `funnel.ts`'s FUNNEL_SOURCES + every converted descriptor's
  // `emits[].consumers`/`counters[].source`/`staleness.trigger[]` — never a
  // hand-typed inventory) records every (consumer, producer, key) contract a
  // converted step's `records_meta`/`audit_table` participates in. Each row is
  // checked PRESENT (the key/metric appears in >=1 of the producer's own POST
  // goldens) AND TYPED (a `percent` row's value, or `value[value_path]`, is a
  // finite number or a percent string) against the producer's own POST
  // goldens; a producer NOT in converted.json is `unconverted_producer`, listed
  // but never checked. The COMPLETENESS half (`scanConsumers`) walks the closed
  // corpus (`src/lib/admin/**`, `src/components/**`, `src/app/**`, plus the
  // four named chain scripts) for every `records_meta.<key>` reference and REDs
  // any hit not covered by RUNNER_META_KEYS, CHAIN_META_KEYS, or a registry row
  // whose consumer is that file (`undeclared-consumer`) — the `tables_checked`
  // case: `step-validate.mjs` itself reads `assert_engine_health`'s counter
  // with no row. A stale registry (drifted from its four sources) is RED before
  // either half runs. Each RED is allowed only by a gate-D ledger row; an
  // ORPHAN row (its violation since fixed) is RED too (R-X). Fleet DERIVED from
  // converted.json (R-AN). `scripts/analysis/gates/consumer-registry.mjs` owns
  // the answer set.
  {
    const consumers = checkConsumerRegistry(REPO_ROOT, loadLedger(REPO_ROOT).rows);
    results.push({
      id: 31,
      slug: '(registry)',
      pass: consumers.pass,
      blockedSlugs: consumers.blockedSlugs,
      detail: consumers.detail,
    });
  }

  // 37. LF-ONLY (Spec 124 §5 R-BA gate F, WF2 "standardized gates", 2026-09-26)
  // — every file a converted step owns (shell, `.descriptor.json`, `.notes.json`,
  // its compute module, `src/tests/steps/<slug>/**`) must be committed LF: the
  // INDEX blob (`git ls-files --eol`) is the artifact under review, and an
  // `i/crlf`/`i/mixed`/`i/-text`-on-a-text-path entry is a diff nobody can
  // review. Allowed only by a `{gate:'F', item:'eol:<path>'}` ledger row; an
  // ORPHAN row (its file since renormalised) is RED too (R-X). Registry-scoped,
  // fleet DERIVED from converted.json (R-AN). `scripts/analysis/gates/score-floor.mjs`
  // owns the answer set.
  {
    const slugsFleet = loadScoreFloorSlugs(REPO_ROOT);
    const candidatePaths = [...new Set(
      loadConvertedDescriptors(REPO_ROOT).flatMap((d) => stepFileCandidates(REPO_ROOT, d)),
    )];
    const testDirPaths = slugsFleet.map((slug) => `src/tests/steps/${slug}`);
    const eolText = lsFilesEol(REPO_ROOT, [...candidatePaths, ...testDirPaths]);
    const eol = checkEol(eolText, loadLedger(REPO_ROOT).rows);
    results.push({
      id: 37,
      slug: '(registry)',
      pass: eol.pass,
      blockedSlugs: eol.blockedSlugs,
      detail: eol.detail,
    });
  }

  // 33. BANNED-COVERAGE (Spec 124 §5 R-BA gate I, Rule 9, WF2 "standardized
  // gates", 2026-09-26) — every `step.schema.json` `x-banned-for-new.values` key
  // must be ENFORCED by `scripts/lib/step/validate.js` (a declared ban with no
  // enforcer is metadata nobody checks). Fixed live 2026-09-26: `GRANDFATHERED_VALUE_PATHS`
  // now covers both remaining keys (guard, class); replay and criticality were deleted with
  // their x-banned-for-new keys in the Phase 3 RE-FREEZE). Registry-scoped, no
  // ledger escape (a missing enforcer is a code gap, not a per-step exception).
  // `scripts/analysis/gates/registries.mjs` owns the answer set.
  {
    const banned = bannedCoverage({
      schema: JSON.parse(readFileSync(path.join(REPO_ROOT, REGISTRIES_SCHEMA_REL_PATH), 'utf8')),
      validateSource: readFileSync(path.join(REPO_ROOT, REGISTRIES_VALIDATE_REL_PATH), 'utf8'),
    });
    results.push({
      id: 33,
      slug: '(registry)',
      pass: banned.pass,
      blockedSlugs: [],
      detail: banned.pass
        ? `BANNED-COVERAGE (gate I): all ${banned.bannedPaths.length} x-banned-for-new path(s) enforced`
        : `BANNED-COVERAGE (gate I): ${banned.violations.length} unenforced path(s) [${banned.violations.map((v) => v.path).join('; ')}]`,
    });
  }

  // 34. STALENESS-DISPOSITION (Spec 124 §5 R-BA gate I, §5 R-X, WF2
  // "standardized gates", 2026-09-26) — every `staleness.fingerprint_inputs`
  // entry a converted descriptor declares needs an adjudicated row in
  // `scripts/steps/_schema/staleness-disposition.json` (`executed` | `descriptive`
  // | `retire`); an ABSENT registry is RED, never vacuous, and an `executed` row's
  // `executor.symbol` must resolve in its own file (R-X). Registry-scoped, no
  // ledger escape (an unadjudicated declaration is exactly what R-X bans landing
  // silently). `scripts/analysis/gates/registries.mjs` owns the answer set.
  {
    const staleness = checkStalenessDisposition(REPO_ROOT);
    results.push({
      id: 34,
      slug: '(registry)',
      pass: staleness.pass,
      blockedSlugs: [],
      detail: staleness.pass
        ? `STALENESS-DISPOSITION (gate I): ${staleness.declared} declared fingerprint_inputs entries, all adjudicated (registry present=${staleness.registryPresent})`
        : `STALENESS-DISPOSITION (gate I): ${staleness.violations.length} unadjudicated [${staleness.violations.map((v) => v.item).join('; ')}]`,
    });
  }

  // 35. CENSUS-PARITY (Spec 124 §5 R-BA gate I, R-AO, WF2 "standardized gates",
  // 2026-09-26) — every `converted.json.converted` slug has a
  // `step-archetype-census.json` `entries[]` row or an `exemptions[]` row —
  // #25 ARCHETYPE-PARITY's missing-row arm (#25 asks "does the row agree", this
  // asks "does a row exist to agree with"). Measured 2026-09-26: 8 slugs
  // converted before the 2026-09-15 R-AO retention amendment have NEITHER — the
  // census file's own header comment documents this as a MEASURED LIMIT
  // (inventing an entries[] row would fabricate a second copy of
  // descriptor.identity.archetype; an exemptions[] row doesn't fit either, since
  // the generator's R-AP invariant reserves a real-JS-file exemption for
  // `runner_owned` only). Allowed only by a `{gate:'I', item:'census:<slug>'}`
  // ledger row; an ORPHAN row (its row since landed) is RED too (R-X).
  // CLOSED 2026-09-29 (operator ruling R4): the 8 now carry census rows authored
  // from an INDEPENDENT source — a blind classification of the legacy script at
  // its pre-cutover SHA (`legacy_citation`, locked by
  // src/tests/census-legacy-citation.infra.test.ts) — and their 8 `census:<slug>`
  // ledger rows were deleted in the same commit, so #35 passes with none.
  // `scripts/analysis/gates/registries.mjs` owns the answer set.
  {
    const census = JSON.parse(readFileSync(path.join(REPO_ROOT, REGISTRIES_CENSUS_REL_PATH), 'utf8'));
    const cp = censusParity(loadRegistrySlugs(REPO_ROOT), census);
    const findings35 = cp.violations.map((v) => ({ step: v.slug, item: `census:${v.slug}` }));
    const { unallowed, orphans } = matchLedger('I', findings35, loadLedger(REPO_ROOT).rows.filter((r) => r.gate === 'I' && r.item.startsWith('census:')));
    const blockedSlugs35 = [...new Set(unallowed.map((v) => v.step))];
    results.push({
      id: 35,
      slug: '(registry)',
      pass: unallowed.length === 0 && orphans.length === 0,
      blockedSlugs: blockedSlugs35,
      detail: (unallowed.length || orphans.length)
        ? `CENSUS-PARITY (gate I): ${unallowed.length} slug(s) with no census row [${unallowed.map((v) => v.step).join('; ')}]; ${orphans.length} orphan ledger row(s)`
        : `CENSUS-PARITY (gate I): every converted slug has a census row, an exemption, or a ledger-allowed gap`,
    });
  }

  // 36. DEFECT-ID-UNIQUENESS (Spec 124 §5 R-BA gate I, Spec 123 §3.1, WF2
  // "standardized gates", 2026-09-26) — a KNOWN-DEFECT id is DEFINED by a table
  // row whose FIRST cell is exactly that id (a prose mention is a citation, not
  // a definition); an id defined in >1 row with DISAGREEING status cells is RED,
  // naming both. Measured 2026-09-26: 57 ids across the pilot-era assessment
  // reports — each report carries a terse "known defects" index table (empty/no
  // status cell) ALONGSIDE its detailed findings table (a real status), which
  // this checker (correctly) treats as two definitions of the same id; the
  // defect-ledger.md mirror adds a third. A cross-file/cross-table mirror is
  // legal only with an IDENTICAL status cell (measured: 0 of the 57 are). Each
  // is allowed only by a `{gate:'I', item:'defect:<id>'}` ledger row; an ORPHAN
  // row is RED too (R-X). `scripts/analysis/gates/registries.mjs` owns the
  // answer set.
  {
    const defects = checkDefectIdUniqueness(REPO_ROOT);
    const findings36 = defects.violations.map((v) => ({ step: '(registry)', item: `defect:${v.id}` }));
    const { unallowed, orphans } = matchLedger('I', findings36, loadLedger(REPO_ROOT).rows.filter((r) => r.gate === 'I' && r.item.startsWith('defect:')));
    results.push({
      id: 36,
      slug: '(registry)',
      pass: unallowed.length === 0 && orphans.length === 0,
      blockedSlugs: [],
      detail: (unallowed.length || orphans.length)
        ? `DEFECT-ID-UNIQUENESS (gate I): ${unallowed.length} id(s) with disagreeing definitions [${unallowed.map((v) => v.item.replace(/^defect:/, '')).join('; ')}]; ${orphans.length} orphan ledger row(s)`
        : `DEFECT-ID-UNIQUENESS (gate I): ${defects.definitions} definition row(s) checked, ${defects.mirrored} legal mirror(s), 0 disagreements`,
    });
  }

  // 38. CAPTURE-NONZERO (Spec 124 §5 R-BA gate G, R-C, WF2 "standardized
  // gates", 2026-09-26) — a step that declares `outputs.writes[].table` must
  // PROVE a write with a golden POST capture whose `records_new+records_updated
  // > 0` (single target: `forced_nonzero`; multi-target: a `cohort.json` target
  // naming a nonzero capture — step-level counters cannot attribute a write to
  // one of several tables). `outputs:"none"` is vacuous, never listed. Allowed
  // only by a `{gate:'G', item:'nonzero:<table>'}` ledger row; an ORPHAN row
  // (its write since captured) is RED too (R-X). `scripts/analysis/gates/captures.mjs`
  // owns the answer set.
  {
    const nz = checkNonzero(loadCapturesFleet(REPO_ROOT), loadLedger(REPO_ROOT).rows);
    results.push({
      id: 38,
      slug: '(registry)',
      pass: nz.pass,
      blockedSlugs: nz.blockedSlugs,
      detail: nz.detail,
    });
  }

  // 39. CAPTURE-FRESHNESS (Spec 124 §5 R-BA gate G, Spec 122 §5.3, WF2
  // "standardized gates", 2026-09-26) — every post capture's top-level
  // `lib_fingerprint` (stamped by `capture-step-golden.js#computeLibFingerprint`,
  // sha256 over `scripts/lib/step/**`) must equal the CURRENT fingerprint
  // (`fresh`); a legacy capture with no field (`missing`) is allowed only by a
  // `{gate:'G', item:'lib_fingerprint'}` ledger row; a `mismatch` is RED
  // regardless of a row. A row for a step with no `missing` capture left is an
  // ORPHAN (R-X). `scripts/analysis/gates/captures.mjs` owns the answer set.
  {
    const fleet39 = loadCapturesFleet(REPO_ROOT).map((e) => ({ slug: e.slug, captures: e.posts }));
    const current = computeLibFingerprint(REPO_ROOT);
    const ledgerRows39 = loadLedger(REPO_ROOT).rows;
    const fr = fleetFreshness(fleet39, current, ledgerRows39, {});
    const blockedSlugs39 = [...new Set(fr.violations.map((v) => v.step))];
    const lfRows = ledgerRows39.filter((r) => r && r.gate === 'G' && r.item === LIB_FINGERPRINT_ITEM);
    const missingSteps = new Set(fr.states.filter((s) => s.state === 'missing').map((s) => s.slug));
    const orphanRows39 = lfRows.filter((r) => !missingSteps.has(r.step));
    const pass39 = fr.violations.length === 0 && orphanRows39.length === 0;
    const detail39 = pass39
      ? `CAPTURE-FRESHNESS (gate G): ${fr.states.length} post capture(s) checked against scripts/lib/step/**, all fresh or ledger-allowed`
      : `CAPTURE-FRESHNESS (gate G): ${fr.violations.length} unallowed`
        + (fr.violations.length ? ` [${fr.violations.map((v) => `${v.step}:${v.item}`).join('; ')}]` : '')
        + `; ${orphanRows39.length} orphan ledger row(s)`
        + (orphanRows39.length ? ` [${orphanRows39.map((o) => o.step).join('; ')}]` : '');
    results.push({
      id: 39,
      slug: '(registry)',
      pass: pass39,
      blockedSlugs: [...new Set([...blockedSlugs39, ...orphanRows39.map((o) => o.step)])],
      detail: detail39,
    });
  }

  // 40. CAPTURE-EXPLAINED (Spec 124 §5 R-BA gate G, Spec 123 §6 G8) — a converted step's
  // G8 diff-explanation channel is `docs/reports/golden/<slug>/explained-diffs.json`
  // (`{contract_version:1, diffs:[{key,why}]}`), present and well-formed; the per-diff
  // decision is `checkCaptures('s own `explainedDecision(` call, live, every run.
  // Spec 124 R-DA (McDonald's Airtight V3, 2026-10-17): it is the ONLY channel — any gate-G
  // `explained:*` ledger row is an ORPHAN (R-X), since no row can explain a diff any more.
  // `scripts/analysis/gates/captures.mjs` `explainedChannelDecision` owns the answer set.
  {
    // `loadConvertedDescriptors` (identity.name), NOT `loadScoreFloorSlugs`
    // (file-basename kebab->snake) — the latter mis-derives 'load_address_points'/
    // 'load_parcels' for the two steps whose script filename differs from its
    // identity.name ('address_points'/'parcels'; measured 2026-09-26).
    const slugs40 = loadConvertedDescriptors(REPO_ROOT).map((d) => d.identity && d.identity.name).filter(Boolean);
    const { violations: violations40, orphans: orphans40 } = explainedChannelDecision(
      slugs40,
      (slug) => loadExplained(REPO_ROOT, slug),
      loadLedger(REPO_ROOT).rows,
    );
    const blockedSlugs40 = [...new Set([...violations40, ...orphans40].map((v) => v.step))];
    const pass40 = violations40.length === 0 && orphans40.length === 0;
    const detail40 = pass40
      ? `CAPTURE-EXPLAINED (gate G): ${slugs40.length} step(s) checked — every diff-explanation channel accounted for`
      : `CAPTURE-EXPLAINED (gate G): ${violations40.length} violation(s)`
        + (violations40.length ? ` [${violations40.map((v) => `${v.step}:${v.item}`).join('; ')}]` : '')
        + `; ${orphans40.length} orphan ledger row(s)`
        + (orphans40.length ? ` [${orphans40.map((o) => o.step).join('; ')}]` : '');
    results.push({
      id: 40,
      slug: '(registry)',
      pass: pass40,
      blockedSlugs: blockedSlugs40,
      detail: detail40,
    });
  }

  // 32. COMPUTE-LITERALS (Spec 124 §5 R-BA gate E, Rule 2, Rule 3, WF2
  // "standardized gates", 2026-09-26) — 5 ast-grep rules appended to
  // `scripts/ast-grep-rules/compute-shape.yml` ban a hard-coded SQL
  // INTERVAL/date literal, an UPPER_SNAKE_CASE numeric constant, a
  // `violations:` key compared against a non-zero literal, and a literal
  // numeric SQL bound inside `scripts/lib/compute/**` — an invisible,
  // no-audit-row tunable Rule 3 bans. A finding is allowed ONLY by a gate-E
  // ledger row keyed on `<rule-id>@<trimmed source line text>` (line TEXT, not
  // number, survives drift); an ORPHAN row (its finding since fixed) is RED
  // too (R-X). Registry-scoped with `blockedSlugs` (the id-9/22/25-31 shape).
  // `scripts/analysis/gates/compute-literals.mjs` owns the answer set;
  // `scripts/hooks/check-step-shape.mjs` is the blocking driver that applies
  // this same allowlist at commit time.
  {
    const literals = checkComputeLiterals(loadComputeFiles(REPO_ROOT), loadLedger(REPO_ROOT).rows, undefined, puritySites);
    // Spec 124 R-EB: the estate arm (runner/gate literals, never ledgered) + the PIN EXT-2 tooling ratchet.
    const estate = checkEstateLiterals(REPO_ROOT);
    results.push({
      id: 32,
      slug: '(registry)',
      pass: literals.pass && estate.pass,
      blockedSlugs: estate.pass ? literals.blockedSlugs : [...new Set([...(literals.blockedSlugs || []), '(registry)'])],
      detail: `${literals.detail}; ${estate.detail}`,
    });
  }

  // 41. RED-EVIDENCE (Spec 124 §5 R-BA gate K, Spec 123 §6 G7, operator
  // decision 3, 2026-09-26) — a converted step's PH-7 "prove red" claim is
  // only real once it cites a COMMITTED vitest JSON reporter artifact under
  // `docs/reports/red-evidence/<slug>/*.json` with >=1 failed assertion.
  // Unlike `checkRedEvidence`'s OWN vacuous-pass (silent on whether a claim
  // is required at all — that is gate H's job), THIS registry check is
  // scoped to the already-converted fleet, where PH-7 IS unconditionally
  // required: zero claims is a violation here, same as a bad citation.
  // Allowed only by a `{gate:'K', item:'red-evidence'}` ledger row; an
  // ORPHAN row (its artifact since committed) is RED too (R-X). Fleet
  // DERIVED from converted.json (R-AN), never a retyped list.
  {
    const violations41 = [];
    for (const d of loadConvertedDescriptors(REPO_ROOT)) {
      const slug = (d.identity && d.identity.name) || '(unknown-step)';
      const reportPath = reportPathFor(slug);
      const text = reportPath && existsSync(reportPath) ? stripScorecard(readFileSync(reportPath, 'utf8')) : '';
      const ev = checkRedEvidence({ repoRoot: REPO_ROOT, slug, reportText: text });
      if (!(ev.claims > 0 && ev.pass)) violations41.push({ step: slug, item: 'red-evidence' });
    }
    const { unallowed: unallowed41, orphans: orphans41 } = matchLedger('K', violations41, loadLedger(REPO_ROOT).rows);
    const blockedSlugs41 = [...new Set([...unallowed41.map((v) => v.step), ...orphans41.map((o) => o.step)])];
    results.push({
      id: 41,
      slug: '(registry)',
      pass: unallowed41.length === 0 && orphans41.length === 0,
      blockedSlugs: blockedSlugs41,
      detail: `RED-EVIDENCE (gate K): ${violations41.length} step(s) without a committed red-evidence artifact`
        + (unallowed41.length ? ` [${unallowed41.map((v) => v.step).join('; ')} unledgered]` : '')
        + `; ${orphans41.length} orphan ledger row(s)`
        + (orphans41.length ? ` [${orphans41.map((o) => o.step).join('; ')}]` : ''),
    });
  }

  // 42. DEFECT-PREFIX-UNIQUE (Spec 123 §6 G6, Spec 124 §5 R-BA, operator-approved
  // 2026-09-29, batch-2 row 3.5 ②) — every converted AND pending slug in the
  // registry must resolve to a distinct defect prefix, or G6 scores one step's
  // defect-ledger rows as another's (load_wsib/link_wsib both "LW" until
  // DEFECT_PREFIX_OVERRIDES declared load_wsib -> "WS"). Closed answer: unique,
  // or FAIL naming both slugs and the override fix. No ledger allowance.
  {
    // The WHOLE registry (every converted + pending slug), never the --step subset in `rows`:
    // a collision is between two steps, so checking one slug alone is vacuous.
    const prefixes42 = checkDefectPrefixCollisions(buildRegistry().map((r) => r.slug));
    results.push({
      id: 42,
      slug: '(registry)',
      pass: prefixes42.pass,
      blockedSlugs: prefixes42.blockedSlugs,
      detail: prefixes42.detail,
    });
  }

  // 45. NOTES-CAP (Phase 3 RE-FREEZE, registry-truth plan fold 8c item 1 / fold 8b item 1)
  // — the <=12 prose-entry cap is ONE check over every declaring notes file,
  // counted with NOTES_PROSE_BLOCKS (scripts/analysis/gates/notes-cap.mjs). Replaces
  // the deleted descriptor `interpretation.entries` count and the per-suite #30
  // assertions. Registry-scoped with `blockedSlugs` (the id-9/22/25-31 shape); a
  // missing/unparsable notes file is a RED row, never skipped.
  {
    const notesCap45 = checkNotesCap(loadDeclaringNotes(REPO_ROOT));
    results.push({
      id: 45,
      slug: '(registry)',
      pass: notesCap45.pass,
      blockedSlugs: notesCap45.blockedSlugs,
      detail: notesCap45.detail,
    });
  }

  // 46. SCHEMA-HOMES (registry-truth plan fold 9 C7-1/C7-2) — a permanent REPORT-ONLY adoption
  // print (Spec 124 R-DB): R-BJ is enforced by #44 (a) and R-BK by #44 (c), never by this row.
  // Prints adoption on every run; `pass` is always true and `blockedSlugs` is empty, so
  // it can never hard-stop (no exception file — the row itself is the visible gap).
  {
    const homes46 = homesReport(loadConvertedFleetDescriptors(REPO_ROOT));
    results.push({ id: 46, slug: '(registry)', pass: homes46.pass, blockedSlugs: [], detail: homes46.detail });
  }

  // 52. PRECOMMIT-BUDGET (Spec 124 R-EC, the R-DJ (2) budget registered and observed) — file-only: the
  // committed per-stage evidence must be keyed to the live .husky/pre-commit and its list (task-538) and inside the two
  // pinned tooling_precommit_budget_*_s variables. Timing never runs here (precommit-budget.mjs --measure
  // does, one stage at a time on the Mac mini), so a loaded machine cannot flake a commit.
  {
    const budget52 = checkPrecommitBudget(REPO_ROOT);
    results.push({ id: 52, slug: '(registry)', pass: budget52.pass, blockedSlugs: budget52.pass ? [] : ['(registry)'], detail: budget52.detail });
  }

  // 47. MODE-EMITS-TYPE (registry-truth plan P2-C5 — fold 8 item 8, fold 11 item 5,
  // fold 17 item 1) — `staleness.mode_select` per archetype (LINK/MATCHER ⇒ tri_state,
  // or none with a `by: "full_rescan"` invalidator; INGESTOR + source_validator ⇒ skip;
  // else none) and every golden POST records_meta value vs its declared `emits[].type`
  // (null accepted for any type, int for number). Registry-scoped with `blockedSlugs`;
  // no allowlist (R-BC). Lands inside the FLEET-2 landing commit with P2-C6.
  {
    const modeEmits47 = checkModeEmitsType(loadModeEmitsFleet(REPO_ROOT));
    results.push({
      id: 47,
      slug: '(registry)',
      pass: modeEmits47.pass,
      blockedSlugs: modeEmits47.blockedSlugs,
      detail: modeEmits47.detail,
    });
  }

  // 48. LOGIC-VERSION (registry-truth plan P2-C3 — fold 8 item 1 (b2), fold 8c item 4) —
  // `staleness.logic_version` stays hand-bumped: ≠ "none" ⇔ a `code_version` trigger is
  // declared (both directions RED); every `staleness.fingerprint_inputs` entry is a real
  // import of the step (relative require/import walk from its step file) or a declared
  // `<table>:count` / `<table>:<column>_null_count` data signal. Moves groups #25/#27 from
  // declared-only to E (replaces the abandoned files-hash generator, fold 8 item 1). Registry-
  // scoped with `blockedSlugs`; no allowlist (R-BC). Lands inside the FLEET-2 landing commit.
  {
    const logicVersion48 = checkLogicVersion(loadLogicVersionFleet(REPO_ROOT));
    results.push({
      id: 48,
      slug: '(registry)',
      pass: logicVersion48.pass,
      blockedSlugs: logicVersion48.blockedSlugs,
      detail: logicVersion48.detail,
    });
  }

  // 49. TERMINALS-RECORDS-META (registry-truth plan Phase 3 → E row #75, fold 11 item 6) —
  // every golden POST capture ends on a declared `terminals[].id`, and that terminal's
  // declared `records_meta` keys are all present with their declared type (P2-C5's
  // valueMatchesType). Undeclared extra keys are gate C's; a terminal no capture exercises
  // is printed as unwitnessed, never red. A red is fixed by reconciling the terminal key
  // list in the same commit. Registry-scoped with `blockedSlugs`; no allowlist (R-BC).
  {
    const terminals49 = checkTerminalsRecordsMeta(loadTerminalsFleet(REPO_ROOT));
    results.push({
      id: 49,
      slug: '(registry)',
      pass: terminals49.pass,
      blockedSlugs: terminals49.blockedSlugs,
      detail: terminals49.detail,
    });
  }

  // 51. ADMIN-REGISTRATION (Spec 124 R-DL, R-DW; operator y 2026-10-18: the R-DL lock moves to
  // pre-commit) — every converted or pending step is admin-verifiable, derived from its descriptor:
  // PIPELINE_REGISTRY + STEP_DESCRIPTIONS; PIPELINE_TABLE_MAP names a declared write table; telemetry_tables
  // covers every write table; no hand-written STEP_EXPECTED_RANGES entry, and every check bound names a
  // registered variable (R-DW). R-DV: a pending row with no descriptor file keeps only the slug arms.
  // Registry-scoped with `blockedSlugs`, so R-DU holds: such a row never blocks, and its violation prints
  // as informational. File-only (R-DJ (2)); the suite lock admin-step-registration.logic imports the same
  // pure functions. #50 is LDG-10's status line (main(), --all only).
  {
    const admin51 = checkAdminRegistration(loadAdminRegistration(REPO_ROOT));
    results.push({
      id: 51,
      slug: '(registry)',
      pass: admin51.pass,
      blockedSlugs: admin51.blockedSlugs,
      detail: admin51.detail,
    });
  }

  // 53. VARIABLE-EFFECT (Spec 124 R-EO, operator Q6 y 2026-10-19) — a declared logic variable the live step does
  // not read carries an admin badge: "Takes effect at cutover" (a pending step in its copy window declares it,
  // the live legacy script reads <legacy name> or a built-in value) or "Not read — scheduled for retirement".
  // Derived from the seeds, converted.json stages, descriptors, live code and the copy migrations, never a hand
  // list (R-DL form); the committed badge file must equal that derivation. File-only (R-DJ (2)).
  {
    const committed53 = existsSync(path.join(REPO_ROOT, EFFECT_REL)) ? JSON.parse(readFileSync(path.join(REPO_ROOT, EFFECT_REL), 'utf8')) : { entries: {} };
    const effect53 = checkVariableEffect(loadVariableEffect(REPO_ROOT), committed53);
    results.push({ id: 53, slug: '(registry)', pass: effect53.pass, blockedSlugs: effect53.blockedSlugs, detail: effect53.detail });
  }

  // 54. SWAP-ORDER (Spec 124 R-EQ, P4-SWAP, operator y 2026-10-19; codifies W4A-R6's "runner_wired at the shell swap
  // before P4") — a pending step at a shell-swapped stage (runner_wired / shape_clean*) has every declared upstream
  // (inputs.reads.steps) converted or itself swapped: past ② and not awaiting captures (stageAwaitsCaptures, R-EF).
  // Its own same-night POSTs are G8's (runner_wired does not exclude G8). File-only (R-DJ (2)); exact, no allowlist.
  {
    const swap54 = checkSwapOrder(loadSwapOrderInput(REPO_ROOT), stageAwaitsCaptures);
    results.push({ id: 54, slug: '(registry)', pass: swap54.pass, blockedSlugs: swap54.blockedSlugs, detail: `SWAP-ORDER (R-EQ): ${swap54.detail}` });
  }

  return results;
}

// ---------------------------------------------------------------------------
// G-1 — new schema fields require x-ruling (Spec 124 §2 Rule 1). One spawn,
// cached across the whole run (schema-wide, not per-step) — mirrors the shape
// checkShapeBatch already uses for the same reason.
// ---------------------------------------------------------------------------
const SCHEMA_BASELINE_GENERATOR = path.join(REPO_ROOT, 'scripts/steps/_schema/generate-schema-baseline.mjs');
let _schemaBaselineResult = null;
function checkSchemaBaseline() {
  if (_schemaBaselineResult) return _schemaBaselineResult;
  const run = spawnSync('node', [SCHEMA_BASELINE_GENERATOR, '--check'], { cwd: REPO_ROOT, encoding: 'utf8', timeout: 30_000 });
  _schemaBaselineResult = { pass: run.status === 0, detail: run.status === 0 ? 'schema-baseline clean' : (run.stderr || run.stdout || '').split('\n')[0] };
  return _schemaBaselineResult;
}

/**
 * G-4 (Spec 124 §2 Rule 3, GAP G-4) — "no check ties on_invalid:'fail' to
 * 'verdict- or write-affecting'; applied by author judgment, reviewed narratively."
 *
 * VERDICT-affecting is mechanically decidable: a `config.logic_variables[]`
 * entry is verdict-affecting iff SOME `checks[].limit_from_config` in the same
 * descriptor names it — that is exactly the schema's own established mechanism
 * for "this config value moves a check's PASS/WARN/FAIL boundary" (already the
 * P4 battery's own `limit_from_config` cross-reference). WRITE-affecting has no
 * equivalent named field anywhere in the schema today and is left PROSE-ONLY —
 * narrowing honestly rather than inventing a shape nothing else in the schema
 * uses (matching G-2's own narrowing precedent).
 *
 * Real descriptors ALREADY carry a legitimate, ratified exception to the naive
 * rule: `load_ravines`'s 6 variables are ALL `on_invalid:"default"` despite 3
 * being verdict-affecting, because `deviations[]` records a dated, adjudicated
 * why (the mig-099 cloud-seed timing hole — `fail` would halt the sources
 * chain on every un-seeded database before the seed runs). A mechanical check
 * that flagged this as a violation would be WRONG, not merely strict — so a
 * verdict-affecting variable with `on_invalid !== "fail"` is a G-4 violation
 * UNLESS the descriptor's `deviations[]` has an entry whose `from` text
 * mentions both "on_invalid" and "fail" (the same rung-(a) descriptor
 * mechanism Rule 1 already prefers for a declared exception).
 */
function checkOnInvalidFail(descriptor) {
  if (!descriptor) return { pass: true, detail: 'no descriptor', violations: [] };
  const cfg = descriptor.config;
  const vars = cfg && cfg !== 'none' && Array.isArray(cfg.logic_variables) ? cfg.logic_variables : [];
  if (vars.length === 0) return { pass: true, detail: 'no declared logic_variables', violations: [] };
  const limitRefs = new Set((descriptor.checks || []).map((c) => c && c.limit_from_config).filter(Boolean));
  const deviations = Array.isArray(descriptor.deviations) ? descriptor.deviations : [];
  const hasOnInvalidDeviation = deviations.some((d) => {
    const from = (d && d.from) || '';
    return /on_invalid/i.test(from) && /fail/i.test(from);
  });
  const violations = vars.filter((v) => limitRefs.has(v.name) && v.on_invalid !== 'fail' && !hasOnInvalidDeviation).map((v) => v.name);
  return {
    pass: violations.length === 0,
    detail: `${vars.length} declared, ${limitRefs.size ? [...limitRefs].length : 0} verdict-affecting, ${violations.length} violate on_invalid:fail with no deviations[] cover`,
    violations,
  };
}

/**
 * P3 (Spec 122 §1.2a) — CORRECTED 2026-08-29 after re-reading the governing text
 * directly, per CLAUDE.md PD#10 (spec-first, never infer from a name). Spec 122's
 * own words: "P3 stays here — it is programme mechanics (a conversion-proposal
 * discipline for this effort, not a PROPERTY OF A FINISHED STEP), per Spec 124
 * §6." P3 is NOT a schema field — it is a MEASURE-AND-STATE discipline: "Disk
 * I/O is a balance that is ADJUDICATED WITH NUMBERS, never assumed... a proposal
 * to add [a box/check/audit row] carries its measured cost (bytes and rows per
 * run) ... Visibility wins by default; the cost is stated." Pilot 1's own P3
 * baseline table (records_meta B / check rows / stdout B, pre→post) is exactly
 * this measurement, done once by hand. This function is that measurement, done
 * automatically, every run, from committed artifacts — never a schema field, and
 * never pass/fail (a footprint has no "correct" size; the discipline is that it
 * is STATED, so an operator reviewing a growth can adjudicate it, per the spec's
 * own words).
 *
 * ⚠️ CORRECTS A REAL MISTAKE: the WF1 commit that first built this validator
 * invented `execution.io_budget` as a new schema field before reading this
 * section of Spec 122 closely enough — a genuine "infer from a name" violation
 * of the project's own PD#10, caught and fixed while building GAP P3's real
 * closure. No such field exists in step.schema.json, and none is added by this
 * function.
 */
function measureP3Footprint(row, descriptorInfo) {
  const descPath = harness.descriptorPathFor(row.relFile);
  const descAbs = path.join(REPO_ROOT, descPath);
  const descriptorBytes = existsSync(descAbs) ? Buffer.byteLength(readFileSync(descAbs)) : 0;
  const notesPath = harness.notesPathFor(descriptorInfo.descriptor, descPath);
  const notesAbs = notesPath ? path.join(REPO_ROOT, notesPath) : null;
  const notesBytes = notesAbs && existsSync(notesAbs) ? Buffer.byteLength(readFileSync(notesAbs)) : 0;
  const checksCount = descriptorInfo.descriptor && Array.isArray(descriptorInfo.descriptor.checks) ? descriptorInfo.descriptor.checks.length : 0;

  // The newest post/ capture's records_meta, if one exists — the same "bytes
  // per run" half of Pilot 1's baseline table, read from a REAL run rather
  // than re-derived. Not required (a step with no capture yet still reports
  // the descriptor/notes/checks half).
  const posts = capturesIn(row.slug, 'post');
  let recordsMetaBytes = null;
  if (posts.length > 0) {
    const newest = posts.reduce((a, b) => (b.mtime > a.mtime ? b : a));
    const rm = newest.doc && newest.doc.summary && newest.doc.summary.records_meta;
    if (rm !== undefined) recordsMetaBytes = Buffer.byteLength(JSON.stringify(rm));
  }
  return {
    descriptorBytes,
    notesBytes,
    checksCount,
    recordsMetaBytes,
    detail:
      `descriptor=${descriptorBytes}B notes=${notesBytes}B checks=${checksCount} rows` +
      (recordsMetaBytes === null ? ' records_meta=(no capture)' : ` records_meta=${recordsMetaBytes}B (newest post/ capture)`),
  };
}

// ---------------------------------------------------------------------------
// (v) SCORECARD G0-G9 — every check reads an ARTIFACT (the report text, the
// descriptor, the defect ledger, the capture files, the test file) — never a
// hand-typed number. §6.1's G4d and G-shape ride along as separate booleans.
// ---------------------------------------------------------------------------
function section(report, headingRe, stopRe = /^##\s/m) {
  const m = headingRe.exec(report);
  if (!m) return null;
  const rest = report.slice(m.index + m[0].length);
  const stop = stopRe.exec(rest);
  return rest.slice(0, stop ? stop.index : rest.length);
}

/**
 * R-T addendum, commit 6 — strict-row-schema parse (the SAME failure class
 * as defect-ledger's silent column loss, below): the OLD `catch { return
 * []; }` made an EXISTING but malformed/corrupt notes.json read exactly
 * like "this step declares zero fences" — which made G7's `lockCoverage =
 * fences.length === 0 || itCount >= fences.length` (`:1024` today)
 * vacuously TRUE (0 fences === always covered) for a step whose notes file
 * is simply broken, not empty. A missing FILE is still a legitimate "no
 * fences declared" (most steps have no notes.json at all); a PRESENT but
 * unparseable file, or a `fences` key declared as something other than an
 * array, throws instead — callers (`scoreG7`/`scoreG4d`) turn that into an
 * explicit FAIL score, never a silent pass.
 */
/**
 * Pure shape check on an already-`JSON.parse()`d notes object, split out
 * from disk I/O so `selfTest()` can exercise the strict-schema rule
 * in-memory (Spec 121 §12b.6 — a checker never proven to fire is not
 * evidence) without needing a fixture file on disk.
 */
function validateNotesFences(notes, notesRelPathForError) {
  if (notes.fences === undefined) return [];
  if (!Array.isArray(notes.fences)) {
    throw new Error(`notes.json "fences" must be an array when declared: ${notesRelPathForError} (got ${typeof notes.fences})`);
  }
  return notes.fences;
}

function notesFencesFor(row) {
  const notesPath = path.join(REPO_ROOT, path.dirname(row.relFile), path.basename(row.relFile).replace(/\.(js|py)$/, '') + '.notes.json');
  if (!existsSync(notesPath)) return [];
  let notes;
  try {
    notes = JSON.parse(readFileSync(notesPath, 'utf8'));
  } catch (err) {
    throw new Error(`notes.json is not valid JSON: ${path.relative(REPO_ROOT, notesPath)} (${err.message})`);
  }
  return validateNotesFences(notes, path.relative(REPO_ROOT, notesPath));
}

/** Markdown table row split that respects `\|`-escaped pipes inside a cell's prose (defect-ledger.md rows routinely quote code containing `||`/`|`). A naive `l.split('|')` shifts every later column on such a row. */
function splitTableRow(line) {
  return line.split(/(?<!\\)\|/).map((c) => c.trim());
}

// | ID | Step | Anchor | One-line | Status | Closes at | Source |
const DEFECT_LEDGER_REQUIRED_CELLS = ['id', 'step', 'anchor', 'summary', 'status', 'closesAt', 'source'];

/**
 * R-T addendum, commit 6 — strict-row-schema parse. The OLD `{id: cells[1],
 * status: cells[5] || ''}` silently coerced a row with a missing/shifted
 * column into `status: ''` — indistinguishable from a genuinely empty
 * Status cell, and (since `LEDGER_STATUS_VOCAB.test('')` is false) it would
 * simply count as an ordinary "not CLOSED/PIN" row in `scoreG6`'s bad-row
 * list, with NO signal that the row was actually malformed rather than
 * legitimately open. A row missing any of the 7 declared columns — or
 * whose `id` doesn't match the caller's own `<prefix>-D<N>` filter (a
 * defense-in-depth re-check: an escaped `\|` earlier in the row can shift
 * every later cell even though the raw-text prefix filter passed) — throws
 * loudly instead.
 */
function parseDefectLedgerRow(line, expectedPrefix) {
  const cells = splitTableRow(line);
  // cells[0] and cells[cells.length-1] are the empty boundary strings a
  // leading/trailing '|' produces on a well-formed row — the 7 declared
  // columns live at cells[1..7].
  const [, id, step, anchor, summary, status, closesAt, source] = cells;
  const parsed = { id, step, anchor, summary, status, closesAt, source };
  const missing = DEFECT_LEDGER_REQUIRED_CELLS.filter((k) => !parsed[k]);
  if (missing.length > 0) {
    throw new Error(`defect-ledger.md: malformed row (missing required column(s): ${missing.join(', ')}) — "${line.trim()}"`);
  }
  if (!new RegExp(`^${expectedPrefix}-D\\d+`).test(id)) {
    throw new Error(`defect-ledger.md: row id "${id}" does not match the declared prefix "${expectedPrefix}-D<N>" — "${line.trim()}"`);
  }
  return parsed;
}

/** G6's ledger reader: every defect-ledger.md row under `row.prefix` (the slug's defectPrefixFor, overrides included). Exported for src/tests/step-validate-defect-prefix.logic.test.ts. */
export function defectLedgerRowsFor(row) {
  const text = readFileSync(DEFECT_LEDGER_PATH, 'utf8');
  const lines = tableDataRows(text).map((r) => r.text).filter((l) => l.startsWith('| ') && l.slice(2).trim().startsWith(`${row.prefix}-D`)); // R-FA
  return lines.map((l) => parseDefectLedgerRow(l, row.prefix));
}

function scoreG0(report) {
  const hasBoundary = /(§0|PH-0)[^\n]{0,100}\b(boundary|seed)\b/i.test(report) || /##\s*\d*\.?\s*PH-0\s*—?\s*boundary freeze/i.test(report);
  const hasSpecLine = /(target spec|governing spec|governing plan|governing:|governing specs)/i.test(report);
  return { max: 1, score: hasBoundary && hasSpecLine ? 1 : 0, detail: `boundary-section=${hasBoundary} spec-line=${hasSpecLine}` };
}
function scoreG1(report) {
  const phSection = section(report, /##\s*.{0,10}\d*\.?\s*PH-3[^\n]*\n/i) || section(report, /##\s*.{0,10}\d*\.?\s*(Intent Ledger)[^\n]*\n/i);
  const shaCount = phSection ? (phSection.match(/\b[0-9a-f]{7,10}\b/g) || []).length : 0;
  return { max: 1, score: phSection && shaCount >= 2 ? 1 : 0, detail: `PH-3 section found=${!!phSection} sha-count=${shaCount}` };
}
/**
 * R-T addendum, commit 6 — the KNOWN vacuous-green fix (Spec 123 §6's own
 * documented defect note, `123_step_opt_assessment_validation.md:313`):
 * the OLD logic returned a full 1/1 "vacuously satisfied" for ANY report
 * that never wrote the literal string "ASSESSMENT-INCOMPLETE" — with no
 * churn×complexity plot (PH-2, Spec 123 §6's actual G2 criterion:
 * "structure — churn × complexity, four quadrants... the top-right
 * quadrant, named") EVER having been produced or checked for. `compute_
 * centroids`'s own generated scorecard read `G2 | 1 | 1 | ASSESSMENT-
 * INCOMPLETE not claimed (vacuously satisfied)` with zero PH-2 evidence —
 * a lie, not a pass.
 *
 * The PH-2 BATCH artifact (the churn×complexity plot over the 27 domain
 * steps, run ONCE, not per-pilot — operator ruling 2026-08-25 decision 2,
 * `review_followups.md:2994`) now EXISTS: `scripts/analysis/step-churn-
 * complexity.mjs` generates `docs/reports/generated/122-churn-complexity.md`
 * (S6b, PH-2 churn×complexity batch WF2). `scoreG2` derives from it FIRST —
 * a generated, drift-checked fact beats a hand-written report section (the
 * R-R rule: generated, never hand-written). Fall-through order:
 *   (1) the generated table names THIS slug's quadrant (real quadrant, not
 *       the `excluded: chain-head (A3)` sentinel) -> 1, cites the artifact.
 *   (2) an actual PH-2/churn×complexity section in the report itself names
 *       a quadrant (mirrors G0/G1/G3/G5's own `section()` convention;
 *       unchanged from before this artifact existed) -> 1.
 *   (3) an honest ASSESSMENT-INCOMPLETE self-flag with a stated reason (the
 *       pre-existing justification mechanism, unchanged) -> 1.
 *   (4) none of the above -> 0 — the true state, never a fabricated pass.
 * `churnFindings` is parsed ONCE upstream (main(), mirrors captureFindings/
 * checkCaptures) — this function does no I/O of its own (FOLD 1).
 */
function scoreG2(row, report, churnFindings) {
  const churnRow = churnFindings.bySlug.get(row.slug);
  if (churnRow && churnRow.quadrant) {
    const sha7 = churnFindings.windowEnd ? churnFindings.windowEnd.slice(0, 7) : '(unknown)';
    return { max: 1, score: 1, detail: `122-churn-complexity.md quadrant=${churnRow.quadrant} window=${sha7}` };
  }
  const phSection = section(report, /##\s*.{0,10}\d*\.?\s*PH-2[^\n]*\n/i)
    || section(report, /##\s*.{0,10}\d*\.?\s*(churn.{0,20}complexity)[^\n]*\n/i);
  if (phSection) {
    const hasQuadrant = /top-right|top-left|bottom-right|bottom-left|quadrant/i.test(phSection);
    return { max: 1, score: hasQuadrant ? 1 : 0, detail: `PH-2/churn×complexity section found; quadrant named=${hasQuadrant}` };
  }
  const hasIncomplete = /ASSESSMENT-INCOMPLETE/.test(report);
  if (!hasIncomplete) {
    return { max: 1, score: 0, detail: 'no generated churn×complexity row for this slug, no PH-2/churn×complexity section, and ASSESSMENT-INCOMPLETE not claimed either' };
  }
  const stated = /ASSESSMENT-INCOMPLETE[\s\S]{0,300}?(because|why|reason|time-box|saturation)/i.test(report);
  return { max: 1, score: stated ? 1 : 0, detail: `no generated churn×complexity row; no PH-2 section; ASSESSMENT-INCOMPLETE claimed instead; why-stated=${stated}` };
}
export function scoreG3(report) {
  const phSection = section(report, /##\s*.{0,10}\d*\.?\s*PH-3[^\n]*\n/i);
  if (!phSection) return { max: 2, score: 0, detail: 'no PH-3/Intent Ledger section found' };
  // R-FB: only intent-ledger tables (a header naming a Disposition column) are scored; every other PH-3 table is
  // evidence (census, lock inventory, line accounting, provenance). R-FA: header + separator rows are never data rows.
  const { ledger, evidence } = ledgerTableRows(phSection);
  const rows = ledger.map((r) => r.text);
  const vocabHitRows = rows.filter((r) => DISPOSITION_VOCAB.some((v) => r.toLowerCase().includes(v)));
  const score = rows.length > 0 && vocabHitRows.length > 0 ? (vocabHitRows.length === rows.length ? 2 : 1) : phSection ? 1 : 0;
  return { max: 2, score, detail: `ledger rows=${rows.length} vocab-hit rows=${vocabHitRows.length}; evidence rows=${evidence.length} (not scored)` };
}
/**
 * G-2 (Spec 124 §2 Rule 4, GAP G-2) — "no test asserts that a preserved-in-compute
 * disposition has a corresponding checks[].why. A future disposition could mark
 * something preserved-in-compute and simply not write the rule down anywhere."
 *
 * A disposition and a specific check's `why` text are two different artifacts
 * (a markdown table row in a report; a JSON string in a descriptor) with no
 * shared id to join on — there is no way to mechanically prove row N's rule is
 * THE SAME rule as check id X's why without semantic understanding this tool
 * does not have. What IS mechanically checkable, and matches the report
 * culture's own existing practice (pilot 3's own Intent Ledger: "preserved-
 * in-compute (buildMatchSql, A-2) with the predicate ... DECLARED in
 * notes.json + a shape lock"): every `preserved-in-compute` row must itself
 * NAME where the rule was written down — "why", "notes.json", or "checks[]"
 * appearing in the SAME row. A row that says only the disposition, with no
 * grounding of where the rule lives, is exactly the failure mode G-2 names.
 */
export function checkPreservedInComputeHasWhy(report) {
  const phSection = section(report, /##\s*.{0,10}\d*\.?\s*PH-3[^\n]*\n/i);
  if (!phSection) return { pass: true, detail: 'no PH-3 section — vacuously nothing to check', violations: [] };
  // R-FB: the same shared split as G3, but G-2 reads ledger AND evidence rows: Rule 4 binds a preserved-in-compute
  // row wherever it sits, so a disposition in a table whose header does not say "Disposition" cannot escape it.
  // R-FA: header + separator rows are never data rows.
  const { ledger, evidence } = ledgerTableRows(phSection);
  const rows = [...ledger, ...evidence].sort((x, y) => x.line - y.line).map((r) => r.text);
  const preservedRows = rows.filter((r) => r.toLowerCase().includes('preserved-in-compute'));
  const violations = preservedRows.filter((r) => !/\bwhy\b|notes\.json|checks\[\]/i.test(r));
  return {
    pass: violations.length === 0,
    detail: `${preservedRows.length} preserved-in-compute row(s), ${violations.length} with no why/notes.json/checks[] grounding`,
    violations,
  };
}

function scoreG4(report) {
  const hit = /risk class[\s\S]{0,400}?\bchance\b[\s\S]{0,200}?\bimpact\b/i.test(report) || /\bchance\b[\s\S]{0,100}?\bimpact\b[\s\S]{0,200}?risk class/i.test(report);
  return { max: 2, score: hit ? 2 : 0, detail: `risk-class row with chance+impact found=${hit}` };
}
function scoreG5(report) {
  const phSection = section(report, /##\s*.{0,10}\d*\.?\s*PH-5[^\n]*\n/i) || section(report, /##\s*.{0,10}\d*\.?\s*(Seam map)[^\n]*\n/i);
  if (!phSection) return { max: 1, score: 0, detail: 'no PH-5/Seam map section found' };
  const has = (re) => re.test(phSection);
  const all = has(/db seam/i) && has(/clock seam/i) && has(/network seam/i) && has(/argv[\s/]*env seam|env seam/i);
  return { max: 1, score: all ? 1 : 0, detail: `db=${has(/db seam/i)} clock=${has(/clock seam/i)} network=${has(/network seam/i)} argv/env=${has(/argv[\s/]*env seam|env seam/i)}` };
}
function scoreG6(row) {
  // R-T addendum, commit 6 — a malformed row now THROWS from the parser
  // (parseDefectLedgerRow) rather than silently coercing into a normal-
  // looking {status: ''} row; caught HERE and turned into an explicit
  // FAIL for THIS step only — a corrupt defect-ledger.md row under one
  // step's prefix must not abort `--all`'s validation of every other step.
  let rows;
  try {
    rows = defectLedgerRowsFor(row);
  } catch (err) {
    return { max: 3, score: 0, detail: `defect-ledger.md malformed for prefix ${row.prefix}-D*: ${err.message}` };
  }
  if (rows.length === 0) return { max: 3, score: 0, detail: `no defect-ledger rows found for prefix ${row.prefix}-D*` };
  const bad = rows.filter((r) => !LEDGER_STATUS_VOCAB.test(r.status));
  return { max: 3, score: bad.length === 0 ? 3 : 0, detail: `${rows.length} ledger row(s), ${bad.length} without CLOSED/PIN (${bad.map((b) => b.id).join(', ')})` };
}
function scoreG7(row, report) {
  const violationsPath = path.join(REPO_ROOT, 'src/tests/steps', row.slug, 'violations.test.ts');
  const fileExists = existsSync(violationsPath);
  // R-T addendum, commit 6 — same posture as scoreG6 above: a malformed
  // notes.json now throws from notesFencesFor; caught here as an explicit
  // FAIL rather than letting it either crash the whole run OR (the OLD
  // behavior) silently read as "zero fences", which made `lockCoverage`
  // vacuously true for a step whose notes file is simply broken.
  let fences;
  try {
    fences = notesFencesFor(row);
  } catch (err) {
    return { max: 3, score: 0, detail: `notes.json malformed: ${err.message}` };
  }
  let itCount = 0;
  if (fileExists) {
    const text = readFileSync(violationsPath, 'utf8');
    itCount = (text.match(/\bit(?:\.each|\.fails)?\s*\(/g) || []).length;
  }
  // Gate K (Spec 124 §5 R-BA, operator decision 3, 2026-09-26) — G7 reads the
  // ARTIFACT, not the word `RED`: a genuine claim requires >=1 citation of
  // `docs/reports/red-evidence/<slug>/*.json` (a committed vitest JSON
  // reporter artifact with a failed assertion), never a bare prose "RED". A
  // step with no genuine artifact but a dated `{gate:'K', item:'red-evidence'}`
  // ledger row is DEFERRED, not zero — mirrors scoreG8's own posture (a
  // ledger-covered gap scores full marks; the deferral surfaces via the
  // ledger + gate V's "(N deferred)" annotation, never via a degraded
  // G-score). Spec 123 §6's "any zero in G6-G8 is a hard stop regardless of
  // total" would otherwise turn every one of the 20 currently-deferred steps
  // into an unconditional, un-deferrable hard stop — exactly the blanket
  // block the dated ledger rows exist to avoid.
  const redEvidence = checkRedEvidence({ repoRoot: REPO_ROOT, slug: row.slug, reportText: report });
  const hasGenuineRed = redEvidence.claims > 0 && redEvidence.pass;
  const ledgerDeferred = !hasGenuineRed && loadLedger(REPO_ROOT).rows.some(
    (r) => r && r.gate === 'K' && r.step === row.slug && r.item === 'red-evidence',
  );
  const hasRed = hasGenuineRed || ledgerDeferred;
  const lockCoverage = fences.length === 0 || itCount >= fences.length;
  const score = fileExists && lockCoverage && hasRed ? 3 : fileExists && hasRed ? 1 : 0;
  return {
    max: 3,
    score,
    detail: `file=${fileExists} fences=${fences.length} it-count=${itCount} red-evidence-claims=${redEvidence.claims} red-evidence-pass=${redEvidence.pass} ledger-deferred=${ledgerDeferred}`,
  };
}
function scoreG8(captureFindings) {
  const invOk = captureFindings.invocationsMissing.length === 0;
  // GOLD-PRE (Spec 122 §5.3) — the PRE side of the same completeness claim.
  // `preInvocationsMissing` already excludes GOLD_PRE_KNOWN_GAPS-pinned rows
  // (checkCaptures), so a non-empty array here is a genuinely UNPINNED gap.
  const preOk = (captureFindings.preInvocationsMissing ?? []).length === 0;
  const fpOk = captureFindings.staleFingerprints.length === 0;
  const diffOk = captureFindings.unexplainedDiffs.length === 0;
  const score = invOk && preOk && fpOk && diffOk ? 3 : 0;
  return {
    max: 3,
    score,
    detail: `missing-invocations=${captureFindings.invocationsMissing.length} missing-pre-invocations=${(captureFindings.preInvocationsMissing ?? []).length} stale-fingerprints=${captureFindings.staleFingerprints.length} unexplained-diffs=${captureFindings.unexplainedDiffs.length}${captureFindings.netNew ? ` ${NET_NEW_TAG}` : ''}`,
  };
}
function scoreG9(report) {
  const hasHeading = /§?R\.?\s*Reflection/i.test(report);
  const hasLow = /LOW-CONFIDENCE/i.test(report);
  const hasRecurring = /RECURRING\s*\/?\s*STANDARD-SHAPING|RECURRING\/STANDARD-SHAPING/i.test(report);
  return { pass: hasHeading && hasLow && hasRecurring, detail: `heading=${hasHeading} low-confidence-table=${hasLow} recurring-table=${hasRecurring}` };
}
function scoreG4d(row) {
  // R-T addendum, commit 6 — same catch-and-report posture as scoreG7.
  let fences;
  try {
    fences = notesFencesFor(row);
  } catch (err) {
    return { pass: false, detail: `notes.json malformed: ${err.message}` };
  }
  const violationsPath = path.join(REPO_ROOT, 'src/tests/steps', row.slug, 'violations.test.ts');
  let itCount = 0;
  if (existsSync(violationsPath)) {
    itCount = (readFileSync(violationsPath, 'utf8').match(/\bit(?:\.each|\.fails)?\s*\(/g) || []).length;
  }
  return { pass: fences.length <= itCount, detail: `fences=${fences.length} lock-it-count=${itCount}` };
}
function scoreGShape(shape) {
  const pass = shape.fileClean !== false && shape.computeClean !== false;
  return { pass, detail: `file-clean=${shape.fileClean} compute-clean=${shape.computeClean}` };
}

/**
 * Rule 13 hard-stop wiring (Spec 124 §2 Rule 13, WF3 "Rules 10-12 output
 * panel remediation" commit 4). Before this, the policy-coverage matrix
 * (Rules 1-13) was purely REPORTED — a genuine, unpinned `enforced-red` row
 * (a checker finding a real, unadjudicated defect) never fed `hardStop`,
 * only G6/G7/G8/G9/the fast invariants did. That is the "green because it
 * never looked" class one layer up: the matrix COULD read red forever
 * without ever blocking anything.
 *
 * A row is exempt from gating ONLY when it carries a declared pin
 * (`pinned: true`, the SAME mechanism Rule 10's `checkVerdictSingleSource`
 * already uses for its own Spec 123 §3.1 KNOWN-DEFECT — `computePolicyMatrix`
 * sets it there and nowhere else today) — a checker that is correct while
 * the code is a FILED, adjudicated, ships-red-on-purpose defect. An
 * `enforced-red` row with no pin is either a brand-new finding nobody has
 * adjudicated, or (as `link_wsib`'s Rule 4 is, live, as of this commit) a
 * defect already reported to the operator but not yet ruled on — either way,
 * pre-commit/pre-push must not go green over it silently.
 *
 * Pure and side-effect-free so `selfTest()` can exercise all three cases
 * in-memory (Spec 121 §12b.6): unpinned red -> hard stop; pinned red -> no
 * hard stop; green -> no hard stop.
 *
 * @param {Array<{rule:number|string, status:string, pinned?:boolean}>} matrix
 * @returns {{hardStop:boolean, reasons:string[]}}
 */
function computeMatrixHardStop(matrix, excludedRules = new Set()) {
  const unpinnedRed = (matrix || []).filter(
    (r) => r.status === 'enforced-red' && !r.pinned && !excludedRules.has(Number(r.rule)),
  );
  return {
    hardStop: unpinnedRed.length > 0,
    reasons: unpinnedRed.map((r) => `Rule ${r.rule} (unpinned enforced-red)`),
  };
}

/**
 * R-K amendment (Spec 124), pilot 9 commit "step-validate honours declared
 * pending.stage for hard-stop" (2026-09-04) — "stage gates the hard-stop
 * set". `converted.json.pending[].stage` is DECLARED DATA (R-K.1) naming how
 * far a SPLIT commit-7 (descriptor before compute before runner — pilot 9,
 * ENRICHER, is the first pilot to do this; every pilot through 8 landed all
 * three in one commit) has progressed. G7 (RED-evidence, needs compute to
 * exist) / G8 (golden POST captures, need the runner actually wired to
 * dispatch compute) / G9 (the pilot's own closing Reflection, written once
 * the conversion concludes) and Rules 4 (compute-rule grounding) / 11
 * (order-guarantee reachability) / 12 (crash-posture reachability) are each
 * UNDECIDABLE — not merely unmet — before their own artifact exists; scoring
 * them 0/enforced-red and hard-stopping on that is indistinguishable from a
 * genuine regression, which this table exists to stop conflating.
 *
 * A step NOT named in `pending`, or named with NO declared `stage`, or
 * `stage` one of the two ORIGINAL terminal values (`red_suite` — nothing has
 * landed, `shape_clean` — everything has) gets TODAY'S BEHAVIOUR BYTE FOR
 * BYTE: `stageExclusions(undefined)` and `stageExclusions('red_suite'|
 * 'shape_clean')` all return empty sets, so every downstream `.has(...)`
 * check is always false and every arithmetic expression this feeds is
 * identical to the pre-amendment code path.
 *
 * An unrecognised `stage` string throws — "REDs the schema" — rather than
 * silently defaulting to "no exclusion" (which would hide a typo'd stage as
 * a full hard-stop, the wrong failure direction) or "exclude everything"
 * (which would hide a typo'd stage as a free pass, the dangerous direction).
 *
 * **R-K.2 amendment (pilot 9 commit 8, 2026-09-08) — `"shape_clean_pending_recapture"`,
 * a SIXTH value, NOT a no-op.** Pilot 9's commit-8 sequence (Spec 123 §3.1 pin-then-fix,
 * one policy concern per peel) fixes B4.5/EP-D9/EP-D8 across THREE SEPARATE commits
 * (P2/P3/P4), each editing `scripts/lib/compute/enrich-parcels.js` — but the golden POST
 * captures are recaptured ONCE, in a LATER commit (P6), after all three land: recapturing
 * after every peel would cost ~40 real minutes apiece to explain a diff only the FINAL
 * post-P4 state needs to account for. This is the first value that is genuinely a
 * TERMINAL-shaped stage (the file IS shape-clean — `conformanceFindings()` is `[]`, same
 * promise `"shape_clean"` makes) that STILL excludes a gate: G8 alone (golden fingerprint
 * currency), because that is the ONE thing the batched-recapture design deliberately defers.
 * Unlike `descriptor_only`/`compute_ported`/`runner_wired` (which exclude gates that are
 * UNDECIDABLE because their artifact does not exist yet), G8 here is fully decidable and
 * genuinely red — the exclusion is a DECLARED, BOUNDED deferral, not an artifact gap.
 */
const PENDING_STAGE_VOCAB = ['red_suite', 'descriptor_only', 'compute_ported', 'runner_wired', 'shape_clean', 'shape_clean_pending_recapture'];
const STAGE_HARDSTOP_EXCLUSIONS = {
  // red_suite and shape_clean are deliberately ABSENT — they fall through to
  // the `{gates:[], rules:[]}` default below, not a table entry, so a NEW
  // terminal value added to PENDING_STAGE_VOCAB without a matching table row
  // is "no exclusion" (safe direction) rather than a silent KeyError.
  descriptor_only: { gates: ['G7', 'G8', 'G9'], rules: [4, 11, 12] },
  compute_ported: { gates: ['G8', 'G9'], rules: [] },
  runner_wired: { gates: ['G9'], rules: [] },
  // R-K.2 — G8 ONLY. G7/G9/Rules 4/11/12 all remain enforced: this stage's whole point is
  // that everything BUT golden-fingerprint currency is genuinely, presently true.
  shape_clean_pending_recapture: { gates: ['G8'], rules: [] },
};

/** @param {string|undefined} stage @returns {{gates: Set<string>, rules: Set<number>}} */
function stageExclusions(stage) {
  if (stage === undefined || stage === null) return { gates: new Set(), rules: new Set() };
  if (!PENDING_STAGE_VOCAB.includes(stage)) {
    throw new Error(
      `converted.json pending[].stage "${stage}" is not in the closed vocabulary (${PENDING_STAGE_VOCAB.join(' | ')}) — R-K`,
    );
  }
  const entry = STAGE_HARDSTOP_EXCLUSIONS[stage];
  return entry ? { gates: new Set(entry.gates), rules: new Set(entry.rules) } : { gates: new Set(), rules: new Set() };
}

/** Appends " — stage-gated (<stage>)" to an excluded-and-red matrix row's `note`, never mutating the input array. */
function annotateStageGatedMatrix(matrix, excludedRules, stage) {
  if (!excludedRules || excludedRules.size === 0) return matrix;
  return (matrix || []).map((r) => (
    r.status === 'enforced-red' && !r.pinned && excludedRules.has(Number(r.rule))
      ? { ...r, note: `${r.note} — stage-gated (${stage})` }
      : r
  ));
}

/**
 * The hard-stop AGGREGATION only — split out of computeScorecard so the R-K
 * stage-gating behaviour is self-testable on synthetic `g`/`g9`/`matrixHardStop`
 * fixtures, with no need to fabricate a realistic report/descriptor/capture-
 * findings just to drive G6-G9 to particular values (Spec 121 §12b.6, the
 * SAME "test the pure computation in-memory" posture computeMatrixHardStop's
 * own self-test already uses). G6 is never excludable — no `pending.stage`
 * value speaks to whether the DEFECT LEDGER is well-formed, only to whether
 * compute/runner/golden artifacts exist yet.
 *
 * @param {Record<string,{score:number,max:number,detail:string}>} g - G0-G8
 * @param {{pass:boolean,detail:string}} g9
 * @param {boolean} invariantsFail
 * @param {{hardStop:boolean,reasons:string[]}} matrixHardStop - already computed with excl.rules applied
 * @param {{gates:Set<string>,rules:Set<number>}} excl
 * @param {string|undefined} stage
 */
function aggregateHardStop(g, g9, invariantsFail, matrixHardStop, excl, stage) {
  const g7Excluded = excl.gates.has('G7');
  const g8Excluded = excl.gates.has('G8');
  const g9Excluded = excl.gates.has('G9');
  const g7 = g7Excluded && g.G7.score === 0 ? { ...g.G7, detail: `${g.G7.detail} — stage-gated (${stage})` } : g.G7;
  const g8 = g8Excluded && g.G8.score === 0 ? { ...g.G8, detail: `${g.G8.detail} — stage-gated (${stage})` } : g.G8;
  const g9a = g9Excluded && !g9.pass ? { ...g9, detail: `${g9.detail} — stage-gated (${stage})` } : g9;
  const hardStopReasons = [
    ...(g.G6.score === 0 ? ['G6'] : []),
    ...(g.G7.score === 0 && !g7Excluded ? ['G7'] : []),
    ...(g.G8.score === 0 && !g8Excluded ? ['G8'] : []),
    ...(!g9.pass && !g9Excluded ? ['G9'] : []),
    ...(invariantsFail ? ['fast invariant'] : []),
    ...matrixHardStop.reasons,
  ];
  const hardStop =
    g.G6.score === 0
    || (g.G7.score === 0 && !g7Excluded)
    || (g.G8.score === 0 && !g8Excluded)
    || (!g9.pass && !g9Excluded)
    || invariantsFail
    || matrixHardStop.hardStop;
  return { g: { ...g, G7: g7, G8: g8 }, g9: g9a, hardStop, hardStopReasons };
}

// Pure — the ONE definition of registry-scoped hard-stop scoping (WF3 fix,
// 2026-09-11). A `(registry)` fast-invariant result whose `blockedSlugs` is an
// Array is scoped to exactly the slug(s) it names (e.g. id 9 CHECKCUTOVERPREREQS'
// `gate.blocks`, id 22 GOLD-PRE-FRESH's at-risk PRE captures) — ANY registry
// result carrying that shape, not a hard-coded id list. A registry result with
// no `blockedSlugs` at all is genuine fleet-wide integrity (e.g. ids 4/5) and
// blocks every slug. Before this fix, computeScorecard's per-row derivation
// (line ~1653) special-cased `id === 9 || id === 22` while the fleet-wide
// hard-stop derivation below (`registryHardStopFails`) special-cased ONLY
// `id === 9` — so an id-22 registry failure hard-stopped every unrelated
// `--staged`/`--step=X` run even when its `blockedSlugs` named none of them.
// Caller is expected to have already checked `!result.pass`.
/**
 * Gates from ① (conversion-simplification item 1, panel fold): a pending step evaluated
 * as-converted must not hard-stop on a registry gate that judges an artifact its DECLARED
 * stage says does not exist yet. The SAME stage exclusions R-K already applies to G7/G8:
 * a stage excluding G8 (no current POST goldens) excludes the golden-derived registry gates
 * #30 (C), #31 (D), #38-#40 (G); a stage excluding G7 (no red proof yet) excludes #41 (K).
 * shape_clean and converted steps exclude nothing.
 * @param {number} id @param {string|undefined} stage
 */
const CAPTURE_DERIVED_REGISTRY_IDS = Object.freeze({ G8: [30, 31, 38, 39, 40], G7: [41] });
/**
 * W4A-R6 (wave 4, operator y 2026-10-18; follows R-K/R-DT, no new rule): THE one predicate for "this pending step is
 * awaiting its captures" — its declared stage excludes G8, so every capture-derived gate (G8, #30/#31/#38-#40) is
 * undecidable-not-unmet. Keyed on the DECLARED stage only, never on whether a golden directory exists (an inferred
 * second signal, Rule 1). Shaped as `(slug) => boolean` via stageBySlug so gate F's checkScoreFloor isStageGated can
 * take it as-is; wired into gate F T6 by the W4A-R6 amendment (Spec 124 R-EF, operator y 2026-10-19). Pure.
 * @param {string|undefined} stage @returns {boolean}
 */
export function stageAwaitsCaptures(stage) {
  return stageExclusions(stage).gates.has('G8');
}
export function stageExcludesRegistry(id, stage) {
  const excl = stageExclusions(stage);
  return Object.entries(CAPTURE_DERIVED_REGISTRY_IDS).some(([gate, ids]) => excl.gates.has(gate) && ids.includes(id));
}

/**
 * R-DT (Spec 124, output panel round 2 N1, McDonald's Airtight V3) — the gates a declared pending
 * stage EXCLUDED from the hard stop that are nonetheless ACTUALLY red on this run. Excluded is not
 * enough (a `shape_clean_pending_recapture` step whose G8 is 3/3 hides nothing); excluded AND not
 * passing is: G7/G8 below their max, G9 failing, an excluded Rule row unpinned enforced-red, or a
 * capture-derived registry gate (#30/#31/#38-#40/#41) failing for this slug. Non-empty ⇒ the step
 * is not the whole V3 package, so `standardFor` reads V2. Pure; converted steps return [].
 * @param {{g: Record<string,{score:number,max:number}>, g9: {pass:boolean}, matrix?: Array<object>,
 *   excl: {gates:Set<string>, rules:Set<number>}, registryFails?: number[], stage?: string}} input
 * @returns {string[]}
 */
export function stageGatedReds({ g, g9, matrix = [], excl, registryFails = [], stage }) {
  const out = [];
  for (const gate of ['G7', 'G8']) {
    if (excl.gates.has(gate) && g[gate] && g[gate].score < g[gate].max) out.push(gate);
  }
  if (excl.gates.has('G9') && g9 && !g9.pass) out.push('G9');
  for (const r of matrix || []) {
    if (r.status === 'enforced-red' && !r.pinned && excl.rules.has(Number(r.rule))) out.push(`Rule ${r.rule}`);
  }
  for (const id of registryFails) {
    if (stageExcludesRegistry(id, stage)) out.push(`#${id}`);
  }
  return [...new Set(out)];
}

/**
 * The call-site decision for `standardFor` / `standardLabel` (R-DT, amended by R-EY 2026-10-20): every
 * one of the eight V3 conditions the scorecard, #44 and the programme answer, as a failure-detail array
 * (`[]` = the condition holds). Pure, so the printed `standard=` label is locked at the call site.
 *   hardStop   — the scorecard's hard stop OR a #44 hard stop / compute-attributed FAIL (kept, fail closed);
 *   crossStep  — (3) #44 answered PASS with nothing attributed; a null witness is "not evaluated";
 *   registry   — (4) `sc.invariantFails`, the failing invariants that block this step;
 *   stageGated — (5) `sc.stageGated`;
 *   gates      — (6) every G0–G8 below its max, plus any scorecard hard-stop reason other than the
 *                fast-invariant one (that is (4)) and the G-gate ones already listed (G9, Rule rows, F);
 *   fiveWord   — (7) every word not PASS, or PASS with deferred items;
 *   programme  — (8) every unmet cutover_prereq item naming the slug — `checkCutoverPrereqs`, the ③
 *                cutover's own predicate (`applies_when` honoured over `extra.descriptor`);
 *   exceptions — (9) `extra.exceptions` as given (gates/v3-label.mjs `exceptionsSignal`); absent ⇒ not evaluated.
 * @param {{hardStop:boolean, hardStopReasons?: string[], stageGated?: string[], g?: Record<string,{score:number,max:number}>,
 *   invariantFails?: string[]}} sc
 * @param {{answer?: string, hardStop?:boolean, attributed?: string[]}|null} witness44
 * @param {{slug?: string, fiveWord?: Record<string,{status:string, deferred:number}>|null, programmeItems?: Array<object>,
 *   descriptor?: object, exceptions?: string[]}} [extra]
 */
export function standardSignals(sc, witness44, extra = {}) {
  const slug = extra.slug;
  const crossStep = [];
  if (!witness44) crossStep.push('#44 not evaluated');
  else {
    if (witness44.answer !== 'PASS') crossStep.push(`#44 ${String(witness44.answer || 'no answer').split(':')[0]}`);
    const attributed = witness44.attributed || [];
    if (attributed.length > 0) crossStep.push(`#44 attributed ${attributed.length}`);
  }
  let gates;
  if (sc.g && typeof sc.g === 'object') {
    gates = Object.keys(sc.g).filter((k) => /^G[0-8]$/.test(k)).sort()
      .filter((k) => sc.g[k].score < sc.g[k].max).map((k) => `${k} ${sc.g[k].score}/${sc.g[k].max}`);
    for (const r of sc.hardStopReasons || []) {
      if (r === 'fast invariant' || /^G[0-8]$/.test(r)) continue;
      gates.push(r.startsWith('F(score-floor)') ? 'F(score-floor)' : r.replace(/ \(unpinned enforced-red\)$/, ''));
    }
  }
  let fiveWord;
  if (extra.fiveWord && typeof extra.fiveWord === 'object') {
    fiveWord = [];
    for (const [word, v] of Object.entries(extra.fiveWord)) {
      if (v.status !== 'PASS') fiveWord.push(`${word} ${v.status}`);
      else if (v.deferred > 0) fiveWord.push(`${word} ${v.deferred} deferred`);
    }
  }
  const programme = Array.isArray(extra.programmeItems) && typeof slug === 'string'
    ? checkCutoverPrereqs([slug], extra.programmeItems, extra.descriptor ? { [slug]: extra.descriptor } : {}).map((v) => v.id)
    : undefined;
  return {
    hardStop: Boolean(sc.hardStop || (witness44 && (witness44.hardStop || (witness44.attributed || []).length > 0))),
    stageGated: Array.isArray(sc.stageGated) ? [...sc.stageGated] : false,
    crossStep,
    registry: Array.isArray(sc.invariantFails) ? [...sc.invariantFails] : undefined,
    gates,
    fiveWord,
    programme,
    exceptions: Array.isArray(extra.exceptions) ? [...extra.exceptions] : undefined,
  };
}

function registryFailureBlocks(result, slug) {
  if (Array.isArray(result.blockedSlugs)) return result.blockedSlugs.includes(slug);
  return true;
}

function computeScorecard(row, report, descriptorInfo, shape, captureFindings, invariantResults, churnFindings, matrix) {
  const g = {
    G0: scoreG0(report),
    G1: scoreG1(report),
    G2: scoreG2(row, report, churnFindings),
    G3: scoreG3(report),
    G4: scoreG4(report),
    G5: scoreG5(report),
    G6: scoreG6(row),
    G7: scoreG7(row, report),
    G8: scoreG8(captureFindings),
  };
  const total = Object.values(g).reduce((s, x) => s + x.score, 0);
  const maxTotal = Object.values(g).reduce((s, x) => s + x.max, 0);
  const g9raw = scoreG9(report);
  const g4d = scoreG4d(row);
  const gshape = scoreGShape(shape);
  // EP-D13-adjacent fix (pilot 9 commit 8 P9, 2026-09-08; generalised WF3 fix,
  // 2026-09-11) — a `(registry)` invariant carrying an Array `blockedSlugs`
  // (id 9 CHECKCUTOVERPREREQS' `gate.blocks`, id 22 GOLD-PRE-FRESH's at-risk PRE
  // captures, or any future registry check shaped the same way) scopes its
  // hard-stop to the slug(s) it ACTUALLY names, not to every OTHER converted
  // step's own unrelated `--step=X` run. A registry invariant with no
  // `blockedSlugs` (4, 5 — genuine fleet-wide integrity checks with no single
  // implicated slug) keeps its existing "any registry fail matters to everyone"
  // semantics. See `registryFailureBlocks` — the one shared definition, also
  // used by main()'s fleet-wide `registryHardStopFails`.
  // R-EY (4): the failing invariants that block this step, by id — the one list both the hard stop and
  // the V3 label's registry condition read.
  const invariantFails = invariantResults.filter((r) => {
    if (!r.pass && r.slug === row.slug) return true;
    if (!r.pass && r.slug === '(registry)') return registryFailureBlocks(r, row.slug) && !stageExcludesRegistry(r.id, row.pendingStage);
    return false;
  }).map((r) => `#${r.id}`);
  const invariantsFail = invariantFails.length > 0;
  // R-K amendment: `row.pendingStage` is undefined for every converted step
  // and for a pending step with no declared stage — `stageExclusions`
  // returns empty sets for both, so `aggregateHardStop` below is byte-for-
  // byte the pre-amendment scoring for every step not naming a partial stage.
  const excl = stageExclusions(row.pendingStage);
  const matrixHardStop = computeMatrixHardStop(matrix, excl.rules);
  const agg = aggregateHardStop(g, g9raw, invariantsFail, matrixHardStop, excl, row.pendingStage);
  const annotatedMatrix = annotateStageGatedMatrix(matrix, excl.rules, row.pendingStage);
  const stageGated = stageGatedReds({
    g,
    g9: g9raw,
    matrix,
    excl,
    registryFails: invariantResults.filter((r) => !r.pass && r.slug === '(registry)' && registryFailureBlocks(r, row.slug)).map((r) => r.id),
    stage: row.pendingStage,
  });
  // Gate F1 (Spec 124 §5 R-BA, Spec 123 §6, WF2 "standardized gates",
  // 2026-09-26) — a scorecard below SCORE_FLOOR (14/17) is a HARD STOP unless
  // a `{gate:'F', step, item:'score'}` ledger row allows it; a row for a step
  // now AT/ABOVE the floor is an ORPHAN and hard-stops too (R-X closing-row
  // posture — the remediation commit must delete its own row). A stage-gated
  // step (`row.pendingStage` declared) is EXCLUDED — same posture as
  // `stageExclusions`: the artifact being scored does not exist yet, so its
  // low score is undecidable-not-unmet, not a floor violation.
  if (row.pendingStage === undefined || row.pendingStage === null) {
    const floor = floorDecision({ slug: row.slug, total, maxTotal }, loadLedger(REPO_ROOT).rows);
    if (floor.hardStop) {
      agg.hardStop = true;
      agg.hardStopReasons = [...agg.hardStopReasons, `F(score-floor): ${floor.reason}`];
    } else if (floor.orphan) {
      agg.hardStop = true;
      agg.hardStopReasons = [...agg.hardStopReasons, `F(score-floor): orphan ledger row — ${row.slug} now scores ${total}/${maxTotal}, at/above the floor; delete the row in the remediation commit`];
    }
  }
  return {
    g: agg.g,
    total,
    maxTotal,
    g9: agg.g9,
    g4d,
    gshape,
    hardStop: agg.hardStop,
    hardStopReasons: agg.hardStopReasons,
    stageGated,
    invariantFails,
    descriptorOk: descriptorInfo.ok,
    matrix: annotatedMatrix,
  };
}

// ---------------------------------------------------------------------------
// Rule 10 (Spec 124 §2, WF2 "Rules 10/11/12 mechanical checkers", C1, Fold A
// item 1, binding) — checkVerdictSingleSource: the audit_table verdict is
// derived from rows in exactly ONE place, scripts/lib/step/verdict.js's
// deriveVerdict. Two mechanically-decidable halves:
//   (a) checkNoSecondDerivation — no OTHER file in the closed library corpus
//       hand-rolls a duplicate PASS/WARN/FAIL cascade, unless it is EITHER
//       routed through deriveVerdict OR declared + cited in
//       SANCTIONED_VERDICT_SITES below (Rule 1 "nothing hidden" — the
//       exemption is a schema-visible row, not a code comment a scan would
//       never read).
//   (b) checkSelfSkipNeverPass — a SELF_SKIPPED terminal's audit rows must
//       fold to a verdict OTHER than PASS, AND that verdict must be
//       genuinely row-derived (>= 1 declared non-INFO row, verdict ===
//       deriveVerdict(rows) — not a hardcoded sentinel). CLOSED 2026-09-09
//       (Spec 124 §2 Rule 10 rung b): `skipRecordsMeta`'s 'status' row now
//       declares severity WARN (threshold 'ran'), so this folds to
//       verdict=WARN through the unchanged deriveVerdict/SEVERITY_RANK
//       lattice. review_followups.md's HIGH entry at "A lock-skipped
//       converted step verdicts as PASS" (filed 2026-09-03) is RESOLVED,
//       and programme-items.json's VRD-SKIP item moved to BUILT.
// ---------------------------------------------------------------------------

// The CLOSED corpus (Fold A item 1, binding): every scripts/lib/step/*.js
// file plus scripts/lib/pipeline.js and scripts/lib/source-version.js — the
// library files that see a full `rows` array and could therefore hand-roll a
// second cascade. scripts/lib/step/verdict.js itself is EXCLUDED: it is the
// canonical site, not "outside" it. Unconverted step scripts' own hand-rolled
// cascades (row 4 of the grounding table — enrich-parcels.js,
// enrich-permits.js, etc.) are OUT OF SCOPE by design (Operating Boundaries).
const VERDICT_LIBRARY_CORPUS = [
  'scripts/lib/step/index.js',
  'scripts/lib/step/acquire.js',
  'scripts/lib/step/config.js',
  'scripts/lib/step/ledger.js',
  'scripts/lib/step/plausibility.js',
  'scripts/lib/step/seam.js',
  'scripts/lib/step/staleness.js',
  'scripts/lib/step/validate.js',
  'scripts/lib/step/write.js',
  'scripts/lib/pipeline.js',
  'scripts/lib/source-version.js',
];

// BUILDO_VERDICT_CORPUS_EXTRA is a TEST-ONLY, ADDITIVE override (same
// convention as BUILDO_PROGRAMME_ITEMS_PATH/BUILDO_CHURN_TABLE_PATH/
// BUILDO_COMPUTE_DIR — a repo-relative path resolved once at module load) so
// `checkNoSecondDerivation`'s own real-CLI conformance lock (Spec 124 §2 Rule
// 10, WF3 "Rules 10-12 output panel remediation", commit 3) can fixture an
// UNSANCTIONED second verdict-derivation site into the SCANNED corpus without
// ever editing a live corpus file. ADDITIVE, not a replacement: the real 11
// files are always scanned too, so this cannot be used to silently narrow
// what production reads as clean.
const VERDICT_CORPUS_EXTRA = process.env.BUILDO_VERDICT_CORPUS_EXTRA
  ? [process.env.BUILDO_VERDICT_CORPUS_EXTRA]
  : [];

/**
 * Declared, cited exceptions — the SINGLE sanctioned re-derivation per site.
 * Matched by EXACT (whitespace-normalized) text: an edit to the sanctioned
 * line un-sanctions it until a human re-reviews and updates the snippet —
 * the sanction is tied to the actual code, not to a filename.
 */
const SANCTIONED_VERDICT_SITES = [
  {
    file: 'scripts/lib/pipeline.js',
    anchor: 'emitSummary — escalate-only verdict recompute (pipeline.js:461-469)',
    reason:
      'Deliberately asymmetric from deriveVerdict, per Spec 48 §3.5/§3.6: raises the ' +
      'verdict when an auto-injected sys_*/err_*/dq_*/cov_* health-metric row is more ' +
      'severe than the caller-supplied verdict, but NEVER downgrades an already-set ' +
      'verdict, and preserves SKIP/UNKNOWN verbatim. deriveVerdict has no escalate-only ' +
      'mode and no SKIP/UNKNOWN concept, so this is not behaviour-identical and cannot ' +
      'be routed through it — it is the one sanctioned second site in the corpus.',
    snippets: [
      "rows.some((r) => r.status === 'FAIL') ? 'FAIL' : rows.some((r) => r.status === 'WARN') ? 'WARN'",
      '.verdict = rowDerived',
    ],
  },
];

// The hand-rolled duplicate-of-deriveVerdict cascade shape, regardless of what
// it is assigned to (Fold A: "the checker REDs on any other verdict assignment").
const VERDICT_CASCADE_RE = /rows\.some\(\s*\(?\s*[\w$]+\s*\)?\s*=>\s*[\w.$]+\.status\s*===\s*(['"])FAIL\1\s*\)\s*\?\s*(['"])FAIL\2[\s\S]{0,120}?rows\.some\(\s*\(?\s*[\w$]+\s*\)?\s*=>\s*[\w.$]+\.status\s*===\s*(['"])WARN\3\s*\)\s*\?\s*(['"])WARN\4/g;
// An assignment/declaration whose LHS is literally `verdict` (a bare variable
// or object key) or a `.verdict` member — the direct tell of a second
// derivation SITE, independent of the cascade shape above (e.g. `at.verdict =
// rowDerived` reads the cascade's own OUTPUT, not the cascade itself).
const VERDICT_SITE_RE = /((?:(?<![.\w])verdict\s*[:=](?!=))|(?:\.verdict\s*=))\s*([^;,\n]+)/g;

function normalizeVerdictSnippet(s) {
  return s.replace(/\s+/g, ' ').trim();
}

/** True iff `rhs` is a routed call, a plain string-literal sentinel, or a bare property-read alias — none of which are a SECOND derivation. */
function isVerdictSiteExempt(rhs) {
  const t = rhs.trim().replace(/;\s*$/, '');
  if (/deriveVerdict\s*\(/.test(t)) return true; // routed — the single source, not duplicated
  if (/^(['"]).*\1$/.test(t)) return true; // a hardcoded sentinel (e.g. 'UNKNOWN'), not row-derived
  if (/^[\w.$]+\.verdict$/.test(t)) return true; // `X.verdict` — a READ/alias, not an assignment TO verdict
  return false;
}

/**
 * Every hand-rolled verdict-derivation site in `source` — pure (no I/O), so
 * `selfTest()` can exercise it in-memory (Spec 121 §12b.6: a checker never
 * proven to fire is not evidence).
 * @returns {Array<{line:number, text:string}>}
 */
function findVerdictDerivationSites(source) {
  const hits = [];
  let m;
  VERDICT_CASCADE_RE.lastIndex = 0;
  while ((m = VERDICT_CASCADE_RE.exec(source))) {
    hits.push({ line: source.slice(0, m.index).split('\n').length, text: normalizeVerdictSnippet(m[0]) });
  }
  VERDICT_SITE_RE.lastIndex = 0;
  while ((m = VERDICT_SITE_RE.exec(source))) {
    if (isVerdictSiteExempt(m[2])) continue;
    hits.push({ line: source.slice(0, m.index).split('\n').length, text: normalizeVerdictSnippet(m[0]) });
  }
  return hits;
}

/** (a) — no unlisted second derivation across the closed library corpus. */
function checkNoSecondDerivation() {
  const corpus = [...VERDICT_LIBRARY_CORPUS, ...VERDICT_CORPUS_EXTRA];
  const sanctionedByFile = new Map(SANCTIONED_VERDICT_SITES.map((s) => [s.file, s]));
  const unsanctioned = [];
  const sanctionedHits = [];
  for (const relFile of corpus) {
    const abs = path.join(REPO_ROOT, relFile);
    if (!existsSync(abs)) continue;
    const source = readFileSync(abs, 'utf8');
    for (const hit of findVerdictDerivationSites(source)) {
      const sanction = sanctionedByFile.get(relFile);
      const isSanctioned = !!sanction && sanction.snippets.some((s) => normalizeVerdictSnippet(s) === hit.text);
      if (isSanctioned) sanctionedHits.push({ file: relFile, ...hit });
      else unsanctioned.push({ file: relFile, ...hit });
    }
  }
  return {
    pass: unsanctioned.length === 0,
    detail: unsanctioned.length === 0
      ? `${corpus.length} corpus file(s) scanned, 0 unsanctioned second derivations, ${sanctionedHits.length} sanctioned hit(s) matched SANCTIONED_VERDICT_SITES`
      : `unsanctioned second derivation(s): ${unsanctioned.map((u) => `${u.file}:${u.line}`).join(', ')}`,
    unsanctioned,
    sanctionedHits,
  };
}

/**
 * (b) — a SELF_SKIPPED terminal's audit rows must not fold to PASS, AND the
 * verdict must genuinely be ROW-DERIVED (not a hardcoded non-PASS sentinel
 * that would satisfy a naive `!== 'PASS'` check without going through
 * `deriveVerdict`). VRD-SKIP (Spec 124 §2 Rule 10 rung b, closed 2026-09-09):
 * `skipRecordsMeta`'s 'status' row carries declared severity WARN with
 * threshold 'ran'; the verdict reads WARN off the rows through the unchanged
 * `deriveVerdict`.
 */
function checkSelfSkipNeverPass() {
  const stepIndex = require(path.join(REPO_ROOT, 'scripts/lib/step/index.js'));
  const verdictLib = require(path.join(REPO_ROOT, 'scripts/lib/step/verdict.js'));
  const meta = stepIndex.skipRecordsMeta({ identity: { display_name: '__rule10_self_test__' } }, 'advisory_lock_held_elsewhere');
  const verdict = meta.audit_table.verdict;
  const rows = meta.audit_table.rows;
  const nonInfoRows = rows.filter((r) => r.status !== 'INFO');
  const isRowDerived = verdict === verdictLib.deriveVerdict(rows);
  const notPass = verdict !== 'PASS';
  // A future hardcoded `verdict:'WARN'` literal (bypassing deriveVerdict)
  // would pass `notPass` but fail `nonInfoRows.length >= 1` combined with
  // `isRowDerived` only if the rows themselves stayed all-INFO — this is why
  // BOTH the row severity AND the re-derivation are asserted, not just the
  // terminal value.
  const pass = notPass && isRowDerived && nonInfoRows.length >= 1;
  return {
    pass,
    detail: !notPass
      ? `KNOWN-DEFECT (Spec 123 §3.1 pin, CLOSED 2026-09-09 — VRD-SKIP): skipRecordsMeta's all-INFO audit table folds to verdict=PASS — ` +
        `SEVERITY_RANK has no SKIP rank (scripts/lib/step/verdict.js:22). Was pinned against ` +
        `review_followups.md "A lock-skipped converted step verdicts as PASS" (HIGH, 2026-09-03) and ` +
        `scripts/steps/_schema/programme-items.json "VRD-SKIP" (now BUILT).`
      : !isRowDerived
        ? `SELF_SKIPPED audit_table.verdict=${verdict} does not equal deriveVerdict(rows) — a hardcoded terminal value, not row-derived (Spec 124 §2 Rule 10(a) invariant applies to the skip path too)`
        : nonInfoRows.length < 1
          ? `SELF_SKIPPED audit_table.verdict=${verdict} != PASS but no row declares a non-INFO severity — the non-PASS value is not actually backed by a declared check`
          : `SELF_SKIPPED audit table folds to verdict=${verdict} (!= PASS), row-derived off ${nonInfoRows.length} non-INFO row(s) — VRD-SKIP closed`,
  };
}

/** Both halves, folded into the ONE matrix-row status + detail for Rule 10. */
function checkVerdictSingleSource() {
  const singleSource = checkNoSecondDerivation();
  const skipNeverPass = checkSelfSkipNeverPass();
  // A genuinely UNSANCTIONED second derivation is a real, unpinned bug — that
  // reds regardless of (b)'s outcome. (b) itself is now enforced-green
  // (VRD-SKIP closed 2026-09-09, Spec 124 §2 Rule 10 rung b) — the
  // Spec 123 §3.1 pin this comment used to describe no longer applies; a
  // future regression in either half still reds this row, unpinned.
  const status = !singleSource.pass ? 'enforced-red' : (skipNeverPass.pass ? 'enforced-green' : 'enforced-red');
  const detail = !singleSource.pass
    ? `(a) FAILED — ${singleSource.detail}`
    : `(a) OK — ${singleSource.detail} · (b) ${skipNeverPass.pass ? 'OK' : 'REGRESSION'} — ${skipNeverPass.detail}`;
  return { status, detail, singleSource, skipNeverPass };
}

// ---------------------------------------------------------------------------
// Rule 11 (Spec 124 §2, WF2 "Rules 10/11/12 mechanical checkers", C2) —
// checkOrderGuaranteesCited: the DECLARED half only (GAP G-3's completeness
// half stays open — nothing proves the declaration is COMPLETE w.r.t. the
// spec's prose, and a future generic phase-order change is not re-audited
// automatically). Regex-scanning a spec's free-form "before X" prose is
// explicitly REJECTED (simultaneously false-positive on every incidental
// "before" and false-negative on any other phrasing) — the checker instead
// verifies the DECLARED `checks[].order_guarantee` field the schema now
// requires on every `when:"pre_write"` check:
//   (a) every pre_write check carries order_guarantee — schema-enforced
//       (allOf if/then, step.schema.json), re-verified here defensively
//       since a caller may hand this function a descriptor that bypassed
//       AJV (e.g. a fixture).
//   (b) order_guarantee.spec_ref resolves to a real file under docs/specs/.
//   (c) order_guarantee.anchor is found LITERALLY in that file — an anchor
//       that rots (the cited prose moved or changed) is RED, never silently
//       stale.
//   (d) spec_ref agrees with the descriptor's own identity.spec — a
//       pre_write check's ordering guarantee must trace to THIS STEP's own
//       governing spec, never an unrelated one. Ask 6 amendment (pilot 9
//       commit 1): an anchor may be spec-qualified "<specnum>:<anchor text>"
//       to name a DIFFERENT governing spec for THIS check only (identity.spec
//       stays single-valued) — rule (d) then compares spec_ref against the
//       qualifier's own resolved file instead. An unqualified anchor is the
//       unchanged pre-existing behavior.
// ---------------------------------------------------------------------------

/** The docs/specs/**\/<n>_*.md file for a bare spec number string (e.g. "59"), or null if none/ambiguous. Two levels deep only — matches the real tree (docs/specs/*.md, docs/specs/<subdir>/*.md). */
function resolveSpecFileForNumber(specNumber) {
  if (!specNumber || !/^\d+$/.test(String(specNumber))) return null;
  const specsRoot = path.join(REPO_ROOT, 'docs/specs');
  const re = new RegExp(`^${specNumber}_.*\\.md$`);
  const hits = [];
  const scan = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        for (const f of readdirSync(path.join(dir, entry.name))) {
          if (re.test(f)) hits.push(path.join(dir, entry.name, f));
        }
      } else if (re.test(entry.name)) {
        hits.push(path.join(dir, entry.name));
      }
    }
  };
  scan(specsRoot);
  return hits.length === 1 ? hits[0] : null;
}

/** M6 widening (2026-09-10, WF2 "Specs 122/123/124 grounding" panel finding): the
 * `^N_` regex above can never match an `Na_` appendix sibling (e.g. `122a_...`) —
 * so an order_guarantee anchor whose text MOVED from a base spec into its own
 * appendix (Spec 122 -> 122a) reads as a rotted citation even though the text still
 * exists, just one file over. Separate function, not a change to the regex above —
 * resolveSpecFileForNumber's own callers (the spec_ref-agreement rule) intentionally
 * keep resolving to the PRIMARY file only. SEAM: the parallel roadmap WF also edits
 * this file (fast invariants + GOLD-PRE, different regions) — this hunk touches only
 * this function and its one call site below. */
function resolveAppendixFileForNumber(specNumber) {
  if (!specNumber || !/^\d+$/.test(String(specNumber))) return null;
  const specsRoot = path.join(REPO_ROOT, 'docs/specs');
  const re = new RegExp(`^${specNumber}a_.*\\.md$`);
  const hits = [];
  const scan = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        for (const f of readdirSync(path.join(dir, entry.name))) {
          if (re.test(f)) hits.push(path.join(dir, entry.name, f));
        }
      } else if (re.test(entry.name)) {
        hits.push(path.join(dir, entry.name));
      }
    }
  };
  scan(specsRoot);
  return hits.length === 1 ? hits[0] : null;
}

/**
 * Pure over an already-parsed descriptor, so `selfTest()` can exercise it
 * in-memory. `specTextByFile` is an OPTIONAL override map (relFile -> text)
 * used only by the self-test to avoid disk I/O for synthetic fixtures —
 * production calls it with no override and real files are read.
 */
function checkOrderGuaranteesCited(descriptor, specTextByFile = null) {
  if (!descriptor) return { pass: true, detail: 'no descriptor', violations: [] };
  const checks = Array.isArray(descriptor.checks) ? descriptor.checks : [];
  const preWrite = checks.filter((c) => c && c.when === 'pre_write');
  if (preWrite.length === 0) {
    return { pass: true, detail: 'no when:"pre_write" checks — vacuously nothing to cite', violations: [] };
  }
  const identitySpec = descriptor.identity && descriptor.identity.spec;
  const specFile = specTextByFile ? null : resolveSpecFileForNumber(identitySpec);
  const violations = [];
  for (const c of preWrite) {
    const og = c.order_guarantee;
    if (!og || typeof og !== 'object' || !og.spec_ref || !og.anchor) {
      violations.push(`${c.id}: no order_guarantee {guarantee, spec_ref, anchor} declared`);
      continue;
    }
    // Ask 6 amendment (Spec 124 §2 Rule 11, pilot 9 commit 1) — an anchor MAY be
    // spec-qualified as "<specnum>:<anchor text>" to declare that THIS pre_write
    // check's order_guarantee governs under a DIFFERENT spec than the descriptor's
    // own identity.spec. Rule (d) below (spec_ref must agree with the governing
    // spec) then compares spec_ref against the QUALIFIER's resolved file instead
    // of identity.spec's — the step-wide identity.spec stays single-valued
    // (unchanged), but one specific pre_write check can cite a spec the step's
    // outputs genuinely span (e.g. enrich_parcels: identity.spec "65", pass 5's
    // own order_guarantee governed by Spec 78 §P3A.1). An UNQUALIFIED anchor is
    // byte-for-byte the pre-existing behavior — nothing changes for any other
    // pilot's descriptor.
    const qualified = /^(\d+):([\s\S]+)$/.exec(og.anchor);
    const qualifiedSpecNumber = qualified ? qualified[1] : null;
    const anchorText = qualified ? qualified[2] : og.anchor;

    let text;
    if (specTextByFile) {
      text = Object.prototype.hasOwnProperty.call(specTextByFile, og.spec_ref) ? specTextByFile[og.spec_ref] : null;
      if (text === null) {
        violations.push(`${c.id}: spec_ref "${og.spec_ref}" does not resolve`);
        continue;
      }
    } else {
      const abs = path.join(REPO_ROOT, og.spec_ref);
      if (!og.spec_ref.startsWith('docs/specs/') || !existsSync(abs)) {
        violations.push(`${c.id}: spec_ref "${og.spec_ref}" does not resolve to a real file under docs/specs/`);
        continue;
      }
      text = readFileSync(abs, 'utf8');
    }
    if (!text.includes(anchorText)) {
      // M6 widening (2026-09-10): the anchor text may have MOVED from a base spec
      // into its own `<N>a_` appendix (Spec 122 -> 122a) — try that sibling before
      // declaring a rotted citation. Real-file mode resolves it by number
      // (qualifier, else identity.spec); self-test mode reads a declared
      // `appendix:<N>` key from specTextByFile so this is proven both directions
      // with no disk I/O.
      const numberForAppendix = qualifiedSpecNumber || (identitySpec && /^\d+$/.test(String(identitySpec)) ? identitySpec : null);
      let appendixText = null;
      if (specTextByFile) {
        const appendixKey = `appendix:${numberForAppendix}`;
        appendixText = Object.prototype.hasOwnProperty.call(specTextByFile, appendixKey) ? specTextByFile[appendixKey] : null;
      } else if (numberForAppendix) {
        const appendixFile = resolveAppendixFileForNumber(numberForAppendix);
        if (appendixFile && existsSync(appendixFile)) appendixText = readFileSync(appendixFile, 'utf8');
      }
      if (!appendixText || !appendixText.includes(anchorText)) {
        violations.push(`${c.id}: anchor not found literally in ${og.spec_ref} — rotted citation`);
        continue;
      }
    }
    if (!specTextByFile) {
      if (qualifiedSpecNumber) {
        const qualifiedFile = resolveSpecFileForNumber(qualifiedSpecNumber);
        if (!qualifiedFile) {
          violations.push(`${c.id}: anchor qualifier "${qualifiedSpecNumber}:" does not resolve to exactly one docs/specs/**/<n>_*.md file`);
        } else if (path.resolve(REPO_ROOT, og.spec_ref) !== path.resolve(qualifiedFile)) {
          violations.push(`${c.id}: spec_ref "${og.spec_ref}" does not agree with its own anchor qualifier "${qualifiedSpecNumber}:" (-> ${path.relative(REPO_ROOT, qualifiedFile)})`);
        }
      } else if (identitySpec) {
        if (!specFile) {
          violations.push(`${c.id}: identity.spec "${identitySpec}" does not resolve to exactly one docs/specs/**/<n>_*.md file, so spec_ref agreement cannot be checked`);
        } else if (path.resolve(REPO_ROOT, og.spec_ref) !== path.resolve(specFile)) {
          violations.push(`${c.id}: spec_ref "${og.spec_ref}" does not agree with identity.spec "${identitySpec}" (-> ${path.relative(REPO_ROOT, specFile)}) — qualify the anchor "<specnum>:<text>" if this check genuinely governs under a different spec`);
        }
      }
    }
  }
  return {
    pass: violations.length === 0,
    detail: `${preWrite.length} when:"pre_write" check(s), ${violations.length} order_guarantee violation(s)`,
    violations,
  };
}

// ---------------------------------------------------------------------------
// Rule 12 (Spec 124 §2, WF2 "Rules 10/11/12 mechanical checkers", C3) —
// checkInterruptedPostureTruthful: static, runner-derived crash-recovery
// posture. Two parts, over ONE converted descriptor:
//   (a) DECLARATION — a destructive retraction target (a write with
//       `retract:"all"` or `retract_when:"full_only"`) must declare
//       `recovery.interrupted === "force_full_on_next_run"`. Mirrors the
//       existing R-B lock (step-conformance.infra.test.ts) so Rule 12's OWN
//       matrix row is not silently PROSE-ONLY from step:validate's vantage.
//   (b) REACHABILITY — when `recovery.interrupted` IS declared
//       "force_full_on_next_run", the descriptor's `execution.shape`'s own
//       runner (scripts/lib/step/index.js) must actually REACH
//       `detectInterruptedRetraction` on every path — DERIVED, never hand-
//       listed, from a source scan: a runner that calls
//       `staleness.ledgerGatedSkip` must fold `interruptedRetraction` into
//       its `bypassed` term BEFORE that call, else the check sits dead
//       behind the gated-skip early return (the LW-D20 recurrence shape —
//       closed for MATERIALIZE at `febd0968`, ahead of this checker landing,
//       per Fold A item 2). A runner with NO `ledgerGatedSkip` call at all
//       instead calls `staleness.selectMode` UNCONDITIONALLY, which folds
//       the same reader internally (`staleness.js`) — also reachable. A
//       runner reaching neither is unreachable.
// ---------------------------------------------------------------------------

/** shape -> the run*Phase function name that drives it (scripts/lib/step/index.js). "assert" has none — an ASSERT writes nothing, so it can never have a destructive retraction target to protect. */
const SHAPE_RUNNER_FN = {
  assert: null,
  ingest: 'runIngestPhase',
  link: 'runLinkPhase',
  link_column: 'runLinkColumnPhase',
  link_keyed: 'runLinkKeyedPhase',
  cascade: 'runCascadePhase',
  materialize: 'runMaterializePhase',
  backfill: 'runBackfillPhase',
  recorder: 'runRecorderPhase',
  enrich: 'runEnrichPhase',
};

/**
 * The brace-matched body of `async function <fnName>(` in `source`, or null if
 * not found. Pure text scan — no AST dependency, mirrors the rest of this
 * file's own convention (e.g. `section()`). Every runner here takes ONE
 * destructured object parameter (`({ descriptor, pool, ... })`), so the
 * parameter list's OWN `{`/`}` must be paren-matched past FIRST — searching
 * for the body's `{` from `m.index` directly would stop at the destructuring
 * pattern's opening brace instead of the function body's.
 */
function extractFunctionBody(source, fnName) {
  const m = new RegExp(`\\basync function ${fnName}\\s*\\(`).exec(source);
  if (!m) return null;
  const parenStart = source.indexOf('(', m.index);
  if (parenStart === -1) return null;
  let pdepth = 0;
  let parenEnd = -1;
  for (let i = parenStart; i < source.length; i++) {
    if (source[i] === '(') pdepth++;
    else if (source[i] === ')') {
      pdepth--;
      if (pdepth === 0) { parenEnd = i; break; }
    }
  }
  if (parenEnd === -1) return null;
  const braceStart = source.indexOf('{', parenEnd);
  if (braceStart === -1) return null;
  let depth = 0;
  for (let i = braceStart; i < source.length; i++) {
    if (source[i] === '{') depth++;
    else if (source[i] === '}') {
      depth--;
      if (depth === 0) return source.slice(braceStart, i + 1);
    }
  }
  return null;
}

/** Pure — takes a runner function BODY (already extracted), so `selfTest()` can exercise it in-memory against synthetic bodies. */
function runnerReachability(body) {
  if (!body) return { reachable: false, reason: 'runner function not found in scripts/lib/step/index.js' };
  const callsLedgerGatedSkip = /staleness\.ledgerGatedSkip\s*\(/.test(body);
  const callsDetectInterrupted = /detectInterruptedRetraction\s*\(/.test(body);
  const bypassedFoldsInterrupted = /bypassed\s*=[^;\n]*interruptedRetraction/.test(body);
  if (callsLedgerGatedSkip) {
    if (callsDetectInterrupted && bypassedFoldsInterrupted) {
      return { reachable: true, reason: 'calls staleness.ledgerGatedSkip; bypassed folds interruptedRetraction.interrupted before the early-return can short-circuit past it' };
    }
    return {
      reachable: false,
      reason: 'calls staleness.ledgerGatedSkip but `bypassed` does not fold interruptedRetraction.interrupted — a crashed/stuck-running prior run cannot force FULL past the gated-skip early return (the LW-D20 recurrence shape)',
    };
  }
  if (/staleness\.selectMode\s*\(/.test(body)) {
    return { reachable: true, reason: 'no staleness.ledgerGatedSkip early-return on this path; calls staleness.selectMode unconditionally, which folds detectInterruptedRetraction internally' };
  }
  // ENRICHER (pilot 9, runEnrichPhase) — a THIRD reachable shape. This archetype
  // has no ledger-gated skip and no full/incremental mode selector to fold into
  // (its own staleness mechanism is the DECLARED scope-defer, Spec 122 §3.0b, an
  // unconditional pre-transaction count check, not a staleness.selectMode call).
  // Reachable iff the runner calls staleness.detectInterruptedRetraction directly
  // AND folds interruptedRetraction.interrupted into the `full` decision that
  // every pass reads — the same structural guarantee CASCADE's `bypassed` fold
  // gives, under ENRICHER's own vocabulary.
  if (/detectInterruptedRetraction\s*\(/.test(body) && /\bfull\s*=[^;\n]*interruptedRetraction/.test(body)) {
    return { reachable: true, reason: 'no staleness.ledgerGatedSkip/selectMode on this path (ENRICHER\'s own scope-defer archetype, Spec 122 §3.0b); calls staleness.detectInterruptedRetraction directly and folds interruptedRetraction.interrupted into the full/incremental decision before any pass runs' };
  }
  // INGESTOR (row 3.2 ②, runIngestPhase) — a FOURTH reachable shape, added when
  // load_centreline became the first INGESTOR to declare
  // recovery.interrupted:"force_full_on_next_run" truthfully. INGEST has neither
  // a ledger-gated skip nor a full/incremental mode selector nor a scope-defer —
  // its own staleness mechanism is the tier-1/tier-2 HTTP-cache-validator skip
  // gate, bypassed by `override.force_run` folded into a local `forced` flag.
  // Reachable iff the runner calls staleness.detectInterruptedRetraction directly
  // AND folds interruptedRetraction.interrupted into that SAME `forced` decision
  // — the same structural guarantee CASCADE's `bypassed` / ENRICHER's `full` folds
  // give, under INGEST's own vocabulary (a crashed run forces a genuine
  // acquisition exactly as an explicit force_run env does).
  if (/detectInterruptedRetraction\s*\(/.test(body) && /\bforced\s*=[^;\n]*interruptedRetraction/.test(body)) {
    return { reachable: true, reason: 'no staleness.ledgerGatedSkip/selectMode/ENRICHER full-fold on this path (INGESTOR\'s own tier-1/tier-2 staleness gate); calls staleness.detectInterruptedRetraction directly and folds interruptedRetraction.interrupted into the forced decision that bypasses the same gate override.force_run bypasses' };
  }
  return { reachable: false, reason: 'reaches neither staleness.ledgerGatedSkip, staleness.selectMode, an interruptedRetraction fold into `full`, nor one into `forced` — no interrupted-retraction check exists on this runner\'s path' };
}

function checkInterruptedPostureTruthful(descriptor, indexSourceOverride = null) {
  if (!descriptor) return { pass: true, detail: 'no descriptor', declarationViolations: [], reachability: null };
  const writes = descriptor.outputs && descriptor.outputs !== 'none' && Array.isArray(descriptor.outputs.writes) ? descriptor.outputs.writes : [];
  const hasDestructiveRetraction = writes.some((w) => w.retract === 'all' || w.retract_when === 'full_only');
  const interrupted = descriptor.recovery && descriptor.recovery !== 'none' ? descriptor.recovery.interrupted : undefined;

  const declarationViolations = [];
  if (hasDestructiveRetraction && interrupted !== 'force_full_on_next_run') {
    declarationViolations.push(`a destructive retraction target (retract:"all" or retract_when:"full_only") requires recovery.interrupted === "force_full_on_next_run", got ${JSON.stringify(interrupted ?? null)}`);
  }

  if (interrupted !== 'force_full_on_next_run') {
    return {
      pass: declarationViolations.length === 0,
      detail: declarationViolations.length === 0
        ? `recovery.interrupted=${JSON.stringify(interrupted ?? null)} — no reachability claim to verify`
        : declarationViolations.join('; '),
      declarationViolations,
      reachability: null,
    };
  }

  const shape = descriptor.execution && descriptor.execution.shape;
  const fnName = shape ? SHAPE_RUNNER_FN[shape] : undefined;
  if (fnName === undefined) {
    return { pass: false, detail: `execution.shape ${JSON.stringify(shape ?? null)} is not a recognized shape — cannot verify reachability`, declarationViolations, reachability: null };
  }
  if (fnName === null) {
    return { pass: false, detail: `execution.shape "${shape}" has no runner that could ever reach an interrupted-retraction check, yet recovery.interrupted="force_full_on_next_run" is declared — an unreachable declaration`, declarationViolations, reachability: null };
  }
  const source = indexSourceOverride !== null ? indexSourceOverride : readFileSync(path.join(REPO_ROOT, 'scripts/lib/step/index.js'), 'utf8');
  const body = extractFunctionBody(source, fnName);
  const reachability = runnerReachability(body);
  return {
    pass: declarationViolations.length === 0 && reachability.reachable,
    detail: `shape=${shape} runner=${fnName}: ${reachability.reason}${declarationViolations.length ? ` · ${declarationViolations.join('; ')}` : ''}`,
    declarationViolations,
    reachability,
  };
}

// ---------------------------------------------------------------------------
// HB-1 (Spec 124 §2 Rule 12, programme-items.json HB-1 row, WF1 "conversion
// roadmap" commit 3, 2026-09-10) — checkHeartbeatWholeStep: static,
// runner-derived proof that heartbeat covers the WHOLE step (EP-D15), not
// only phase boundaries. Scoped by DECLARED DATA, not hand-adjudication —
// mirrors RS-D-STA's own `gate.applies_when {descriptor_path, equals}`
// mechanism (checkCutoverPrereqs): this checker only APPLIES when the
// descriptor's own `execution.shape === "enrich"` (the ENRICHER archetype —
// the one shape whose runner, `runEnrichPhase`, can run a phase long enough
// for a phase-boundary-only heartbeat to go stale for tens of minutes, per
// EP-D15's own filed motivation). Every other shape's runner reads as
// "not applicable" (`applicable: false`), never as pass-by-omission — the
// distinction the RS-D-STA note itself makes ("a descriptor whose value
// differs is not blocked by this item at all", never silently exempted for
// lack of wiring).
//
// MED-6 (output-panel remediation, 2026-09-10) — SCOPED HONESTLY: like
// CEIL-1, this is a RUNNER-LEVEL TOKEN-PRESENCE check over the ONE shared
// `runEnrichPhase` function's source text — it confirms an `onProgress`
// seam token AND a `startHeartbeatTicker(` call token both exist SOMEWHERE
// in the body. Unlike CEIL-1's per-write claim, the periodic ticker DOES
// cover every phase uniformly BY CONSTRUCTION once it exists (it fires on a
// timer independent of any phase boundary) — but this check does not verify
// the ticker is actually started/stopped correctly, nor that `onProgress` is
// wired at each of the 4 shared-txn passes individually (only that at least
// one assignment exists). Filed alongside CEIL-1's own MED-6 followup.
// ---------------------------------------------------------------------------

/** Pure — takes the runner body already extracted, so selfTest() can exercise it in-memory against synthetic bodies (mirrors runnerReachability). */
function heartbeatReachability(body) {
  if (!body) return { reachable: false, reason: 'runner function not found in scripts/lib/step/index.js' };
  const hasOnProgressSeam = /onProgress\s*:/.test(body) || /\bonProgress\s*\(/.test(body);
  const hasPeriodicTicker = /startHeartbeatTicker\s*\(/.test(body);
  if (hasOnProgressSeam && hasPeriodicTicker) {
    return {
      reachable: true,
      reason: 'runner-level token presence (MED-6, not a per-phase proof): source contains an onProgress seam token AND a startHeartbeatTicker( call token — the periodic ticker covers every phase uniformly by construction once present, independent of any single phase\'s own boundary, but ticker start/stop lifecycle is not independently verified here',
    };
  }
  const missing = [!hasOnProgressSeam && 'an onProgress seam token', !hasPeriodicTicker && 'a periodic heartbeat ticker token'].filter(Boolean).join(' and ');
  return { reachable: false, reason: `runner source is missing ${missing} — heartbeat can go stale for the duration of a single long phase, never advancing mid-phase (token-presence check, MED-6)` };
}

/**
 * @param {object|null} descriptor
 * @param {string|null} indexSourceOverride — self-test seam (mirrors checkInterruptedPostureTruthful)
 */
function checkHeartbeatWholeStep(descriptor, indexSourceOverride = null) {
  if (!descriptor) return { pass: true, applicable: false, detail: 'no descriptor' };
  const shape = descriptor.execution && descriptor.execution !== 'none' ? descriptor.execution.shape : undefined;
  if (shape !== 'enrich') {
    return { pass: true, applicable: false, detail: `execution.shape=${JSON.stringify(shape ?? null)} — HB-1 applies_when execution.shape=="enrich" only (RS-D-STA); not applicable, never a pass-by-omission` };
  }
  const fnName = SHAPE_RUNNER_FN.enrich; // 'runEnrichPhase' — the only runner this applies_when can ever resolve to
  const source = indexSourceOverride !== null ? indexSourceOverride : readFileSync(path.join(REPO_ROOT, 'scripts/lib/step/index.js'), 'utf8');
  const body = extractFunctionBody(source, fnName);
  const r = heartbeatReachability(body);
  return { pass: r.reachable, applicable: true, detail: `runner=${fnName}: ${r.reason}` };
}

// ---------------------------------------------------------------------------
// CEIL-1 (Spec 124 §2 Rule 12, programme-items.json CEIL-1 row, WF1
// "conversion roadmap" commit 3, 2026-09-10) — checkStatementCeilingEveryPhase.
//
// MED-6 (output-panel remediation, 2026-09-10) — SCOPED HONESTLY: this is a
// RUNNER-LEVEL TOKEN-PRESENCE check, not a per-phase, AST-verified proof.
// It confirms the ONE shared `runEnrichPhase` function's source text
// contains (a) a `SET LOCAL statement_timeout`+`SET LOCAL lock_timeout`
// token pair (the shared-txn passes' bind) and (b) a `postClient`-scoped
// `SET statement_timeout` token (EP-D16's session-level bind) — it does NOT
// independently verify that EACH of the 5 declared `execution.phases[]`
// entries individually binds before ITS OWN first write, nor that the
// regex-matched tokens sit on the code path a given phase actually executes.
// A genuine per-phase proof (walking each phase's own sub-body against its
// own first `client.query`/`postClient.query` write) is filed as its own
// followup (docs/reports/review_followups.md, MED-6) rather than overclaimed
// here. Same applies_when scoping as HB-1 — vacuous for every other shape,
// never a silent pass.
// ---------------------------------------------------------------------------

/** Pure — takes the runner body already extracted (mirrors heartbeatReachability/runnerReachability). */
function statementCeilingReachability(body) {
  if (!body) return { reachable: false, reason: 'runner function not found in scripts/lib/step/index.js' };
  // The shared-txn passes (1-4) bind their ceiling per-phase, transaction-
  // scoped (`SET LOCAL`, reverts at COMMIT/ROLLBACK). The dedicated
  // `post_commit` client runs OUTSIDE that transaction on its own connection
  // (Fold B2) and must bind its OWN ceiling — EP-D16 makes that bind
  // SESSION-level (`SET`, no `LOCAL`) on `postClient` because `SET LOCAL`
  // has no effect outside a transaction block.
  const sharedTxnCeiling = /SET LOCAL statement_timeout/.test(body) && /SET LOCAL lock_timeout/.test(body);
  const postCommitCeiling = /postClient\.query\(\s*`SET\s+statement_timeout/.test(body);
  if (sharedTxnCeiling && postCommitCeiling) {
    return {
      reachable: true,
      reason: 'runner-level token presence (MED-6, not a per-phase proof): source contains a SET LOCAL statement_timeout/lock_timeout token pair AND a postClient-scoped SET statement_timeout token (EP-D16) — the per-phase claim itself is filed as its own followup',
    };
  }
  const missing = [!sharedTxnCeiling && 'the shared-txn passes\' SET LOCAL ceiling token pair', !postCommitCeiling && 'the post_commit client\'s own session-level ceiling token'].filter(Boolean).join(' and ');
  return { reachable: false, reason: `runner source is missing ${missing} — a phase (or the post_commit client specifically) could write with no statement/lock ceiling bound (token-presence check, MED-6)` };
}

/**
 * @param {object|null} descriptor
 * @param {string|null} indexSourceOverride — self-test seam
 */
function checkStatementCeilingEveryPhase(descriptor, indexSourceOverride = null) {
  if (!descriptor) return { pass: true, applicable: false, detail: 'no descriptor' };
  const shape = descriptor.execution && descriptor.execution !== 'none' ? descriptor.execution.shape : undefined;
  if (shape !== 'enrich') {
    return { pass: true, applicable: false, detail: `execution.shape=${JSON.stringify(shape ?? null)} — CEIL-1 applies_when execution.shape=="enrich" only (RS-D-STA); not applicable, never a pass-by-omission` };
  }
  const fnName = SHAPE_RUNNER_FN.enrich;
  const source = indexSourceOverride !== null ? indexSourceOverride : readFileSync(path.join(REPO_ROOT, 'scripts/lib/step/index.js'), 'utf8');
  const body = extractFunctionBody(source, fnName);
  const r = statementCeilingReachability(body);
  return { pass: r.reachable, applicable: true, detail: `runner=${fnName}: ${r.reason}` };
}

// ---------------------------------------------------------------------------
// COUNTER-ROOT (fast invariant #26, WF3 2026-09-17, Spec 47 §11 Counter Semantic
// Contract; Spec 48 §3.6 "NULL is not zero"; Spec 79 C11).
//
// PROVENANCE — a declared counter that resolved null for 13 days with nothing
// testing it either way. `enrich_parcels` declared `counters.*.source:
// "compute.<key>"` from conversion (`07afb862`). `resolveCounterSource` walks the
// source string against `{...counterScope, records_meta}`, and the enrich branch's
// counterScope is `{matched, written}` — the aggregate block lives one level down,
// at `matched.compute.*`. So `scope['compute']` was `undefined`, all three slots
// resolved null, and the LEDGER read NULL on every run while `records_meta` carried
// the real numbers. Measured live before the fix: 8 consecutive `pipeline_runs` rows,
// `records_{total,new,updated} = NULL`, `records_meta.total_parcels_scanned = 486530`.
//
// THE ROOTS ARE PARSED FROM THE RUNNER, NEVER HARDCODED HERE. A copied allowlist is
// exactly the artifact that drifts from the code it claims to describe (and a flat
// `{matched, written, records_meta}` list — the first draft of this invariant — would
// have false-RED `load_ravines`' perfectly resolvable `acquired.feature_count`). So
// `parseCounterScopeRoots` reads `const counterScope =`'s own ternary out of
// `scripts/lib/step/index.js` and derives, per shape, the exact key set that branch
// assigns. `records_meta` is added unconditionally because `deriveCounters` spreads it
// in for every shape.
//
// Two vacuity guards, because a lock that silently matches nothing is the recurring
// `tasks/lessons.md` failure ("the lock reports the promise as the breach"):
//   (a) fewer than 2 parsed branches, or a parsed branch this file has no shape name
//       for, or a shape name with no parsed branch  ->  FAIL, naming the drift;
//   (b) a descriptor whose `counters` is an object is ALWAYS evaluated — never
//       skipped for an unknown shape; an unrecognised shape resolves to the
//       records_meta-only scope, which is what `deriveCounters` genuinely does when
//       counterScope is null (the ASSERT path).
// ---------------------------------------------------------------------------

/** counterScope branch VARIABLE -> the `execution.shape` that makes that variable truthy. */
const COUNTER_SCOPE_BRANCH_SHAPE = {
  link: 'link',
  linkColumn: 'link_column',
  linkKeyed: 'link_keyed',
  cascade: 'cascade',
  materialize: 'materialize',
  backfill: 'backfill',
  recorder: 'recorder',
  enrich: 'enrich',
  ingest: 'ingest',
};

/**
 * Parse `const counterScope = <ternary>;` out of the runner and return
 * `{ rootsByShape: {shape: [roots]}, error: string|null }`.
 * CRLF-normalised and line-comment-stripped first (a `//` line carrying a `? { … }`
 * would otherwise register as a phantom branch).
 */
function parseCounterScopeRoots(indexSource) {
  const src = indexSource.replace(/\r\n/g, '\n');
  const start = src.indexOf('const counterScope =');
  if (start === -1) return { rootsByShape: {}, error: 'no `const counterScope =` assignment found in scripts/lib/step/index.js' };
  const end = src.indexOf(';', start);
  if (end === -1) return { rootsByShape: {}, error: '`const counterScope =` assignment has no terminating `;`' };
  const block = src.slice(start, end + 1).replace(/^\s*\/\/.*$/gm, '');
  const rootsByShape = {};
  const seenVars = [];
  for (const m of block.matchAll(/(\w+)\s*\n?\s*\?\s*\{([^}]*)\}/g)) {
    const branchVar = m[1];
    seenVars.push(branchVar);
    const shape = COUNTER_SCOPE_BRANCH_SHAPE[branchVar];
    if (!shape) {
      return {
        rootsByShape: {},
        error: `counterScope has a branch variable this checker does not know: \`${branchVar}\` — a new runner shape landed without teaching COUNTER-ROOT its counter roots`,
      };
    }
    rootsByShape[shape] = [...new Set([...m[2].matchAll(/(\w+)\s*:/g)].map((k) => k[1]))];
  }
  if (seenVars.length < 2) {
    return { rootsByShape: {}, error: `counterScope parse matched ${seenVars.length} branch(es) — the ternary shape changed and this parser is reading nothing` };
  }
  const missing = Object.values(COUNTER_SCOPE_BRANCH_SHAPE).filter((s) => !rootsByShape[s]);
  if (missing.length) {
    return { rootsByShape: {}, error: `counterScope no longer builds a scope for shape(s) ${missing.join(', ')} — this checker's branch map is stale` };
  }
  return { rootsByShape, error: null };
}

/**
 * The shape this descriptor's counters resolve under. Only `ingest` is ever INFERRED —
 * `isIngestStep` is the one predicate of the nine with a sniff fallback (the other eight
 * require a declared `execution.shape`), and `load_ravines` is its single live case.
 * Anything else with no declared shape resolves under the ASSERT path, where the runner's
 * counterScope is `null` and only `records_meta` exists.
 *
 * ⚠️ The runner's OWN `isIngestStep` is REQUIRED here, never re-implemented (PLAN-panel
 * Integration finding, 2026-09-17). The first draft of this function copied only half of
 * it — the external-url test — and dropped the `outputs.writes[].length > 0` and
 * `staleness.triggersAt(descriptor, 'pre_acquisition').length > 0` conjuncts, so a future
 * descriptor with an external url and no pre-acquisition trigger would have been called
 * `ingest` HERE (passing an `acquired.*` source) while the runner gave it a null scope and
 * resolved null. That is the same "a copied predicate drifts from the code it describes"
 * failure this invariant refuses for the root table one function over.
 */
function counterShapeOf(descriptor) {
  const exec = descriptor.execution;
  const declared = exec && exec !== 'none' ? exec.shape : undefined;
  if (declared) return { shape: declared, inferred: false };
  const { isIngestStep } = require(path.join(REPO_ROOT, 'scripts/lib/step/index.js'));
  return isIngestStep(descriptor) ? { shape: 'ingest', inferred: true } : { shape: null, inferred: false };
}

/**
 * Pure over `rows` = `[{slug, shape, inferred, sources: [{slot, source}]}]`.
 * `rootsByShape` comes from `parseCounterScopeRoots`. A slot whose source root is not
 * in that shape's scope resolves `null` at runtime — which the ledger and every golden
 * capture then report as "not counted" rather than as the number it is.
 */
function checkCounterSourceRoots(rows, rootsByShape, parseError = null) {
  if (parseError) return { pass: false, blockedSlugs: [], detail: `COUNTER-ROOT: ${parseError}` };
  const violations = [];
  let slotsChecked = 0;
  for (const row of rows) {
    const allowed = new Set([...(rootsByShape[row.shape] || []), 'records_meta']);
    for (const { slot, source } of row.sources) {
      slotsChecked += 1;
      const root = String(source).split('.')[0];
      if (!allowed.has(root)) {
        violations.push(
          `${row.slug}.${slot}.source="${source}" (root "${root}" resolves to nothing for shape `
          + `${JSON.stringify(row.shape)}${row.inferred ? ' [inferred]' : ''}; resolvable roots: ${[...allowed].sort().join('/')})`,
        );
      }
    }
  }
  return {
    pass: violations.length === 0,
    blockedSlugs: [...new Set(violations.map((v) => v.split('.')[0]))],
    detail: violations.length
      ? `COUNTER-ROOT: ${violations.length} declared counter source(s) that resolve to null: ${violations.join('; ')}`
      : `COUNTER-ROOT: ${slotsChecked} declared counter source(s) across ${rows.length} descriptor(s) all root in their own shape's counterScope (+ records_meta)`,
  };
}

// ---------------------------------------------------------------------------
// ROW-ERROR-GATE (fast invariant #27, Spec 124 R-AX, WF2 "runner row-error policy",
// 2026-09-21) — the recurrence-prevention half of RE-FREEZE #12. Measured 2026-09-21
// (G0.4): a step's declared skip|quarantine tolerance was ALREADY bounded by a real
// FAIL-severity check in 2 of 3 live cases (load_ravines/ravine_geometry_skipped_pct,
// compute_parcel_cost_estimates/engine_error_count) but the field claiming it (the
// literal on_row_error_max_pct) was a SECOND, duplicate copy of that bound (Rule 3),
// and NOTHING checked the citation resolved to anything real. This predicate is that
// check: PURE over already-resolved facts (the caller, fastInvariants, does the disk
// read — does on_row_error_why exist, does its liveness{kind:"check",ref} name a
// checks[] id IN THE SAME DESCRIPTOR, what severity/limit does that check carry).
//
// A descriptor declaring on_row_error:"fail_fast" is NOT APPLICABLE (vacuous pass) —
// the gate only binds skip|quarantine, the same scope RE-FREEZE #12's schema
// conditional (on_row_error_why required) already narrows to.
// ---------------------------------------------------------------------------

/**
 * @param {Array<{slug:string, onRowError:string, hasWhy:boolean, livenessKindOk:boolean, ref:string|null, refFound:boolean, refSeverity:string|null, refHasLimit:boolean}>} rows
 * @returns {{pass:boolean, blockedSlugs:string[], violations:Array<{slug:string,why:string}>, detail:string}}
 */
export function checkRowErrorGate(rows) {
  const applicable = rows.filter((r) => r.onRowError === 'skip' || r.onRowError === 'quarantine');
  const violations = [];
  for (const r of applicable) {
    if (!r.hasWhy) {
      violations.push({ slug: r.slug, why: 'on_row_error_why is missing (the schema conditional should already refuse this descriptor; caught here belt-and-braces)' });
    } else if (!r.livenessKindOk) {
      violations.push({ slug: r.slug, why: 'on_row_error_why.liveness is not {kind:"check", ref:<string>}' });
    } else if (!r.refFound) {
      violations.push({ slug: r.slug, why: `on_row_error_why.liveness.ref "${r.ref}" does not resolve to a checks[] id in the same descriptor` });
    } else if (r.refSeverity !== 'FAIL') {
      violations.push({ slug: r.slug, why: `cited check "${r.ref}" has severity ${JSON.stringify(r.refSeverity)}, not FAIL` });
    } else if (!r.refHasLimit) {
      violations.push({ slug: r.slug, why: `cited check "${r.ref}" carries no limit — not a real bound` });
    }
  }
  const blockedSlugs = [...new Set(violations.map((v) => v.slug))];
  return {
    pass: violations.length === 0,
    blockedSlugs,
    violations,
    detail: violations.length
      ? `ROW-ERROR-GATE: ${violations.length} skip/quarantine declaration(s) whose citation does not bound them: ${violations.map((v) => `${v.slug} (${v.why})`).join('; ')}`
      : applicable.length
        ? `ROW-ERROR-GATE: ${applicable.length} skip/quarantine declaration(s), all cite a real FAIL-severity, bound-carrying check in their own descriptor`
        : 'ROW-ERROR-GATE: not applicable (0 descriptors declare on_row_error skip|quarantine)',
  };
}

// ---------------------------------------------------------------------------
// (vi) POLICY COVERAGE MATRIX — Spec 124 Rules 1-13, per the header map above.
// ---------------------------------------------------------------------------
/**
 * C4 (Fold A item 3, binding correction) — a test title scopes to a step via
 * its RELATIVE FILE PATH (`scripts/link-massing.js`, hyphenated, since that
 * is the literal string every `it(\`${relFile} — …\`)` call site in
 * step-conformance.infra.test.ts embeds — measured, not assumed), while
 * every caller here passed `row.slug` (underscored, `link_massing`, the
 * manifest.scripts registry key) as the scope token. `"link_massing".
 * toLowerCase().includes("link-massing")` is false, so EVERY scoped match
 * in this file — Rule 3's §1.2a P4/LW-D10/R-A matching included, not only
 * Rule 11's now-retired one — silently matched ZERO tests and fell through
 * to whatever the caller's own "m.length === 0" branch did, never actually
 * reading the vitest result it claimed to. Normalizing BOTH sides to the
 * same separator makes the match direction-agnostic: a caller may pass
 * either the underscored slug or the hyphenated relFile.
 */
function normalizeScopeToken(s) {
  return s.toLowerCase().replace(/[-_]/g, '-');
}
function matchTests(tests, describeRe, scopeToken) {
  return tests.filter((t) => {
    if (!describeRe.test(t.fullName) && !t.ancestorTitles.some((a) => describeRe.test(a))) return false;
    if (!scopeToken) return true;
    return normalizeScopeToken(t.fullName).includes(normalizeScopeToken(scopeToken));
  });
}
function ruleStatus(matched) {
  if (matched.length === 0) return 'prose-only';
  return matched.every((t) => t.status === 'passed') ? 'enforced-green' : 'enforced-red';
}

// ---------------------------------------------------------------------------
// Gate H (Spec 124 Rule 13; Spec 121 §12b.6) — OBSERVABLE: the policy matrix
// never counts what did not run.
//
// The matrix used to carry 3 status values. Under `--fast` (`vitestResult.ranOk`
// false) `computePolicyMatrix` passes `tests = []`, so EVERY vitest-evidenced row
// fell to its `m.length === 0` branch and reported a shape/descriptor-derived
// `enforced-green` for a check that never executed. The closed set is now 5
// values, and ONLY `enforced-green` counts toward `**Enforced-green: N/M**`.
// ---------------------------------------------------------------------------

/** The closed status set. A status outside it is prose, never evidence. */
const MATRIX_STATUSES = Object.freeze(['enforced-green', 'enforced-red', 'not-run', 'vacuous', 'prose-only']);
const MATRIX_STATUS_SET = new Set(MATRIX_STATUSES);

/** Detail wording a pure checker uses to announce it had nothing to check. */
const VACUOUS_DETAIL_RE = /vacuously nothing to (cite|check)|not applicable/i;

/**
 * `matrixStatusCounts(matrix)` — the closed-set tally for a policy matrix. PURE
 * and exported so the render (and any consumer) never hand-rolls the
 * `.filter((r) => r.status === 'enforced-green')` line. `green` is the ONLY count
 * the `**Enforced-green: N/M**` line uses; the other four are reported so a
 * reader SEES the rows that count excluded. An out-of-set status counts as
 * `prose` — it is not evidence and must never join a category reading as
 * enforcement.
 */
export function matrixStatusCounts(matrix) {
  const counts = { green: 0, red: 0, notRun: 0, vacuous: 0, prose: 0, total: 0 };
  for (const row of Array.isArray(matrix) ? matrix : []) {
    counts.total += 1;
    const status = row && row.status;
    if (status === 'enforced-green') counts.green += 1;
    else if (status === 'enforced-red') counts.red += 1;
    else if (status === 'not-run') counts.notRun += 1;
    else if (status === 'vacuous') counts.vacuous += 1;
    else counts.prose += 1;
  }
  return counts;
}

// ---------------------------------------------------------------------------
// GATE V (Spec 124 §5 R-BA) — the five-word STANDARDIZED / OBSERVABLE /
// SCALABLE / UNDERSTANDABLE / ACCURATE verdict, per step, derived ONLY from
// the mapped gates' own already-computed results — never re-decided here.
//
// Word -> gates, mirroring the spec's own mapping exactly: STANDARDIZED (A,
// I), OBSERVABLE (C, D), SCALABLE (B, E), UNDERSTANDABLE (F), ACCURATE (G).
// Gate J is DELIBERATELY absent from UNDERSTANDABLE's gate list — it is a
// `.husky/pre-commit`-only hook (`check-spec-diff.mjs`/`generated-docs.mjs`),
// never wired into `step-validate.mjs`'s own `fastInvariants()`, so this tool
// cannot observe it per step; claiming otherwise would be exactly the
// "checker never proven to fire" failure mode gate H exists to catch. Gate H
// itself is not one of the five words (it validates the MATRIX's own status
// vocabulary, not a step property) and so never appears below either.
// ACCURATE now maps to G AND K (WF2 gate K, operator decision 3, 2026-09-26):
// G8's capture-truth answers ("did a write really happen, is it fresh, is
// every diff explained") and G7's red-first proof are the SAME word — both
// are "is what this report claims actually TRUE", never STANDARDIZED/
// OBSERVABLE/etc.'s structural questions.
const FIVE_WORD_GATES = Object.freeze({
  STANDARDIZED: ['A', 'I'],
  OBSERVABLE: ['C', 'D'],
  SCALABLE: ['B', 'E'],
  UNDERSTANDABLE: ['F'],
  ACCURATE: ['G', 'K'],
});

/** Which registry-scoped `fastInvariants()` ids belong to each ledger-speaking gate. */
const GATE_INVARIANT_IDS = Object.freeze({
  A: [28], B: [29], C: [30], D: [31], E: [32], F: [37], G: [38, 39, 40], I: [33, 34, 35, 36], K: [41],
});

/**
 * A gate's own ledger `step` key is NOT uniform across gates: A/B/C/D/F/G/I
 * key on the descriptor's canonical `identity.name` (== `row.slug`, e.g.
 * `"load_ravines"`); gate E keys on the COMPUTE FILE's own basename (e.g.
 * `"load-parcels"` for the `parcels` step, `scripts/lib/compute/load-parcels.js`
 * — `filterGateELedgerFindings`/`compute-literals.mjs`'s own `path.basename`).
 * The two do not always kebab-convert into each other (`parcels` step / it
 * measured live, 2026-09-26, over `load-parcels.js` — matched to a completely
 * different token than the descriptor's own name would kebab to). Compute
 * this once, from EXACTLY the same `harness.computePathFor` call the caller
 * already makes for `checkCaptures`, so the two never drift onto their own
 * derivations of "the compute file."
 * @param {{slug:string}} row
 * @param {string|null} computePath e.g. `scripts/lib/compute/load-parcels.js`, or null
 * @param {string} gate one of FIVE_WORD_GATES's letters
 */
function stepTokenForGate(row, computePath, gate) {
  if (gate !== 'E') return row.slug;
  return computePath ? path.basename(computePath).replace(/\.js$/, '') : null;
}

/**
 * The five-word verdict for ONE step. PURE — every input (`invariantResults`,
 * `ledgerRows`) is already loaded by the caller; this never touches disk.
 * A word FAILs iff one of its mapped gates' registry results names this
 * step's own token in `blockedSlugs` (an UNALLOWED violation — no ledger row
 * covers it). Absent that, the word PASSes; if the ledger nonetheless carries
 * `{gate, step: token}` rows for this step under one of the word's gates (a
 * DEFERRED finding, McDonald's Airtight scope §3), the PASS detail carries
 * the count rather than reading as if nothing were outstanding.
 * @param {{slug:string}} row
 * @param {string|null} computePath
 * @param {Array<{id:number, slug:string, blockedSlugs?:string[]}>} invariantResults
 * @param {Array<{gate:string, step:string}>} ledgerRows
 * @returns {Record<string, {status:'PASS'|'FAIL', deferred:number, detail:string}>}
 */
export function computeFiveWordVerdict(row, computePath, invariantResults, ledgerRows) {
  const results = Array.isArray(invariantResults) ? invariantResults : [];
  const rows = Array.isArray(ledgerRows) ? ledgerRows : [];
  const out = {};
  for (const [word, gates] of Object.entries(FIVE_WORD_GATES)) {
    const failingGates = new Set();
    let deferred = 0;
    for (const gate of gates) {
      const token = stepTokenForGate(row, computePath, gate);
      if (!token) continue;
      for (const id of GATE_INVARIANT_IDS[gate] || []) {
        const r = results.find((x) => x && x.id === id && x.slug === '(registry)');
        if (r && Array.isArray(r.blockedSlugs) && r.blockedSlugs.includes(token)) failingGates.add(gate);
      }
      deferred += rows.filter((r) => r && r.gate === gate && r.step === token).length;
    }
    const status = failingGates.size ? 'FAIL' : 'PASS';
    const detail = status === 'FAIL'
      ? `FAIL (gate ${[...failingGates].sort().join('/')} — unledgered)`
      : deferred > 0 ? `PASS (${deferred} deferred)` : 'PASS';
    out[word] = { status, deferred, detail };
  }
  return out;
}

/** `computeFiveWordVerdict`'s own in-memory fixture, both directions (Spec 121 §12b.6). */
export function fiveWordSelfTest() {
  const row = { slug: 'fixture_step' };
  const computePath = 'scripts/lib/compute/fixture-step.js';
  // (1) A gate-A UNALLOWED finding naming this step's own slug FAILs STANDARDIZED,
  // and only STANDARDIZED — SCALABLE (which does not include gate A) stays PASS.
  const failingResults = [{ id: 28, slug: '(registry)', blockedSlugs: ['fixture_step'] }];
  const v1 = computeFiveWordVerdict(row, computePath, failingResults, []);
  if (v1.STANDARDIZED.status !== 'FAIL') throw new Error(`fiveWordSelfTest FAILED (1a): expected STANDARDIZED FAIL, got ${JSON.stringify(v1.STANDARDIZED)}`);
  if (v1.SCALABLE.status !== 'PASS') throw new Error(`fiveWordSelfTest FAILED (1b): expected SCALABLE PASS, got ${JSON.stringify(v1.SCALABLE)}`);
  // (2) The SAME gate-A id, but `blockedSlugs` naming a DIFFERENT step, leaves
  // this step's STANDARDIZED clean — blockedSlugs scoping must be honoured, not
  // "any failure anywhere reds every step."
  const otherStepResults = [{ id: 28, slug: '(registry)', blockedSlugs: ['some_other_step'] }];
  const v2 = computeFiveWordVerdict(row, computePath, otherStepResults, []);
  if (v2.STANDARDIZED.status !== 'PASS') throw new Error(`fiveWordSelfTest FAILED (2): expected STANDARDIZED PASS (blockedSlugs names a different step), got ${JSON.stringify(v2.STANDARDIZED)}`);
  // (3) No unallowed finding, but 2 ledger rows deferring this step's own gate-B
  // and gate-E (compute-token-keyed) items: SCALABLE PASSes WITH the count.
  const ledgerRows = [
    { gate: 'B', step: 'fixture_step' },
    { gate: 'E', step: 'fixture-step' },
  ];
  const v3 = computeFiveWordVerdict(row, computePath, [], ledgerRows);
  if (v3.SCALABLE.status !== 'PASS' || v3.SCALABLE.deferred !== 2) {
    throw new Error(`fiveWordSelfTest FAILED (3): expected SCALABLE PASS with 2 deferred, got ${JSON.stringify(v3.SCALABLE)}`);
  }
  // (4) Gate E keys on the COMPUTE FILE basename, not `row.slug` — a ledger row
  // filed under the descriptor's slug (not the compute file's basename) must
  // NOT be counted as this step's own deferred gate-E item.
  const wrongTokenRows = [{ gate: 'E', step: 'fixture_step' }];
  const v4 = computeFiveWordVerdict(row, computePath, [], wrongTokenRows);
  if (v4.SCALABLE.deferred !== 0) throw new Error(`fiveWordSelfTest FAILED (4): gate E must key on the compute-file basename, not row.slug, got ${JSON.stringify(v4.SCALABLE)}`);
  // (5) A clean step (no unallowed finding, no ledger row anywhere) reads a bare PASS.
  const v5 = computeFiveWordVerdict(row, computePath, [], []);
  for (const word of Object.keys(FIVE_WORD_GATES)) {
    if (v5[word].status !== 'PASS' || v5[word].deferred !== 0 || v5[word].detail !== 'PASS') {
      throw new Error(`fiveWordSelfTest FAILED (5): expected a bare PASS for ${word}, got ${JSON.stringify(v5[word])}`);
    }
  }
}

/**
 * The vitest-evidence status for a row, honouring rule 1 (gate H): a row whose
 * ONLY evidence is the vitest run reports `not-run` when that run did not happen
 * (`--fast`), never a shape-derived `enforced-green`. When the run DID happen the
 * pre-existing `ruleStatus` answer is returned unchanged.
 */
function vitestStatus(matched, ranOk) {
  if (!ranOk) return 'not-run';
  return ruleStatus(matched);
}

/**
 * The status for a row backed by a PURE CHECKER (rules 11/12). Rule 2 (gate H):
 * a checker that passed with nothing to check is `vacuous`, never
 * `enforced-green` — the checker's own `vacuous: true` flag, or a detail that
 * says "vacuously nothing to cite"/"not applicable", is the signal.
 */
function checkerStatus(result) {
  if (result && (result.vacuous === true || VACUOUS_DETAIL_RE.test(result.detail || ''))) return 'vacuous';
  return result && result.pass ? 'enforced-green' : 'enforced-red';
}

/**
 * The note for Rule 12's R-M half. `not-run` (vitest skipped via `--fast`) and
 * `prose-only` (ran, but no scoped describe) are DIFFERENT absences and a reader
 * must be able to tell them apart — the whole point of gate H.
 */
function mvNoteFor(mRM, ranOk) {
  if (mRM.length > 0) return '';
  return ranOk
    ? 'R-M/LG-17 describe not scoped to this step (no before-image target)'
    : 'R-M/LG-17 not evaluated — vitest did not run (--fast)';
}

function computePolicyMatrix(row, descriptorInfo, shape, vitestResult, p3, report) {
  const tests = vitestResult.ranOk ? vitestResult.tests : [];
  const slugToken = row.slug;
  const computeToken = harness.computePathFor(row.relFile) || '';

  const rows = [];
  // `pinned` (Rule 13 hard-stop wiring, WF3 commit 4, `computeMatrixHardStop`
  // above) — the SAME Spec 123 §3.1 KNOWN-DEFECT concept `checkVerdictSingleSource`
  // already carries in its own `detail` prose, now also a structured flag on
  // the row itself so a consumer never has to string-match "KNOWN-DEFECT" out
  // of free text to know whether an `enforced-red` row gates. Defaults false —
  // an `enforced-red` row is a hard stop unless explicitly, narrowly pinned.
  const push = (rule, name, status, note, pinned = false) => rows.push({ rule, name, status, note, pinned });

  {
    const baseline = checkSchemaBaseline();
    const ok = descriptorInfo.ok && shape.computeClean !== false && baseline.pass;
    push(1, 'Nothing hidden', ok ? 'enforced-green' : 'enforced-red', `G-1 schema-baseline: ${baseline.detail}`);
  }
  {
    const m = vitestResult.ranOk ? matchTests(tests, /§5\.5.*compute shape/i, computeToken) : [];
    // Gate H rule 1 — this row's ONLY evidence is the vitest run, so under
    // `--fast` it reads `not-run`. The OLD branch fell back to `shapeOk` and
    // reported `enforced-green` for a §5.5 describe that never executed — the
    // matrix counting what did not run, which is the defect this gate closes.
    // When the run DID happen the prior answer is kept for a scoped match; an
    // unscoped describe still reflects the independently-executed shape scan.
    const status = vitestResult.ranOk
      ? (m.length > 0 ? ruleStatus(m) : (shape.computeClean !== false ? 'enforced-green' : 'enforced-red'))
      : 'not-run';
    const note = !vitestResult.ranOk
      ? '§5.5 describe not evaluated — vitest did not run (--fast); shape scan is NOT a substitute for the §5.5 suite'
      : (m.length === 0 ? '§5.5 describe not scoped to this step in the vitest run' : '');
    push(2, 'Compute is just compute', status, note);
  }
  {
    const m = vitestResult.ranOk ? [
      ...matchTests(tests, /§1\.2a P4/i, slugToken),
      ...matchTests(tests, /LW-D10/i, slugToken),
      ...matchTests(tests, /R-A —/i, slugToken),
    ] : [];
    const g4 = checkOnInvalidFail(descriptorInfo.descriptor);
    // Gate H rule 1 carve-out — G-4 is a PURE CHECKER that genuinely executed, so
    // it keeps its own result under `--fast`. The vitest half (P4/LW-D10/R-A) is
    // secondary: it may only RED the row when it actually ran and found a real
    // problem. Its absence (not run, or unscoped) never upgrades the row, and the
    // note names it so a reader sees the half that did not run.
    const vitestOk = !vitestResult.ranOk || m.length === 0 || ruleStatus(m) === 'enforced-green';
    const status = g4.pass && vitestOk ? 'enforced-green' : 'enforced-red';
    const vitestNote = vitestResult.ranOk
      ? (m.length === 0 ? ' · P4/LW-D10/R-A not scoped to this step' : '')
      : ' · P4/LW-D10/R-A not evaluated (vitest did not run)';
    push(3, 'Tunables externalized', status, `G-4: ${g4.detail}${vitestNote}`);
  }
  {
    const g2 = checkPreservedInComputeHasWhy(report || '');
    push(4, 'Compute rule declared', g2.pass ? 'enforced-green' : 'enforced-red', `G-2: ${g2.detail}`);
  }
  push(5, 'checks >= 1', descriptorInfo.ok ? 'enforced-green' : 'enforced-red', '');
  push(6, 'Omission fails (20 categories)', descriptorInfo.ok ? 'enforced-green' : 'enforced-red', '');
  push(7, 'Archetype gates categories', descriptorInfo.ok ? 'enforced-green' : 'enforced-red', '');
  push(8, 'Per-target write discipline', descriptorInfo.ok ? 'enforced-green' : 'enforced-red', '');
  push(9, 'Banned write needs ledger (+ V7 no_retraction)', descriptorInfo.ok ? 'enforced-green' : 'enforced-red', '');
  {
    const v10 = checkVerdictSingleSource();
    // Pinned iff the red is caused SOLELY by the filed KNOWN-DEFECT
    // (skipNeverPass failing) with zero unsanctioned second derivations
    // (singleSource passing) — a genuine unsanctioned site (singleSource
    // failing) is NOT covered by the pin and still gates, per Fold A's own
    // "reds independent of the KNOWN-DEFECT pin below" ruling.
    const v10Pinned = v10.status === 'enforced-red' && v10.singleSource.pass && !v10.skipNeverPass.pass;
    push(10, 'Verdict row-derived', v10.status, v10.detail, v10Pinned);
  }
  {
    const v11 = checkOrderGuaranteesCited(descriptorInfo.descriptor);
    // Gate H rule 2 — a descriptor with 0 `when:"pre_write"` checks has nothing to
    // cite, so the checker's vacuous pass is `vacuous`, NOT `enforced-green`: a
    // checker never proven to fire is not a check (Spec 121 §12b.6). A descriptor
    // with cited pre_write checks keeps the checker's real answer.
    const preWriteChecks = (Array.isArray(descriptorInfo.descriptor?.checks) ? descriptorInfo.descriptor.checks : [])
      .filter((c) => c && c.when === 'pre_write');
    const v11Vacuous = preWriteChecks.length === 0 || /vacuously nothing to cite/i.test(v11.detail || '');
    const status = v11Vacuous ? 'vacuous' : (v11.pass ? 'enforced-green' : 'enforced-red');
    push(11, 'Phase-order re-derive (declared half, checkOrderGuaranteesCited)', status, `${v11.detail}${v11.violations.length ? `: ${v11.violations.join('; ')}` : ''} — G-3 completeness half stays open`);
  }
  {
    // R-B half (recovery.interrupted, this checker's own job): static, mechanical.
    const v12 = checkInterruptedPostureTruthful(descriptorInfo.descriptor);
    // R-M half (recovery.before_image — Spec 124's own rulings table also tags
    // R-M "Rule 12 (recovery category)"): the EXISTING step-conformance.infra.
    // test.ts describe already enforces this robustly; it just could not be SEEN
    // by this tool's vitest-title matching, for the same underscore/hyphen
    // scopeToken bug C4 now fixes generically in `matchTests` itself (Fold A
    // item 3) — no local workaround needed here anymore.
    const mRM = vitestResult.ranOk ? matchTests(tests, /R-M\/LG-17/i, row.slug) : [];
    // Gate H — the R-M half is vitest-evidenced: with no run it is `not-run`
    // (rule 1); when the run happened but nothing scoped, the static R-B half
    // stands alone and the R-M detail only reports `prose-only` (unchanged).
    const rmStatus = vitestResult.ranOk
      ? (mRM.length > 0 ? ruleStatus(mRM) : 'prose-only')
      : 'not-run';
    const rmNote = mvNoteFor(mRM, vitestResult.ranOk);
    // R-B (this checker) is the PRIMARY, always-live claim; R-M only REDS the row
    // when it has actually run and found a real problem — a `prose-only`/`not-run`
    // R-M never downgrades an otherwise-green R-B half, and a R-B half with no
    // destructive-retraction target to check is `vacuous`, not enforcement (rule 2).
    const v12Vacuous = /not applicable|vacuously/i.test(v12.detail || '');
    const status = v12Vacuous
      ? 'vacuous'
      : (!v12.pass || rmStatus === 'enforced-red' ? 'enforced-red' : 'enforced-green');
    push(12, 'Truthful crash posture (R-B reachability, static + R-M before-image)', status, `R-B (checkInterruptedPostureTruthful): ${v12.detail} · R-M: ${rmStatus}${rmNote ? ` (${rmNote})` : ''}`);
  }
  push(13, 'A step validates itself', descriptorInfo.ok ? 'enforced-green' : 'enforced-red', 'this run of step:validate IS the mechanism');
  // P3 is a MEASUREMENT, not a gate — it carries no enforcement claim at all, so
  // it must not wear a status a reader could mistake for one. Gate H's closed set
  // has no slot for "measured"; `prose-only` is the honest classification (an
  // adjudication reported, nothing enforced by this cell).
  push('P3', 'I/O cost adjudication (measured, not gated)', 'prose-only', p3.detail);

  // Gate H — assert our OWN output stays inside the closed set, so a future row
  // added here can never reintroduce a status the count/render cannot classify.
  for (const r of rows) {
    if (!MATRIX_STATUS_SET.has(r.status)) {
      throw new Error(`computePolicyMatrix produced status ${JSON.stringify(r.status)} for rule ${JSON.stringify(r.rule)}, outside the closed set [${MATRIX_STATUSES.join(', ')}] — gate H (Spec 124 Rule 13)`);
    }
  }

  return rows;
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
function renderScorecard(row, sc, matrix, captureFindings, vitestResult, invariantResults, fiveWord) {
  const lines = [];
  lines.push('## Validation scorecard (generated)');
  lines.push('');
  lines.push(`> Generated by \`node scripts/analysis/step-validate.mjs --step=${row.slug} --write\` — Spec 123 §6, ruling R-R (2026-08-29).`);
  lines.push(`> Regenerate with the same command; a stale block is a conformance-lock finding (\`step-conformance.infra.test.ts\`).`);
  lines.push('');
  lines.push(`**Score: ${sc.total}/${sc.maxTotal}** · G9 Reflection: ${sc.g9.pass ? 'PASS' : 'FAIL'} · G4d fence-lock coverage: ${sc.g4d.pass ? 'PASS' : 'FAIL'} · G-shape: ${sc.gshape.pass ? 'PASS' : 'FAIL'} · **Hard stop: ${sc.hardStop ? `YES (${sc.hardStopReasons.join(', ')})` : 'no'}**`);
  lines.push('');
  // GATE V (Spec 124 §5 R-BA) — the five-word verdict, PASS|FAIL drawn ONLY
  // from the mapped gates' own results above; a ledgered-but-clean word reads
  // PASS with its deferred count, never a silent PASS indistinguishable from
  // "nothing outstanding."
  if (fiveWord) {
    lines.push('### Five-word verdict (Spec 124 §5 R-BA — "McDonald\'s Airtight")');
    lines.push('');
    lines.push('| Word | Status | Detail |');
    lines.push('|---|---|---|');
    for (const [word, v] of Object.entries(fiveWord)) lines.push(`| ${word} | ${v.status} | ${v.detail} |`);
    lines.push('');
  }
  lines.push('| Gate | Score | Max | Detail |');
  lines.push('|---|---:|---:|---|');
  for (const [id, v] of Object.entries(sc.g)) {
    lines.push(`| ${id} | ${v.score} | ${v.max} | ${v.detail} |`);
  }
  lines.push(`| G9 (binary) | ${sc.g9.pass ? 'PASS' : 'FAIL'} | — | ${sc.g9.detail} |`);
  lines.push(`| G4d (fence<=lock) | ${sc.g4d.pass ? 'PASS' : 'FAIL'} | — | ${sc.g4d.detail} |`);
  lines.push(`| G-shape | ${sc.gshape.pass ? 'PASS' : 'FAIL'} | — | ${sc.gshape.detail} |`);
  lines.push('');
  lines.push('### Fast invariants (always run — the fast descriptor gate)');
  lines.push('');
  lines.push('| # | Scope | Pass | Detail |');
  lines.push('|---|---|---|---|');
  const mine = invariantResults.filter((r) => r.slug === row.slug || r.slug === '(registry)');
  for (const r of mine) lines.push(`| ${r.id} | ${r.slug} | ${r.pass ? 'PASS' : 'FAIL'} | ${r.detail} |`);
  lines.push('');
  lines.push('### Captures (item iv)');
  lines.push(`- missing invocations (POST): ${captureFindings.invocationsMissing.length ? captureFindings.invocationsMissing.join(', ') : 'none'}`);
  // GOLD-PRE (MED-5) — mirror the POST line above for the PRE side, so a
  // reader sees WHICH invocation is missing a pre/ capture, not merely a
  // count buried in G8's own detail string.
  lines.push(`- missing invocations (PRE, GOLD-PRE): ${(captureFindings.preInvocationsMissing ?? []).length ? captureFindings.preInvocationsMissing.join(', ') : 'none'}`);
  lines.push(`- stale fingerprints: ${captureFindings.staleFingerprints.length ? captureFindings.staleFingerprints.join(', ') : 'none'}`);
  lines.push(`- compare ran: ${captureFindings.compareRan} · diffs found: ${captureFindings.diffs.length} · unexplained: ${captureFindings.unexplainedDiffs.length}`);
  if (captureFindings.unexplainedDiffs.length) {
    lines.push(`  - unexplained: ${captureFindings.unexplainedDiffs.map((d) => `${d.scenario}:${d.key}`).join('; ')}`);
  }
  lines.push('');
  lines.push('### Test suite (item iii)');
  // VAL-9 (2026-09-15) — self-describing, not a bare count. R-R's stated
  // purpose is that a reviewer RE-RUNS this command and reproduces the block;
  // a lone "1009/1037 (success=false)" gave a reader who could not reproduce it
  // nothing to go on, and a reader who did not try would take `success=false`
  // for a red that existed at commit time. The target set, the R-AG exclusions,
  // the harvested file count and — the whole point — any failing test id are
  // now ON the artifact.
  if (!vitestResult.ranOk) {
    lines.push(`- SKIPPED or failed to run: ${vitestResult.error || '--fast'}`);
  } else {
    lines.push(`- ${vitestResult.numPassedTests}/${vitestResult.numTotalTests} passed (suite success=${vitestResult.success})`);
    lines.push(`- harvested: ${vitestResult.harvestedFiles} file(s) from ${vitestResult.targets.length} FLEET-WIDE targets (${vitestResult.targets.join(', ')}) — one spawn per run, so every step's report carries this same number, by design`);
    lines.push(`- excluded (R-AG live-DB tier, owned by \`npm run test:db\`, derived from package.json \`scripts.test\`): ${vitestResult.scopedExclusions.length ? `${vitestResult.scopedExclusions.length} — ${vitestResult.scopedExclusions.join(', ')}` : 'none'}`);
    lines.push(`- skipped (declared but not run): ${vitestResult.numSkippedTests}`);
    if (vitestResult.failing.length) {
      lines.push(`- failing (${vitestResult.failing.length}):`);
      for (const f of vitestResult.failing) lines.push(`  - ${f.file} > ${f.fullName}`);
    } else {
      lines.push('- failing: none');
    }
  }
  lines.push('');
  lines.push('### Policy coverage matrix (item vi) — Spec 124 Rules 1-13');
  lines.push('');
  lines.push('| Rule | Name | Status | Note |');
  lines.push('|---|---|---|---|');
  for (const r of matrix) lines.push(`| ${r.rule} | ${r.name} | ${r.status} | ${r.note} |`);
  // Gate H (Spec 124 Rule 13) — ONLY `enforced-green` counts toward the
  // `**Enforced-green: N/M**` line (unchanged wording). The render gains the
  // not-run/vacuous tallies after it so a reader sees the rows the count excludes
  // rather than having to infer them from the table.
  const counts = matrixStatusCounts(matrix);
  lines.push('');
  lines.push(`**Enforced-green: ${counts.green}/${matrix.length}** · not-run: ${counts.notRun} · vacuous: ${counts.vacuous}`);
  lines.push('');
  return lines.join('\n');
}

/**
 * Strip a previously-generated scorecard block before scoring the report's OWN
 * prose. Without this, a report that already carries a block is SELF-CONTAMINATING:
 * the block's own rendered text ("ASSESSMENT-INCOMPLETE claimed; why-stated=…",
 * literal G0-G9 gate ids, "RED" appearing in G7's own detail column, etc.) gets
 * read back as if it were evidence, making a second `--write` run score
 * DIFFERENTLY from the first over the identical underlying prose — measured
 * 2026-08-29: G2 flipped 0->1 between two consecutive runs purely because the
 * first run's own "why-stated=false" text satisfied the SECOND run's own
 * "why-stated" proximity regex. A generated artifact must never become an input
 * to its own regeneration.
 */
function stripScorecard(text) {
  const marker = '## Validation scorecard (generated)';
  const idx = text.indexOf(marker);
  return idx === -1 ? text : text.slice(0, idx);
}

function writeScorecard(reportPath, block) {
  const text = readFileSync(reportPath, 'utf8');
  const marker = '## Validation scorecard (generated)';
  const idx = text.indexOf(marker);
  let next;
  if (idx === -1) {
    next = text.replace(/\n?$/, '\n') + '\n---\n\n' + block + '\n';
  } else {
    const rest = text.slice(idx);
    const nextHeadingMatch = /\n##\s(?!\s)/.exec(rest.slice(marker.length));
    const end = nextHeadingMatch ? idx + marker.length + nextHeadingMatch.index + 1 : text.length;
    next = text.slice(0, idx) + block + '\n' + text.slice(end);
  }
  writeFileSync(reportPath, next);
}

// ---------------------------------------------------------------------------
// Self-test (Spec 121 §12b.6 — a checker that has never been proven to fire is
// not evidence). Runs in-memory against synthetic fixtures on every invocation,
// cheap enough to always pay: it must FIRE on the bad case and stay quiet on
// the good one, or step:validate refuses to do real work.
// ---------------------------------------------------------------------------
function selfTest() {
  const goodReport = [
    '## §0. PH-0 seed — measured boundary table',
    'Target Spec: docs/specs/x.md',
    '## §1. PH-0 — boundary freeze (commit 1, G0)',
    'stuff',
    '## §2. PH-3 — Intent Ledger over the corpus (commit 2, G3)',
    '| commit | disposition |',
    '|---|---|',
    '| `abcdef1234` | preserved-in-compute disposition |',
    '| `1234abcdef` | encoded-as-descriptor-field disposition |',
    '',
    '| Lines | Evidence |',
    '|---|---|',
    '| 1-10 | line accounting (R-FB: evidence, not scored) |',
    '## §3. PH-5 — Seam map (commit 3, G5)',
    '### DB seam',
    '### Clock seam',
    '### Network seam',
    '### argv/env seam',
    '## §R Reflection',
    'LOW-CONFIDENCE table here',
    'RECURRING/STANDARD-SHAPING table here',
  ].join('\n');
  const badReport = '## Some report\nnothing structured here at all.\n';

  const g0good = scoreG0(goodReport);
  const g0bad = scoreG0(badReport);
  if (g0good.score !== 1 || g0bad.score !== 0) {
    throw new Error(`self-test FAILED: G0 did not discriminate good/bad fixtures (good=${g0good.score}, bad=${g0bad.score})`);
  }
  const g5good = scoreG5(goodReport);
  const g5bad = scoreG5(badReport);
  if (g5good.score !== 1 || g5bad.score !== 0) {
    throw new Error(`self-test FAILED: G5 did not discriminate good/bad fixtures (good=${g5good.score}, bad=${g5bad.score})`);
  }
  const g9good = scoreG9(goodReport);
  const g9bad = scoreG9(badReport);
  if (!g9good.pass || g9bad.pass) {
    throw new Error(`self-test FAILED: G9 did not discriminate good/bad fixtures (good=${g9good.pass}, bad=${g9bad.pass})`);
  }
  const g3good = scoreG3(goodReport);
  const g3bad = scoreG3(badReport);
  if (g3good.score < 1 || g3bad.score !== 0) {
    throw new Error(`self-test FAILED: G3 did not discriminate good/bad fixtures (good=${g3good.score}, bad=${g3bad.score})`);
  }
  // R-FB: the good fixture's PH-3 carries an evidence table beside a fully dispositioned ledger; G3 scores the
  // ledger only, so it is 2/2 (an evidence row counted as an un-dispositioned ledger row would read 1/2).
  if (g3good.score !== 2 || !g3good.detail.includes('evidence rows=1 (not scored)')) {
    throw new Error(`self-test FAILED: G3 scored a PH-3 evidence table as ledger rows (R-FB): ${g3good.detail}`);
  }
  // reportPathFor — both-directions proof of the batch\d+-i\d+ naming-convention fix
  // (found live, C4 batch 1 I1 commit 7, 2026-09-11: the regex only matched the OLD
  // `pilotN` filename convention, so EVERY batch-N step's report was invisible to
  // G0/G1/G3/G4/G5/G7/G9 — scored 0 for "report has no PH-0/PH-3/..." when the real
  // defect was "report file was never found at all"). GREEN (both conventions):
  // a real `pilotN` report (pilot 6, on disk) still resolves; the real `batch1-i1`
  // report (this commit's own) now ALSO resolves — proving the fix is additive, not
  // a replacement that could have silently broken the old convention. RED: a slug
  // with no report of either shape resolves to null, not a false match.
  {
    const pilotHit = reportPathFor('compute_centroids');
    if (!pilotHit || !pilotHit.includes('pilot6-compute-centroids-assessment.md')) {
      throw new Error(`self-test FAILED: reportPathFor('compute_centroids') lost the pre-existing pilotN convention (got ${JSON.stringify(pilotHit)})`);
    }
    const batchHit = reportPathFor('assert_global_coverage');
    if (!batchHit || !batchHit.includes('batch1-i1-assert-global-coverage-assessment.md')) {
      throw new Error(`self-test FAILED: reportPathFor('assert_global_coverage') did not resolve the batchN-iM convention (got ${JSON.stringify(batchHit)})`);
    }
    const noHit = reportPathFor('__no_such_step_self_test__');
    if (noHit !== null) {
      throw new Error(`self-test FAILED: reportPathFor of a nonexistent slug must be null, not a false match (got ${JSON.stringify(noHit)})`);
    }
  }
  // reportPathFor — the `parcels` vs `link_parcels` SUFFIX COLLISION (found live
  // by the parcels ② seat, 2026-09-24): `parcels` (dash-form `parcels`) is a
  // suffix of `link-parcels`, so the pre-fix `.includes('-parcels-assessment.md')`
  // check also matched `…-pilot7-link-parcels-assessment.md`, and — sorting
  // before the real `…-batch2-p3-7-parcels-assessment.md` — WON, resolving
  // `parcels` to pilot 7's report. A SYNTHETIC file list (no matching file needs
  // to exist on disk yet — `parcels` is still `.cursor/batch2_p3_7_parcels_active_task.md`
  // at self-test-authoring time) proves BOTH directions at once: `parcels`
  // resolves to the `p3-7` row's report, `link_parcels` still resolves to
  // pilot 7's, and neither steals the other's.
  {
    const collisionFiles = [
      '2026-08-30-pilot7-link-parcels-assessment.md',
      '2026-09-24-batch2-p3-7-parcels-assessment.md',
    ];
    const parcelsHit = reportPathFor('parcels', collisionFiles);
    if (!parcelsHit || !parcelsHit.endsWith('batch2-p3-7-parcels-assessment.md')) {
      throw new Error(`self-test FAILED: reportPathFor('parcels', <collision fixture>) resolved to the WRONG report — `
        + `expected the batch2-p3-7 row's report, got ${JSON.stringify(parcelsHit)}`);
    }
    const linkParcelsHit = reportPathFor('link_parcels', collisionFiles);
    if (!linkParcelsHit || !linkParcelsHit.endsWith('pilot7-link-parcels-assessment.md')) {
      throw new Error(`self-test FAILED: reportPathFor('link_parcels', <collision fixture>) lost its own report — `
        + `expected pilot 7's report, got ${JSON.stringify(linkParcelsHit)}`);
    }
  }
  const g6good = { status: 'CLOSED · commit 7' };
  const g6bad = { status: 'OPEN · fix scheduled commit 7' };
  if (!LEDGER_STATUS_VOCAB.test(g6good.status) || LEDGER_STATUS_VOCAB.test(g6bad.status)) {
    throw new Error('self-test FAILED: LEDGER_STATUS_VOCAB did not discriminate CLOSED/PIN vs free-text OPEN');
  }
  // R-T addendum, commit 6 — scoreG2's vacuous-green fix (Spec 123 §6's own
  // documented defect, `123_step_opt_assessment_validation.md:313`), BYTE-
  // PRESERVED here with EMPTY_CHURN_FINDINGS (no generated table entry for
  // this fixture slug, so this exercises exactly the pre-existing report-
  // driven fallback — Regression Guardian's "old path unchanged" concern).
  // RED: `goodReport` (defined above) has NO PH-2/churn×complexity section
  // and never claims ASSESSMENT-INCOMPLETE either — the OLD code scored
  // this 1/1 "vacuously satisfied"; the fix must score it 0. GREEN: a
  // report that DOES carry a PH-2 section naming a quadrant scores 1.
  const g2Row = { slug: '__self_test_g2_fixture_slug__' };
  {
    const g2NoPh2 = scoreG2(g2Row, goodReport, EMPTY_CHURN_FINDINGS);
    if (g2NoPh2.score !== 0) {
      throw new Error(`self-test FAILED: scoreG2 still vacuously passes a report with no PH-2 section and no ASSESSMENT-INCOMPLETE claim (score=${g2NoPh2.score})`);
    }
    const withPh2 = goodReport + '\n## §4. PH-2 — churn × complexity (S6b batch, commit 6)\nthe top-right quadrant is named here.\n';
    const g2WithPh2 = scoreG2(g2Row, withPh2, EMPTY_CHURN_FINDINGS);
    if (g2WithPh2.score !== 1) {
      throw new Error(`self-test FAILED: scoreG2 did not award the point for a genuine PH-2 section naming a quadrant (score=${g2WithPh2.score}, detail=${g2WithPh2.detail})`);
    }
  }
  // PH-2 churn×complexity BATCH generator (S6b) — both-directions locks on
  // the NEW artifact-derived path (FOLD 1: scoreG2 does no I/O of its own;
  // churnFindings is threaded in). RED: the artifact "hidden" (loadChurnFindings
  // pointed at a nonexistent path, same test-only-override convention as
  // BUILDO_PROGRAMME_ITEMS_PATH — here exercised via the function's own
  // override parameter rather than env/child-process, since this self-test
  // runs in-process on every invocation) still scores exactly the pre-
  // existing report-driven result — a hidden/missing table is a fall-through,
  // never a crash and never a free pass. GREEN: a fixture table containing
  // the slug with a real quadrant scores 1 and the detail cites the artifact.
  // FABRICATED direction: a fixture row whose quadrant cell is genuinely
  // empty must NOT score 1 off the table's mere existence.
  {
    const hidden = loadChurnFindings(path.join(REPO_ROOT, '__nonexistent_churn_table_for_self_test__.md'));
    const g2Hidden = scoreG2(g2Row, badReport, hidden);
    const g2HiddenBaseline = scoreG2(g2Row, badReport, EMPTY_CHURN_FINDINGS);
    if (g2Hidden.score !== 0 || g2Hidden.score !== g2HiddenBaseline.score) {
      throw new Error(`self-test FAILED: scoreG2 with a hidden/missing churn table must fall through exactly like EMPTY_CHURN_FINDINGS (got score=${g2Hidden.score}, baseline=${g2HiddenBaseline.score})`);
    }
    const fixtureTable = [
      '| slug | file | commits | lines_changed | LOC | branches | quadrant |',
      '|---|---|---:|---:|---:|---:|---|',
      '| pilot4_g2_fixture | `scripts/pilot4-g2-fixture.js` | 10 | 100 | 50 | 20 | top-right |',
      '| pilot4_g2_empty | `scripts/pilot4-g2-empty.js` | 10 | 100 | 50 | 20 |  |',
    ].join('\n');
    const findings = parseChurnTable(`window_end: \`${'a'.repeat(40)}\`\n\n${fixtureTable}\n`);
    const g2Hit = scoreG2({ slug: 'pilot4_g2_fixture' }, badReport, findings);
    if (g2Hit.score !== 1 || !g2Hit.detail.includes('122-churn-complexity.md') || !g2Hit.detail.includes('top-right')) {
      throw new Error(`self-test FAILED: scoreG2 did not award the point for a real generated-table quadrant hit (${JSON.stringify(g2Hit)})`);
    }
    const g2EmptyCell = scoreG2({ slug: 'pilot4_g2_empty' }, badReport, findings);
    if (g2EmptyCell.score !== 0) {
      throw new Error(`self-test FAILED: a fixture row with an EMPTY quadrant cell must not score 1 off the table's mere existence (score=${g2EmptyCell.score})`);
    }
  }
  // R-T addendum, commit 6 — defect-ledger.md strict-row-schema parse. RED:
  // a row missing a required column (Status, here) throws; GREEN: the same
  // shape with every column present parses cleanly and round-trips the id.
  {
    const wellFormed = '| AS-D99 | assert_schema | `x.js:1` | a one-line summary | CLOSED · commit 9 | commit 9 | same |';
    const parsedGood = parseDefectLedgerRow(wellFormed, 'AS');
    if (parsedGood.id !== 'AS-D99' || parsedGood.status !== 'CLOSED · commit 9') {
      throw new Error(`self-test FAILED: parseDefectLedgerRow did not parse a well-formed row correctly (${JSON.stringify(parsedGood)})`);
    }
    const missingStatus = '| AS-D99 | assert_schema | `x.js:1` | a one-line summary |  | commit 9 | same |';
    let threwMissing = false;
    try { parseDefectLedgerRow(missingStatus, 'AS'); } catch { threwMissing = true; }
    if (!threwMissing) {
      throw new Error('self-test FAILED: parseDefectLedgerRow did not reject a row with an empty required Status column');
    }
  }
  // R-T addendum, commit 6 — notes.json fences strict-shape check
  // (validateNotesFences, the pure half of notesFencesFor split out for
  // in-memory self-testing). RED: `fences` declared as a non-array throws;
  // GREEN: a proper array round-trips, and an absent `fences` key is the
  // legitimate "declares nothing" case (empty array, not an error).
  {
    const fencesArr = validateNotesFences({ fences: [{ why: 'fixture' }] }, 'fixture.notes.json');
    if (fencesArr.length !== 1) {
      throw new Error(`self-test FAILED: validateNotesFences did not pass through a well-formed fences array (${JSON.stringify(fencesArr)})`);
    }
    const fencesAbsent = validateNotesFences({}, 'fixture.notes.json');
    if (fencesAbsent.length !== 0) {
      throw new Error('self-test FAILED: validateNotesFences did not treat an absent "fences" key as zero fences declared');
    }
    let threwBadShape = false;
    try { validateNotesFences({ fences: 'not-an-array' }, 'fixture.notes.json'); } catch { threwBadShape = true; }
    if (!threwBadShape) {
      throw new Error('self-test FAILED: validateNotesFences did not reject a "fences" value that is not an array');
    }
  }
  // Self-contamination regression lock (measured 2026-08-29): a report already
  // carrying a generated block must score IDENTICALLY to the same report with
  // the block absent — the block itself must never become evidence.
  {
    const contaminated = badReport + '\n## Validation scorecard (generated)\n\n| G2 | 0 | 1 | ASSESSMENT-INCOMPLETE claimed; why-stated=false |\n';
    const g2Clean = scoreG2(g2Row, badReport, EMPTY_CHURN_FINDINGS);
    const g2FromStripped = scoreG2(g2Row, stripScorecard(contaminated), EMPTY_CHURN_FINDINGS);
    if (g2Clean.score !== g2FromStripped.score) {
      throw new Error('self-test FAILED: stripScorecard did not neutralise a self-contaminating prior block');
    }
    const g2Unstripped = scoreG2(g2Row, contaminated, EMPTY_CHURN_FINDINGS);
    if (g2Unstripped.score === g2Clean.score && g2Unstripped.detail === g2Clean.detail) {
      throw new Error('self-test FAILED: the contamination fixture does not actually contaminate — the RED half of this lock never fires');
    }
  }
  // measureP3Footprint is a MEASUREMENT, not an enforcer — there is no violation
  // to prove it catches (Spec 121 §12b.6 applies to checkers that gate something).
  // The smoke test instead proves it runs against a real artifact and reports a
  // well-formed number, never silently returning garbage.
  const p3Smoke = measureP3Footprint(
    { slug: '__p3_self_test_nonexistent_slug__', relFile: 'scripts/quality/assert-schema.js' },
    { descriptor: null },
  );
  if (typeof p3Smoke.descriptorBytes !== 'number' || p3Smoke.descriptorBytes <= 0 || !/^descriptor=\d+B/.test(p3Smoke.detail)) {
    throw new Error(`self-test FAILED: measureP3Footprint did not produce a well-formed measurement (${JSON.stringify(p3Smoke)})`);
  }
  const g2GoodReport = '## §2. PH-3\n| c | note |\n|---|---|\n| `abc1234` | preserved-in-compute, the rule is DECLARED in notes.json |\n';
  const g2BadReport = '## §2. PH-3\n| c | note |\n|---|---|\n| `abc1234` | preserved-in-compute, nothing more said |\n';
  const g2Good = checkPreservedInComputeHasWhy(g2GoodReport);
  const g2Bad = checkPreservedInComputeHasWhy(g2BadReport);
  if (!g2Good.pass || g2Bad.pass) {
    throw new Error(`self-test FAILED: checkPreservedInComputeHasWhy did not discriminate good/bad fixtures (good=${g2Good.pass}, bad=${g2Bad.pass})`);
  }
  const g4Descriptor = {
    config: { logic_variables: [{ name: 'x_warn_pct', on_invalid: 'default' }] },
    checks: [{ id: 'c1', limit_from_config: 'x_warn_pct' }],
    deviations: [],
  };
  const g4Bad = checkOnInvalidFail(g4Descriptor);
  const g4Covered = checkOnInvalidFail({ ...g4Descriptor, deviations: [{ from: 'on_invalid: "fail" for a declared logic variable', why: 'fixture' }] });
  const g4Good = checkOnInvalidFail({ ...g4Descriptor, config: { logic_variables: [{ name: 'x_warn_pct', on_invalid: 'fail' }] } });
  if (g4Bad.pass || !g4Covered.pass || !g4Good.pass) {
    throw new Error(`self-test FAILED: checkOnInvalidFail did not discriminate fixtures (bad=${g4Bad.pass}, covered=${g4Covered.pass}, good=${g4Good.pass})`);
  }
  // Rule 10 (Spec 124 §2 Rule 10, WF2 C1) — findVerdictDerivationSites, in-memory
  // (Spec 121 §12b.6: proven to fire before it is trusted as evidence).
  // RED: a hand-rolled duplicate cascade, regardless of what it is assigned to.
  {
    const badCascade = "function f(rows) {\n  const x = rows.some((r) => r.status === 'FAIL') ? 'FAIL'\n    : rows.some((r) => r.status === 'WARN') ? 'WARN' : 'PASS';\n  return x;\n}\n";
    const hits = findVerdictDerivationSites(badCascade);
    if (hits.length === 0) {
      throw new Error('self-test FAILED: findVerdictDerivationSites did not fire on a hand-rolled duplicate cascade');
    }
  }
  // RED: a direct, non-literal `verdict =`/`.verdict =` assignment not routed through deriveVerdict.
  {
    const badAssign = "function f(rows, at) {\n  const verdict = computeSomethingElse(rows);\n  at.verdict = verdict;\n  return at;\n}\n";
    const hits = findVerdictDerivationSites(badAssign);
    if (hits.length !== 2) {
      throw new Error(`self-test FAILED: findVerdictDerivationSites did not catch both the "verdict =" declaration and the ".verdict =" assignment (got ${hits.length})`);
    }
  }
  // GREEN: routed through deriveVerdict — never flagged, however it is named/assigned.
  {
    const routed = "function f(rows, at) {\n  const verdict = deriveVerdict(rows);\n  at.verdict = deriveVerdict(rows);\n  return verdict;\n}\n";
    const hits = findVerdictDerivationSites(routed);
    if (hits.length !== 0) {
      throw new Error(`self-test FAILED: findVerdictDerivationSites flagged code that routes through deriveVerdict (${JSON.stringify(hits)})`);
    }
  }
  // GREEN: a hardcoded sentinel literal (e.g. the "no audit_table given at all" default) is not a derivation.
  // GREEN: a plain `X.verdict` alias/read is not an assignment TO verdict.
  {
    const exempt = "function f(payload, built) {\n  const audit = { verdict: 'UNKNOWN', rows: [] };\n  const alias = built.audit_table.verdict;\n  return { audit, alias };\n}\n";
    const hits = findVerdictDerivationSites(exempt);
    if (hits.length !== 0) {
      throw new Error(`self-test FAILED: findVerdictDerivationSites flagged a literal sentinel or a plain property-read alias (${JSON.stringify(hits)})`);
    }
  }
  // checkSelfSkipNeverPass — VRD-SKIP CLOSED 2026-09-09 (Spec 124 §2 Rule 10
  // rung b): now proven GREEN — the real skipRecordsMeta's 'status' row
  // declares WARN and the verdict is genuinely row-derived off it. This
  // flipped WITH the fix, in the same commit (Spec 123 §3.1 pin retired,
  // programme-items.json VRD-SKIP -> BUILT).
  {
    const skip = checkSelfSkipNeverPass();
    if (skip.pass !== true) {
      throw new Error(`self-test FAILED: checkSelfSkipNeverPass no longer reproduces the fix (pass=${skip.pass}) — VRD-SKIP has regressed to the KNOWN-DEFECT; skipRecordsMeta's 'status' row must stay declared WARN`);
    }
  }
  // Rule 11 (Spec 124 §2 Rule 11, WF2 C2) — checkOrderGuaranteesCited, in-memory
  // via the specTextByFile override (no disk I/O — Spec 121 §12b.6).
  {
    // GREEN: no pre_write checks at all — vacuously satisfied.
    const vacuous = checkOrderGuaranteesCited({ identity: { spec: '999' }, checks: [{ id: 'c1', when: 'post' }] });
    if (!vacuous.pass) throw new Error(`self-test FAILED: checkOrderGuaranteesCited did not vacuously pass a descriptor with no pre_write checks (${JSON.stringify(vacuous)})`);

    // GATE H rule 2 (Spec 124 Rule 13; RED direction) — that vacuous pass must
    // NOT be counted as enforcement: a descriptor with 0 pre_write checks maps to
    // `vacuous`, never `enforced-green`.
    if (checkerStatus(vacuous) !== 'vacuous') {
      throw new Error(`self-test FAILED (gate H): a descriptor with 0 pre_write checks must map to 'vacuous', got '${checkerStatus(vacuous)}' — a checker never proven to fire is not a check`);
    }
    // GREEN direction — one CITED pre_write check is genuine enforcement.
    const cited = checkOrderGuaranteesCited(
      { identity: { spec: '999' }, checks: [{ id: 'c1', when: 'pre_write', order_guarantee: { guarantee: 'abort before any write', spec_ref: 'docs/specs/fixture/999_fixture.md', anchor: 'THE ANCHOR TEXT' } }] },
      { 'docs/specs/fixture/999_fixture.md': 'some prose ... THE ANCHOR TEXT ... more prose' },
    );
    if (checkerStatus(cited) !== 'enforced-green') {
      throw new Error(`self-test FAILED (gate H): one cited pre_write check must map to 'enforced-green', got '${checkerStatus(cited)}'`);
    }

    // RED: a pre_write check with NO order_guarantee at all.
    const noGuarantee = checkOrderGuaranteesCited({ identity: { spec: '999' }, checks: [{ id: 'c1', when: 'pre_write' }] });
    if (noGuarantee.pass) throw new Error('self-test FAILED: checkOrderGuaranteesCited did not RED on a pre_write check with no order_guarantee');

    const goodDescriptor = {
      identity: { spec: '999' },
      checks: [{ id: 'c1', when: 'pre_write', order_guarantee: { guarantee: 'abort before any write', spec_ref: 'docs/specs/fixture/999_fixture.md', anchor: 'THE ANCHOR TEXT' } }],
    };
    const fixtureText = { 'docs/specs/fixture/999_fixture.md': 'some prose ... THE ANCHOR TEXT ... more prose' };

    // GREEN: anchor present, spec_ref resolves (via the override map — spec_ref
    // agreement with identity.spec is skipped under the override, by design:
    // that half needs the real docs/specs/ tree, exercised at integration
    // altitude against the real descriptors instead, see step-conformance.infra.test.ts).
    const good = checkOrderGuaranteesCited(goodDescriptor, fixtureText);
    if (!good.pass) throw new Error(`self-test FAILED: checkOrderGuaranteesCited did not pass a well-formed order_guarantee (${JSON.stringify(good)})`);

    // RED: the anchor is NOT present in the cited spec text — a rotted citation.
    const rotted = checkOrderGuaranteesCited(goodDescriptor, { 'docs/specs/fixture/999_fixture.md': 'the anchor text moved or was reworded, and is no longer here verbatim' });
    if (rotted.pass) throw new Error('self-test FAILED: checkOrderGuaranteesCited did not RED on a rotted (no-longer-present) anchor');

    // RED: spec_ref does not resolve at all.
    const unresolved = checkOrderGuaranteesCited(goodDescriptor, { 'docs/specs/fixture/OTHER.md': 'irrelevant' });
    if (unresolved.pass) throw new Error('self-test FAILED: checkOrderGuaranteesCited did not RED on an unresolved spec_ref');

    // Ask 6 amendment (pilot 9 commit 1) — spec-qualified anchors, exercised
    // against the REAL docs/specs/ tree (specTextByFile = null / omitted):
    // rule (d)'s spec_ref-agreement half is a no-op under the fixture override
    // (see the comment on `good`, above), so these three cases need real files.
    const SPEC_78_REL_FIXTURE = 'docs/specs/01-pipeline/78_optimal_lot_configuration.md';
    const multiSpecDescriptor = (anchor) => ({
      identity: { spec: '65' }, // enrich_parcels's own identity.spec — NOT 78
      checks: [{ id: 'pass5_post_commit_read_order', when: 'pre_write', order_guarantee: {
        guarantee: 'a same-txn read would be invisible', spec_ref: SPEC_78_REL_FIXTURE, anchor,
      } }],
    });

    // RED (control, unchanged behavior): an UNQUALIFIED anchor whose spec_ref
    // points at Spec 78 while identity.spec is "65" still disagrees under rule
    // (d) — qualifying the anchor is what makes this legal, not merely citing 78.
    const unqualifiedMultiSpec = checkOrderGuaranteesCited(multiSpecDescriptor('read would be invisible'));
    if (unqualifiedMultiSpec.pass) throw new Error(`self-test FAILED: checkOrderGuaranteesCited did not RED on an unqualified anchor whose spec_ref disagrees with identity.spec (${JSON.stringify(unqualifiedMultiSpec)})`);

    // GREEN: the SAME anchor text, qualified "78:...", resolves against Spec 78
    // (its own literal text) and agrees with spec_ref via the qualifier, not
    // identity.spec — identity.spec "65" is never consulted for this check.
    const qualifiedMultiSpec = checkOrderGuaranteesCited(multiSpecDescriptor('78:read would be invisible'));
    if (!qualifiedMultiSpec.pass) throw new Error(`self-test FAILED: checkOrderGuaranteesCited did not GREEN a qualified anchor citing its own spec_ref's real spec (${JSON.stringify(qualifiedMultiSpec)})`);

    // RED: a qualifier naming a spec number that resolves to no file at all.
    const badQualifier = checkOrderGuaranteesCited(multiSpecDescriptor('999999:read would be invisible'));
    if (badQualifier.pass) throw new Error('self-test FAILED: checkOrderGuaranteesCited did not RED on an anchor qualifier naming a nonexistent spec number');

    // M6 widening (2026-09-10, WF2 "Specs 122/123/124 grounding" panel finding):
    // `resolveSpecFileForNumber`'s `^N_` regex can never match an `Na_` appendix
    // sibling, so an anchor whose text moved from Spec 122 into 122a used to read
    // as a rotted citation even though the text still exists, one file over.
    // specTextByFile's `appendix:<N>` key stands in for the real 122a file (the
    // fixture proves the FALLBACK logic in-memory, not the disk resolver — that
    // half is exercised for real by src/tests/spec-split.infra.test.ts, which
    // spawns this file's own checker sibling against the real 122/122a tree).
    const movedAnchorDescriptor = {
      identity: { spec: '122' },
      checks: [{ id: 'moved_anchor_check', when: 'pre_write', order_guarantee: {
        guarantee: 'a rule that moved into the appendix', spec_ref: 'docs/specs/01-pipeline/122_pipeline_step_optimization.md',
        anchor: '122:the anchor text moved to 122a',
      } }],
    };
    const beforeWidening = checkOrderGuaranteesCited(movedAnchorDescriptor, {
      'docs/specs/01-pipeline/122_pipeline_step_optimization.md': 'no trace of that anchor here anymore',
    });
    if (beforeWidening.pass) throw new Error('self-test FAILED: checkOrderGuaranteesCited GREENed with no appendix text available at all — the fallback must not fabricate a match');
    const afterWidening = checkOrderGuaranteesCited(movedAnchorDescriptor, {
      'docs/specs/01-pipeline/122_pipeline_step_optimization.md': 'no trace of that anchor here anymore',
      'appendix:122': 'moved here: the anchor text moved to 122a — verbatim',
    });
    if (!afterWidening.pass) throw new Error(`self-test FAILED: checkOrderGuaranteesCited did not GREEN once the anchor was found in the 122a appendix fallback (${JSON.stringify(afterWidening)})`);
  }
  // Rule 12 (Spec 124 §2 Rule 12, WF2 C3) — checkInterruptedPostureTruthful +
  // runnerReachability, in-memory via a synthetic index.js source override.
  {
    // (a) DECLARATION half — a destructive retraction target with no truthful
    // recovery.interrupted is RED, independent of shape/reachability.
    const destructiveNoDecl = checkInterruptedPostureTruthful({
      outputs: { writes: [{ table: 't', retract: 'all' }] },
      recovery: { interrupted: 'none' },
      execution: { shape: 'cascade' },
    });
    if (destructiveNoDecl.pass) throw new Error('self-test FAILED: checkInterruptedPostureTruthful did not RED a destructive retraction target declaring recovery.interrupted "none"');

    // GREEN: no destructive retraction target at all, interrupted "none" — legal.
    const noTarget = checkInterruptedPostureTruthful({
      outputs: { writes: [{ table: 't', retract: 'departed' }] },
      recovery: { interrupted: 'none' },
      execution: { shape: 'ingest' },
    });
    if (!noTarget.pass) throw new Error(`self-test FAILED: checkInterruptedPostureTruthful RED with no destructive retraction target (${JSON.stringify(noTarget)})`);

    // (b) REACHABILITY half — the exact PRE-fix runMaterializePhase shape
    // (bypassed omits interruptedRetraction entirely): RED.
    const preFixMaterializeSource =
      'async function runMaterializePhase({ descriptor, pool, overrides, ownRunId, clockNow }) {\n' +
      '  const bypassed = overrides.force_full === true;\n' +
      '  const gatedSkip = await staleness.ledgerGatedSkip(pool, descriptor, { now: clockNow, bypassed });\n' +
      '  return gatedSkip;\n' +
      '}\n';
    const preFixRed = checkInterruptedPostureTruthful(
      { outputs: { writes: [{ table: 't', retract: 'all' }] }, recovery: { interrupted: 'force_full_on_next_run' }, execution: { shape: 'materialize' } },
      preFixMaterializeSource,
    );
    if (preFixRed.pass) throw new Error(`self-test FAILED: checkInterruptedPostureTruthful did not RED the pre-fix runMaterializePhase shape (bypassed omits interruptedRetraction) (${JSON.stringify(preFixRed)})`);

    // GREEN: the real, POST-fix shape (bypassed folds interruptedRetraction).
    const postFixMaterializeSource =
      'async function runMaterializePhase({ descriptor, pool, overrides, ownRunId, clockNow }) {\n' +
      '  const interruptedRetraction = await staleness.detectInterruptedRetraction(pool, descriptor, { ownRunId });\n' +
      '  const bypassed = overrides.force_full === true || interruptedRetraction.interrupted;\n' +
      '  const gatedSkip = await staleness.ledgerGatedSkip(pool, descriptor, { now: clockNow, bypassed });\n' +
      '  return gatedSkip;\n' +
      '}\n';
    const postFixGreen = checkInterruptedPostureTruthful(
      { outputs: { writes: [{ table: 't', retract: 'all' }] }, recovery: { interrupted: 'force_full_on_next_run' }, execution: { shape: 'materialize' } },
      postFixMaterializeSource,
    );
    if (!postFixGreen.pass) throw new Error(`self-test FAILED: checkInterruptedPostureTruthful did not pass the post-fix runMaterializePhase shape (${JSON.stringify(postFixGreen)})`);

    // GREEN: a LINK-shaped runner with no ledgerGatedSkip at all, calling
    // selectMode unconditionally — reachable via selectMode's own internal fold.
    const linkSource = 'async function runLinkPhase({ descriptor, pool, ownRunId }) {\n  const gate = await staleness.selectMode({ descriptor, pool, ownRunId });\n  return gate;\n}\n';
    const linkGreen = checkInterruptedPostureTruthful(
      { outputs: { writes: [{ table: 't', retract: 'all' }] }, recovery: { interrupted: 'force_full_on_next_run' }, execution: { shape: 'link' } },
      linkSource,
    );
    if (!linkGreen.pass) throw new Error(`self-test FAILED: checkInterruptedPostureTruthful did not pass a link-shaped runner reaching selectMode unconditionally (${JSON.stringify(linkGreen)})`);

    // RED: a shape whose runner reaches NEITHER ledgerGatedSkip nor selectMode.
    const deadSource = 'async function runRecorderPhase({ descriptor, pool }) {\n  return { ok: true };\n}\n';
    const deadRed = checkInterruptedPostureTruthful(
      { outputs: { writes: [{ table: 't', retract: 'all' }] }, recovery: { interrupted: 'force_full_on_next_run' }, execution: { shape: 'recorder' } },
      deadSource,
    );
    if (deadRed.pass) throw new Error(`self-test FAILED: checkInterruptedPostureTruthful did not RED a runner reaching neither ledgerGatedSkip nor selectMode (${JSON.stringify(deadRed)})`);

    // RED: the exact PRE-fix runIngestPhase shape — the INGESTOR fourth branch
    // (row 3.2 ②). `const forced = overrides.force_run === true;` with NO
    // detectInterruptedRetraction call and no `interruptedRetraction` token at
    // all: the tier-1/tier-2 staleness gate cannot see a crashed prior run
    // (the LW-D20 recurrence shape, under INGEST's own `forced` vocabulary).
    const preFixIngestSource =
      'async function runIngestPhase({ descriptor, pool, overrides, ownRunId }) {\n' +
      '  const forced = overrides.force_run === true;\n' +
      '  const plan = write.buildWritePlan(writeSpec, descriptor);\n' +
      '  return plan;\n' +
      '}\n';
    const preFixIngestRed = checkInterruptedPostureTruthful(
      { outputs: { writes: [{ table: 't', retract: 'all' }] }, recovery: { interrupted: 'force_full_on_next_run' }, execution: { shape: 'ingest' } },
      preFixIngestSource,
    );
    if (preFixIngestRed.pass) throw new Error(`self-test FAILED: checkInterruptedPostureTruthful did not RED the pre-fix runIngestPhase shape (forced omits interruptedRetraction) (${JSON.stringify(preFixIngestRed)})`);

    // GREEN: the real, POST-fix INGEST shape — detectInterruptedRetraction is
    // called and its `.interrupted` is folded into the SAME `forced` decision
    // that bypasses the tier-1/tier-2 gate `overrides.force_run` bypasses.
    const postFixIngestSource =
      'async function runIngestPhase({ descriptor, pool, overrides, ownRunId }) {\n' +
      '  const interruptedRetraction = await staleness.detectInterruptedRetraction(pool, descriptor, { ownRunId });\n' +
      '  const forced = overrides.force_run === true || interruptedRetraction.interrupted === true;\n' +
      '  const plan = write.buildWritePlan(writeSpec, descriptor);\n' +
      '  return plan;\n' +
      '}\n';
    const postFixIngestGreen = checkInterruptedPostureTruthful(
      { outputs: { writes: [{ table: 't', retract: 'all' }] }, recovery: { interrupted: 'force_full_on_next_run' }, execution: { shape: 'ingest' } },
      postFixIngestSource,
    );
    if (!postFixIngestGreen.pass) throw new Error(`self-test FAILED: checkInterruptedPostureTruthful did not pass the post-fix runIngestPhase shape (forced folds interruptedRetraction) (${JSON.stringify(postFixIngestGreen)})`);
  }
  // HB-1 (Spec 124 §2 Rule 12, WF1 "conversion roadmap" commit 3, 2026-09-10)
  // — checkHeartbeatWholeStep + heartbeatReachability, in-memory via a
  // synthetic index.js source override (mirrors Rule 12's own self-test
  // shape immediately above).
  {
    // applies_when scoping — a non-"enrich" shape is not applicable at all,
    // regardless of the (irrelevant) synthetic body, and must PASS (never a
    // silent exemption disguised as red).
    const notApplicable = checkHeartbeatWholeStep({ execution: { shape: 'link' } }, 'async function runLinkPhase() {}\n');
    if (!notApplicable.pass || notApplicable.applicable) throw new Error(`self-test FAILED: checkHeartbeatWholeStep must be pass:true, applicable:false for a non-"enrich" shape (${JSON.stringify(notApplicable)})`);

    // RED — an "enrich"-shaped runner missing BOTH the onProgress seam and the periodic ticker.
    const hb1DeadSource = 'async function runEnrichPhase({ descriptor, pool }) {\n  return { ok: true };\n}\n';
    const hb1Red = checkHeartbeatWholeStep({ execution: { shape: 'enrich' } }, hb1DeadSource);
    if (hb1Red.pass || !hb1Red.applicable) throw new Error(`self-test FAILED: checkHeartbeatWholeStep did not RED an "enrich" runner with no heartbeat seam at all (${JSON.stringify(hb1Red)})`);

    // RED — onProgress wired but NO periodic ticker (phase-boundary-only, the exact EP-D15 defect).
    const hb1PartialSource = 'async function runEnrichPhase({ ctx }) {\n  const passCtx = { onProgress: (n) => { rowsProcessed = n; } };\n  return passCtx;\n}\n';
    const hb1Partial = checkHeartbeatWholeStep({ execution: { shape: 'enrich' } }, hb1PartialSource);
    if (hb1Partial.pass) throw new Error(`self-test FAILED: checkHeartbeatWholeStep did not RED an onProgress-only runner with no periodic ticker (${JSON.stringify(hb1Partial)})`);

    // GREEN — the REAL runEnrichPhase source (both the onProgress seam and startHeartbeatTicker exist live).
    const realIndexSource = readFileSync(path.join(REPO_ROOT, 'scripts/lib/step/index.js'), 'utf8');
    const hb1Green = checkHeartbeatWholeStep({ execution: { shape: 'enrich' } }, realIndexSource);
    if (!hb1Green.pass) throw new Error(`self-test FAILED: checkHeartbeatWholeStep did not pass against the REAL scripts/lib/step/index.js runEnrichPhase (${JSON.stringify(hb1Green)})`);
  }
  // CEIL-1 (Spec 124 §2 Rule 12, WF1 "conversion roadmap" commit 3,
  // 2026-09-10) — checkStatementCeilingEveryPhase + statementCeilingReachability.
  {
    const notApplicable = checkStatementCeilingEveryPhase({ execution: { shape: 'cascade' } }, 'async function runCascadePhase() {}\n');
    if (!notApplicable.pass || notApplicable.applicable) throw new Error(`self-test FAILED: checkStatementCeilingEveryPhase must be pass:true, applicable:false for a non-"enrich" shape (${JSON.stringify(notApplicable)})`);

    // RED — no ceiling bound anywhere.
    const ceil1DeadSource = 'async function runEnrichPhase({ descriptor, pool }) {\n  return { ok: true };\n}\n';
    const ceil1Red = checkStatementCeilingEveryPhase({ execution: { shape: 'enrich' } }, ceil1DeadSource);
    if (ceil1Red.pass || !ceil1Red.applicable) throw new Error(`self-test FAILED: checkStatementCeilingEveryPhase did not RED an "enrich" runner with no ceiling bind at all (${JSON.stringify(ceil1Red)})`);

    // RED — the shared-txn passes bind a ceiling, but the post_commit client never does (the exact EP-D16 defect, pre-fix).
    const ceil1PartialSource = 'async function runEnrichPhase({ client, postClient }) {\n  await client.query(`SET LOCAL statement_timeout = 1`);\n  await client.query(`SET LOCAL lock_timeout = 1`);\n  await postClient.query(`BEGIN`);\n  return true;\n}\n';
    const ceil1Partial = checkStatementCeilingEveryPhase({ execution: { shape: 'enrich' } }, ceil1PartialSource);
    if (ceil1Partial.pass) throw new Error(`self-test FAILED: checkStatementCeilingEveryPhase did not RED a runner whose post_commit client binds no session-level ceiling (${JSON.stringify(ceil1Partial)})`);

    // GREEN — the REAL runEnrichPhase source (shared-txn SET LOCAL + postClient's own SET statement_timeout, EP-D16).
    const realIndexSource = readFileSync(path.join(REPO_ROOT, 'scripts/lib/step/index.js'), 'utf8');
    const ceil1Green = checkStatementCeilingEveryPhase({ execution: { shape: 'enrich' } }, realIndexSource);
    if (!ceil1Green.pass) throw new Error(`self-test FAILED: checkStatementCeilingEveryPhase did not pass against the REAL scripts/lib/step/index.js runEnrichPhase (${JSON.stringify(ceil1Green)})`);
  }
  // COUNTER-ROOT (fast invariant #26, WF3 2026-09-17) — parseCounterScopeRoots
  // against the REAL runner + checkCounterSourceRoots both directions on in-memory
  // fixture rows. The RED arm is the live defect it was written for, reproduced
  // byte-for-byte: `enrich_parcels`' three pre-fix `compute.*` sources.
  {
    const realIndexSource = readFileSync(path.join(REPO_ROOT, 'scripts/lib/step/index.js'), 'utf8');
    const parsed = parseCounterScopeRoots(realIndexSource);
    if (parsed.error) throw new Error(`self-test FAILED: parseCounterScopeRoots could not read the REAL counterScope (${parsed.error})`);
    // The parse must be a MEASUREMENT of the runner, not a shrug: the enrich branch
    // genuinely builds {matched, written}, and the link branch genuinely adds
    // cumulative/gate. If either stops being true the checker must say so here.
    if (JSON.stringify([...parsed.rootsByShape.enrich].sort()) !== '["matched","written"]') {
      throw new Error(`self-test FAILED: counterScope's enrich branch no longer builds {matched, written} (${JSON.stringify(parsed.rootsByShape.enrich)})`);
    }
    if (!parsed.rootsByShape.ingest.includes('acquired')) {
      throw new Error(`self-test FAILED: counterScope's ingest branch no longer builds an "acquired" root (${JSON.stringify(parsed.rootsByShape.ingest)})`);
    }
    // RED — the live defect: an enrich step declaring the bare `compute.*` root.
    const bare = checkCounterSourceRoots(
      [{ slug: 'enrich_parcels', shape: 'enrich', inferred: false, sources: [
        { slot: 'records_total', source: 'compute.total_parcels_scanned' },
        { slot: 'records_new', source: 'compute.records_new_aggregate' },
        { slot: 'records_updated', source: 'compute.records_updated_aggregate' },
      ] }],
      parsed.rootsByShape,
    );
    if (bare.pass || JSON.stringify(bare.blockedSlugs) !== '["enrich_parcels"]') {
      throw new Error(`self-test FAILED: checkCounterSourceRoots did not RED a bare "compute.*" source on an enrich step, scoped to its slug (${JSON.stringify(bare)})`);
    }
    if (!bare.detail.includes('3 declared counter source(s)')) {
      throw new Error(`self-test FAILED: checkCounterSourceRoots must name EVERY mis-rooted slot, not just the first (${bare.detail})`);
    }
    // GREEN — the same three slots re-rooted at the block's real home.
    const fixed = checkCounterSourceRoots(
      [{ slug: 'enrich_parcels', shape: 'enrich', inferred: false, sources: [
        { slot: 'records_total', source: 'matched.compute.total_parcels_scanned' },
        { slot: 'records_new', source: 'matched.compute.records_new_aggregate' },
        { slot: 'records_updated', source: 'matched.compute.records_updated_aggregate' },
      ] }],
      parsed.rootsByShape,
    );
    if (!fixed.pass || fixed.blockedSlugs.length !== 0) throw new Error(`self-test FAILED: checkCounterSourceRoots must PASS "matched.compute.*" on an enrich step (${JSON.stringify(fixed)})`);
    // GREEN — `load_ravines`' INGESTOR root. The flat {matched, written, records_meta}
    // allowlist this invariant was first drafted as would have false-RED this line.
    const ingest = checkCounterSourceRoots(
      [{ slug: 'load_ravines', shape: 'ingest', inferred: true, sources: [
        { slot: 'records_total', source: 'acquired.feature_count' },
        { slot: 'records_new', source: 'written.inserted' },
      ] }],
      parsed.rootsByShape,
    );
    if (!ingest.pass) throw new Error(`self-test FAILED: checkCounterSourceRoots false-RED an ingest step's legitimate "acquired.*" root (${JSON.stringify(ingest)})`);
    // RED — the same `acquired.*` root on a shape whose branch never builds it.
    const wrongShape = checkCounterSourceRoots(
      [{ slug: 'refresh_snapshot', shape: 'recorder', inferred: false, sources: [{ slot: 'records_total', source: 'acquired.feature_count' }] }],
      parsed.rootsByShape,
    );
    if (wrongShape.pass) throw new Error(`self-test FAILED: checkCounterSourceRoots passed an "acquired.*" root on a recorder step, whose counterScope has no such key (${JSON.stringify(wrongShape)})`);
    // GREEN — records_meta resolves for EVERY shape (deriveCounters spreads it in),
    // including the ASSERT path where counterScope is null (shape resolves to null).
    const assertShape = checkCounterSourceRoots(
      [{ slug: 'assert_engine_health', shape: null, inferred: false, sources: [{ slot: 'records_total', source: 'records_meta.' + 'tables_checked' }] }], // §2 2.4: split so gate D's scan does not read this self-test literal as a consumer
      parsed.rootsByShape,
    );
    if (!assertShape.pass) throw new Error(`self-test FAILED: checkCounterSourceRoots must PASS a records_meta.* source on the ASSERT path (${JSON.stringify(assertShape)})`);
    // RED — the ASSERT path resolves NOTHING but records_meta, so a `matched.*` source there is null.
    const assertMatched = checkCounterSourceRoots(
      [{ slug: 'assert_engine_health', shape: null, inferred: false, sources: [{ slot: 'records_total', source: 'matched.anything' }] }],
      parsed.rootsByShape,
    );
    if (assertMatched.pass) throw new Error(`self-test FAILED: checkCounterSourceRoots passed a "matched.*" source on the ASSERT path, where counterScope is null (${JSON.stringify(assertMatched)})`);
    // The two VACUITY guards — a parser reading nothing must FAIL, never green-by-silence.
    const noBlock = parseCounterScopeRoots('function runWithPool() { return null; }\n');
    if (!noBlock.error) throw new Error('self-test FAILED: parseCounterScopeRoots did not error on a source with no counterScope assignment');
    const unknownBranch = parseCounterScopeRoots('const counterScope = teleport\n  ? { matched: teleport.matched }\n  : null;\n');
    if (!unknownBranch.error || !unknownBranch.error.includes('teleport')) {
      throw new Error(`self-test FAILED: parseCounterScopeRoots did not name an unknown counterScope branch variable (${JSON.stringify(unknownBranch)})`);
    }
    const errored = checkCounterSourceRoots([], {}, 'synthetic parse failure');
    if (errored.pass) throw new Error('self-test FAILED: checkCounterSourceRoots must FAIL when the parse errored, never pass on an empty root map');
  }
  // ROW-ERROR-GATE (fast invariant #27, Spec 124 R-AX, WF2 "runner row-error policy",
  // 2026-09-21) — checkRowErrorGate, both directions on in-memory fixture rows.
  {
    // L4.1 RED — ref names a check id that does not exist in the descriptor.
    const missingRef = checkRowErrorGate([{ slug: 'x', onRowError: 'skip', hasWhy: true, livenessKindOk: true, ref: 'no_such_check', refFound: false, refSeverity: null, refHasLimit: false }]);
    if (missingRef.pass || JSON.stringify(missingRef.blockedSlugs) !== '["x"]' || !missingRef.detail.includes('does not resolve')) {
      throw new Error(`self-test FAILED: checkRowErrorGate did not RED an on_row_error_why.liveness.ref that names no real check (${JSON.stringify(missingRef)})`);
    }
    // L4.2 RED — the cited check exists but is WARN, not FAIL.
    const warnSeverity = checkRowErrorGate([{ slug: 'y', onRowError: 'skip', hasWhy: true, livenessKindOk: true, ref: 'some_check', refFound: true, refSeverity: 'WARN', refHasLimit: true }]);
    if (warnSeverity.pass || JSON.stringify(warnSeverity.blockedSlugs) !== '["y"]' || !warnSeverity.detail.includes('WARN')) {
      throw new Error(`self-test FAILED: checkRowErrorGate did not RED a cited check whose severity is WARN, not FAIL (${JSON.stringify(warnSeverity)})`);
    }
    // RED — the cited check is FAIL-severity but carries no limit at all (no real bound).
    const noLimit = checkRowErrorGate([{ slug: 'z', onRowError: 'quarantine', hasWhy: true, livenessKindOk: true, ref: 'some_check', refFound: true, refSeverity: 'FAIL', refHasLimit: false }]);
    if (noLimit.pass || JSON.stringify(noLimit.blockedSlugs) !== '["z"]' || !noLimit.detail.includes('no limit')) {
      throw new Error(`self-test FAILED: checkRowErrorGate did not RED a FAIL-severity cited check with no limit (${JSON.stringify(noLimit)})`);
    }
    // RED — on_row_error_why missing entirely (belt-and-braces; the schema conditional
    // should already refuse this descriptor, but the invariant must not silently pass it).
    const noWhy = checkRowErrorGate([{ slug: 'w', onRowError: 'skip', hasWhy: false, livenessKindOk: false, ref: null, refFound: false, refSeverity: null, refHasLimit: false }]);
    if (noWhy.pass || JSON.stringify(noWhy.blockedSlugs) !== '["w"]') {
      throw new Error(`self-test FAILED: checkRowErrorGate did not RED a skip declaration with no on_row_error_why at all (${JSON.stringify(noWhy)})`);
    }
    // L4.4 GREEN — the live shape: a real FAIL-severity, bound-carrying check cited.
    const liveShape = checkRowErrorGate([
      { slug: 'load_ravines', onRowError: 'skip', hasWhy: true, livenessKindOk: true, ref: 'ravine_geometry_skipped_pct', refFound: true, refSeverity: 'FAIL', refHasLimit: true },
      { slug: 'compute_parcel_cost_estimates', onRowError: 'skip', hasWhy: true, livenessKindOk: true, ref: 'engine_error_count', refFound: true, refSeverity: 'FAIL', refHasLimit: true },
      { slug: 'enrich_parcels', onRowError: 'skip', hasWhy: true, livenessKindOk: true, ref: 'opt_config_engine_errors', refFound: true, refSeverity: 'FAIL', refHasLimit: true },
    ]);
    if (!liveShape.pass || liveShape.blockedSlugs.length !== 0) throw new Error(`self-test FAILED: checkRowErrorGate must PASS the three live skip declarations, each citing a real FAIL-severity, bound-carrying check (${JSON.stringify(liveShape)})`);
    // L4.5 GREEN — vacuous on fail_fast (no demand at all — compute_centroids' own shape).
    const notApplicable = checkRowErrorGate([{ slug: 'compute_centroids', onRowError: 'fail_fast', hasWhy: false, livenessKindOk: false, ref: null, refFound: false, refSeverity: null, refHasLimit: false }]);
    if (!notApplicable.pass || notApplicable.blockedSlugs.length !== 0 || !notApplicable.detail.includes('not applicable')) {
      throw new Error(`self-test FAILED: checkRowErrorGate must be vacuous (PASS, "not applicable") on a fail_fast declaration, never demand a why it does not need (${JSON.stringify(notApplicable)})`);
    }
  }
  // CLOSED-BOUND (fast invariant #28, Spec 124 §5 R-BA gate A, WF2 "standardized
  // gates", 2026-09-25) — the closed-bound answer set + the orphan direction live
  // entirely in scripts/analysis/gates/closed-bounds.mjs (its own selfTest, run
  // here so this file's single `selfTest()` entry point covers it too).
  closedBoundsSelfTest();
  // NOTES-CAP (fast invariant #45) — its fixtures live in scripts/analysis/gates/notes-cap.mjs.
  notesCapSelfTest();
  // SCHEMA-HOMES (fast invariant #46, report-only) — its fixtures live in scripts/analysis/gates/schema-homes.mjs.
  schemaHomesSelfTest();
  // MODE-EMITS-TYPE (fast invariant #47) — its fixtures live in scripts/analysis/gates/mode-emits-type.mjs.
  modeEmitsTypeSelfTest();
  // LOGIC-VERSION (fast invariant #48) — its fixtures live in scripts/analysis/gates/logic-version.mjs.
  logicVersionSelfTest();
  // TERMINALS-RECORDS-META (fast invariant #49) — its fixtures live in scripts/analysis/gates/terminals-records-meta.mjs.
  terminalsRecordsMetaSelfTest();
  // ADMIN-REGISTRATION (fast invariant #51, R-DL/R-DW) — its fixtures live in scripts/analysis/gates/admin-registration.mjs.
  adminRegistrationSelfTest();
  // ON-INVALID-CLOSED (fast invariant #29, Spec 124 §5 R-BA gate B, Rule 3,
  // §5 R-G, WF2 "standardized gates", 2026-09-26) — the closed on_invalid answer
  // set + the orphan direction live entirely in scripts/analysis/gates/on-invalid.mjs
  // (its own selfTest, run here so this file's single `selfTest()` entry point
  // covers it too).
  onInvalidSelfTest();
  // EMITS-EQUIV (fast invariant #30, Spec 124 §5 R-BA gate C, Rule 1, §5 R-X,
  // Spec 122 §6.2, WF2 "standardized gates", 2026-09-27) — the declared-emits vs
  // emitted-records_meta answer set + the orphan direction live entirely in
  // scripts/analysis/gates/emits-equiv.mjs (its own selfTest, run here so this
  // file's single `selfTest()` entry point covers it too).
  emitsEquivSelfTest();
  // CONSUMER-REGISTRY (fast invariant #31, Spec 124 §5 R-BA gate D, §5 R-T,
  // Rule 10, WF2 "standardized gates", 2026-09-26) — the generated-registry
  // present+typed answer set, the completeness scan, and the orphan direction
  // live entirely in scripts/analysis/gates/consumer-registry.mjs (its own
  // selfTest, run here so this file's single `selfTest()` entry point covers
  // it too).
  consumerRegistrySelfTest();
  // COMPUTE-LITERALS (fast invariant #32, Spec 124 §5 R-BA gate E, Rule 2,
  // Rule 3, WF2 "standardized gates", 2026-09-26) — the 5-rule-id answer set +
  // the ledger-filter + the orphan direction live entirely in
  // scripts/analysis/gates/compute-literals.mjs (its own selfTest, run here so
  // this file's single `selfTest()` entry point covers it too).
  computeLiteralsSelfTest();
  // Spec 124 R-EB: the gate E estate arm and the one gate/tooling variable reader.
  estateLiteralsSelfTest();
  gateVariablesSelfTest();
  // Spec 124 R-EC: the pre-commit budget (fast invariant #52).
  precommitBudgetSelfTest();
  // SCORE-FLOOR + LF-ONLY (fast invariant #37, Spec 124 §5 R-BA gate F, Spec
  // 123 §6, WF2 "standardized gates", 2026-09-26) — the 14/17 hard-stop
  // decision, the LF-only answer set, and both orphan directions live entirely
  // in scripts/analysis/gates/score-floor.mjs (its own selfTest, run here so
  // this file's single `selfTest()` entry point covers it too).
  scoreFloorSelfTest();
  // CAPTURE-NONZERO/FRESHNESS/EXPLAINED (fast invariants #38-#40, Spec 124 §5
  // R-BA gate G, R-C, Spec 122 §5.3, Spec 123 §6 G8, WF2 "standardized gates",
  // 2026-09-26) — the three closed answer sets + the orphan directions live
  // entirely in scripts/analysis/gates/captures.mjs (its own selfTest, run
  // here so this file's single `selfTest()` entry point covers it too).
  capturesSelfTest();
  // BANNED-COVERAGE/STALENESS-DISPOSITION/CENSUS-PARITY/DEFECT-ID-UNIQUENESS
  // (fast invariants #33-#36, Spec 124 §5 R-BA gate I, Rule 9, §5 R-X, R-AO,
  // Spec 123 §3.1, WF2 "standardized gates", 2026-09-26) — the four closed
  // answer sets live entirely in scripts/analysis/gates/registries.mjs (its
  // own selfTest, run here so this file's single `selfTest()` entry point
  // covers it too).
  registriesSelfTest();
  // RED-EVIDENCE (fast invariant #41, Spec 124 §5 R-BA gate K, Spec 123 §6
  // G7, operator decision 3, 2026-09-26) — the closed answer set + both
  // orphan directions live entirely in scripts/analysis/gates/red-evidence.mjs
  // (its own selfTest, run here so this file's single `selfTest()` entry
  // point covers it too).
  redEvidenceSelfTest();
  netNewSelfTest();
  // GATE V (Spec 124 §5 R-BA) — the five-word STANDARDIZED/OBSERVABLE/
  // SCALABLE/UNDERSTANDABLE/ACCURATE per-step verdict, derived only from the
  // gates above's own already-computed results (own selfTest, defined in
  // this file, run here so `--self-test-only` covers it too).
  fiveWordSelfTest();
  // GATE G2 (Fold GC-4) — libStagedSelectsAll both directions.
  if (!libStagedSelectsAll(['scripts/lib/step/verdict.js'])) {
    throw new Error('self-test FAILED (gate G2): a staged scripts/lib/step/** path must select the whole registry');
  }
  if (libStagedSelectsAll(['docs/specs/01-pipeline/124_step_standard_policy.md'])) {
    throw new Error('self-test FAILED (gate G2): a non-lib-step staged path must NOT select the whole registry');
  }
  // CHAIN-TOOLING part 1 (Spec 124 R-DJ): every registry input selects the whole registry; a step's
  // own report or a src/ file does not.
  for (const p of ['scripts/steps/_schema/standard-gates-ledger.json', 'docs/reports/golden/parcels/recapture.json',
    'docs/reports/defect-ledger.md', 'scripts/analysis/gates/witness.mjs']) {
    if (!libStagedSelectsAll([p])) throw new Error(`self-test FAILED (R-DJ): registry input ${p} must select the whole registry`);
  }
  for (const p of ['docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md', 'src/app/page.tsx', 'docs/reports/golden-notes.md']) {
    if (libStagedSelectsAll([p])) throw new Error(`self-test FAILED (R-DJ): ${p} is not a registry input`);
  }
  // GOLD-PRE-FRESH (fast invariant #22, C4 step H commit 2, Spec 124 R-AC,
  // 2026-09-11) — checkPreCapturesRecoverable, proven both directions on
  // in-memory git-state fixtures (the probe itself, captureGitState, is locked
  // against a throwaway git repo in src/tests/capture-harness-overwrite.infra.test.ts).
  {
    const ok = (file) => ({ file, exists: true, tracked: true, worktreeClean: true });
    // GREEN — every PRE capture tracked + clean.
    const green = checkPreCapturesRecoverable([{ slug: 'a', files: [ok('a/pre/x.json'), ok('a/pre/y.json')] }, { slug: 'b', files: [ok('b/pre/x.json')] }]);
    if (!green.pass || green.blockedSlugs.length !== 0) throw new Error(`self-test FAILED: checkPreCapturesRecoverable must PASS when every PRE capture is tracked+clean (${JSON.stringify(green)})`);
    // RED — one untracked PRE (the never-committed reference).
    const redUntracked = checkPreCapturesRecoverable([{ slug: 'a', files: [ok('a/pre/x.json'), { file: 'a/pre/new.json', exists: true, tracked: false, worktreeClean: true }] }, { slug: 'b', files: [ok('b/pre/x.json')] }]);
    if (redUntracked.pass || JSON.stringify(redUntracked.blockedSlugs) !== '["a"]') throw new Error(`self-test FAILED: checkPreCapturesRecoverable did not RED an untracked PRE capture scoped to its slug (${JSON.stringify(redUntracked)})`);
    // RED — one tracked-but-modified PRE (worktree != index).
    const redDirty = checkPreCapturesRecoverable([{ slug: 'b', files: [{ file: 'b/pre/x.json', exists: true, tracked: true, worktreeClean: false }] }]);
    if (redDirty.pass || !redDirty.detail.includes('worktree differs')) throw new Error(`self-test FAILED: checkPreCapturesRecoverable did not RED a worktree-modified PRE capture (${JSON.stringify(redDirty)})`);
    // RED — a converted step with NO PRE capture at all is never a vacuous pass.
    const redNone = checkPreCapturesRecoverable([{ slug: 'c', files: [] }]);
    if (redNone.pass || JSON.stringify(redNone.blockedSlugs) !== '["c"]') throw new Error(`self-test FAILED: checkPreCapturesRecoverable must RED a converted step with no PRE capture on disk (${JSON.stringify(redNone)})`);
    // Spec 124 R-DK: an ACCEPTED net-new step with no pre/ passes and is named; a refused one is RED by name.
    const nnOk = checkPreCapturesRecoverable([{ slug: 'n', files: [] }], new Map([['n', { netNew: true, ok: true, why: NET_NEW_TAG }]]));
    if (!nnOk.pass || !nnOk.detail.includes(NET_NEW_TAG)) throw new Error(`self-test FAILED: an accepted net-new step must pass #22 and be named (${JSON.stringify(nnOk)})`);
    const nnRefused = checkPreCapturesRecoverable([{ slug: 'n', files: [] }], new Map([['n', { netNew: true, ok: false, why: 'legacy:"none" refused — x' }]]));
    if (nnRefused.pass || !nnRefused.detail.includes('refused')) throw new Error(`self-test FAILED: a refused net-new row must RED #22 by name (${JSON.stringify(nnRefused)})`);
    const nnOther = checkPreCapturesRecoverable([{ slug: 'c', files: [] }], new Map([['n', { netNew: true, ok: true, why: NET_NEW_TAG }]]));
    if (nnOther.pass) throw new Error('self-test FAILED: the net-new branch must not exempt a different slug with no PRE');
    const nnWithPre = checkPreCapturesRecoverable([{ slug: 'n', files: [ok('n/pre/x.json')] }], new Map([['n', { netNew: true, ok: true, why: NET_NEW_TAG }]]));
    if (nnWithPre.pass || !nnWithPre.detail.includes('R-CS forbids')) throw new Error(`self-test FAILED: a net-new step with a PRE file must RED (${JSON.stringify(nnWithPre)})`);
  }
  // COMPRESSED-FORM-ELIGIBLE (fast invariant #23, Spec 124 R-PACE-1,
  // 2026-09-13) — checkCompressedFormEligible, proven both directions on
  // in-memory fixture rows (the disk probes — descriptor existence, the
  // report marker, template-freeze.json, converted.json archetype counts —
  // are done by fastInvariants(); this predicate is pure over their output).
  {
    // GREEN — declares the compressed form, archetype proven, 2 converted members.
    const eligible = checkCompressedFormEligible([{ slug: 'geocode_permits', descriptorExists: true, marker: true, archetypeProven: true, archetypeConvertedCount: 2 }]);
    if (!eligible.pass || eligible.blockedSlugs.length !== 0) throw new Error(`self-test FAILED: checkCompressedFormEligible must PASS a declared compressed form whose archetype is proven with >=2 converted members (${JSON.stringify(eligible)})`);
    // RED — declares the compressed form, archetype proven, but only 1 converted member.
    const oneMember = checkCompressedFormEligible([{ slug: 'link_neighbourhoods', descriptorExists: true, marker: true, archetypeProven: true, archetypeConvertedCount: 1 }]);
    if (oneMember.pass || JSON.stringify(oneMember.blockedSlugs) !== '["link_neighbourhoods"]') throw new Error(`self-test FAILED: checkCompressedFormEligible did not RED a compressed-form declaration on a 1-member archetype, scoped to its slug (${JSON.stringify(oneMember)})`);
    // RED — declares the compressed form, 2+ converted members, but archetype not yet proven.
    const unproven = checkCompressedFormEligible([{ slug: 'load_zoning', descriptorExists: true, marker: true, archetypeProven: false, archetypeConvertedCount: 5 }]);
    if (unproven.pass || JSON.stringify(unproven.blockedSlugs) !== '["load_zoning"]') throw new Error(`self-test FAILED: checkCompressedFormEligible did not RED a compressed-form declaration on an unproven archetype (${JSON.stringify(unproven)})`);
    // GREEN — no marker declared at all (report never chose the compressed form) is not applicable, never checked.
    const noMarker = checkCompressedFormEligible([{ slug: 'assert_parcel_sanity', descriptorExists: true, marker: false, archetypeProven: false, archetypeConvertedCount: 0 }]);
    if (!noMarker.pass || noMarker.blockedSlugs.length !== 0) throw new Error(`self-test FAILED: checkCompressedFormEligible must PASS (not-applicable) a pending slug that never declares the compressed-form marker (${JSON.stringify(noMarker)})`);
  }
  // COMPRESSED-FORM-DEFAULT (fast invariant #24, Spec 124 R-AH, 2026-09-14) —
  // checkCompressedFormDefault, the inverse of #23 above, proven both
  // directions on in-memory fixture rows.
  {
    // RED — archetype eligible (proven, 2 converted members) but the report declares neither the marker nor a reason.
    const noReason = checkCompressedFormDefault([{ slug: 'link_neighbourhoods', descriptorExists: true, marker: false, reasonStated: false, archetypeProven: true, archetypeConvertedCount: 2 }]);
    if (noReason.pass || JSON.stringify(noReason.blockedSlugs) !== '["link_neighbourhoods"]') throw new Error(`self-test FAILED: checkCompressedFormDefault did not RED an eligible archetype's full-form plan with no stated reason (${JSON.stringify(noReason)})`);
    // GREEN — archetype eligible, but the report declares the compressed marker.
    const declaresCompressed = checkCompressedFormDefault([{ slug: 'geocode_permits', descriptorExists: true, marker: true, reasonStated: false, archetypeProven: true, archetypeConvertedCount: 2 }]);
    if (!declaresCompressed.pass || declaresCompressed.blockedSlugs.length !== 0) throw new Error(`self-test FAILED: checkCompressedFormDefault must PASS an eligible archetype that declares the compressed marker (${JSON.stringify(declaresCompressed)})`);
    // GREEN — archetype eligible, full-form, but the report states a named reason.
    const statesReason = checkCompressedFormDefault([{ slug: 'load_zoning', descriptorExists: true, marker: false, reasonStated: true, archetypeProven: true, archetypeConvertedCount: 3 }]);
    if (!statesReason.pass || statesReason.blockedSlugs.length !== 0) throw new Error(`self-test FAILED: checkCompressedFormDefault must PASS an eligible archetype's full-form plan that states a reason (${JSON.stringify(statesReason)})`);
    // GREEN — archetype not yet eligible (only 1 converted member) is not applicable, never checked.
    const notEligible = checkCompressedFormDefault([{ slug: 'assert_parcel_sanity', descriptorExists: true, marker: false, reasonStated: false, archetypeProven: true, archetypeConvertedCount: 1 }]);
    if (!notEligible.pass || notEligible.blockedSlugs.length !== 0) throw new Error(`self-test FAILED: checkCompressedFormDefault must PASS (not-applicable) an archetype that has not yet matured (${JSON.stringify(notEligible)})`);
  }
  // ARCHETYPE-PARITY (fast invariant #25, Spec 124 R-AO, 2026-09-15) —
  // checkArchetypeParity, proven both directions on in-memory fixture rows
  // (the disk probes — converted.json, each descriptor's identity.archetype,
  // the census row, template-freeze's profiles — are done by fastInvariants();
  // this predicate is pure over their output).
  {
    // GREEN — converted, descriptor archetype known, no census row left behind.
    const green = checkArchetypeParity([{ slug: 'assert_schema', descriptorArchetype: 'ASSERT', censusArchetype: null, exempted: false, knownArchetype: true }]);
    if (!green.pass || green.blockedSlugs.length !== 0) throw new Error(`self-test FAILED: checkArchetypeParity must PASS a converted slug whose descriptor archetype is declared and whose census row is gone (${JSON.stringify(green)})`);
    // RED — the assert_engine_health case: census says ASSERT, PH-0 measured RECORDER (R-AE).
    const drift = checkArchetypeParity([{ slug: 'assert_engine_health', descriptorArchetype: 'RECORDER', censusArchetype: 'ASSERT', exempted: false, knownArchetype: true }]);
    if (drift.pass || JSON.stringify(drift.blockedSlugs) !== '["assert_engine_health"]') throw new Error(`self-test FAILED: checkArchetypeParity did not RED a census/descriptor archetype disagreement scoped to its slug (${JSON.stringify(drift)})`);
    // RED — converted but the census row still reads UNDECLARED (never reconciled after PH-0).
    const undeclared = checkArchetypeParity([{ slug: 'load_zoning', descriptorArchetype: 'INGESTOR', censusArchetype: 'UNDECLARED', exempted: false, knownArchetype: true }]);
    if (undeclared.pass || !undeclared.detail.includes('never reconciled')) throw new Error(`self-test FAILED: checkArchetypeParity did not RED a converted slug whose census row still reads UNDECLARED (${JSON.stringify(undeclared)})`);
    // RED — converted with no identity.archetype at all.
    const noArch = checkArchetypeParity([{ slug: 'massing', descriptorArchetype: null, censusArchetype: null, exempted: false, knownArchetype: false }]);
    if (noArch.pass || !noArch.detail.includes('no identity.archetype')) throw new Error(`self-test FAILED: checkArchetypeParity did not RED a converted slug with no descriptor archetype (${JSON.stringify(noArch)})`);
    // RED — an archetype the freeze declares no profile for.
    const unknown = checkArchetypeParity([{ slug: 'parcels', descriptorArchetype: 'LOADER', censusArchetype: null, exempted: false, knownArchetype: false }]);
    if (unknown.pass || !unknown.detail.includes('no template-freeze.json archetype_profiles')) throw new Error(`self-test FAILED: checkArchetypeParity did not RED an archetype with no declared freeze profile (${JSON.stringify(unknown)})`);
    // RED — converted AND declared a census exemption (R-AP) is a contradiction.
    const bothWays = checkArchetypeParity([{ slug: 'reconcile', descriptorArchetype: 'RECORDER', censusArchetype: null, exempted: true, knownArchetype: true }]);
    if (bothWays.pass || !bothWays.detail.includes('declared a census exemption')) throw new Error(`self-test FAILED: checkArchetypeParity did not RED a slug that is both converted and exempted (${JSON.stringify(bothWays)})`);
  }
  // expectedCaptureChains (Spec 124 R-AI, VEL-3, 2026-09-14) — the capture-set
  // predicate `derivedInvocations` wires into checkCaptures, proven both
  // directions in-memory (no live descriptor qualifies for the collapse arm
  // today — `phase` is always a real per-chain map — so this is exercised
  // purely on synthetic fixtures, mirroring checkFrozenSchemaConsistency's
  // own 'aaa'/'bbb' synthetic-hash pattern above).
  {
    // GREEN (unchanged) — a real chain-varying descriptor (checks per_chain) keeps every chain.
    const everyChain = expectedCaptureChains(['permits', 'coa', 'sources'], { checks: 'per_chain', phase: { permits: 1, coa: 1, sources: 1 }, audit_table: 'per_chain', scope: 'per_chain' });
    if (JSON.stringify(everyChain) !== JSON.stringify(['permits', 'coa', 'sources'])) throw new Error(`self-test FAILED: expectedCaptureChains must keep every chain when varies_by_chain declares a real chain-varying field (${JSON.stringify(everyChain)})`);
    // GREEN (unchanged) — the LIVE shape today: checks:"none" but phase is a real map — still every chain.
    const liveShapeToday = expectedCaptureChains(['sources', 'permits'], { checks: 'none', phase: { sources: 8, permits: 9 }, audit_table: 'one', scope: 'none' });
    if (JSON.stringify(liveShapeToday) !== JSON.stringify(['sources', 'permits'])) throw new Error(`self-test FAILED: expectedCaptureChains must keep every chain while phase is still a real per-chain map, even with checks:"none" (${JSON.stringify(liveShapeToday)})`);
    // RED->collapse — every field literally "none": one representative chain only (first in declaration order).
    const collapsed = expectedCaptureChains(['sources', 'permits'], { checks: 'none', phase: 'none', audit_table: 'none', scope: 'none' });
    if (JSON.stringify(collapsed) !== JSON.stringify(['sources'])) throw new Error(`self-test FAILED: expectedCaptureChains must collapse to the first declared chain when every varies_by_chain field is "none" (${JSON.stringify(collapsed)})`);
    // GREEN (unchanged) — a single-chain step has nothing to collapse either way.
    const singleChain = expectedCaptureChains(['sources'], { checks: 'none', phase: 'none', audit_table: 'none', scope: 'none' });
    if (JSON.stringify(singleChain) !== JSON.stringify(['sources'])) throw new Error(`self-test FAILED: expectedCaptureChains must pass a single-chain list through unchanged (${JSON.stringify(singleChain)})`);
    // GREEN (unchanged) — no varies_by_chain object at all (undefined) is never collapsed.
    const undeclared = expectedCaptureChains(['sources', 'permits'], undefined);
    if (JSON.stringify(undeclared) !== JSON.stringify(['sources', 'permits'])) throw new Error(`self-test FAILED: expectedCaptureChains must keep every chain when varies_by_chain is undeclared (${JSON.stringify(undeclared)})`);
  }
  // GOLD-PRE (Spec 122 §5.3, WF1 "conversion roadmap" commit 3, 2026-09-10) —
  // checkCaptures'/scoreG8's new preInvocationsMissing half, proven both
  // directions against real capturesIn() output shapes (no disk I/O needed —
  // capturesIn's own {file, doc} shape is small enough to fabricate here,
  // mirroring the rest of this file's "pure function, synthetic input"
  // self-test convention).
  {
    const invocations = [
      { chain: 'sources', args: [] },
      { chain: 'sources', args: ['--full'] },
      { chain: 'none', args: [] },
    ];
    // RED — a declared invocation with NO pre/ capture at all, for a slug
    // NOT in GOLD_PRE_KNOWN_GAPS.
    const preDocsRed = [{ doc: { chain: 'sources', args: [] } }, { doc: { chain: 'none', args: [] } }]; // missing sources::--full
    const preKeysRed = new Set(preDocsRed.map((p) => invocationKey({ chain: String(p.doc.chain), args: p.doc.args || [] })));
    const missingRed = invocations.filter((inv) => !preKeysRed.has(invocationKey(inv))).map(invocationKey).filter((key) => !isGoldPreKnownGap('fixture_slug_not_pinned', key));
    if (missingRed.length === 0) throw new Error('self-test FAILED: GOLD-PRE preInvocationsMissing did not RED a genuinely missing pre/ capture for an unpinned slug');

    // GREEN — the SAME missing invocation, but for the ONE pinned slug/key (link_wsib, sources::--full).
    const missingPinned = invocations.filter((inv) => !preKeysRed.has(invocationKey(inv))).map(invocationKey).filter((key) => !isGoldPreKnownGap('link_wsib', key));
    if (missingPinned.length !== 0) throw new Error(`self-test FAILED: GOLD-PRE did not exempt the declared link_wsib sources::--full pin (${JSON.stringify(missingPinned)})`);

    // GREEN (MED-3) — the enrich_parcels `none::` pin exempts exactly that
    // key, mirroring the real docs/reports/golden/enrich_parcels/pre/ shape
    // (sources::--full ×2 present; none:: absent, only none::--full exists).
    const epInvocations = [{ chain: 'sources', args: ['--full'] }, { chain: 'none', args: [] }];
    const epPreDocs = [{ doc: { chain: 'sources', args: ['--full'] } }, { doc: { chain: 'none', args: ['--full'] } }];
    const epPreKeys = new Set(epPreDocs.map((p) => invocationKey({ chain: String(p.doc.chain), args: p.doc.args || [] })));
    const epMissingUnpinned = epInvocations.filter((inv) => !epPreKeys.has(invocationKey(inv))).map(invocationKey).filter((key) => !isGoldPreKnownGap('fixture_not_enrich_parcels', key));
    if (epMissingUnpinned.length === 0) throw new Error('self-test FAILED: GOLD-PRE preInvocationsMissing did not RED the enrich_parcels-shaped gap for an unpinned slug');
    const epMissingPinned = epInvocations.filter((inv) => !epPreKeys.has(invocationKey(inv))).map(invocationKey).filter((key) => !isGoldPreKnownGap('enrich_parcels', key));
    if (epMissingPinned.length !== 0) throw new Error(`self-test FAILED: GOLD-PRE did not exempt the declared enrich_parcels none::[] pin (${JSON.stringify(epMissingPinned)})`);

    // GREEN — scoreG8 reads 3/3 when preInvocationsMissing is empty (post-pin, or a fully-captured slug).
    const g8Green = scoreG8({ invocationsMissing: [], preInvocationsMissing: [], staleFingerprints: [], unexplainedDiffs: [] });
    if (g8Green.score !== 3) throw new Error(`self-test FAILED: scoreG8 did not award 3/3 with empty preInvocationsMissing (${JSON.stringify(g8Green)})`);

    // RED — scoreG8 reads 0/3 when preInvocationsMissing is non-empty (an UNPINNED gap), even with everything else clean.
    const g8Red = scoreG8({ invocationsMissing: [], preInvocationsMissing: ['sources::'], staleFingerprints: [], unexplainedDiffs: [] });
    if (g8Red.score !== 0) throw new Error(`self-test FAILED: scoreG8 did not RED on a non-empty preInvocationsMissing (${JSON.stringify(g8Red)})`);
  }
  // Rule 13 hard-stop wiring (Spec 124 §2 Rule 13, WF3 "Rules 10-12 output
  // panel remediation" commit 4) — computeMatrixHardStop, pure, in-memory
  // (Spec 121 §12b.6). Three cases, all directions: an UNPINNED enforced-red
  // row hard-stops and names its rule number in the reason; a PINNED
  // enforced-red row (the same mechanism Rule 10's own KNOWN-DEFECT already
  // sets) does NOT hard-stop; an enforced-green row never hard-stops either.
  {
    const unpinnedRed = computeMatrixHardStop([{ rule: 4, status: 'enforced-red' }]);
    if (!unpinnedRed.hardStop) {
      throw new Error(`self-test FAILED: computeMatrixHardStop did not hard-stop on an unpinned enforced-red row (${JSON.stringify(unpinnedRed)})`);
    }
    if (!unpinnedRed.reasons.some((r) => r.includes('Rule 4'))) {
      throw new Error(`self-test FAILED: computeMatrixHardStop's reason did not name the rule number (${JSON.stringify(unpinnedRed)})`);
    }

    const pinnedRed = computeMatrixHardStop([{ rule: 10, status: 'enforced-red', pinned: true }]);
    if (pinnedRed.hardStop) {
      throw new Error(`self-test FAILED: computeMatrixHardStop hard-stopped on a PINNED enforced-red row (${JSON.stringify(pinnedRed)})`);
    }

    const green = computeMatrixHardStop([{ rule: 4, status: 'enforced-green' }]);
    if (green.hardStop) {
      throw new Error(`self-test FAILED: computeMatrixHardStop hard-stopped on an enforced-green row (${JSON.stringify(green)})`);
    }

    // Mixed matrix: one pinned red (Rule 10) + one unpinned red (Rule 4) —
    // the pin is per-row, never a blanket "any pin present neutralizes the
    // whole matrix" — the overall result still hard-stops, naming only the
    // unpinned rule.
    const mixed = computeMatrixHardStop([
      { rule: 10, status: 'enforced-red', pinned: true },
      { rule: 4, status: 'enforced-red' },
      { rule: 11, status: 'enforced-green' },
    ]);
    if (!mixed.hardStop || mixed.reasons.length !== 1 || !mixed.reasons[0].includes('Rule 4')) {
      throw new Error(`self-test FAILED: computeMatrixHardStop did not isolate the unpinned row in a mixed matrix (${JSON.stringify(mixed)})`);
    }
  }
  // R-K amendment (Spec 124) — stageExclusions / aggregateHardStop, both
  // directions, in-memory (Spec 121 §12b.6). A synthetic GREEN g/g9/matrix
  // fixture with G7/G8 forced RED (score 0) and matrix Rules 4/11/12 forced
  // enforced-red — the exact shape a descriptor-only commit produces before
  // compute/golden/reflection exist.
  {
    const redG7 = { score: 0, max: 3, detail: 'file=true fences=2 it-count=35 RED-evidence=false' };
    const redG8 = { score: 0, max: 3, detail: 'missing-invocations=2 stale-fingerprints=0 unexplained-diffs=0' };
    const greenG = {
      G0: { score: 1, max: 1, detail: '' }, G1: { score: 1, max: 1, detail: '' }, G2: { score: 1, max: 1, detail: '' },
      G3: { score: 1, max: 1, detail: '' }, G4: { score: 1, max: 1, detail: '' }, G5: { score: 1, max: 1, detail: '' },
      G6: { score: 3, max: 3, detail: '' }, G7: redG7, G8: redG8,
    };
    const redG9 = { pass: false, detail: 'heading=false low-confidence-table=false recurring-table=false' };
    const redMatrix = [
      { rule: 4, name: 'Compute rule declared', status: 'enforced-red', note: 'x', pinned: false },
      { rule: 11, name: 'Phase-order re-derive', status: 'enforced-red', note: 'y', pinned: false },
      { rule: 12, name: 'Truthful crash posture', status: 'enforced-red', note: 'z', pinned: false },
    ];

    // (a) stageExclusions itself — the three partial values, the two
    // no-op values, undefined, and an unrecognised value (RED-the-schema).
    const doExcl = stageExclusions('descriptor_only');
    if (doExcl.gates.size !== 3 || !['G7', 'G8', 'G9'].every((k) => doExcl.gates.has(k))) {
      throw new Error(`self-test FAILED: stageExclusions('descriptor_only') gates wrong (${JSON.stringify([...doExcl.gates])})`);
    }
    if (![4, 11, 12].every((r) => doExcl.rules.has(r))) {
      throw new Error(`self-test FAILED: stageExclusions('descriptor_only') rules wrong (${JSON.stringify([...doExcl.rules])})`);
    }
    const cpExcl = stageExclusions('compute_ported');
    if (!cpExcl.gates.has('G8') || !cpExcl.gates.has('G9') || cpExcl.gates.has('G7') || cpExcl.rules.size !== 0) {
      throw new Error(`self-test FAILED: stageExclusions('compute_ported') wrong (${JSON.stringify({ gates: [...cpExcl.gates], rules: [...cpExcl.rules] })})`);
    }
    const rwExcl = stageExclusions('runner_wired');
    if (!rwExcl.gates.has('G9') || rwExcl.gates.has('G7') || rwExcl.gates.has('G8') || rwExcl.rules.size !== 0) {
      throw new Error(`self-test FAILED: stageExclusions('runner_wired') wrong (${JSON.stringify({ gates: [...rwExcl.gates], rules: [...rwExcl.rules] })})`);
    }
    for (const noop of [undefined, 'red_suite', 'shape_clean']) {
      const e = stageExclusions(noop);
      if (e.gates.size !== 0 || e.rules.size !== 0) {
        throw new Error(`self-test FAILED: stageExclusions(${JSON.stringify(noop)}) must be a no-op (today's-behaviour direction) but excluded something (${JSON.stringify({ gates: [...e.gates], rules: [...e.rules] })})`);
      }
    }
    let threw = false;
    try { stageExclusions('bogus_stage'); } catch { threw = true; }
    if (!threw) throw new Error("self-test FAILED: stageExclusions('bogus_stage') did not throw — an unknown stage value must RED the schema, not silently pass through");

    // (b) aggregateHardStop, descriptor_only — G7/G8/Rules 4/11/12 excluded,
    // G9 excluded too; G6 green, invariants clean -> NOT a hard stop, and
    // every excluded row's own detail/note carries "stage-gated (...)".
    const excl1 = stageExclusions('descriptor_only');
    const mh1 = computeMatrixHardStop(redMatrix, excl1.rules);
    const agg1 = aggregateHardStop(greenG, redG9, false, mh1, excl1, 'descriptor_only');
    if (agg1.hardStop) throw new Error(`self-test FAILED: aggregateHardStop hard-stopped a descriptor_only fixture whose only reds are ALL stage-gated (${JSON.stringify(agg1)})`);
    if (agg1.hardStopReasons.length !== 0) throw new Error(`self-test FAILED: aggregateHardStop reported hardStopReasons on a fully stage-gated descriptor_only fixture (${JSON.stringify(agg1.hardStopReasons)})`);
    if (!agg1.g.G7.detail.includes('stage-gated (descriptor_only)') || !agg1.g.G8.detail.includes('stage-gated (descriptor_only)') || !agg1.g9.detail.includes('stage-gated (descriptor_only)')) {
      throw new Error(`self-test FAILED: aggregateHardStop did not annotate every excluded row's detail with "stage-gated (descriptor_only)" (${JSON.stringify(agg1)})`);
    }
    const annotated1 = annotateStageGatedMatrix(redMatrix, excl1.rules, 'descriptor_only');
    if (!annotated1.every((r) => r.note.includes('stage-gated (descriptor_only)'))) {
      throw new Error(`self-test FAILED: annotateStageGatedMatrix did not annotate every excluded-rule row (${JSON.stringify(annotated1)})`);
    }

    // (c) SAME reds, NO stage (the "step absent from pending" / red_suite /
    // shape_clean direction) -> DOES hard-stop, naming every red gate/rule.
    const excl0 = stageExclusions(undefined);
    const mh0 = computeMatrixHardStop(redMatrix, excl0.rules);
    const agg0 = aggregateHardStop(greenG, redG9, false, mh0, excl0, undefined);
    if (!agg0.hardStop) throw new Error(`self-test FAILED: aggregateHardStop did NOT hard-stop the SAME reds with no declared stage — a step absent from pending must get today's behaviour byte-for-byte (${JSON.stringify(agg0)})`);
    if (!['G7', 'G8', 'G9'].every((k) => agg0.hardStopReasons.includes(k))) {
      throw new Error(`self-test FAILED: unstaged fixture's hardStopReasons missing an expected gate (${JSON.stringify(agg0.hardStopReasons)})`);
    }
    if (!agg0.hardStopReasons.some((r) => r.includes('Rule 4')) || !agg0.hardStopReasons.some((r) => r.includes('Rule 11')) || !agg0.hardStopReasons.some((r) => r.includes('Rule 12'))) {
      throw new Error(`self-test FAILED: unstaged fixture's hardStopReasons missing an expected Rule (${JSON.stringify(agg0.hardStopReasons)})`);
    }

    // (d) compute_ported — only G8/G9 excluded; G7 (still red in this
    // fixture) now DOES hard-stop, proving the exclusion set narrows as the
    // stage advances rather than being all-or-nothing.
    const excl2 = stageExclusions('compute_ported');
    const mh2 = computeMatrixHardStop(redMatrix, excl2.rules);
    const agg2 = aggregateHardStop(greenG, redG9, false, mh2, excl2, 'compute_ported');
    if (!agg2.hardStop || !agg2.hardStopReasons.includes('G7')) {
      throw new Error(`self-test FAILED: compute_ported must still hard-stop on G7 (not yet excludable at this stage) (${JSON.stringify(agg2)})`);
    }
    if (agg2.hardStopReasons.includes('G8') || agg2.hardStopReasons.includes('G9')) {
      throw new Error(`self-test FAILED: compute_ported must exclude G8/G9 from hardStopReasons (${JSON.stringify(agg2.hardStopReasons)})`);
    }

    // (e) R-K.2 — shape_clean_pending_recapture: G8 ONLY excluded. A fixture with
    // EVERYTHING green except G8 (the genuinely-decidable, deliberately-deferred gate)
    // must NOT hard-stop; the SAME fixture with G7 ALSO red (an artifact gap this
    // stage does NOT excuse, unlike descriptor_only/compute_ported) MUST still
    // hard-stop, proving the exclusion is scoped to G8 alone, not "everything late-stage".
    const excl3 = stageExclusions('shape_clean_pending_recapture');
    if (!excl3.gates.has('G8') || excl3.gates.has('G7') || excl3.gates.has('G9') || excl3.rules.size !== 0) {
      throw new Error(`self-test FAILED: stageExclusions('shape_clean_pending_recapture') wrong (${JSON.stringify({ gates: [...excl3.gates], rules: [...excl3.rules] })})`);
    }
    const greenGWithRedG8Only = { ...greenG, G7: { score: 3, max: 3, detail: '' }, G8: redG8 };
    const cleanMatrix = redMatrix.map((r) => ({ ...r, status: 'enforced-green' }));
    const cleanG9 = { pass: true, detail: '' };
    const mh3 = computeMatrixHardStop(cleanMatrix, excl3.rules);
    const agg3 = aggregateHardStop(greenGWithRedG8Only, cleanG9, false, mh3, excl3, 'shape_clean_pending_recapture');
    if (agg3.hardStop) throw new Error(`self-test FAILED: shape_clean_pending_recapture hard-stopped on G8 alone, which this stage exists to declare-and-defer (${JSON.stringify(agg3)})`);
    if (!agg3.g.G8.detail.includes('stage-gated (shape_clean_pending_recapture)')) {
      throw new Error(`self-test FAILED: shape_clean_pending_recapture did not annotate the excluded G8 row's detail (${JSON.stringify(agg3.g.G8)})`);
    }
    const greenGWithRedG7AndG8 = { ...greenG, G7: redG7, G8: redG8 };
    const agg4 = aggregateHardStop(greenGWithRedG7AndG8, cleanG9, false, mh3, excl3, 'shape_clean_pending_recapture');
    if (!agg4.hardStop || !agg4.hardStopReasons.includes('G7')) {
      throw new Error(`self-test FAILED: shape_clean_pending_recapture must still hard-stop on a red G7 — the exclusion is G8-ONLY, not "everything late-stage" (${JSON.stringify(agg4)})`);
    }
    if (agg4.hardStopReasons.includes('G8')) {
      throw new Error(`self-test FAILED: shape_clean_pending_recapture must exclude G8 from hardStopReasons even when G7 is ALSO red (${JSON.stringify(agg4.hardStopReasons)})`);
    }
  }
  // C4 (Fold A item 3) — matchTests's scopeToken must match regardless of
  // whether the caller passes the underscored slug (row.slug, e.g.
  // "link_massing") or the hyphenated relFile a real it(`${relFile} — …`)
  // title embeds (e.g. "scripts/link-massing.js"). Both directions proven:
  // a slug-scoped match actually matches (the bug this fixes: it used to
  // match ZERO tests, always), and an unrelated slug still does not.
  {
    const fixtureTests = [
      { fullName: 'some describe > scripts/link-massing.js — declared ⊆ registry, declared ⊆ GROUPS, consumed ≡ declared', ancestorTitles: ['some describe'], status: 'passed' },
      { fullName: 'some describe > scripts/link-wsib.js — declared ⊆ registry, declared ⊆ GROUPS, consumed ≡ declared', ancestorTitles: ['some describe'], status: 'passed' },
    ];
    const describeRe = /declared ⊆ registry/i;
    const matchedByUnderscoredSlug = matchTests(fixtureTests, describeRe, 'link_massing');
    if (matchedByUnderscoredSlug.length !== 1 || !matchedByUnderscoredSlug[0].fullName.includes('link-massing')) {
      throw new Error(`self-test FAILED: matchTests did not match a hyphenated test title when scoped by the underscored slug "link_massing" (matched ${matchedByUnderscoredSlug.length})`);
    }
    const matchedByHyphenatedRelFile = matchTests(fixtureTests, describeRe, 'scripts/link-wsib.js');
    if (matchedByHyphenatedRelFile.length !== 1 || !matchedByHyphenatedRelFile[0].fullName.includes('link-wsib')) {
      throw new Error(`self-test FAILED: matchTests did not match when scoped by a hyphenated relFile "scripts/link-wsib.js" (matched ${matchedByHyphenatedRelFile.length})`);
    }
    const matchedByUnrelatedSlug = matchTests(fixtureTests, describeRe, 'compute_centroids');
    if (matchedByUnrelatedSlug.length !== 0) {
      throw new Error(`self-test FAILED: matchTests matched an unrelated slug "compute_centroids" against link-massing/link-wsib titles (matched ${matchedByUnrelatedSlug.length})`);
    }
  }
  // WF3 fix (2026-09-11) — registryFailureBlocks is the ONE shared definition
  // of registry-scoped hard-stop scoping: "any registry result carrying an
  // Array blockedSlugs is scoped to those slugs; a result with none is
  // fleet-wide." Before this fix, computeScorecard's per-row derivation
  // special-cased `id === 9 || id === 22` while main()'s fleet-wide
  // `registryHardStopFails` special-cased ONLY `id === 9` — so a fake id-22
  // failure scoped to 'zzz' still hard-stopped an unrelated validated slug
  // 'aaa'. Both directions proven here, by id (never a magic 9/22), so a
  // future registry check gets the correct scoping for free.
  {
    const scopedToZzz = { id: 22, slug: '(registry)', pass: false, blockedSlugs: ['zzz'] };
    if (registryFailureBlocks(scopedToZzz, 'aaa')) {
      throw new Error(`self-test FAILED: registryFailureBlocks(id 22 scoped to 'zzz') hard-stopped unrelated validated slug 'aaa' (blockedSlugs=${JSON.stringify(scopedToZzz.blockedSlugs)})`);
    }
    if (!registryFailureBlocks(scopedToZzz, 'zzz')) {
      throw new Error(`self-test FAILED: registryFailureBlocks(id 22 scoped to 'zzz') did NOT hard-stop its own named slug 'zzz'`);
    }
    const fleetWide = { id: 4, slug: '(registry)', pass: false };
    if (!registryFailureBlocks(fleetWide, 'aaa') || !registryFailureBlocks(fleetWide, 'zzz')) {
      throw new Error(`self-test FAILED: registryFailureBlocks(id 4, no blockedSlugs) did not hard-stop every slug (fleet-wide integrity check)`);
    }
  }
  // VAL-9 (2026-09-15, Spec 123 §6/R-R + Spec 124 R-AG) — the harvested-target-set
  // derivation, proven BOTH DIRECTIONS in-memory. PURE: no spawn, and above all
  // no recursion — the non-`--fast` mode spawns step-conformance.infra.test.ts,
  // so a lock that shelled this tool from inside that suite would recurse into
  // itself (the measured hazard recorded in that file's R-R/Rule 13 scope note).
  {
    // RED — a `test` script with no `--exclude` derives nothing, and the argv it
    // builds carries no exclusion at all. This is literally today's pre-fix
    // behaviour: the bare directory target `src/tests/steps/` then harvests the
    // live-DB tier `npm run test:db` owns.
    const noExcludes = deriveVitestExclusions('vitest run');
    if (noExcludes.length !== 0) {
      throw new Error(`self-test FAILED: deriveVitestExclusions invented ${noExcludes.length} exclusion(s) from a script that declares none (${JSON.stringify(noExcludes)})`);
    }
    const redArgs = vitestSpawnArgs('vitest run', '/tmp/x.json');
    if (redArgs.argv.includes('--exclude')) {
      throw new Error(`self-test FAILED: vitestSpawnArgs emitted an --exclude for a script that declares none (${JSON.stringify(redArgs.argv)})`);
    }
    // GREEN — all three spellings npm scripts use in the wild: double-quoted,
    // bare, and `--exclude=`. Order preserved.
    const mixed = `vitest run --exclude "a/b.test.ts" --exclude c/d.test.ts --exclude='e/f.test.ts'`;
    const derived = deriveVitestExclusions(mixed);
    if (derived.join('|') !== 'a/b.test.ts|c/d.test.ts|e/f.test.ts') {
      throw new Error(`self-test FAILED: deriveVitestExclusions lost or reordered a pattern (got ${JSON.stringify(derived)})`);
    }
    const greenArgs = vitestSpawnArgs(mixed, '/tmp/x.json');
    for (const p of derived) {
      const at = greenArgs.argv.indexOf(p);
      if (at < 1 || greenArgs.argv[at - 1] !== '--exclude') {
        throw new Error(`self-test FAILED: vitestSpawnArgs did not pass "${p}" as an --exclude pair (${JSON.stringify(greenArgs.argv)})`);
      }
    }
    // PURE — two consecutive derivations over the same input are identical
    // (the whole defect being repaired is a line that was not re-derivable).
    if (JSON.stringify(deriveVitestExclusions(mixed)) !== JSON.stringify(deriveVitestExclusions(mixed))) {
      throw new Error('self-test FAILED: deriveVitestExclusions is not a pure function of its input');
    }
    // LIVE — over the REAL package.json, not a fixture: the harvested set must
    // actually shed the live-DB step suites, and the set must be non-empty or
    // this whole guard is a vacuous pass.
    const livePkg = JSON.parse(readFileSync(path.join(REPO_ROOT, 'package.json'), 'utf8'));
    const live = vitestSpawnArgs(livePkg.scripts?.test ?? '', '/tmp/x.json');
    if (live.scoped.length === 0) {
      throw new Error(`self-test FAILED: package.json \`scripts.test\` declares no --exclude under ${VITEST_TARGETS.join(', ')} — either R-AG's structural exclusion was removed from the test script, or this derivation stopped matching it; a vacuous "0 excluded" must never read as clean`);
    }
    for (const p of live.scoped) {
      const at = live.argv.indexOf(p);
      if (at < 1 || live.argv[at - 1] !== '--exclude') {
        throw new Error(`self-test FAILED: live R-AG exclusion "${p}" is not in the child argv as an --exclude pair (${JSON.stringify(live.argv)})`);
      }
      // Tier ownership: a file `npm run test` excludes and this validator now
      // also excludes MUST be owned by `npm run test:db`, or R-AG's two-tier
      // claim is false and the tests are simply unrun by anything.
      // A suffix glob (`**/*.db.test.ts`, B5) is owned when test:db runs that suffix as its filter.
      const testDb = String(livePkg.scripts?.['test:db'] ?? '');
      const owned = p.startsWith('**/*') ? testDb.split(/\s+/).includes(p.slice('**/*'.length)) : testDb.includes(p);
      if (!owned) {
        throw new Error(`self-test FAILED: "${p}" is excluded from \`npm run test\` but is not named by \`npm run test:db\` — excluding it here would make it unrun by EVERY tier (R-AG, Spec 124 :214)`);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
// R-T addendum (commit 3) — lazy shared pool, opened on first use, closed once at the end
// of main(). Lazy so a plain `--write` run over descriptors with no declared invariants/
// plausibility (every step except link_massing, as of this commit) never touches pg/DB at
// all — unchanged cost for the common case.
let dataValidatorPool = null;
function getDataValidatorPool() {
  if (!dataValidatorPool) {
    const { createResolvedPool } = require(path.join(REPO_ROOT, 'scripts/lib/resolve-db.js'));
    dataValidatorPool = createResolvedPool({ label: 'step-validate --write' });
  }
  return dataValidatorPool;
}

/**
 * P2-C4 second input (MQ-A3 (a), fold 19: "validate_only entries keep `step-validate --write`
 * as their source"; operator R1 2026-10-06). The run-end hook never fires a validate_only entry,
 * so the capture sidecar `measured.json` can never carry one; this folds the validate_only
 * entries a `--write` pass executed into the slug's `measured-validate.json`, the second input of
 * `scripts/analysis/generate-last-measured.mjs`. PURE. Only a MEASURED entry folds (status ok and a
 * finite `duration_ms`): an every_run entry never does (its source is the capture sidecar), an
 * errored or untimed one is not a measurement. `sample_n` follows capture-step-golden.js
 * `mergeMeasured` (latest wins per entry, +1 per fold).
 *
 * Spec 124 R-GP (MV-DRIFT, operator y 2026-10-20): an entry whose measured `value` equals the
 * stored one (JSON equality) is NOT folded — re-running only re-times it, and its metadata
 * (`at`/`commit`/`cost_ms`/`sample_n`) stays that of the measurement that last CHANGED the
 * value, so an unchanged `--write` leaves the file (and every descriptor generated from it)
 * byte-identical. `unchanged` lists the entries executed but not folded.
 * @returns {{measured: Record<string, object>, unchanged: string[], doc: {entries: Record<string, object>}}}
 */
export function foldValidateOnlyMeasured(existing, results, { at, commit }) {
  const prior = (existing && existing.entries && typeof existing.entries === 'object') ? existing.entries : {};
  const measured = {};
  const unchanged = [];
  for (const r of results || []) {
    if (!r || r.frequency !== 'validate_only' || r.status !== 'ok' || !Number.isFinite(r.duration_ms)) continue;
    const was = Object.prototype.hasOwnProperty.call(prior, r.id) ? prior[r.id] : undefined;
    if (was && Object.prototype.hasOwnProperty.call(was, 'value') && JSON.stringify(was.value) === JSON.stringify(r.value)) {
      unchanged.push(r.id);
      continue;
    }
    measured[r.id] = { value: r.value, cost_ms: r.duration_ms, at, commit, run_id: null, chain: null, event: 'step_validate_write' };
  }
  return { measured, unchanged, doc: harness.mergeMeasured(existing, measured) };
}

/**
 * R-T addendum (Spec 124 §2 Rule 13, commit 3) — `--write`'s cutover/backfill context runs
 * the SAME executor (scripts/lib/step/plausibility.js) `--full` invariants[]/plausibility[]
 * for BOTH frequencies (unlike the run-end hook, which only fires `every_run`). No-op when
 * the descriptor declares neither category (or declares them "none") — the common case
 * today. Reports PASS/WARN/FAIL per entry; does not write last_measured back to the
 * descriptor (a separate, not-yet-built backfill concern — flagged, not silently done here).
 */
async function runDataValidatorsForWrite(row, descriptorInfo) {
  const d = descriptorInfo.descriptor;
  const hasInvariants = d && Array.isArray(d.invariants) && d.invariants.length > 0;
  const hasPlausibility = d && Array.isArray(d.plausibility) && d.plausibility.length > 0;
  if (!hasInvariants && !hasPlausibility) return null;
  const { runInvariants, runPlausibility } = require(path.join(REPO_ROOT, 'scripts/lib/step/plausibility.js'));
  const pool = getDataValidatorPool();
  // Spec 124 R-EB (a): the batch width is the runner-owned step_post_check_concurrency (no `: 4` fallback).
  const { resolveRunnerVariables } = require(path.join(REPO_ROOT, 'scripts/lib/step/config.js'));
  const { step_post_check_concurrency: concurrency } = await resolveRunnerVariables(pool, 'step-validate --write');
  const results = [];
  for (const frequency of ['every_run', 'validate_only']) {
    const invRun = hasInvariants ? await runInvariants(pool, d, { frequency, when: null, concurrency }) : { checks: [], observations: {} };
    const plRun = hasPlausibility ? await runPlausibility(pool, d, { frequency, when: null, concurrency }) : { checks: [], observations: {} };
    for (const check of [...invRun.checks, ...plRun.checks]) {
      const obs = invRun.observations[check.id] ?? plRun.observations[check.id];
      const verdict = obs && obs.error
        ? { status: 'ERROR', detail: String(obs.error && obs.error.message || obs.error) }
        : { status: 'ok', value: obs ? obs.value : undefined };
      results.push({ id: check.id, source: check.source, frequency, ...verdict, duration_ms: obs ? obs.duration_ms : undefined });
    }
  }
  console.log(`[step-validate] ${row.slug}: data validator (--write, both frequencies) — ${results.length} entries executed:`);
  for (const r of results) {
    console.log(`  ${r.id} (${r.source}, ${r.frequency}): ${r.status === 'ERROR' ? `ERROR — ${r.detail}` : `value=${JSON.stringify(r.value)}`}`);
  }
  // P2-C4 R1 (2026-10-06) — fold the validate_only measurements into measured-validate.json, the
  // second input generate-last-measured.mjs writes their descriptor last_measured from.
  {
    const slug = d.identity && d.identity.name;
    const { measured, unchanged, doc } = foldValidateOnlyMeasured(
      slug && existsSync(path.join(REPO_ROOT, 'docs/reports/golden', slug, 'measured-validate.json'))
        ? JSON.parse(readFileSync(path.join(REPO_ROOT, 'docs/reports/golden', slug, 'measured-validate.json'), 'utf8'))
        : null,
      results,
      { at: new Date().toISOString(), commit: harness.gitHead() },
    );
    const n = Object.keys(measured).length;
    if (slug && n > 0) {
      const sidecarPath = path.join(REPO_ROOT, 'docs/reports/golden', slug, 'measured-validate.json');
      mkdirSync(path.dirname(sidecarPath), { recursive: true });
      writeFileSync(sidecarPath, JSON.stringify(doc, null, 2) + '\n');
      console.log(`[step-validate] ${row.slug}: measured ${n} validate_only entr${n === 1 ? 'y' : 'ies'} -> ${path.relative(REPO_ROOT, sidecarPath)}`);
    }
    if (slug && unchanged.length > 0) {
      console.log(`[step-validate] ${row.slug}: ${unchanged.length} validate_only value(s) unchanged [${unchanged.join(', ')}] — measured-validate.json entry left as is (R-GP)`);
    }
  }
  // GATE H (Spec 124 Rule 13; Spec 121 §12b.6) — the policy matrix never counts
  // what did not run. Every direction proven in-memory.
  {
    const passed = [{ status: 'passed' }];
    const failed = [{ status: 'failed' }];

    // Rule 1 — a vitest-evidenced row reports `not-run` when the run did not
    // happen (`--fast`), NEVER the shape-derived `enforced-green` it used to.
    if (vitestStatus(passed, false) !== 'not-run') {
      throw new Error(`self-test FAILED (gate H): a vitest-evidenced row must be 'not-run' when --fast, got '${vitestStatus(passed, false)}'`);
    }
    // GREEN direction — the same fixture with the run having happened.
    if (vitestStatus(passed, true) !== 'enforced-green') {
      throw new Error(`self-test FAILED (gate H): passed matches with ranOk=true must be 'enforced-green', got '${vitestStatus(passed, true)}'`);
    }
    // The remaining vitest answers are unchanged by this gate.
    if (vitestStatus(failed, true) !== 'enforced-red') throw new Error('self-test FAILED (gate H): a failed match must stay enforced-red');
    if (vitestStatus([], true) !== 'prose-only') throw new Error('self-test FAILED (gate H): no scoped match must stay prose-only');

    // Rule 2 — the closed-set tally on a 5-status fixture returns each count 1,
    // and ONLY `enforced-green` is counted as green.
    const five = matrixStatusCounts([
      { status: 'enforced-green' }, { status: 'enforced-red' }, { status: 'not-run' },
      { status: 'vacuous' }, { status: 'prose-only' },
    ]);
    if (JSON.stringify(five) !== JSON.stringify({ green: 1, red: 1, notRun: 1, vacuous: 1, prose: 1, total: 5 })) {
      throw new Error(`self-test FAILED (gate H): matrixStatusCounts on a 5-status fixture returned ${JSON.stringify(five)}`);
    }
    // An out-of-set status is prose, never green — the count cannot be inflated.
    const odd = matrixStatusCounts([{ status: 'probably-fine' }]);
    if (odd.green !== 0 || odd.prose !== 1) {
      throw new Error(`self-test FAILED (gate H): an out-of-set status must count as prose, never green (${JSON.stringify(odd)})`);
    }
    // The closed set is exactly the 5 declared values.
    if (MATRIX_STATUSES.length !== 5 || !MATRIX_STATUS_SET.has('enforced-green')) {
      throw new Error(`self-test FAILED (gate H): the closed status set drifted (${JSON.stringify(MATRIX_STATUSES)})`);
    }

    // Rule 1/Rule 2 end-to-end — a real matrix built for a step whose vitest run
    // did NOT happen: every vitest-only row is `not-run`, and a 0-pre_write Rule 11
    // is `vacuous`. Neither may be counted as enforced-green.
    const fastMatrix = [
      { rule: 2, status: vitestStatus(passed, false) },
      { rule: 11, status: checkerStatus({ pass: true, detail: 'no when:"pre_write" checks — vacuously nothing to cite' }) },
      { rule: 5, status: 'enforced-green' },
    ];
    const fastCounts = matrixStatusCounts(fastMatrix);
    if (fastCounts.notRun !== 1 || fastCounts.vacuous !== 1 || fastCounts.green !== 1) {
      throw new Error(`self-test FAILED (gate H): a --fast matrix must tally not-run=1 vacuous=1 green=1, got ${JSON.stringify(fastCounts)}`);
    }
  }
  return results;
}

// ---------------------------------------------------------------------------
// Gate #44 WITNESS (Spec 122 §6.6.1; P1-C3c2) — per-slug trace-vs-descriptor
// read. Traces live OUTSIDE the golden dirs (assemble.cjs `tracePathFor`):
// `docs/reports/witness/<slug>/<pre|post>/<invocation>.trace.json`. Returns
// null when the row has no descriptor on disk (nothing for the gate to read —
// an early ① pending step); otherwise a `{ answer, rows, hardStop }` from
// evaluateWitness. Fixture records (`docs/reports/witness/<slug>.fixture.json`,
// P1-C4a) feed FAIL:FIXTURE rows and the declared ⊆ witnessed half of (a).
// `hardStop` is true for a `pending` OR `converted` slug (P1-C9 folded into LDG-10,
// Spec 124 R-DI) — the FAIL:INPUT early returns below included (witnessInputFailHard).
// ---------------------------------------------------------------------------
/**
 * #44 FAIL:INPUT (a fingerprint or derived-reads-steps derivation that threw) is HARD for a pending
 * OR a converted slug — the same rule `evaluateWitness` applies to every other #44 FAIL
 * (gates/witness.mjs, P1-C9 folded into LDG-10, Spec 124 R-DI). Output panel round 2 N2.
 * @param {string} stage @returns {boolean}
 */
export function witnessInputFailHard(stage) {
  return stage === 'pending' || stage === 'converted';
}

function readFixtureRecords(slug) {
  const abs = path.join(REPO_ROOT, 'docs', 'reports', 'witness', `${slug}.fixture.json`);
  if (!existsSync(abs)) return {};
  try {
    const doc = JSON.parse(readFileSync(abs, 'utf8'));
    return doc && typeof doc.suites === 'object' && doc.suites ? doc.suites : {};
  } catch {
    return { '<unreadable>': { reads: {}, writes: {}, violations: [], errors: ['unreadable-fixture-record'] } };
  }
}

function witnessFor(row, descriptorInfo, computePath, runnerFingerprints, fingerprintSql) {
  const witnessRoot = path.join(REPO_ROOT, 'docs', 'reports', 'witness', row.slug);
  const descriptorOnDisk = descriptorInfo.ok || existsSync(path.join(REPO_ROOT, descriptorInfo.descriptorPath));
  if (!descriptorOnDisk) return null;

  const readTraces = (sub) => {
    const dir = path.join(witnessRoot, sub);
    const out = {};
    if (!existsSync(dir)) return out;
    for (const f of readdirSync(dir)) {
      if (!f.endsWith('.trace.json')) continue;
      const invocation = f.slice(0, -'.trace.json'.length);
      const abs = path.join(dir, f);
      try {
        out[invocation] = JSON.parse(readFileSync(abs, 'utf8'));
      } catch {
        out[invocation] = { errors: ['FAIL:INPUT:unreadable-trace'] };
      }
    }
    return out;
  };

  const postTraces = readTraces('post');
  const preTraces = readTraces('pre');
  // R-DB (Spec 124, McDonald's Airtight V3): #44 (c) counts `write_inventory.by_mode[mode]` (R-BK)
  // for an invocation whose resolved mode is known. No capture or trace records the resolved mode
  // yet, so none is passed: a by_mode declarer is FAIL:INPUT (mode-unresolved), never a guessed
  // mode, until the capture records it (PIN, R-DB). Today 0 steps declare by_mode.
  const modeByInvocation = {};
  const fixtureRecords = readFixtureRecords(row.slug);

  let explainedDiffs = [];
  const explainedPath = path.join(GOLDEN_ROOT, row.slug, 'explained-diffs.json');
  if (existsSync(explainedPath)) {
    try {
      const doc = JSON.parse(readFileSync(explainedPath, 'utf8'));
      if (doc && Array.isArray(doc.diffs)) {
        explainedDiffs = doc.diffs.map((d) => d && d.key).filter((k) => typeof k === 'string');
      }
    } catch {
      explainedDiffs = [];
    }
  }

  let currentFingerprint;
  try {
    currentFingerprint = harness.computeSourceFingerprint({
      step: row.relFile,
      descriptorPath: descriptorInfo.descriptorPath,
      notesPath: harness.notesPathFor(descriptorInfo.descriptor, descriptorInfo.descriptorPath),
      computePath,
    }).source_fingerprint;
  } catch {
    return { answer: `FAIL:INPUT:${row.slug}:fingerprint`, rows: [`FAIL:INPUT:${row.slug}:fingerprint`], hardStop: witnessInputFailHard(row.stage) };
  }

  // (e) — derived from the effective ledger; a derivation error is a FAIL:INPUT, never a skip.
  // A descriptor that did not parse has no declared reads to derive from: (e) is then not
  // evaluated (the descriptor gates already red it), exactly as before this commit.
  let derivedReadsSteps;
  if (descriptorInfo.descriptor) {
    try {
      derivedReadsSteps = crossStepLedger.derivedReadsSteps(row.slug, descriptorInfo.descriptor, { ledger: effectiveCrossStepLedger() });
    } catch {
      return { answer: `FAIL:INPUT:${row.slug}:derived-reads-steps`, rows: [`FAIL:INPUT:${row.slug}:derived-reads-steps`], hardStop: witnessInputFailHard(row.stage) };
    }
  }

  // R-DG (G7): the step's own plausibility[]/invariants[] SQL, fingerprinted; an unparseable entry is skipped
  // (it is never executed as such, so no trace statement can carry its fingerprint).
  const ownMeasurementFingerprints = new Set();
  for (const sql of ownMeasurementSql(descriptorInfo.descriptor)) {
    try { ownMeasurementFingerprints.add(fingerprintSql(sql)); } catch { /* not parseable SQL: nothing to match */ }
  }

  // LDG-10 (R-DI) #44 (h): each pinned producer's POST golden `summary` objects (file-only), so a pin's
  // `equals` is verified against what the producer really stamped. A golden that does not parse is skipped.
  const producerSummaries = {};
  const pins = descriptorInfo.descriptor && descriptorInfo.descriptor.staleness && Array.isArray(descriptorInfo.descriptor.staleness.pins)
    ? descriptorInfo.descriptor.staleness.pins
    : [];
  for (const producer of [...new Set(pins.map((pin) => pin && pin.step).filter((s) => typeof s === 'string'))]) {
    const dir = path.join(GOLDEN_ROOT, producer, 'post');
    const list = [];
    if (existsSync(dir)) {
      for (const f of readdirSync(dir).filter((n) => n.endsWith('.json')).sort()) {
        try {
          const doc = JSON.parse(readFileSync(path.join(dir, f), 'utf8'));
          if (doc && doc.summary && typeof doc.summary === 'object') list.push(doc.summary);
        } catch { /* unreadable golden: G8 owns it */ }
      }
    }
    producerSummaries[producer] = list;
  }

  return evaluateWitness({
    derivedReadsSteps,
    ownMeasurementFingerprints,
    producerSummaries,
    fleet: witnessFleet(),
    slug: row.slug,
    descriptor: descriptorInfo.descriptor,
    status: row.stage === 'pending' ? 'pending' : 'converted',
    currentFingerprint,
    postTraces,
    preTraces,
    explainedDiffs,
    fixtureRecords,
    runnerFingerprints,
    modeByInvocation,
  });
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  selfTest();
  { const w = witnessSelfTest(); if (!w.ok) throw new Error(`self-test FAILED (#44 WITNESS): ${w.detail}`); }
  { const l = ldg10SelfTest(); if (!l.ok) throw new Error(`self-test FAILED (#50 LDG-10): ${l.detail}`); }
  { const so = swapOrderSelfTest(); if (!so.ok) throw new Error(`self-test FAILED (#54 SWAP-ORDER): ${so.detail}`); }
  if (opts.selfTestOnly) {
    console.log('[step-validate] self-test PASSED');
    return;
  }

  // Programme backlog (R-T) — printed unconditionally, before any --staged
  // early-return, so the hook fast path always surfaces it (a doc-only or
  // non-pipeline commit still sees the freeze-readiness count).
  const programmeItemsAll = loadProgrammeItems();
  console.log(`[step-validate] programme: blocks batching: ${blocksBatchingCount(programmeItemsAll)} (scripts/steps/_schema/programme-items.json; npm run programme-backlog for the full table)`);

  const registry = buildRegistry();
  let targets;
  // #43 OWNER-SPEC-DIFF (Spec 124 §5 R-BB; Spec 123 §7 row 9(b)) — COMMIT-SCOPED, so it runs
  // here, BEFORE the early return below (a cutover commit may stage only registry/spec files and
  // select no step), and it is never a fastInvariants() row (git-state-dependent, so it would make
  // every generated scorecard non-reproducible). Its FAIL feeds anyHardStop explicitly below.
  let ownerSpecHardStop = false;
  if (opts.staged) {
    const ownerSpec = checkOwnerSpecDiff(readCommitChangeSet(REPO_ROOT));
    console.log(`[step-validate] #43 (commit) ${ownerSpec.pass ? 'PASS' : 'FAIL'} ${ownerSpec.detail}`);
    ownerSpecHardStop = !ownerSpec.pass;
    targets = filterToStaged(registry);
    if (targets.length === 0) {
      if (ownerSpecHardStop) {
        console.error('\n[step-validate] HARD STOP: fast invariant #43 OWNER-SPEC-DIFF failed (see above). Exiting non-zero.');
        process.exitCode = 1;
        return;
      }
      console.log('[step-validate] --staged: no converted/pending step touched by this commit — nothing to validate, exiting clean.');
      return;
    }
  } else {
    targets = opts.all ? registry : registry.filter((r) => r.slug === opts.step);
    if (targets.length === 0) {
      throw new Error(`no step found for ${opts.all ? '--all' : `--step=${opts.step}`} (registry has: ${registry.map((r) => r.slug).join(', ')})`);
    }
  }

  const { converted, pending } = loadConverted();
  // GATES FROM ① (Spec 124 §5 R-BA scope; WF2 "conversion simplification" item 1):
  // a PENDING target is evaluated exactly as if converted — the R-BA registry gates
  // (#28-#41) read converted.json through gates/converted-set.mjs, so they see this
  // run's pending targets registered, as the ③ cutover will. Their blockedSlugs then
  // name the pending slug, and the per-row + registry hard-stop below apply unchanged
  // (the hook's --staged run blocks on the as-converted result).
  // A pending step with no descriptor yet (early ①) has nothing a registry gate reads.
  // Scope (panel fold M2): `--step=<slug>`, and a `--staged` row whose OWN code is staged —
  // never `--all` (pre-push, the cutover's scorecard regen) and never a row selected only
  // because scripts/lib/step/** is staged, so one in-flight step cannot block another's commit.
  const overlayRows = overlayRowsFor(targets, opts);
  setAsConverted(overlayRows.filter((r) => r.stage === 'pending' && existsSync(path.join(REPO_ROOT, harness.descriptorPathFor(r.relFile)))).map((r) => r.relFile), REPO_ROOT);
  const puritySites = await scanPurity({ repoRoot: REPO_ROOT });
  const invariantResults = fastInvariants(targets, converted, pending, puritySites);
  const shapeBatch = checkShapeBatch(targets);
  const vitestResult = opts.fast ? { ranOk: false, error: '--fast: vitest spawn skipped' } : runVitest();
  // G2 (FOLD 1) — the generated churn×complexity table is parsed ONCE here,
  // never per-row and never inside scoreG2 itself.
  const churnFindings = loadChurnFindings();

  // R-BZ: the RUNNER-authored statement set for #44 witness attribution (closure literals + the closed template set).
  const runnerFingerprints = await buildRunnerFingerprints({ repoRoot: REPO_ROOT });
  const fingerprintSql = await sqlFingerprinter();
  let anyHardStop = false;
  if (ownerSpecHardStop) anyHardStop = true; // #43 is not in invariantResults — set explicitly (panel I-2)
  const summaries = [];
  // #50 LDG-10 (Spec 124 R-DI): every evaluated slug's #44 rows, for the sources-chain status line below.
  const witnessRowsBySlug = {};
  // Spec 124 R-EY: slug -> {standard, stage, label} for every evaluated row (E1/E2/E3 and --v3-json read it).
  const labelBySlug = new Map();
  // Spec 124 R-IH stage 1: slug -> the deviations whose only resolving register id is in `why` (advisory only).
  const whyOnlyBySlug = new Map();

  for (const row of targets) {
    const descriptorInfo = checkDescriptor(row);
    const computePath = harness.computePathFor(row.relFile);
    const shape = shapeBatch.get(row.slug);
    const report = row.report ? stripScorecard(readFileSync(row.report, 'utf8')) : '';
    if (!row.report) {
      console.error(`[step-validate] WARNING: no assessment report found for ${row.slug} — scorecard gates that read the report will read as empty/0`);
    }
    const captureFindings = checkCaptures(row, descriptorInfo, computePath);
    const witness44 = witnessFor(row, descriptorInfo, computePath, runnerFingerprints, fingerprintSql);
    if (witness44) witnessRowsBySlug[row.slug] = witness44.rows;
    const p3 = measureP3Footprint(row, descriptorInfo);
    // matrix computed BEFORE the scorecard (Rule 13 hard-stop wiring, WF3
    // commit 4) — computeScorecard now folds an unpinned enforced-red matrix
    // row into hardStop, so it needs the matrix as an input, not a sibling.
    const matrix = computePolicyMatrix(row, descriptorInfo, shape, vitestResult, p3, report);
    const sc = computeScorecard(row, report, descriptorInfo, shape, captureFindings, invariantResults, churnFindings, matrix);
    // GATE V (Spec 124 §5 R-BA) — the five-word verdict, derived only from
    // the registry-scoped invariant results + ledger already loaded above.
    const fiveWord = computeFiveWordVerdict(row, computePath, invariantResults, loadLedger(REPO_ROOT).rows);
    // sc.matrix carries the same rows with a " — stage-gated (<stage>)" note
    // appended on any row a declared pending[].stage excluded from hardStop
    // (R-K amendment) — rendering it, not the raw `matrix`, is what keeps the
    // printed table from reading as a silent pass.
    const block = renderScorecard(row, sc, sc.matrix, captureFindings, vitestResult, invariantResults, fiveWord);

    // Spec 124 R-EY: the nine conditions, answered once; the printed label and E1/E2/E3 read the same answer.
    const exceptions9 = exceptionsSignal(row.slug, descriptorInfo.descriptor || null, REPO_ROOT);
    const labelArgs = [path.basename(harness.computePathFor(row.relFile) || '', '.js'), loadLedger(REPO_ROOT).rows, { slug: row.slug, ...standardSignals(sc, witness44, { slug: row.slug, fiveWord, programmeItems: programmeItemsAll, descriptor: descriptorInfo.descriptor, exceptions: exceptions9.fails }) }];
    const standardText = standardLabel(...labelArgs);
    labelBySlug.set(row.slug, { standard: standardFor(...labelArgs), stage: row.stage, label: standardText });
    console.log(`\n\`\`\`\n[step-validate] ${row.slug} (${row.stage}) — ${sc.total}/${sc.maxTotal}, hard-stop=${sc.hardStop}${sc.hardStop ? ` (${sc.hardStopReasons.join(', ')})` : ''}, standard=${standardText}\n\`\`\`\n`);
    // Spec 124 R-IH stage 1 (amends R-EY (9)): advisory only — the label above already read exceptions9.
    const whyOnly = whyOnlySignal(descriptorInfo.descriptor || null, REPO_ROOT);
    if (whyOnly.length) whyOnlyBySlug.set(row.slug, whyOnly.length);
    const whyOnlyLine = whyOnlyAdvisoryLine(row.slug, whyOnly);
    if (whyOnlyLine) console.log(whyOnlyLine);
    if (exceptions9.uncited.length) console.log(`[step-validate] R-EY (9) ${row.slug}: ${exceptions9.uncited.length}/${exceptions9.total} exception entr${exceptions9.total === 1 ? 'y' : 'ies'} cite no register rule id: ${exceptions9.uncited.map((e) => `${e.source}:${e.key}`).join(' | ')}`);
    console.log(block);

    if (witness44) {
      console.log(`[step-validate] #44 WITNESS ${row.slug} (${row.stage}): ${witness44.answer}`);
      // R-ES: a pin owed on a producer still awaiting captures (never a FAIL; it becomes h:undeclared at the producer's swap).
      for (const item of witness44.owed || []) console.log(`[step-validate] #44 (h) OWED ${row.slug}: ${item} — R-ES: due in the producer's swap commit (R-EQ) with this step's recapture`);
      if (witness44.rows.length > 1) {
        for (const r of witness44.rows.slice(0, 20)) console.log(`  - ${r}`);
        if (witness44.rows.length > 20) console.log(`  … +${witness44.rows.length - 20} more`);
      }
      const attributed = witness44.attributed || [];
      if (attributed.length > 0) {
        console.log(`[step-validate] #44 ATTRIBUTION ${row.slug} (hard since max(CP-S1, P1-C9), Spec 124 R-BZ / R-DI): ${attributed.length} compute-attributed FAIL(s)`);
        for (const r of attributed.slice(0, 20)) console.log(`  - ${r}`);
        if (attributed.length > 20) console.log(`  … +${attributed.length - 20} more`);
      }
    }

    const blockingForRow = blockingItemsFor(row.slug, programmeItemsAll);
    if (blockingForRow.length) {
      console.log(`[step-validate] programme: ${row.slug} is named by ${blockingForRow.length} blocking item(s):`);
      for (const b of blockingForRow) console.log(`  ${b.id} (${b.gate.kind}, ${b.status}): ${b.title}`);
    }

    if (opts.write) {
      if (!row.report) {
        console.error(`[step-validate] --write requested but no report found for ${row.slug}; skipping write`);
      } else {
        writeScorecard(row.report, block);
        console.log(`[step-validate] wrote scorecard into ${path.relative(REPO_ROOT, row.report)}`);
      }
      // R-T addendum (commit 3) — the cutover/backfill data-validator pass, both
      // frequencies. No-op (returns null, logs nothing) for a descriptor with no
      // declared invariants[]/plausibility[].
      await runDataValidatorsForWrite(row, descriptorInfo);
    }

    if (!descriptorInfo.ok) console.error(`[step-validate] ${row.slug}: descriptor validation FAILED — ${descriptorInfo.error}`);
    // row.blocking is set by --staged (filterToStaged). For --all/--step, rowBlocks applies
    // Spec 124 R-DU: a pending row with no descriptor file (early ①) does not gate.
    const isBlocking = rowBlocks(row, { exists: (rel) => existsSync(path.join(REPO_ROOT, rel)) });
    if (sc.hardStop && !isBlocking) {
      console.log(`[step-validate] ${row.slug}: hard-stop scored but NOT gating — ${row.blocking === undefined ? 'pending with no descriptor yet (Spec 124 R-DU)' : 'only its report/tests are staged, not its code (--staged doc-only rule), or pending with no descriptor (R-DU)'}`);
    }
    if (sc.hardStop && isBlocking) anyHardStop = true;
    if (witness44 && witness44.hardStop && isBlocking) { if (opts.preCapture && preCaptureTolerance({ witness44 })) console.log(`[step-validate] PRE-CAPTURE: #44 WITNESS stale for ${row.slug}, tolerated (the capture fixes it; the real commit still refuses it)`); else { anyHardStop = true; console.error(`[step-validate] HARD STOP: #44 WITNESS failed for ${row.stage} slug ${row.slug}`); } }
    // R-BZ: #44 compute-attributed FAILs turn hard at max(CP-S1, P1-C9); both are BUILT (P1-C9 folded into LDG-10, R-DI).
    if (witness44 && (witness44.attributed || []).length > 0 && isBlocking) { anyHardStop = true; console.error(`[step-validate] HARD STOP: #44 ATTRIBUTION — ${witness44.attributed.length} compute-attributed FAIL(s) for ${row.slug}`); }
    summaries.push({ slug: row.slug, total: sc.total, maxTotal: sc.maxTotal, hardStop: sc.hardStop, blocking: isBlocking, fiveWord, attributedFails: (witness44 && witness44.attributed ? witness44.attributed.length : 0) });
  }

  // #50 LDG-10 (Spec 124 R-DI, McDonald's Airtight V3) — printed on a whole-fleet run only (it reads every
  // sources slug's #44 rows). A pure conjunction of gates that already hard-stop on their own (#44, #31, L-A),
  // so it adds no hard stop; it is the one place the sources ledger's completeness is answered, with every
  // pending clause (cloud proof, unruled checks) named — never a PASS by absence.
  if (opts.all) {
    // Operator y 2026-10-20 consolidation 1-4 (observe-1): the standing count of in-force step-standard rules no machine
    // fully checks (scripts/steps/_schema/rule-map.json unenforced[], shrink-only). A report line, never a hard stop.
    console.log(unenforcedReportLine(loadRuleMap(REPO_ROOT)));
    const manifest50 = JSON.parse(readFileSync(path.join(REPO_ROOT, 'scripts/manifest.json'), 'utf8'));
    const census50 = JSON.parse(readFileSync(path.join(REPO_ROOT, 'scripts/steps/_schema/step-archetype-census.json'), 'utf8'));
    const sourcesSlugs = (manifest50.chains && manifest50.chains.sources) || [];
    const exemptSlugs = (census50.exemptions || []).map((e) => e && e.slug).filter(Boolean);
    const convertedSet = crossStepLedger.convertedSlugs();
    const effective50 = effectiveCrossStepLedger();
    const order50 = crossStepLedger.chainOrderViolations(
      { sources: sourcesSlugs },
      effective50,
      { traces: crossStepLedger.loadTraceStatements(), converted: new Set(crossStepLedger.convertedSlugs()) },
    );
    const gateD = invariantResults.find((r) => r.id === 31) || { pass: false };
    const epPin = programmeItemsAll.find((it) => it && it.id === 'EP-PIN-D17');
    const pending = [];
    if (!epPin || epPin.status !== 'BUILT') pending.push(`EP-PIN-D17 cloud proof (${epPin ? epPin.status : 'missing'}; operator-run)`);
    const status50 = ldg10Status({ sourcesSlugs, convertedSlugs: convertedSet, exemptSlugs, witnessRowsBySlug, gateD, orderRows: order50.rows, pending });
    console.log(`[step-validate] #50 ${status50.detail}`);
  }

  const registryFails = invariantResults.filter((r) => r.slug === '(registry)' && !r.pass);
  // EP-D13-adjacent fix (pilot 9 commit 8 P9, 2026-09-08; generalised WF3 fix,
  // 2026-09-11) — a registry invariant scoped by an Array `blockedSlugs` (id 9
  // CHECKCUTOVERPREREQS, id 22 GOLD-PRE-FRESH, or any future registry check
  // shaped the same way) only forces this INVOCATION's overall exit code
  // non-zero when a step actually being validated THIS run is one of the
  // named, literally-blocked slugs — a completely unrelated `--step=X` run
  // (or `--all`/`--staged` run that never touches a blocked slug) must not
  // fail on another step's own unmet registry item. A registry invariant with
  // NO `blockedSlugs` (4, 5 — genuine fleet-wide integrity, no single
  // implicated slug) keeps its existing unconditional hard-stop. Same
  // `registryFailureBlocks` predicate as computeScorecard's per-row
  // derivation above (line ~1653) — ONE definition, not two independently
  // maintained id lists (that drift is exactly what let an id-22 failure
  // hard-stop unrelated slugs before this fix).
  // Gate K fix (2026-09-26) — the doc-only distinction above (`isBlocking`,
  // R-K's "--staged doc-only rule": a commit touching only a step's REPORT,
  // never its code, never hard-stops) applies per-row but was never threaded
  // into THIS fleet-wide derivation: a `--staged` commit whose staged set is
  // 20 doc-only report touches (this very scorecard-regen commit) would
  // still see gate K's genuinely-unallowed `link_massing`/`link_neighbourhoods`
  // in `validatedSlugs` and hard-stop on someone else's unrelated, non-code
  // commit. Scoped to `summaries[].blocking` (the SAME flag the per-row
  // check already honours) — a doc-only touch of a blocked slug no longer
  // hard-stops THIS invocation; the slug's own code-touching commit still
  // will, same as ever.
  const blockingSlugs = new Set(summaries.filter((s) => s.blocking).map((s) => s.slug));
  const stageBySlug = new Map(targets.map((t) => [t.slug, t.pendingStage]));
  const registryHardStopFails = registryFails.filter((r) => [...blockingSlugs].some((slug) => registryFailureBlocks(r, slug) && !stageExcludesRegistry(r.id, stageBySlug.get(slug))));
  if (registryHardStopFails.length) anyHardStop = true;

  console.log('\n[step-validate] summary:');
  for (const s of summaries) {
    // GATE V (Spec 124 §5 R-BA) — the five-word verdict inline, e.g.
    // "STANDARDIZED:PASS OBSERVABLE:PASS(3 deferred) SCALABLE:FAIL ...".
    const words = Object.entries(s.fiveWord || {})
      .map(([w, v]) => `${w}:${v.status}${v.deferred ? `(${v.deferred} deferred)` : ''}`)
      .join(' ');
    console.log(`  ${s.slug}: ${s.total}/${s.maxTotal} hard-stop=${s.hardStop}${s.blocking ? '' : ' (non-blocking: doc-only touch or R-DU no-descriptor pending)'} #44-attributed=${s.attributedFails || 0} | ${words}`);
  }
  if (registryFails.length) {
    console.log('[step-validate] registry-level fast invariant failures:');
    for (const r of registryFails) {
      const gates = Array.isArray(r.blockedSlugs) && !registryHardStopFails.includes(r) ? ' (informational — does not name a slug in this run)' : '';
      console.log(`  #${r.id}: ${r.detail}${gates}`);
    }
  }

  // Spec 124 R-EY enforcement over this run's labels. E1 (ratchet) and E2 (cutover gate) are on; E3 (hard gate)
  // is behind the pinned switch `gate_v3_hard_gate_enabled` (0 = off) and its closed exception list.
  {
    const labels = new Map([...labelBySlug].map(([slug, l]) => [slug, l.standard]));
    const ratchet = loadRatchet(REPO_ROOT);
    const e1 = ratchetFindings(labels, ratchet);
    const e2 = cutoverFindings(targets, labels, ratchet);
    const e3on = hardGateEnabled();
    const e3 = hardGateFindings({ enabled: e3on, rows: targets, labels, registry });
    const v3n = [...labels.values()].filter((v) => v === 'V3').length;
    console.log(`[step-validate] R-EY: ${v3n}/${labels.size} evaluated step(s) read V3; E1 ratchet ${e1.length ? 'FAIL' : 'PASS'} (${ratchet && Array.isArray(ratchet.v3) ? ratchet.v3.length : 0} listed); E2 cutover ${e2.length ? 'FAIL' : 'PASS'}; E3 hard gate ${e3on ? 'ON' : 'OFF'}${e3.wouldFail.length ? ` — ${e3.wouldFail.length} converted step(s) read V2${e3on ? '' : ' (would fail when on)'}: ${e3.wouldFail.join(', ')}` : ''}`);
    const whyOnlyTotal = [...whyOnlyBySlug.values()].reduce((a, b) => a + b, 0);
    console.log(`[step-validate] R-EY (9) why-only advisory (Spec 124 R-IH stage 1; verdict unchanged): ${whyOnlyTotal} deviation(s) in ${whyOnlyBySlug.size} step(s) cite a register id only in why${whyOnlyBySlug.size ? `: ${[...whyOnlyBySlug].map(([slug, n]) => `${slug} ${n}`).join(', ')}` : ''}`);
    for (const f of [...e1, ...e2, ...e3.findings]) console.error(`[step-validate] HARD STOP: ${f}`);
    if (e1.length || e2.length || e3.findings.length) anyHardStop = true;
    if (opts.v3Json) {
      writeFileSync(opts.v3Json, `${JSON.stringify(Object.fromEntries([...labelBySlug].map(([slug, l]) => [slug, { standard: l.standard, stage: l.stage }])), null, 2)}\n`);
      console.log(`[step-validate] R-EY: labels written to ${opts.v3Json} (feed: node scripts/analysis/gates/v3-label.mjs --write <file>)`);
    }
  }

  if (dataValidatorPool) await dataValidatorPool.end();

  if (anyHardStop) {
    console.error('\n[step-validate] HARD STOP on at least one step (G6/G7/G8 == 0, G9 FAIL, a fast invariant FAIL, or an unpinned enforced-red policy-matrix row). Exiting non-zero.');
    process.exit(1);
  }
}

// VAL-9 Guardian fold (2026-09-15) — run the CLI ONLY when this file IS the
// process entry point. Until now `main()` ran unconditionally at import time,
// which is why every lock in `step-conformance.infra.test.ts` had to shell the
// tool (`--self-test-only`, `--step … --fast`) and why the only wiring check
// this task could write was a string scan for a symbol name — green even if
// `runVitest()` stopped calling `vitestSpawnArgs()` entirely. Guarding it makes
// the pure exports genuinely importable, so the wiring can be asserted
// BEHAVIOURALLY. CLI behaviour is byte-identical: invoked as
// `node scripts/analysis/step-validate.mjs …` (or with `-r dotenv/config`,
// which does not change `process.argv[1]`), the condition holds and `main()`
// runs exactly as before; the spawn-based locks are therefore unaffected.
const INVOKED_AS_CLI = !!process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (INVOKED_AS_CLI) {
  main().catch((err) => {
    console.error(`[step-validate] ${err.stack || err.message}`);
    process.exit(2);
  });
}
