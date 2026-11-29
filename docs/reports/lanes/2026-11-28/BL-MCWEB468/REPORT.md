# REPORT BL-MCWEB468 (task-468, McWeb card 8) — build steps committed, stop point (d)

Status line (Spec 137 rule 3): BL-MCWEB468 lane · McWeb: web sign-out and the web Account page (W8), wired

Worktree ~/Buildo-wt-mcweb468, branch wf2/mcweb468, tip 0613fac48. Nothing pushed; full suite not run (the station's).

## Commits (all through the real hooks)
| sha | step | red evidence | green evidence |
|---|---|---|---|
| 76af6776d | merge wf2/mcweb466 (card 7, d51a29508) | dry run: one conflict, the task-466 notes | merge-commit.out |
| e91638fd0 | commit 0: prereg-MF-52-2 (round 211) + panel record MF-52.json | - | commit0.out |
| e2eaa277c | Spec 135 FE-60 alone | - | commit-fe60.out |
| ccf26aca7 | B1 web sign-out (scope local) + Spec 13 note | red-B1.out (typecheck) | green-B1.out |
| 79022a76a | B2 portal closed flow + Spec 20 note | red-B2.out (typecheck, 5) | green-B2.out |
| abcab6543 | B3 act key (schema, binding) + Spec 128 note; Spec 136, rule map, rule-list page regenerated | red-B3.out (9 failed) | green-B3.out |
| ac3a5eeb0 | B4 web_account S-101 page, lib, mount, actions, host row, 7 goldens, Spec 126 W8 note | red-B4.out (typecheck, missing modules) | green-B4.out |
| 054f6dc85 | B5 part 1: MAXBLD_POST_LOGIN /account, McTest rows | red-B5.out (5 failed) | green-B5.out |
| 0613fac48 | last work commit: portal return /account, Spec 20 + 126 notes, MF-52 row | red-B6.out (1 failed) | green-B6.out |

Current-checks on 0613fac48: clean (current-checks.out): emit-mobile-surfaces, surface registry (178/178), rule-lists page, surface handbook, SQL ledger, surface-validate; all 25 web STATIC goldens equal the golden builder (0 stale).

## Ids claimed (~/Buildo-scratch/ids, mkdir + owner file)
round-211, FE-60, S-101.

## Departures from the plan (each also in the task notes)
1. Commit 0 order: prereg (already listing FE-60) first, then the row alone (card 7's order), not row then prereg.
2. Count, reset and deletion lines are filled from the phone content files themselves, not copies in web_account.content.json (a copy is an orphan to SV-SBIND, screen-checks.mjs:404); plan names reuse card 7's plans.<key>.name (readSuccess pattern), not new plan.name.* keys.
3. Try again on the degraded state is a prose link to /account (the retry role is a client callback a server page cannot pass: a disabled button).
4. Payment-failed state: one Payment methods button under the banner sentence; the plan rows keep Manage plan and Invoices (no button drawn twice, unique test ids).
5. Fixtures inline (card 7 pattern): src/tests/factories.ts is not on the Files line.
6. The session read lives in maxbld-account.ts (accountSession over sessionUid), so the (static) mount imports no gate module; static-page T5's file pin gains account/page.tsx with a dated comment.
7. T5 "375 px render" is the 44 px size check on every control (jsdom has no layout).
8. readPlanKey of card 7 reused instead of a new plan_key SELECT (one home).
9. The return-address commit is not the very last commit if B5 part 2 is added later (see owed).
10. Resolved UNVERIFIED: flow_data { type: 'payment_method_update' } checked in the installed stripe 22.1.0 types (BillingPortal SessionCreateParams.FlowData.Type).

## Owed (orchestrator)
- B5 part 2 NOT BUILT, outside the Files line: the card 7 rows ("Go to Account" under "You already have a plan", the header Account link on the three plans pages, "Cancel any time in Account > Manage plan." under the plans foot) move card 7's page table, content and 11 goldens AND src/tests/surfaces/web-subscribe.logic.test.ts, whose exact href and content lists pin card 7's pages (lines (b) hrefs ['/', '/terms', '/privacy', '/help'], (e) the trial content list, (f) the href list). That test file is not on the Files line: a decision to add it (backlog CLI) is needed, or the rows move to card 7's own fix card. Card 7 is also still under review, so building on its pages now risks a re-merge.
- Station suite on 0613fac48. Tests not in any related run here that read the tree: auth-class-parity.infra, nav-by-route.logic, contract-binding.logic (no edit expected; T8/T9 said "edit only if the lock reports").
- Output review, grounder (not before your go).

## Owed (operator)
- Owner y at the push: src/lib/auth/host-policy.ts (protected), the queue file, the prereg, the panel record.
- New wording to read before the push (web_account.content.json): "Profile", "Email: {value}", "Plan", "Plan: {value}", "Manage plan", "Payment methods", "Invoices", "See the plans", "Payment failed. Update your card. You keep access while we retry." (the mock's), "That didn't work. Try again.", header "Account". Shared word for word with the phone: "Account", "This account has no active plan yet.", "We couldn't load your plan.", "Try again", "Log out", and the phone templates "{used} of {limit} reports used", "Your count resets on {date}.", "It's set to be deleted on {date}.".
- Stripe: the saved portal configuration needs the payment-method update feature on (else Payment methods shows the neutral line).
- The walk of plan section 8 on a non-dev stack (Cache-Control on /account after Log out; the phone still signed in).

STATUS: ready (all build steps in the Files line committed, current-checks clean; B5 part 2 owed for a Files-line decision)

## Update: B5 part 2 (D-93)
- Files line: + src/tests/surfaces/web-subscribe.logic.test.ts only, via backlog CLI (edits/files-line-d93.mjs; one Files line, plan line 275 only changed); resolver: unmatched [], lists unchanged (surface-136, eng-all, step-132, plan-protocol, inc-1-2, ms-1-2).
- 563b8019e: the header Account link on all 11 card 7 states, Go to Account on plans hit, "Cancel any time in Account > Manage plan." on plans empty/partial; 11 card 7 goldens rewritten by the golden builder; red-B5b.out (7 failed), green-B5b.out. Current-checks clean on 563b8019e (current-checks-563b8019e.out). No further off-line file needed.
- New wording for the operator adds: "Go to Account", "Cancel any time in Account > Manage plan." (both the mock's), header "Account".
STATUS: ready (tip 563b8019e; worktree clean; station suite next)

## Update: station fix and the task-475 merges
- b43a834a4: web-subscribe.ui decode reverses React's whole escape table (D-94; station fail 563b8019e). STATION PASS on b43a834a4.
- dcd5c4fff: git merge wf2/board (df10623a1), no conflict, real hooks (GATE OK, POLICY OK); brings task-475's review table (rule-lists.json, its test).
- 43d1a4efd: git merge wf2/mcweb466 (703ffaecc), one conflict: the task-466 notes block (the same four dated notes RR-0544, RR-0545, RR-0546, RR-0550 placed differently on each side; the sorted line sets of both sides are identical); resolved by taking card 7's own file (its order), no content lost; real hooks GATE OK.
- Checks on 43d1a4efd: rule-lists validate ok (58 lists, 24 rows); git diff wf2/board -- rule-lists.json empty; rule-lists page current; surface registry clean (178/178); emit-mobile-surfaces ok; surface-validate current; SQL ledger fresh; surface handbook current; 25 web goldens 0 stale. Nothing regenerated.
- Files line resolve: unmatched [], lists surface-136, eng-all, step-132, plan-protocol, inc-1-2, ms-1-2.
STATUS: ready (tip 43d1a4efd; worktree clean)

## Update: output review round 1 (records f9cfa08c8)
- context-r3.md (backlog-brief.mjs rc 0). Diff 6d35e85cb (launch on wf2/board)..43d1a4efd, brief pathspec + the two 127 excludes (both present); 53 paths, 518,325 bytes; card 7 in by its merges (the close check's L..HEAD coverage set). lens-input rc 0: 6 chunks.
- Lens code-review p1..p6 all rc 0, each REVIEW header + VERDICT (p4 FAIL, others PASS). 28 findings: HIGH 1 (p4#1 readPlanKey outside the try in maxbld-account.ts), MED 5, LOW 17, NIT 5. No security lens at output (task-460, RR-0464).
- FINDINGS.md with Ruled lines; task note appended; tree clean. Grounder owed.
STATUS: ready

## Update: round 1 fix (grounder Cairn-Ground-O468, FIXES-468.json p5#1)
- Gap: gap-og-p5-1.out (accountCode mutated to raw[0], mutation staged, old test line: security test 15 passed; refused at the related run by web-account.logic (f); probe message, never to land).
- Red: red-og-p5-1.out (new lines staged, mutation unstaged in the tree: 1 failed, (c) ['SIGN_OUT'] at :89).
- Restore: reverse Edit; git diff --stat of maxbld-account.ts empty (worktree and index).
- Fix 4e205f29d (test file + task note), real hooks: green-og-p5-1.out (security test 15 passed, GATE OK, POLICY CHECKS OK).
- Current-checks on 4e205f29d: current-checks-4e205f29d.out, all rc 0, 25 web goldens 0 stale.
STATUS: ready

## Update: card 7 folded, merge and grounder records
- f29977795: git merge wf2/board 3fbe55f59 (dry merge-tree clean, tree 503ee32d0, no conflict), GATE OK, POLICY CHECKS OK.
- Covered paths changed 43d1a4efd..f29977795: src/tests/maxbld-account.security.test.ts only (TEST_ROOT).
- Current-checks on f29977795: current-checks-f29977795.out, all rc 0; T8 pins unchanged (581 strings, 136 goldens, expected_count 39, 25 web goldens 0 stale).
- 99a5a57d6: GROUNDER.md (cd0f8878a0ff, byte for byte), TRIAGE.md (FIXSHA -> 4e205f29d, 2 places); --outcomes "checked 12 ids". Not BUILT.
STATUS: ready
