# DEAD-CHECK: the cards labelled dead, removable or kept back (task-534 S5, lane mcrecords534)

Computed 2026-12-09 on the lane worktree (branch wf2/mcrecords534, base 55c1dacd5 plus this lane's commits) by a read-only script over backlog/tasks and backlog/drafts. The orchestrator recomputes this list at the time of removal (route-rs1209 section F, condition 8); this file is the checked form of the rule, not the final list.

Totals: 221 task cards carry the label dead; 56 are kept back and 165 are removable. Drafts labelled dead: none.

## The rule applied (task-534 S5; RR-0998; route-rs1209 section D)

A dead card is kept back when any of these holds; every reason found is listed on its line:
1. An open card or a draft depends on it: the dependencies field, a `when: <ids> DONE` line and a `merged-into:` line are all read (scripts/analysis/backlog-next.mjs:23, :34). Open means LATER, WAITS, RUNNING, OPERATOR or FROZEN. The rule is applied to finished dead cards too (a DONE card that is archived no longer satisfies a dependency, backlog-next.mjs:26-32). An open dependent that is itself labelled dead does not keep a card back; such dependents are named at the end of the line so the two leave together.
2. A live plan or the page table names it: the Description or Implementation Plan of an open card that has an Implementation Plan, scripts/surfaces/_schema/report-page.json (read by src/tests/surfaces/report-page.logic.test.ts TG2) or docs/reference/maxbld-report-v2-schema.md.
3. It holds the only record of a ruling: an RR id on the card that no spec, queue file (.cursor), backlog decision, backlog doc, milestone or card not labelled dead carries (git grep -w). Lane reports and review files are not counted as a record. An owed item: the owed items found by this sweep (S1 list in REPORT.md) are on cards not labelled dead, so none keeps a dead card back.
4. It is RUNNING and a live worktree carries its lane branch (git worktree list).
5. A test or data file reads its card file: scripts/analysis/proof-slices.json blockedBy (src/tests/proof-slice.logic.test.ts:47), src/tests/backlog/rule-lists.logic.test.ts filesLineOf, report-page.json (rule 2). Searched: every src/tests, mobile/__tests__ and scripts/tests file that joins ROOT or REPO with backlog/tasks; the fold tests read cards at fixed past revisions only and are not affected.

## Counts per milestone

| Milestone | Dead | Kept back | Removable |
|---|---|---|---|
| m-0 | 19 | 2 | 17 |
| m-1 | 134 | 24 | 110 |
| m-2 | 1 | 0 | 1 |
| m-3 | 14 | 7 | 7 |
| m-4 | 2 | 2 | 0 |
| m-5 | 3 | 3 | 0 |
| m-6 | 3 | 0 | 3 |
| m-7 | 10 | 7 | 3 |
| m-8 | 16 | 4 | 12 |
| m-9 | 8 | 0 | 8 |
| m-10 | 6 | 4 | 2 |
| m-11 | 2 | 2 | 0 |
| m-12 | 1 | 1 | 0 |
| m-13 | 1 | 0 | 1 |
| none | 1 | 0 | 1 |

## Kept back

- task-2 (MERGED, m-0) kept: only repo record of RR-0220, RR-0223. CHK.0 Rulings register (plan-gen/rulings-register.json: every operator
- task-12 (DONE, m-1) kept: open dependent task-268 (LATER, dependency); named in the Description or Implementation Plan of open planned card task-343. GAP.13 Search follow-ups to the current design: the ruled tagline 'Lot
- task-19 (DONE, m-7) kept: open dependent task-26 (LATER, dependency). 6.1 Rule: push 5 carries door note and prereg-62 only
- task-21 (DONE, m-7) kept: open dependent task-28 (WAITS, dependency). 6.3 Rule: stale disclosure word stays label-only for D7 (option A)
- task-22 (DONE, m-7) kept: open dependent task-28 (WAITS, dependency). 6.4 Rule: 12.2 m relief from clause-cited setting, second ruled except
- task-23 (DONE, m-7) kept: open dependent task-28 (WAITS, dependency). 6.5 Rule: keep 80,682 addon_cand rows now; decide drop in MB-111
- task-24 (DONE, m-7) kept: open dependent task-83 (WAITS, dependency). 6.6 Rule: lanes report throwaway worktrees; operator removes (offered 
- task-25 (DONE, m-7) kept: open dependent task-26 (LATER, dependency), task-59 (LATER, dependency). 6.7 Finish D6 (INC6-NIGHT dev night), release locks
- task-62 (DONE, m-7) kept: open dependent task-100 (WAITS, dependency), task-118 (WAITS, dependency), task-136 (WAITS, dependency), task-141 (WAITS, dependency), task-146 (WAITS, dependency), task-147 (LATER, dependency), task-160 (WAITS, dependency), task-164 (WAITS, dependency), task-170 (WAITS, dependency), task-173 (WAITS, dependency), task-174 (WAITS, dependency), task-175 (WAITS, dependency), task-176 (WAITS, dependency), task-177 (WAITS, dependency), task-180 (LATER, dependency), task-181 (LATER, dependency), task-182 (WAITS, dependency), task-183 (LATER, dependency), task-184 (WAITS, dependency), task-186 (WAITS, dependency), task-197 (WAITS, dependency), task-199 (WAITS, dependency), task-200 (LATER, dependency), task-225 (WAITS, dependency), task-226 (WAITS, dependency), task-228 (LATER, dependency), task-232 (WAITS, dependency), task-233 (WAITS, dependency), task-239 (LATER, dependency), task-250 (WAITS, dependency), task-63 (LATER, dependency), task-67 (LATER, dependency), task-70 (WAITS, dependency), task-78 (WAITS, dependency), task-83 (WAITS, dependency), task-97 (RUNNING, dependency), task-99 (LATER, dependency), draft-12 (draft, dependency), draft-6 (draft, dependency); named in the Description or Implementation Plan of open planned card task-343, task-97; open dependents labelled dead: task-179, task-75, task-76, task-90. 6.43 Push 6: the Part B commit, operator tty
- task-68 (BUILT, m-1) kept: open dependent task-268 (LATER, dependency), task-278 (LATER, dependency). PROOF.TOOL Page-proof tool (build-approach 4.2: no live-lot renderer e
- task-69 (BUILT, m-1) kept: open dependent task-268 (LATER, dependency); named in the Description or Implementation Plan of open planned card task-343. 1.4 Search parser: direction guard after the match and unit-token stri
- task-76 (LATER, m-3) kept: named in the Description or Implementation Plan of open planned card task-132. LINK.MF-85 Link to MF-85 (report honesty, data-only part: the settings
- task-77 (DROPPED, m-5) kept: only repo record of RR-0781; open dependents labelled dead: task-133, task-211. GAP.14 Suite Size (up to) for the house with a secondary suite: one ca
- task-96 (DONE, m-8) kept: open dependent task-240 (LATER, dependency). 6c.5 Rule: keep or drop the 80,682 addon_cand rows (M-403 Q2 (a) amend
- task-98 (DROPPED, m-8) kept: named in the Description or Implementation Plan of open planned card task-97. 6c.7 MB-42 Product inputs
- task-121 (BUILT, m-8) kept: open dependent task-136 (WAITS, dependency), task-164 (WAITS, dependency). 6c.5a recut the staged MB-94 (c) tree to the Spec 126 R-2 literal...
- task-122 (BUILT, m-8) kept: open dependent task-124 (WAITS, dependency), task-132 (LATER, dependency), task-134 (WAITS, dependency), task-136 (WAITS, dependency), task-137 (WAITS, dependency), task-138 (WAITS, dependency), task-164 (WAITS, dependency), task-193 (WAITS, dependency), task-194 (WAITS, dependency), task-209 (LATER, dependency), task-264 (WAITS, dependency), task-285 (WAITS, dependency), task-288 (WAITS, dependency); open dependents labelled dead: task-127, task-128, task-131, task-133. 6c.8a commit the staged MB-94 (c) tree (~/Buildo-wt-mb94c) after the 6
- task-123 (BUILT, m-1) kept: open dependent task-138 (WAITS, dependency), task-209 (LATER, dependency), task-272 (LATER, dependency), task-278 (LATER, dependency), task-285 (WAITS, dependency), task-287 (WAITS, dependency); named in the Description or Implementation Plan of open planned card task-343; a blockedBy of scripts/analysis/proof-slices.json (proof-slice.logic.test.ts:47 reads its card file); open dependents labelled dead: task-125, task-127, task-216, task-218. 1.3 MB-44 W: customer-scoped read module behind MAXBLD_WEB_LIVE pinned
- task-125 (LATER, m-3) kept: named in the Description or Implementation Plan of open planned card task-485; open dependents labelled dead: task-126. GAP.1 Report image list, built once for all scenarios: amend the MF-38
- task-126 (LATER, m-3) kept: named in the Description or Implementation Plan of open planned card task-485. GAP.2 Produce and upload the report image files in phases: first the s
- task-127 (LATER, m-3) kept: named in the Description or Implementation Plan of open planned card task-132, task-343; named by the page table scripts/surfaces/_schema/report-page.json (report-page.logic.test.ts TG2 needs its card file); open dependents labelled dead: task-128, task-129, task-218. GAP.4 Card-level server fields the page cannot compute: option positio
- task-129 (LATER, m-3) kept: named by the page table scripts/surfaces/_schema/report-page.json (report-page.logic.test.ts TG2 needs its card file). GAP.11 Most space tag as a stored rule: server flag from a data rule (
- task-131 (OPERATOR, m-4) kept: only repo record of RR-0625; open dependents labelled dead: task-210. 3.2 Hold B9.8 Roof, B9.9, B9.10 out of v1 (payload_only on units_flat,
- task-133 (LATER, m-5) kept: named in the Description or Implementation Plan of open planned card task-132; open dependents labelled dead: task-211. 4.1 declare the card via catalogue decl + row-presentation.json + one.
- task-179 (RUNNING, m-10) kept: open dependent task-186 (WAITS, dependency), task-197 (WAITS, dependency), task-221 (WAITS, dependency), task-297 (OPERATOR, dependency), task-299 (WAITS, dependency). 8.16 MB-18 Layer 2 rule fixes: stages 2-5 before inc-8 prereg
- task-187 (RUNNING, m-10) kept: open dependent task-196 (WAITS, dependency), task-202 (WAITS, dependency), task-221 (WAITS, dependency), task-295 (WAITS, dependency); named in the Description or Implementation Plan of open planned card task-485; named by the page table scripts/surfaces/_schema/report-page.json (report-page.logic.test.ts TG2 needs its card file); open dependents labelled dead: task-236. 8.19 MB-31 headline catalogue row only (fixtures per ruling)
- task-210 (LATER, m-4) kept: named in the Description or Implementation Plan of open planned card task-132. 3.3 Measured check C-3 for the houseplex card (o3): bound, served, pop
- task-211 (LATER, m-5) kept: named in the Description or Implementation Plan of open planned card task-132. 4.3 Measured check C-4 for the suite-house card; content includes the 
- task-215 (RUNNING, m-10) kept: open dependent task-221 (WAITS, dependency), task-233 (WAITS, dependency); open dependents labelled dead: task-216, task-217. 8.31 + ; bounded cohort only (see 8.29)
- task-216 (LATER, m-3) kept: named in the Description or Implementation Plan of open planned card task-132; named by the page table scripts/surfaces/_schema/report-page.json (report-page.logic.test.ts TG2 needs its card file). LINK.MF-61 Link to MF-61 (serve offers into reports: ad slots D1, D2):
- task-217 (RUNNING, m-10) kept: open dependent task-221 (WAITS, dependency); open dependents labelled dead: task-218, task-219. 8.32 MB-94 Engine inputs bind to Layer 3 and MB-86 + part (e): declare
- task-231 (DONE, m-11) kept: open dependent task-232 (WAITS, dependency). 9.8a K2-LOTIDS: record the lot ids behind the held CoA map commits (DO
- task-236 (RUNNING, m-11) kept: open dependent task-237 (WAITS, dependency). 9.10 MB-27 Expand in the loop to the MB-13 thresholds
- task-245 (DONE, m-12) kept: open dependent task-246 (WAITS, dependency), task-249 (WAITS, dependency). 10.2c Record the lot ids behind the held CoA map commits (DONE)
- task-266 (BUILT, m-1) kept: a blockedBy of scripts/analysis/proof-slices.json (proof-slice.logic.test.ts:47 reads its card file). LOAD.1 Start the one-lot report calculation the moment the user picks 
- task-314 (DONE, m-0) kept: only repo record of RR-0220, RR-0223. R8f Today operator rulings as Backlog decisions through G2 (RR-0220 on
- task-317 (LATER, m-1) kept: a blockedBy of scripts/analysis/proof-slices.json (proof-slice.logic.test.ts:47 reads its card file). LOAD.4 Load-failure page: what the customer sees when a lot's report o
- task-318 (DONE, m-1) kept: named in the Description or Implementation Plan of open planned card task-343. SRCH.ROUTE Search identifies the case and routes it: two or more parce
- task-319 (BUILT, m-1) kept: open dependent task-209 (LATER, dependency); named in the Description or Implementation Plan of open planned card task-343. SRCH.SEMI Semi question page as a small page, with its wiring: (1) des
- task-320 (BUILT, m-1) kept: named in the Description or Implementation Plan of open planned card task-343; open dependents labelled dead: task-357. SRCH.A6 A.6 reports-left line on the app search page ("6 of 10 reports
- task-321 (BUILT, m-1) kept: named in the Description or Implementation Plan of open planned card task-343. SRCH.C12 C.12 "Not sure which lot? Get help with an address" link on t
- task-322 (DONE, m-1) kept: named in the Description or Implementation Plan of open planned card task-343. SRCH.DAYLIGHT Restyle the built search pages to the Daylight small-pag
- task-325 (DONE, m-1) kept: only repo record of RR-0265. LOAD.1 waits for ST.P1, which ships at push 12 with MB-38 (m-13): does
- task-332 (BUILT, m-1) kept: open dependent task-287 (WAITS, dependency); named in the Description or Implementation Plan of open planned card task-343; open dependents labelled dead: task-127. SRCH.FOOTER Shared web footer component: the static-page footer extrac
- task-333 (DONE, m-1) kept: named in the Description or Implementation Plan of open planned card task-343. SRCH.FUZZY Mis-typed address resolves to candidates through the permit
- task-334 (DONE, m-1) kept: named in the Description or Implementation Plan of open planned card task-343. SRCH.METER Report meter counts only when a report is produced for a fo
- task-336 (BUILT, m-1) kept: named in the Description or Implementation Plan of open planned card task-343. SRCH.LOTCARD Lot map: footprint layer C.5 and card line C.7 from two n
- task-338 (BUILT, m-1) kept: named in the Description or Implementation Plan of open planned card task-343. SRCH.LOTCARD suite repair: the two new lot-map fields declared in the 
- task-340 (DONE, m-1) kept: named in the Description or Implementation Plan of open planned card task-343. A.6 reports-left line (task-320) waits on the web checkout (task-71): 
- task-341 (DONE, m-1) kept: named in the Description or Implementation Plan of open planned card task-343. LOAD chain (tasks 266, 267, 317) waits on 1.3 W, which waits on two In
- task-342 (DONE, m-1) kept: named in the Description or Implementation Plan of open planned card task-343. PROOF.TOOL (task-68) waits on CHK.6 (task-67), which has no design-ele
- task-374 (RUNNING, m-1) kept: named in the Description or Implementation Plan of open planned card task-132. FIX.FOOTER Web report footer links use the router and meet the 44 px t
- task-412 (BUILT, m-1) kept: its Files line is read by src/tests/backlog/rule-lists.logic.test.ts (filesLineOf). FOLLOWUPS.ROW review_followups.md gets a rule-list row so a deferral h
- task-419 (BUILT, m-1) kept: its Files line is read by src/tests/backlog/rule-lists.logic.test.ts (filesLineOf); open dependents labelled dead: task-426. LAUNCH.GAPS The fold check leaves a record and a one-file review keeps
- task-432 (BUILT, m-1) kept: only repo record of RR-0900. INPUTS.4 Fresh review context every round: the reviewer sees the rulin
- task-504 (LATER, m-3) kept: named in the Description or Implementation Plan of open planned card task-496, task-97. DB card: the dev re-run that stores card A's rows (task-494: the Optio

## Removable

- task-3 (DONE, m-0) removable. CHK.1 Automatic check: scope (a slice changes only its declared files)
- task-4 (DONE, m-0) removable. CHK.7 Automatic check: ID ledger and closed status words (ids a task i
- task-5 (DONE, m-0) removable. CHK.8 Task status from evidence: PLANNED / READY / BUILT / VERIFIED / 
- task-6 (DROPPED, m-0) removable. INFRA.2 guard.mjs: command-line guard refusing any command line (argv,
- task-7 (MERGED, m-0) removable. INFRA.3 brief.mjs: generates a lane brief from a short task spec (goal
- task-8 (DONE, m-0) removable. INFRA.5 Parallel lanes: lanes.mjs registry (claim lane name -> files/d
- task-9 (MERGED, m-0) removable. INFRA.1 run-panel.mjs: one command builds the CONTEXT block, builds th
- task-10 (MERGED, m-0) removable. INFRA.4 gate.mjs: the results gate the orchestrator runs before relayi
- task-11 (DONE, m-0) removable. INFRA.6 Spec 08 dated note (DRAFT only, not applied): seat K as a lens
- task-13 (DROPPED, m-1) removable. LOAD.3 Raise the loading-screen setting report_check_min_ms maximum fr
- task-20 (DONE, m-7) removable. 6.2 Rule: stale-stamp word on increment 5 M14 rows
- task-45 (DONE, m-7) removable. 6.28 Apply: guard window wins; lanes say built, tests owed to run
- task-46 (DONE, m-7) removable. 6.29 Apply: never idle means GO-ready; dev write waits for typed GO
- task-64 (DONE, m-0) removable. CHK.3 Automatic check: nothing new without a ruling (new client compon
- task-65 (DROPPED, m-0) removable. CHK.4 Automatic check: no maths in the client (no * / % ** , Math.* or
- task-66 (DONE, m-0) removable. CHK.5 Automatic check: McStorage (writes to a record table only in dec
- task-72 (LATER, m-2) removable. LS.2 MF-87 admin card for the Stripe price ids and portal id (a free-t
- task-75 (LATER, m-3) removable. LINK.MF-83 Link to MF-83 (Report Daylight B layout, web and mobile): t
- task-80 (WAITS, m-6) removable; open dependents labelled dead only, remove together: task-190, task-81. 5.9 Working rows: working:true on the 14 addon_cand rows; catalogue va
- task-81 (WAITS, m-6) removable. 5.10 Engine skips working rows (patch applied in the J9 rehearsal tree
- task-90 (RUNNING, m-1) removable. ST.N1 Land the McStorage policy v2 amendments in one M-246 batch after
- task-92 (DONE, m-8) removable. 6c.2 Rule: lift infra freeze for a named lock (keep freeze recommended
- task-103 (MERGED, m-8) removable. 6c.14 MB-11 Save and clean worktrees
- task-105 (DONE, m-8) removable. 6c.16 Apply: Spec 08 wins for the answer key; memory rule for later st
- task-106 (MERGED, m-8) removable. 6c.20 Board vs reality 2: MB-27 (TASK-27) next step still reads "Finis
- task-107 (MERGED, m-8) removable. 6c.21 Board vs reality 3: No board or queue rows for INC6-NIGHT
- task-108 (MERGED, m-8) removable. 6c.22 Board vs reality 4: MF-47 (TASK-2), MF-83 (TASK-4), MF-19 (TASK-
- task-109 (MERGED, m-8) removable. 6c.23 Board vs reality 5: Rows whose "waits on" is already met, so
- task-110 (MERGED, m-8) removable. 6c.24 Board vs reality 6: Expired and not refreshed: INC-9 (11-16), MF
- task-111 (DONE, m-8) removable. 6c.25 Board vs reality 7: Heading drift: board titles still show old
- task-112 (MERGED, m-8) removable. 6c.26 Board vs reality 8: MF-49 sits in the board's Focus column with
- task-113 (DONE, m-8) removable. 6c.27 Board vs reality 10: Board built at fef306f4e; origin is bcb018f
- task-114 (DONE, m-8) removable. 6c.28 Board vs reality 11: Cards: board shows each card twice (file
- task-128 (LATER, m-3) removable. GAP.5 About this lot rows, one declaration for every lot fact: frontag
- task-144 (MERGED, m-9) removable. 7.4 Rehearse J4: MB-90 cost-rate refresh on test stack
- task-145 (MERGED, m-9) removable. 7.5 Operator types GO on dev: J4 MB-90 rates
- task-148 (DROPPED, m-9) removable. 7.8 Rehearse J5: MB-95 storeys loader fix and 264,600-row backfill
- task-149 (DROPPED, m-9) removable. 7.9 Operator types GO on dev: J5 MB-95 backfill
- task-158 (MERGED, m-9) removable. 7.18 Board vs reality 9: Ids with no queue row: mig-326 (inc-7 semi
- task-159 (MERGED, m-9) removable. 7.19 Board vs reality 13: Increments 7, 8, 9 have pre-build work that
- task-165 (DROPPED, m-9) removable. 7.23 Rule line36: Spec line for MB-95 data job: "permits.storeys is
- task-166 (MERGED, m-9) removable. 7.24 Push 8: operator tty, pre-push suite
- task-169 (MERGED, m-10) removable. 8.3 Next free n for MB-27 (62 or higher; 61 is inc 6)
- task-171 (MERGED, m-10) removable. 8.6 Board vs reality 12: Increment 8 plan (and inc 7 mig-326) was
- task-189 (WAITS, m-3) removable. CO.S123 S1 detached, S2 houseplex 2-4, S3 house with secondary suite: 
- task-190 (WAITS, m-6) removable. CO.S4 S4 garden suite: suite_coa_gfa_sqm, suite_coa_increment_sqm, sui
- task-206 (MERGED, m-3) removable. 1.6 Measured check C-1 = the existing L3b design-fit check: every stor
- task-218 (LATER, m-3) removable. GAP.7 Report v22 wording not yet in the page: neighbours answer 'Yes, 
- task-219 (LATER, m-3) removable. LINK.MF-71 Link to MF-71 (Did the neighbours build bigger? server coun
- task-261 (MERGED, m-13) removable. L.10 Record the launch definition (users on the live report)
- task-305 (DONE, m-0) removable. Board on 6421: worktree ~/Buildo-wt-board and the board-commit and boa
- task-306 (DONE, m-0) removable. R8a Open decisions on the board: OPERATOR status, Grounded and Recomme
- task-309 (DONE, m-0) removable. R8d McLane context pack: milestone text, documents, decisions, reviews
- task-310 (DONE, m-0) removable. R8e One-command lane launch: backlog-lane.mjs takes the task on the bo
- task-315 (DONE, m-0) removable. R9 Relevancy pass 2 of Increment 1·A against the R8 deliverables befor
- task-316 (DONE, m-1) removable. R10 Increment 1·B validation pass: tasks, semi page placeholder, McFro
- task-323 (DONE, m-1) removable. Semi page placeholder in 1B: what 1B builds of the semi question page 
- task-324 (DONE, m-1) removable. Web search page footer (E.2) has no task: where is it built?
- task-326 (DONE, m-1) removable. R11 Increment 1·B operator answers: semi placeholder decision, verifie
- task-327 (DONE, m-1) removable. R12 Apply the 1·B rulings: shared footer task and MF row, LOAD.1 and S
- task-328 (DONE, m-1) removable. Mis-typed address routes to no-match, not candidates: keep B.9 for 1·B
- task-329 (DONE, m-1) removable. Report meter counts an unsure lot before the semi question shows: inte
- task-330 (DONE, m-1) removable. Search Clear (x) button A.11: both targets with a web mapping, or a mo
- task-331 (DONE, m-1) removable. Lot map: allow two new data reads (does the lot have a building footpr
- task-335 (DONE, m-1) removable. Daylight restyle: three v8 values have no token (wordmark amber, map t
- task-339 (BUILT, m-1) removable. R13 Increment 1·B blockers: the C.12 placeholder-address ruling entere
- task-344 (BUILT, m-1) removable. R14 Increment 1·B: the task-341 approval entered and its dependency or
- task-346 (BUILT, m-1) removable. R15 Increment 1·B: the task-342 answer entered (proof tool without the
- task-347 (BUILT, m-1) removable. R16 Increment 1·B: the four 1.3 W decisions as OPERATOR tasks with ver
- task-348 (DONE, m-1) removable. D1 (1.3 W): before launch, should a phone tester see real report numbe
- task-349 (OPERATOR, m-1) removable. D3 (1.3 W): build the web report page now, or at launch under L.7?
- task-350 (BUILT, m-1) removable. R17 Increment 1·B: the semi mock approvals entered; the A.6 questions 
- task-351 (BUILT, m-1) removable. SRCH.A6 reset date served as a Toronto-time label (RR-0310)
- task-352 (DONE, m-1) removable. A.6 reports-left line: three design questions (zero left, no plan, out
- task-353 (BUILT, m-1) removable. SUITE.FIX-2 Station suite repair on the combined 1·B head: 7 failing c
- task-355 (BUILT, m-1) removable. R18 Increment 1·B: the three A.6 answers entered (task-352); build tas
- task-356 (BUILT, m-1) removable. SRCH.A6 search box reads Enter a Toronto address (RR-0313, RR-0314)
- task-357 (LATER, m-1) removable. SRCH.NOPLAN signed-in no-plan page in the app (small-pages-v8 no-plan.
- task-358 (BUILT, m-1) removable. REVIEW.LENSES The repo review runs the Spec 08 DeepSeek lens set (comp
- task-359 (BUILT, m-1) removable. PANEL.TRIAGE-1 Triage of the Increment 1·B output panel findings: each
- task-360 (BUILT, m-1) removable. SRCH.METER-2 an unsure lot's report page is held until the semi answer
- task-361 (BUILT, m-1) removable. SRCH.SEMI-3 semi page Continue: busy state, unmount guard, empty-id gu
- task-362 (BUILT, m-1) removable. SRCH.LOTMAP-2 lot map page: Help opens in the in-app sheet, and the pi
- task-363 (BUILT, m-1) removable. PROOF.S-2 proof-slice.mjs: reject a null suite and bad timeout, exit 2
- task-364 (BUILT, m-1) removable. SRCH.HYGIENE-1 stale comments and cites left in built 1·B files
- task-365 (BUILT, m-1) removable. COMPLY.1 Handbook compliance pass on the unpushed 1·B change: clause p
- task-366 (RUNNING, m-1) removable. COMPLY.2 Launch script attaches the governing rule lists by touched pa
- task-367 (BUILT, m-1) removable. COMPLY.3 Gates for handbook rules no machine checks, the ones Incremen
- task-368 (RUNNING, m-1) removable. COMPLY.4 Grounding and fixes of the handbook compliance pass findings 
- task-369 (BUILT, m-1) removable. COMPLY.5 Second handbook pass: Specs 126, 127, 128 and the full Spec 1
- task-370 (DROPPED, m-1) removable. STORAGE.CHK McStorage automatic check goes live: CHK.5 names the table
- task-371 (DROPPED, m-1) removable. ENFORCE.1 If it is not enforced it does not get done: the six enforcem
- task-372 (RUNNING, m-1) removable. FIX.PROJ Report projection: freshness compares the whole stamp; the sq
- task-373 (RUNNING, m-1) removable. FIX.SEMI Semi page Continue goes through the query layer; the entitlem
- task-375 (RUNNING, m-1) removable; open dependents labelled dead only, remove together: task-414. FIX.TOOLS Review and proof tooling: the lens line passes the rule cont
- task-376 (RUNNING, m-1) removable. FIX.SPECS Specs and contracts brought up to the 1·B rulings: the entit
- task-377 (RUNNING, m-1) removable. VERIFY.C Verify the four conflict recommendations C1 to C4 before the 
- task-378 (RUNNING, m-1) removable; open dependents labelled dead only, remove together: task-395, task-396. FIX.TUNE Phone tunables are data, not code; lookup and entitlement con
- task-379 (LATER, m-1) removable. ENGINE.ENTRY One sanctioned engine entry: app code that calls the engi
- task-381 (RUNNING, m-1) removable. STD.HOOKS Three shared phone hooks replace the copied redirect, back a
- task-382 (LATER, m-1) removable. STD.SCAN One scan refuses fetch, timer, query and cache calls in page 
- task-383 (RUNNING, m-1) removable. STD.ROUTE Thin lookup route: the flow moves into src/lib/parcels; one 
- task-384 (RUNNING, m-1) removable. STD.REPORT-OWN The web report renderer gets a census owner and comes u
- task-385 (LATER, m-1) removable. GATE.B-EXT Typed behaviour numbers refused in routes and server libs a
- task-386 (DROPPED, m-1) removable. VERIFY.ALL Full compliance pass on the final Increment 1·B code, every
- task-387 (RUNNING, m-1) removable. RULES.ACC Rule accuracy: retire list to the operator, conflicts C1 to 
- task-388 (RUNNING, m-1) removable. MF.RULES McFrontend register and handbook updated: the page-behaviour 
- task-389 (RUNNING, m-1) removable. SRCH.LEGAL The legal line on the phone search page moves to the bottom
- task-390 (WAITS, m-1) removable. PAGE.TABLE Page table extended for interactive pages; pilot: the semi 
- task-391 (LATER, m-1) removable. PAGE.MAP The lot map page drawn from table rows
- task-392 (LATER, m-1) removable. PAGE.SEARCH-M The phone search page drawn from table rows
- task-393 (LATER, m-1) removable. PAGE.SEARCH-W The web search page drawn from the same table rows
- task-394 (LATER, m-1) removable. PAGE.LOCKS Two locks so no page is built as a per-page builder functio
- task-395 (RUNNING, m-1) removable. FIX.CONFIG-BOUNDS Every page setting carries bounds and a stated failu
- task-396 (RUNNING, m-1) removable. FIX.MASSING The two massing thresholds become registered settings (20 
- task-397 (DROPPED, m-1) removable. REVIEW.LENSES Reality-check and regression lens templates; the grounde
- task-398 (DROPPED, m-1) removable. FOLD.CHECK The close check runs on a branch range before a fold
- task-399 (BUILT, m-1) removable; open dependents labelled dead only, remove together: task-417. FOLD.ADOPT A confirmed finding must carry an outcome; counted bulk rul
- task-400 (DROPPED, m-1) removable. FOLD.STALE A code change after the review is refused as unreviewed
- task-401 (LATER, m-1) removable. FOLD.SCRIPT Folds go through one script that confirms what it did
- task-402 (DROPPED, m-1) removable. FOLD.GITHOOK Git itself refuses an unreviewed move of the board branch
- task-403 (LATER, m-1) removable. FOLD.TABLE Rule-list rows for generated reports and the settings seed
- task-404 (LATER, m-1) removable. FOLD.OBJECTIVES OPERATOR DECISION FIRST: attach the principles and the
- task-405 (LATER, m-1) removable. FOLD.RETRO The tasks folded on 2026-11-20 get their grounder files or 
- task-406 (RUNNING, m-1) removable; open dependents labelled dead only, remove together: task-420. V2.LIST The definitive compliance list: every kind of work and every i
- task-407 (RUNNING, m-1) removable. V2.LAYOUT The brief states where review files go and the close check r
- task-408 (DROPPED, m-1) removable. V2.PROOF The board shows every day that the fold gate is on, and names
- task-409 (LATER, none) removable. FIX.STOREY The permits route reads storey heights from the registered 
- task-410 (BUILT, m-1) removable; open dependents labelled dead only, remove together: task-413, task-415. V2.WHOLE The compliance review covers the whole change and the close c
- task-411 (RUNNING, m-1) removable. FIX.AREA-FACTOR The lead-detail API serves the area already converted;
- task-413 (LATER, m-1) removable. GOLDEN.EXEMPT generated golden before-images are exempt from review ma
- task-414 (LATER, m-1) removable. RERUN.CHANGED re-run only the review chunks that changed
- task-415 (LATER, m-1) removable. V2.OUTSIDE a code file changed outside the Files line is reviewed afte
- task-416 (DROPPED, m-1) removable. TOOLING.VARS review-gate literals registered as tooling_ variables
- task-417 (LATER, m-1) removable. V2.WHOLE.RECORDS task-410 outcome lines brought to a clean pass of the
- task-418 (BUILT, m-1) removable. LAUNCH.PREP The steps before a build launch run from one command
- task-420 (LATER, m-1) removable. SCORE.REHEARSE Rehearse the scorecard refresh after migration 334 on t
- task-421 (BUILT, m-1) removable. SCORE.GO Operator types GO on dev: scorecard refresh (read-only) and t
- task-422 (BUILT, m-1) removable. QUEUE.MIG334 Queue row for the migration 334 job so the pre-push gate 
- task-423 (BUILT, m-1) removable. PROTOCOL.SIMPLE One compliance review on the plan and one on the outpu
- task-424 (BUILT, m-1) removable. STATION.ONELIST One list of pre-push checks kept in the repo, used by 
- task-425 (DROPPED, m-1) removable. RULES.INDEX.2 Rules sections for the engineering standards and the orc
- task-426 (LATER, m-1) removable. WORDING.CROSSCHECK The remaining copies of the cross-check requirement
- task-427 (DROPPED, m-1) removable. RULES.INDEX.1 The rules-index check and the rules sections for Spec 13
- task-428 (LATER, m-1) removable. MCFIX.CLEANUP The board made to match the operator's rulings on finish
- task-429 (LATER, m-1) removable. INPUTS.1 Read-only look: which parts of Specs 126, 127, 128 are bindin
- task-430 (BUILT, m-1) removable. INPUTS.2 The critical contract items the McFrontend handbook lacks, ad
- task-431 (BUILT, m-1) removable. INPUTS.3 The review table sends product tasks their handbook plus the 
- task-433 (BUILT, m-1) removable. INPUTS.5 A rules-checked line: the reviewer lists the rule ids it judg
- task-434 (LATER, m-1) removable. INPUTS.6 The owed checks, a few at a time: handbook rules with no mach
- task-435 (BUILT, m-1) removable. INPUTS.7 Dated note in the engineering standards: the UI library lines
- task-436 (BUILT, m-1) removable. FINAL.1 Opus seats: the launch script names the builder's model and Sp
- task-437 (BUILT, m-1) removable. FINAL.2 Rounds and validation: round 1 resolves critical, high and med
- task-438 (BUILT, m-1) removable. FINAL.3 Engineering seat: a review seat named engineering, separate fr
- task-439 (BUILT, m-1) removable. FINAL.4 Front-end reviews stop sending the four surface specs once the
- task-440 (DONE, m-1) removable. FINAL.5 Read-only look: the rules with no test, in three groups (handb
- task-441 (BUILT, m-1) removable. FINAL.6 Engineering standards tests: one test per engineering rule tha
- task-442 (BUILT, m-1) removable. FINAL.7 Front end to database tests: every number on a screen is bound
- task-443 (LATER, m-1) removable. GATES.PARKED Decide later whether gates A and B of branch wf1/inc1b-ga
- task-444 (BUILT, m-1) removable. FINAL.1b The specs and docs that still state the old model rule are up
- task-445 (BUILT, m-1) removable. FINAL.8 Security lens: the security review runs on every back-end and 
- task-446 (BUILT, m-1) removable. FINAL.9 Handbook line for R-22: the accepted Spec 128 rule React Nativ
- task-447 (LATER, m-1) removable. FINAL.10 Houseplex size basis text: drop the typed 10 percent circulat
- task-448 (BUILT, m-1) removable. FINAL.11 Review cost: each task is reviewed against the right rule lis
- task-455 (LATER, m-3) removable. SEARCHFIX.7 Report confidence: each reading carries its own confidence

## Command list (the orchestrator, as board edits, after task-534 folds, from a recomputed list)

Run inside the board checkout, in named commits by milestone with no Task: line (route-rs1209 section D), then the station suite on the board tip before the next push. Open removable cards are set DROPPED with the RR-0998 quote first, then archived; finished cards are archived only.

```
Q='Dated note <date> (orchestrator board edit; RR-0998, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5293, operator, verbatim: "For those labelled dead - I beleive they are all dead and can be removed from teh board with limited review. They are also in milestones that have for the most part been achieved"): DROPPED, then archived; checked in DEAD-CHECK.md of task-534.'
node_modules/.bin/backlog task archive task-3
node_modules/.bin/backlog task archive task-4
node_modules/.bin/backlog task archive task-5
node_modules/.bin/backlog task archive task-6
node_modules/.bin/backlog task archive task-7
node_modules/.bin/backlog task archive task-8
node_modules/.bin/backlog task archive task-9
node_modules/.bin/backlog task archive task-10
node_modules/.bin/backlog task archive task-11
node_modules/.bin/backlog task archive task-13
node_modules/.bin/backlog task archive task-20
node_modules/.bin/backlog task archive task-45
node_modules/.bin/backlog task archive task-46
node_modules/.bin/backlog task archive task-64
node_modules/.bin/backlog task archive task-65
node_modules/.bin/backlog task archive task-66
node_modules/.bin/backlog task edit task-72 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-72
node_modules/.bin/backlog task edit task-75 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-75
node_modules/.bin/backlog task edit task-80 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-80
node_modules/.bin/backlog task edit task-81 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-81
node_modules/.bin/backlog task edit task-90 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-90
node_modules/.bin/backlog task archive task-92
node_modules/.bin/backlog task archive task-103
node_modules/.bin/backlog task archive task-105
node_modules/.bin/backlog task archive task-106
node_modules/.bin/backlog task archive task-107
node_modules/.bin/backlog task archive task-108
node_modules/.bin/backlog task archive task-109
node_modules/.bin/backlog task archive task-110
node_modules/.bin/backlog task archive task-111
node_modules/.bin/backlog task archive task-112
node_modules/.bin/backlog task archive task-113
node_modules/.bin/backlog task archive task-114
node_modules/.bin/backlog task edit task-128 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-128
node_modules/.bin/backlog task archive task-144
node_modules/.bin/backlog task archive task-145
node_modules/.bin/backlog task archive task-148
node_modules/.bin/backlog task archive task-149
node_modules/.bin/backlog task archive task-158
node_modules/.bin/backlog task archive task-159
node_modules/.bin/backlog task archive task-165
node_modules/.bin/backlog task archive task-166
node_modules/.bin/backlog task archive task-169
node_modules/.bin/backlog task archive task-171
node_modules/.bin/backlog task edit task-189 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-189
node_modules/.bin/backlog task edit task-190 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-190
node_modules/.bin/backlog task archive task-206
node_modules/.bin/backlog task edit task-218 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-218
node_modules/.bin/backlog task edit task-219 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-219
node_modules/.bin/backlog task archive task-261
node_modules/.bin/backlog task archive task-305
node_modules/.bin/backlog task archive task-306
node_modules/.bin/backlog task archive task-309
node_modules/.bin/backlog task archive task-310
node_modules/.bin/backlog task archive task-315
node_modules/.bin/backlog task archive task-316
node_modules/.bin/backlog task archive task-323
node_modules/.bin/backlog task archive task-324
node_modules/.bin/backlog task archive task-326
node_modules/.bin/backlog task archive task-327
node_modules/.bin/backlog task archive task-328
node_modules/.bin/backlog task archive task-329
node_modules/.bin/backlog task archive task-330
node_modules/.bin/backlog task archive task-331
node_modules/.bin/backlog task archive task-335
node_modules/.bin/backlog task archive task-339
node_modules/.bin/backlog task archive task-344
node_modules/.bin/backlog task archive task-346
node_modules/.bin/backlog task archive task-347
node_modules/.bin/backlog task archive task-348
node_modules/.bin/backlog task edit task-349 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-349
node_modules/.bin/backlog task archive task-350
node_modules/.bin/backlog task archive task-351
node_modules/.bin/backlog task archive task-352
node_modules/.bin/backlog task archive task-353
node_modules/.bin/backlog task archive task-355
node_modules/.bin/backlog task archive task-356
node_modules/.bin/backlog task edit task-357 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-357
node_modules/.bin/backlog task archive task-358
node_modules/.bin/backlog task archive task-359
node_modules/.bin/backlog task archive task-360
node_modules/.bin/backlog task archive task-361
node_modules/.bin/backlog task archive task-362
node_modules/.bin/backlog task archive task-363
node_modules/.bin/backlog task archive task-364
node_modules/.bin/backlog task archive task-365
node_modules/.bin/backlog task edit task-366 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-366
node_modules/.bin/backlog task archive task-367
node_modules/.bin/backlog task edit task-368 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-368
node_modules/.bin/backlog task archive task-369
node_modules/.bin/backlog task archive task-370
node_modules/.bin/backlog task archive task-371
node_modules/.bin/backlog task edit task-372 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-372
node_modules/.bin/backlog task edit task-373 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-373
node_modules/.bin/backlog task edit task-375 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-375
node_modules/.bin/backlog task edit task-376 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-376
node_modules/.bin/backlog task edit task-377 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-377
node_modules/.bin/backlog task edit task-378 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-378
node_modules/.bin/backlog task edit task-379 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-379
node_modules/.bin/backlog task edit task-381 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-381
node_modules/.bin/backlog task edit task-382 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-382
node_modules/.bin/backlog task edit task-383 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-383
node_modules/.bin/backlog task edit task-384 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-384
node_modules/.bin/backlog task edit task-385 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-385
node_modules/.bin/backlog task archive task-386
node_modules/.bin/backlog task edit task-387 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-387
node_modules/.bin/backlog task edit task-388 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-388
node_modules/.bin/backlog task edit task-389 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-389
node_modules/.bin/backlog task edit task-390 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-390
node_modules/.bin/backlog task edit task-391 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-391
node_modules/.bin/backlog task edit task-392 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-392
node_modules/.bin/backlog task edit task-393 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-393
node_modules/.bin/backlog task edit task-394 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-394
node_modules/.bin/backlog task edit task-395 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-395
node_modules/.bin/backlog task edit task-396 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-396
node_modules/.bin/backlog task archive task-397
node_modules/.bin/backlog task archive task-398
node_modules/.bin/backlog task archive task-399
node_modules/.bin/backlog task archive task-400
node_modules/.bin/backlog task edit task-401 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-401
node_modules/.bin/backlog task archive task-402
node_modules/.bin/backlog task edit task-403 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-403
node_modules/.bin/backlog task edit task-404 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-404
node_modules/.bin/backlog task edit task-405 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-405
node_modules/.bin/backlog task edit task-406 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-406
node_modules/.bin/backlog task edit task-407 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-407
node_modules/.bin/backlog task archive task-408
node_modules/.bin/backlog task edit task-409 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-409
node_modules/.bin/backlog task archive task-410
node_modules/.bin/backlog task edit task-411 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-411
node_modules/.bin/backlog task edit task-413 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-413
node_modules/.bin/backlog task edit task-414 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-414
node_modules/.bin/backlog task edit task-415 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-415
node_modules/.bin/backlog task archive task-416
node_modules/.bin/backlog task edit task-417 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-417
node_modules/.bin/backlog task archive task-418
node_modules/.bin/backlog task edit task-420 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-420
node_modules/.bin/backlog task archive task-421
node_modules/.bin/backlog task archive task-422
node_modules/.bin/backlog task archive task-423
node_modules/.bin/backlog task archive task-424
node_modules/.bin/backlog task archive task-425
node_modules/.bin/backlog task edit task-426 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-426
node_modules/.bin/backlog task archive task-427
node_modules/.bin/backlog task edit task-428 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-428
node_modules/.bin/backlog task edit task-429 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-429
node_modules/.bin/backlog task archive task-430
node_modules/.bin/backlog task archive task-431
node_modules/.bin/backlog task archive task-433
node_modules/.bin/backlog task edit task-434 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-434
node_modules/.bin/backlog task archive task-435
node_modules/.bin/backlog task archive task-436
node_modules/.bin/backlog task archive task-437
node_modules/.bin/backlog task archive task-438
node_modules/.bin/backlog task archive task-439
node_modules/.bin/backlog task archive task-440
node_modules/.bin/backlog task archive task-441
node_modules/.bin/backlog task archive task-442
node_modules/.bin/backlog task edit task-443 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-443
node_modules/.bin/backlog task archive task-444
node_modules/.bin/backlog task archive task-445
node_modules/.bin/backlog task archive task-446
node_modules/.bin/backlog task edit task-447 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-447
node_modules/.bin/backlog task archive task-448
node_modules/.bin/backlog task edit task-455 -s DROPPED --append-notes "$Q" && node_modules/.bin/backlog task archive task-455
```
