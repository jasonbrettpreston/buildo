Grounder: Output-Reviewer-586-R1
Lane: mcroof586
Form: single
Reviewed: 1d4f4c5351e55b931a858f4f8091d57fd02e5475
Diff-sha256: 6bb92b3dc5392866d03e859aec055ed5d2be2e18558edefb8fa755fef00ba293
Findings: 3
Dropped after verifying: 2

Ruled: RR-1398 (2026-12-24, verbatim "yes" to "Do you want the flat roof figures shown on those 86 lots?") was read as superseding AC #1's "no member for pitched B", for pitched B only. The code, tests and schema were checked against that text. RR-1393 and RR-1350 are cited only for what their quoted text holds. The goldens-checked-at-C0b, C1 and close and the size-after-C0/C0b/C1 reports (AC #4) are lane records that I was barred from reading, so I could not verify them.

Reviewed under the read-only rule: I ran no test, suite or job and wrote no file. My checks were reads of the saved diff and of the working tree at HEAD, which equals the Reviewed commit.

Verdicts

review#1 CONFIRMED src/lib/parcels/lookup-flow.ts:30 "import { roofFormsOf } from '@/lib/parcels/report-page';" [LOW because line 29 already imports mobilePageView from the same module, so the card added a second import statement from one path. This is style only and behaviour is unchanged. Fold: merge into line 29 (import { mobilePageView, roofFormsOf }) in a later touch of the file, or pile it. Acceptable under the rule that a LOW or NIT may be piled.]

review#2 CONFIRMED scripts/analysis/bylaw-validation/coa-expected/prereg-MF-171-1.json:15 "the plan carries checklist stages A to F" [LOW because the prereg rulings list ends at RR-1242 and never names RR-1398, the operator ruling that widened the card to pitched B (commits b3c2a0796 and fa43d1912). docs/reports/panels/MF-171.json cards, head and verdict also stay at "PLAN RULED; OUTPUT owed", with no C1b and no RR-1398 (grep for RR-1398 in the panel file finds nothing). The ruling is quoted verbatim as a dated note in src/app/api/parcels/lookup/types.ts, in core.ts and in the test header, so the ruling is recorded. But the registered rulings[] list is incomplete against checklist #5 and #8. Fold: add RR-1398 verbatim to the prereg rulings list and to the panel cards in the close commit.]

review#3 CONFIRMED scripts/analysis/bylaw-validation/coa-expected/prereg-MF-171-1.json:25 "the 40 report-page goldens, the 32 surface goldens and web_landing.sample.json" [LOW because the registered counts (40 and 32) disagree with what the card's own evidence reports. The red and green evidence files print "56 under report-page, 73 under surfaces/report" and "checked 72 goldens; 0 stale". All the checks exit 0 and the git diff exits 0, so there is no byte movement, and only the stated counts are stale. Fold: correct the counts in the record, or note in the close that the AC's 40 and 32 are an older count.]

## Dropped
src/lib/parcels/report-page.ts:469 Pitched B built as a member (shown none, drawn pitched stored false, flat built as other) was traced through formCopy, roofFormsOf and validRoofFormsEntry and the three agree, so there is no defect to report.
src/lib/surfaces/report/core.ts:699 validFormPicture uses validSide while the zod schema uses PageImageSchema for a form picture. I could not confirm a real mismatch, because a main image shape passing validSide cannot be shown without running code, which I may not do.

## Validation
- plan: read the context-r2.md Implementation Plan, task description and AC list; compared against the diff lines 273-719 (types.ts, lookup-flow.ts, report-page.ts, pictures.ts, project.ts, core.ts)
- findings: in-out-single.txt lines 1-1285 read in full; src/lib/parcels/lookup-flow.ts:29-30; prereg-MF-171-1.json:15 and :25 checked with grep at the working tree and HEAD
- descriptors: none read (no descriptor or declaration file is in the diff, and none was needed)
- milestone: none (the AC #3 owed-row check on task-575 and the AC #4 size reports are lane records I was barred from reading, so they are unverified)
- exploit: read the fail-closed paths in project.ts roofFormsFactsOf (:629-664), report-page.ts roofFormsOf (:428-478) and core.ts validRoofFormsEntry (:705-711); no unclosed path found
- red-green: read docs/reports/red-evidence/MF-171/c0-red.txt, c1-green.txt, c1b-red.txt and c1b-green.txt in the diff (lines 33-167). Red is a refused typecheck commit attempt, and RF-6 is a guard shown red by a scratch mutation that was reverted (diff lines 69-76); the lane's red-n.out files were not read
