Grounder: Sable-Rule-P345O
Lane: mcreport345

# GROUNDER.md for task-345, lane mcreport345, head 13c395edc0f4b96515178e439e0da8a0210a24cd

Ruled: out-code-review-p1.txt sha256:b21dab1e2311 findings:2
Ruled: out-code-review-p2.txt sha256:c931ffac6edd findings:5

## Verdicts

out-code-review-p1#1 CONFIRMED scripts/analysis/report-schema.mjs:554 "if (p.pending === undefined) continue;" LOW because the null part does throw a raw TypeError at the p.pending read on this line (the lens named line 555, but the first dereference is line 554), yet the committed table holds no null part, the failure is loud, and the E-GAP planted-error tests run on valid parts; defer, pile is allowed for a LOW
out-code-review-p1#2 CONFIRMED scripts/analysis/report-schema.mjs:73 "catch (err) { throw new ReportSchemaError(" NIT because err.message is undefined only for a thrown non-Error, and readJson throws Error objects (fs and JSON.parse), so the message reads wrong only in a case that cannot occur today; defer, pile is allowed for a NIT
out-code-review-p2#1 CONFIRMED src/tests/surfaces/report-page.logic.test.ts:107 "if (typeof o.section !== 'string' || o.section.length === 0)" LOW because TG1 really proves only a non-empty section string, but the generator already refuses a section outside the page order (report-schema.mjs:569 throws "is not a section of the page"), and E-GAP renders all 171 rows, so a stray group cannot print; the lens claim that AC1 report order is unguarded is wrong; the two ids "options" and "o3" are both valid by design (report-schema.mjs:547 and the comment at :538); defer, pile is allowed for a LOW
out-code-review-p2#2 REJECTED src/tests/report-schema.logic.test.ts:281 "inp.page.sections.flatMap((x: Json) => x.parts)" the premise is false: fresh() at report-schema.logic.test.ts:26 returns Json (Record of string to any), so find returns any and part.task at line 282 is no strict-null type error; the table holds waiting parts (E-GAP counts 171 rows), so the TypeError case cannot arise, and a bare TypeError would still fail the test loudly
out-code-review-p2#3 CONFIRMED src/tests/report-schema.logic.test.ts:262 "RS.render(fresh(), RS.evaluate(fresh()))" LOW because the page is rendered from one fresh copy and evaluated from another, which is harmless while both copies are identical (structuredClone of the same loadInputs) and the neighbouring test at line 280 uses one; a style tidy only; defer, pile is allowed for a LOW
out-code-review-p2#4 REJECTED src/tests/surfaces/report-page.logic.test.ts:22 "const ROOT = process.cwd();" the premise is false: the file already holds ROOT at line 22, and imports fs and path at lines 2 and 3 (import fs from node:fs, import path from node:path), so TG2 at line 137 cannot throw at describe-collection for a missing name
out-code-review-p2#5 CONFIRMED src/tests/surfaces/report-page.logic.test.ts:40 "The 63 element ids of fields/REPORT-LAYOUT-BRIEF-v4.md" NIT because the comment says 63 ids from the v4 brief, while the same list now carries ids added by dated blocks from task-484, task-489 and this task (draft v3), named in comments at lines 44 to 52; the count and provenance are stale (I did not recount the list, so the lens figure of 85 is not adopted); defer, pile is allowed for a NIT

## Departures from the plan

The lane stated four departures. For each: does a rule allow it, and which.

1. MF-120.json in commit 1, plan section 4 says C3. ALLOWED BY THE GATE, no plan rule. scripts/analysis/mcbylaws/panel.mjs:82-87 (runFrontend) refuses a frontend-path commit when the panel record is not in its own tree (FAIL:P:no-record), and commit 1 holds frontend paths. The plan's own line 384 ("the prereg (C0) and the panel record (C3) are each written once, last") is not met to the letter, since the record is no longer last. The card records it as a deviation (card line 509). It is a gate-forced reorder with no content change; no fix needed. The cited task-497 precedent is not a ruling.
2. The lane claimed round 253 itself. ALLOWED BY PRECEDENT ONLY, no written rule found. The card says only that MF-120 was claimed by the orchestrator (card line 89), and the plan assigns no round. Earlier lanes claimed their own rounds by mkdir in ~/Buildo-scratch/ids/round-N (for example task-481 round 230, in the .cursor/MCFRONTEND-QUEUE.md dated note, and the cards of task-486 and task-503 carry the same phrase). It is a Reading from precedent, not a ruling; it is recorded in the card (line 503). No fix needed. I could not verify that round 253 was unclaimed by another lane.
3. The lane chose the 73 owed entries within the plan counts. ALLOWED BY THE PLAN. Plan section 2(c) (card lines 205 to 223) fixes the per-section counts, the tag mix and the task, and leaves each entry to the lane; card line 330 names compare-mock plus a hand walk as the source. I recomputed the page table: 75 owed entries, section counts options 1, o3 15, summary 3, lot 1, o1 10, o2 11, o4 15, o5 6, o6 1, o7 4, o8 7, footer 1, equal to the plan's line 223 (existing 2 included). The count line 142 gaps, 93 with a task, 49 NO TASK, 6 task-132 retirements, 23 not a gap, over 171 rows is in docs/reference/maxbld-report-v2-schema.md:43. I did not re-derive the individual tag assignments.
4. The lens was re-run with context. REQUIRED, not merely allowed. check-lane-close.mjs:110-113 recomputes the REVIEW prompt hash from the template, the committed input and the context value, and line 639 requires the committed context-rN.md. A run without the context cannot pass. The card correction at line 515 records it. No fix needed.

## Triage guidance

No CONFIRMED finding is required before close.

Outcome forms for TRIAGE.md, one line per CONFIRMED id (the lane writes the pile reasons, 30+ characters each):
- out-code-review-p1#1 pile:"LOW: a null part in the page table throws a raw TypeError, loud and not reachable from the committed table"
- out-code-review-p1#2 pile:"NIT: err.message is undefined only for a non-Error throw, which readJson cannot produce today"
- out-code-review-p2#1 pile:"LOW: the generator already refuses a section outside the page order, so TG1 narrowness hides no stray group"
- out-code-review-p2#3 pile:"LOW: one render and one evaluate copy are identical, a style tidy of the test helper only"
- out-code-review-p2#5 pile:"NIT: the BRIEF_IDS comment says 63 ids from the v4 brief while dated blocks add ids; reword later"

## Validation
- plan: read the card backlog/tasks/task-345 (the CHK.6a card).md:60-61, 165-170, 204-223, 261-273, 288-291, 384 (plan counts, section 2(c), section 4 commits, rule 11); also the lane report ~/Buildo-scratch/lanes-20261207/mcreport345/REPORT.md for orientation only
- findings: read docs/reports/lanes/2026-12-07/mcreport345/FINDINGS.md:1-9 and the two outputs out-code-review-p1.txt and out-code-review-p2.txt; every cite read at head 13c395edc: scripts/analysis/report-schema.mjs:73, 547, 554-570; src/tests/surfaces/report-page.logic.test.ts:2-3, 22, 40-52, 107, 137; src/tests/report-schema.logic.test.ts:26, 262, 280-282
- descriptors: none (no descriptor or lens-descriptor file is part of this lane's diff; I read scripts/hooks/check-lane-close.mjs:437-482 for the grounder cite rules and :571-590 for the Validation form)
- milestone: read the card front matter, milestone m-0, type build, priority high (card lines 19, 41-42); the Validation labels at scripts/hooks/check-lane-close.mjs:574
- exploit: none (no exploit surface; the findings are test-shape and error-message points, and the generator guard at scripts/analysis/report-schema.mjs:569 was read)
- red-green: read ~/Buildo-scratch/lanes-20261207/mcreport345/build/red.out:745, 756, 1593-1594 (9 failed, 165 passed) and the card notes at lines 505-509 (red at the parent, green at commit 4912fe9a4); I did not read green.out and ran nothing
