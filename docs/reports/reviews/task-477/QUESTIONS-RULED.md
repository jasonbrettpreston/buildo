# task-477 plan panel, round 1: questions ruled by the plan grounder (Cairn-Ground-P477)

Operator question: none.

Authority and bounds (MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), each read at its line.
- RR-0564, MD:2915-2918, operator verbatim "approved": the exempt list of scripts/analysis/rule-lists.json gains mobile/package-lock.json, by a small fix card with tests; nothing else is exempted.
- RR-0565, MD:2920-2923, operator verbatim: "This is the only tooling fix permitted".
- RR-0558, MD:2887, operator verbatim: "let's try to limit scope creep in the future - we just want to get this working first".
- RR-0392, MD:1975, operator verbatim: no other infrastructure beyond this. No new tool, hook, field or rule.
- RR-0367 item 2 (MD:1759-1760) as kept by RR-0514 (MD:2668) and RR-0511 (MD:2654): CRITICAL, HIGH and verified MED are folded; LOW and NIT are folded in a few words or piled.
- RR-0359, MD:1687: nothing is folded before a separate grounder has ruled.
- Spec 08 section 11 (08_agents.md): no unexecuted executable claim; the grounder re-executes every claim in the fold.

## Point 1: plan-error-paths#3, a recorded npm ci as a precondition of the task-467 merge
- True that the substitute check is not local; the plan already says so (section 5) and lists the missing pull request as UNVERIFIED. The operator accepted the exemption on that trade (RR-0564), and the card lists any wider lockfile policy under Not in this card. A precondition on the 467 merge would be a new rule beyond RR-0564, RR-0558 and RR-0392. Rejected; not an operator decision now. If the operator wants a local lockfile check he says so and it is its own card.

## Point 2: integration#1, wf2/mcapp269
- wf2/mcapp269 is dead: the gate refused its merge commit 06f93b606, task-269 was re-made on wf2/mcapp269b, closed BUILT, folded and pushed at 92fab6e9d. git merge-base --is-ancestor: wf2/mcapp269b is an ancestor of wf2/board, wf2/mcapp269 is not; no worktree; the board copy of task-269 reads BUILT and its note at line 445 says the branch is dead; NEXT_SESSION_PROMPT.md section 1 item 3 says never fold it. It will never close, so it is not in the window list. Rejected.

## Point 3: regression#1, the shared CHECKS pool
- True on the merits (run in memory): the pool let any glob name any check, so the npm ci name, the only one that is not a rebuild and compare, could be borrowed by a later glob, and the lockfile glob could name a rebuild check it does not have. Smallest fix, a test change inside the two Files: a one-entry map OWN beside CHECKS, so the name is bound to the lockfile glob both ways. Folded (section 3 step 1 and T3). No new tool or rule.

## Point 4: plan-error-paths#2 and #4, regression#4, the close check
- An extra hand-typed exclude is caught at close (the chunk coverage and the whole-diff file_sha256). A lockfile-only lane is not refused as empty (rangeEmpty counts before the exempt filter, check-lane-close.mjs:899); that is how the 14 existing globs already behave, and no lane is hit. A change to the close check would be a new check beyond RR-0564 and RR-0392. Rejected, with the answer recorded in GROUNDER-PLAN.md.

## Point 5: plan-error-paths#5, piled
- A reflow that keeps npm ci but changes its shape turns the T4 guard red; a person then edits one pattern. A drift guard that goes red on a changed workflow is doing its job. Piled.

## Operator question
None.
Grounded: the rulings above; every claim re-executed on 2026-11-29 (board bf2383fc0).
Recommendation: land the card as planned, with the three live lanes (wf2/mcapp467, wf2/mcstor265, wf2/mcweb474) each merging wf2/board after the fold.
