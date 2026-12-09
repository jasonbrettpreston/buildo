Grounder: Sonnet-Rule-DB529
Lane: mcdb529
Ruled: out-compliance-plan-protocol.txt sha256:f038abfc76b6 findings:4

# GROUNDER.md: task-529 output review round 1 (compliance lens, plan-protocol), read at c29339161

The lens output holds 4 DEFER lines and 8 verdict lines (7 MET, 1 REJECT). Only the 4 DEFER lines are ruled here. The cite rules bar cites under docs/reports/lanes/, so each cite is a repo file outside it and the evidence in that lane folder and under ~/Buildo-scratch is named in the reason.

out-compliance-plan-protocol#1 CONFIRMED scripts/hooks/check-lane-close.mjs:354 "has no decision record (record the operator's answer as a decision first)" MED because the report says the lane did not read the text of RR-1016 (REPORT.md line 89), so the gate rests on an unquoted ruling; the ruling exists and is plain (MORNING-DECISIONS.md:5396-5400, operator verbatim "1 y 2 all yes ...", Ruled: group 1 yes, the rewrite of the cost columns twice and the put-back), but a ruling id alone has no decision record in backlog/decisions (the check's own line here), so ruling:RR-1016 would be refused. Fold: one records commit that pastes the RR-1016 heading, the operator's verbatim line and the Ruled line for group 1 into RUN.md and cites it at the rehearsal header in REPORT.md; outcome fixed:<sha> RUN.md path.

out-compliance-plan-protocol#2 CONFIRMED docs/specs/00-architecture/137_mcqueue.md:122 "The DB writer is ONE lane, runs on an operator go, and holds the DB lock." LOW because the card asks for the rehearsal after MB42-RECAP's locks are released and the committed material records no such check; the evidence exists outside it: rehearse.zsh lines 29-30 refuse while the test-stack dblock folder is not empty or SUITE.lock is held, the job ran to PASS, and MB42-RECAP teststack/job.log lines 1284-1287 read SUITE.lock released, step release, dblock released. Fold: two lines in REPORT.md naming those two reads; outcome fixed:<sha> REPORT.md path.

out-compliance-plan-protocol#3 CONFIRMED scripts/lib/step/ledger.js:227 "INSERT INTO pipeline_runs (pipeline, started_at, status)" LOW because the report does not say how exact the put-back is proved, but the lens premise that a changed id set would still read equal is wrong: costleg.zsh line 57 defines one md5_16 used for both the pre value and the back value (back compares at lines 155-158), and costback.sql.txt lines 23-28 already refuse unless the copy count equals the parcels count with no copy id missing, with lines 6-14 checking the run ids exactly; the step makes one run row per run (the cited line), so two runs are two rows. Fold: one sentence in REPORT.md naming md5_16 as the one construction and costback.sql.txt lines 6-14 and 23-28 as the direct compares; outcome fixed:<sha> REPORT.md path.

out-compliance-plan-protocol#4 REJECTED scripts/hooks/check-lane-close.mjs:31 "GROUNDER.md, always for a build or fix task, for any other task when a lens output holds a finding" not a defect: the check's own order puts the grounder file after the lens output, so it cannot be in the lens material; this file is written before the close and the close check proves it.

## Validation
- plan: none, a db-rehearsal card has no plan review or GROUNDER-PLAN.md; I read the card's steps and the route ruling docs/reports/reviews/task-529/context-r2.md for the acceptance text.
- findings: out-compliance-plan-protocol.txt lines 7-10 (the four DEFER lines) and the ids as FINDINGS.md lines 5-8 write them; the other eight lines are MET or REJECT and carry no finding id.
- descriptors: scripts/compute-parcel-cost-estimates.descriptor.json writes[0] lists exactly the 16 columns the md5 covers; scripts/lib/step/ledger.js:227 is the only run-row insert.
- milestone: none, the card has no milestone and the table attaches no milestone list to a db-rehearsal card (scripts/analysis/rule-lists.mjs:364 and :390 refuse a missing milestone only for build or fix).
- exploit: none, records only; the put-back is guarded in one transaction (costback.sql.txt lines 3-29, ON_ERROR_STOP in the lib).
- red-green: none, no code or test changed; the rehearsal is evidence, not a test.
