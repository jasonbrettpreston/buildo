QUEUE-ROWS.patch is owed after the fold: the orchestrator applies it on the board by the C5 procedure (the launchd fold job com.maxbld.board-fold folds a closed lane alone and writes no queue row). QUEUE-ROWS-MB496.patch (MB-113, MB-115, MB-116, MB-119) is applied on the event: lane mcdb496 is folded or retired (design ruling F2).

# TRUEUP.md, task-583 (QUEUE.TRUEUP), lane mctrue583, 2026-12-24

## Heads and blob ids (C4)
- Board head the patches were made at: wf2/board 70018f73391842681e01c06a1378fccfa5dc0807 (also the lane launch head; the board did not move during the lane). Origin tip read: wf1/mb-rulings 53cee2dbf. Neither queue file nor Spec 137 changed since 9a0366fe1. Known traps: Spec 137 §7.6 sha256:a3e9643dc17f (re-printed by rule-lists.mjs knownTraps).
- .cursor/MCFRONTEND-QUEUE.md: base blob cb63fcd656850bed5e4139fc32162491be962fa7; expected after QUEUE-ROWS.patch 2ed64580ac78460d4e79e9f1fb2ce273ce45c042.
- .cursor/MCBYLAWS-QUEUE.md: base blob 44d697ece26664c6487088f903ab7f20817eec40; expected after QUEUE-ROWS.patch b4fd836469dca1c7a2864136a1862d08a9097003; expected after QUEUE-ROWS-MB496.patch on top d30f2593eab7e1b4b170c1ab3214b40877319b48 (held patch base = b4fd836469dca1c7a2864136a1862d08a9097003).
- Proof: in a scratch index (GIT_INDEX_FILE in the lane folder, read-tree 70018f733), git apply --cached --check then apply of each patch; the written trees as unreferenced commits 4833494e9 (main) and bf59d36aa (main + held); git rev-parse of each queue file there equals the expected ids above.
- Only patch: none superseded (no QUEUE-ROWS-2.patch).

## Checks on the patched texts (AC 7)
- Arm Q (queueCheck: Q4, Q2, Q3, Q1, Q5; Q6 for MF) at 70018f733, 4833494e9 and bf59d36aa: MB 0 errors at each; MF 0 errors at each.
- Promises check (mcbylaws-promises.mjs --check --rev <r> --base 70018f733): the same 1,148-line output at the base and at both patched revs (exit 2 at all three, "promises: 0 done, 1052 red, 0 not yet"); the base is not green, so the check shows no change, not green.
- MF-92, the only DONE row, on a flipped heading (scratch text, heading "— DONE**"): Q2 0, Q1 0, Q6 0 (FE rows owned: none), Q3 1 (FAIL:Q:done-without-commit:MF-92): Q3 wants MF-92@<sha> on the heading line itself, so the orchestrator flip must carry the stamp MF-92@fdb6cd266 on the heading.
- Grep invariant on both patches: 0 changed or added lines starting with #, a table bar, a bold MF-/MB- or a bullet followed by MF-/MB-; every removed line is a Status: line (50 main, 4 held); every added line starts with Status:, Dated note or - Row after its indent; no Next free id line; no docs/specs, mcbylaws/sources, backlog/tasks or answered card path in any added line.
- Sizes (wc -c): QUEUE-ROWS.patch 110,746; QUEUE-ROWS-MB496.patch 8,663 (the 109,770 and 8,593 of SIZE-QUESTION-1.md were character counts, not bytes; the files were not rewritten). Stops per SIZE-RULING-2.md: part 1 125,000, part 2 215,000, total 345,000.
- Card checks: every card commit passed the commit hooks (GATE OK, POLICY CHECKS OK). backlog-next READY: 87 before the first card commit, 85 after the last (task-91 and task-99 left READY; no card became launchable); no card on the Files line is marked MISSING in the OPERATOR section.
- Readers: report-page TG3 owners (task fields in scripts/surfaces) are task-134, 135, 186, 262, 276, 277, 288, 300: none is a card on the Files line. loop-task-file.mjs is pure and does not scan backlog/tasks. mcadopt-cards reads task-278 labels, description and acceptance only, none changed. backlog-status-check gives about 23 FAIL b lines by its rule (not run here; no hook wires it).

## Replacement table (C4: exact old line, exact new line, dated note; a regeneration reads this)

### MF MF-49
Old:
```
Status: RUNNING · since 2026-11-26 · expires when task-313 is BUILT · next: station suite, output review and grounder of the work commit (lane BL-MCAPP313, task-313)
```
New:
```
Status: BUILT · since 2026-12-24 · expires when the operator shows the store-console check done (task-583 operator point 3) · next: owed: before any store submission, confirm in App Store Connect and Play Console that ca.maxbld.app has no public release (the row's done-condition; task-313's notes do not show it); task-313 DONE, landed at af9924543, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-49 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence task-313 DONE, fold af9924543 (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor). Not DONE: task-313's notes do not show the App Store Connect and Play Console confirmation the done-condition names.
```

### MF MF-51
Old:
```
Status: RUNNING · since 2026-12-09 · expires 2026-12-16 · next: task-531 lane mcphone531, the Tracked Lots page drawn as Small Pages option C (PLAN-531-v3)
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-531 is DONE · next: owed: the alerts part is MF-59 (task-270 LATER), so the done-condition is met only in part; task-531 BUILT, landed at 78a29bc63 (task-531) and 92fab6e9d (task-269 DONE), on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-51 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence 78a29bc63 (task-531 BUILT) and 92fab6e9d (task-269 DONE) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-52
Old:
```
Status: RUNNING · since 2026-11-28 · expires when task-468 is BUILT · next: station suite, output review and grounder of the work commits (lane BL-MCWEB468, task-468); the owner y at the push (host-policy.ts); the operator reads the new sentences, turns on the portal's payment-method update and walks the page
```
New:
```
Status: BUILT · since 2026-12-24 · expires when the operator shows his steps done (task-583 operator point 3) · next: owed: the owner y at the push (host-policy.ts), the operator reads the new sentences, turns on the portal's payment-method update and walks the account page; task-271 and task-468 DONE, landed at bcca1df05 and a99a48fa6, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-52 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence bcca1df05 (task-271 DONE) and a99a48fa6 (task-468 DONE) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor). Not DONE: the operator steps in next are not shown done.
```

### MF MF-86
Old:
```
Status: RUNNING · since 2026-11-28 · expires when task-466 is BUILT · next: station suite, output review and grounder of the work commits (lane BL-MCWEB466, task-466); the DB job of migration 336 (test-stack rehearsal, then the operator typed GO on dev); the operator saves the amounts in admin and walks the pages
```
New:
```
Status: BUILT · since 2026-12-24 · expires when the operator shows his steps done (task-583 operator point 3) · next: owed: the operator saves the amounts in admin and walks the pages; an FE rows line before any DONE; migration 336 is applied on dev (job MF86-336, dev c2 PASS 2026-11-28 09:47:44, OPERATOR-GO MF86-336); task-466 DONE, landed at fold 3fbe55f59, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-86 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence fold 3fbe55f59 (task-466 DONE) and the dev job log ~/Buildo-scratch/dbjobs/MF86-336/dev/job.log (c1 to c3 PASS, c4 closed, 2026-11-28) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor). Not DONE: the row has no FE rows line and the operator steps are not shown done.
```

### MF MF-87
Old:
```
Status: RUNNING · since 2026-11-26 · expires when task-71 is BUILT · next: station suite, output review and grounder of the work commit (lane BL-MCWEB71, task-71)
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-71 is DONE · next: owed: the Stripe test-mode drill and the admin save of the price ids and the portal id; task-71 BUILT, landed at d77535211, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-87 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence d77535211 (task-71 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-91
Old:
```
Status: RUNNING · since 2026-11-19 · expires 2026-11-26 · next: Land the build commit, then the lane report (the one footer module footerNode.ts used by the static, web search and web report pages; the legal sentence once on the web search page; the ten web search goldens by the repo writer, the mobile fingerprint lines by the two scripts) (lane BL-FOOTER, task-332) · ruling: "1. once  -approved"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-332 is DONE · next: owed: none named in the row text (checked: the row's done-condition and card task-332); task-332 BUILT, landed at d2cd0d5a2 and c168b4ef4, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-91 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence d2cd0d5a2 and c168b4ef4 (task-332 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-92
Old:
```
Status: RUNNING · since 2026-11-19 · expires 2026-11-26 · next: Land the build commit (restyle of the search page, candidate list, choose-your-lot page and semi question page to the report-* Daylight tokens; A.13, B.8, C.9 removed; goldens by the repo capture scripts) (lane BL-DAYLIGHT, task-322) · ruling: "Just looking at the small pages - love it! Let's go with modern."
```
New:
```
Status: DONE · since 2026-12-24 · expires none · next: none; MF-92@fdb6cd266
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-92 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to DONE; evidence build fdb6cd266 and goldens 246ceb424 (task-322 DONE) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor). The done-condition, quoted: "the four pages render with the Daylight report-* tokens of small pages v8 with no new token, component or field; the in-bar Account button (A.13), the faint tappable neighbour outlines (B.8) and the lot card frontage and zoning line (C.9) are gone; goldens regenerated by scripts/surfaces/{search,lotmap-,semi-question-}golden-capture.ts and emit-mobile-surfaces.mjs, never by hand; no copy change". fdb6cd266 is the restyle with A.13, B.8 and C.9 removed; 246ceb424 regenerated the goldens and slices. The heading is not flipped by this card (an orchestrator flip carries the stamp; FE rows owned: none).
```

### MF MF-93
Old:
```
Status: RUNNING · since 2026-11-19 · expires 2026-11-26 · next: Land the build commit (the semi page structure of the approved mock with semi-only layout keys, two renderer icons, the lookup flag `semi=answered` declared in the lookup contract and read by the route, the semi page fetching with it at Continue; goldens by the repo capture scripts) (lane BL-SEMI2, task-319) · ruling: "Mock looks good - just the questions \"Is this house one half of a semi\" should extend out as far as the boxes beneath - from a width perspective."
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-319 is DONE · next: owed: none named in the row text (checked: the row's done-condition and card task-319); task-319 BUILT, landed at 9fea46277, cf46353e0 and dc21bb069, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-93 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence 9fea46277, cf46353e0 and dc21bb069 (task-319 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-95
Old:
```
Status: RUNNING · since 2026-11-22 · expires 2026-11-29 · next: Land commits A (no clipping), B (12 Current readings) and C (13 OWED rows) (lane BL-HB430, task-430) · ruling: "Approved"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-430 is DONE · next: owed: none named in the row text (checked: the row's done-condition and card task-430); task-430 BUILT, landed at 06e0e542c, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-95 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence 06e0e542c (task-430 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-96
Old:
```
Status: RUNNING · since 2026-11-23 · expires 2026-11-30 · next: Land the closing commit, which sets task-446 BUILT after the output review and its grounder (lane BL-HB446, task-446) · ruling: "Agreed. Plan approved"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-446 is DONE · next: owed: none named in the row text (checked: the row's done-condition and card task-446); task-446 BUILT, landed at 2fe7fa150, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-96 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence 2fe7fa150 (task-446 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-97
Old:
```
Status: RUNNING · since 2026-11-23 · expires 2026-11-30 · next: Land the closing commit, which sets task-442 BUILT after the output review and its grounder (lane BL-FEDB442, task-442) · ruling: "option a"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-442 is DONE · next: owed: none named in the row text (checked: the row's done-condition and card task-442); task-442 BUILT, landed at f3857b1d8, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-97 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence f3857b1d8 (task-442 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-98
Old:
```
Status: RUNNING · since 2026-11-23 · expires 2026-11-30 · next: Land the closing commit, which sets task-367 BUILT after the output review and its grounder; fe.51 reads RULED with its two named, owned tab-push exceptions (lane BL-HB367, task-367) · ruling: "yes. worktrees removed"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-367 is DONE · next: owed: none named in the row text (checked: the row's done-condition and card task-367 and task-513); task-367 BUILT, landed at ad4caeff5 (task-367) and 712777a37 (task-513 BUILT), on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-98 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence ad4caeff5 (task-367 BUILT) and 712777a37 (task-513 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-99
Old:
```
Status: RUNNING · since 2026-11-25 · expires 2026-12-02 · next: Land the work commit (tests red first through the real hooks), then the station suite, the output review and its grounder (lane BL-MCFIX267, task-267) · ruling: "Approved"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-267 is DONE · next: owed: none named in the row text (checked: the row's done-condition and card task-267); task-267 BUILT, landed at fb6f838a9 (task-317 DROPPED), on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-99 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence fb6f838a9 (task-267 BUILT; task-317 DROPPED) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-100
Old:
```
Status: RUNNING · since 2026-11-29 · expires 2026-12-06 · next: the output review round 1 and its grounder (lane BL-MCWEB474, task-474; Groups A to E and the walk steps landed; wf2/board e20b5974f merged into the lane branch) · ruling: "Q1b Q2B Q3A"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-474 is DONE · next: owed: none named in the row text (checked: the row's done-condition and card task-474); task-474 BUILT, landed at 1c2a4b20c, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-100 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence 1c2a4b20c (task-474 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-101
Old:
```
Status: OPERATOR · since 2026-11-30 · expires 2026-12-07 · next: task-467 is BUILT, pushed (70fd0870f) and Mobile CI passed (run 46457949621); the operator names the going-live card that takes Apple sign-in on the device and the test push (RR-0573), then the row is DONE (lane BL-MCAPP467, task-467)
```
New:
```
(unchanged)
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-101 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): the status stays OPERATOR (not changed by this card): task-467 is BUILT and its lane commit 997915538 is on origin; the operator's step is still owed, word for word from the row: "the operator names the going-live card that takes Apple sign-in on the device and the test push (RR-0573), then the row is DONE".
```

### MF MF-102
Old:
```
Status: RUNNING · since 2026-12-01 · expires 2026-12-08 · next: lane mcapp480 builds PLAN-v2 commits 1 to 7 with 6a (red tests first), then the output review and its separate grounder (task-480)
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-480 is DONE · next: owed: the recheck of the search page's shorter line before launch; task-480 BUILT, landed at 5b94cd51a, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-102 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence 5b94cd51a (task-480 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-103
Old:
```
Status: RUNNING · since 2026-11-30 · expires 2026-12-07 · next: lane BL-MCAPP479 builds PLAN-479-phone-now commits 1 to 6 with picture pairs beside the Small Pages shots (task-479)
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-479 is DONE · next: owed: the orchestrator's look at the picture index (the row's done-condition: the orchestrator has seen the index); task-479 BUILT, landed at lane commit 4e697904e (task-479) and a64946aa0 (task-512 BUILT), on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-103 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence lane commit 4e697904e (task-479 BUILT) and a64946aa0 (task-512 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-104
Old:
```
Status: RUNNING · since 2026-11-30 · expires 2026-12-07 · next: Land commit 1 (registry line and the 105-golden restamp, fingerprint only) and commit 2 (the rule in the projection, tests red first) after task-474 folds to wf2/board (lane BL-MB74, task-74) · ruling: "ONE-13 a"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-74 is DONE · next: owed: none named in the row text (checked: the row's done-condition and card task-74); task-74 BUILT, landed at 31a00d24f, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-104 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence 31a00d24f (task-74 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-105
Old:
```
Status: RUNNING · since 2026-12-01 · expires 2026-12-08 · next: the operator's walk before DONE; task-476 is BUILT, folded at fb05aa1ef and pushed · ruling: "aligned with web and phone"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-476 is DONE · next: owed: the operator's walk before DONE; task-476 BUILT, landed at fb05aa1ef, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-105 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence fb05aa1ef (task-476 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-106
Old:
```
Status: RUNNING · since 2026-12-01 · expires 2026-12-08 · next: task-489 (the report shell follow-ups of round 2) takes its plan; task-484 is BUILT, folded at 09b43367a and pushed · ruling: "I like this approach - take on the shell and then we move through by option"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-484 is DONE · next: owed: none named in the row text (checked: the row's done-condition and card task-484 and task-489); task-484 BUILT, landed at 09b43367a (task-484) and af56aba22 (task-489 BUILT), on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-106 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence 09b43367a (task-484 BUILT) and af56aba22 (task-489 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-108
Old:
```
Status: RUNNING · since 2026-12-01 · expires 2026-12-10 · next: task-497 (MF-113) builds the From above and From the side value blocks for Options 1 and 2; task-491 (the one both-units length rule and the size sheet) is BUILT and folded at fe6a2205a · ruling: "Absolutely  - approved Recommendation: the fitted house"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-486 is DONE · next: owed: none named in the row text (checked: the row's done-condition and card task-486, task-491 and task-497); task-486 BUILT, landed at e9d3bc8b5 (task-486), fe6a2205a (task-491) and 9ef946351 (task-497), on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-108 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence e9d3bc8b5 (task-486 BUILT), fe6a2205a (task-491 BUILT) and 9ef946351 (task-497 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-109
Old:
```
Status: RUNNING · since 2026-12-02 · expires 2026-12-09 · next: task-499 (MF-114) builds the story, the wiring and the cover after the operator accepts a mock; the compute worker has no card yet; task-481 is BUILT, folded at 9c53e65cb and pushed
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-481 is DONE · next: owed: task-505 (the compute worker, LATER) and the task-574 frame-rate walk; task-481 BUILT, landed at 9c53e65cb (task-481) and ec383fa77 (task-499 BUILT), on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-109 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence 9c53e65cb (task-481 BUILT) and ec383fa77 (task-499 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-110
Old:
```
Status: RUNNING · since 2026-12-04 · expires 2026-12-11 · next: lane mcreport500 builds commits 0 to 3 by its reviewed plan (plan review round 1 ruled by a separate grounder, fold checked); then the station suite, output review, close and fold; task-506 (the answer on the page) launches directly after the fold (RR-0755) · ruling: "task 500 sure"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-500 is DONE · next: owed: none named in the row text (checked: the row's done-condition and card task-500 and task-506); task-500 BUILT, landed at ad3a173bd (task-500) and e7d876921 (task-506 BUILT), on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-110 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence ad3a173bd (task-500 BUILT) and e7d876921 (task-506 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-111
Old:
```
Status: RUNNING · since 2026-12-03 · expires 2026-12-10 · next: task-499 (MF-114) builds the story sequence, the wiring into the report screen and the cover, after the operator accepts the revised mock; task-492 (the frame library and the stage component) is BUILT and folded at 7be7f8e39 · ruling: "1 y 2. y 3. y 4,. y 5. y 6. y"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-492 is DONE · next: owed: task-505 (the compute worker, LATER) and the task-574 frame-rate walk; task-492 BUILT, landed at 7be7f8e39 (task-492) and ec383fa77 (task-499 BUILT), on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-111 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence 7be7f8e39 (task-492 BUILT) and ec383fa77 (task-499 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-112
Old:
```
Status: RUNNING · since 2026-12-03 · expires 2026-12-10 · next: nothing owed on the page; task-494 is BUILT, folded at 0ec47667e and pushed (origin 7fec3208e) · ruling: "yes to all.  Ensure TASK A/CARD A - go to the right lane as a high priority as well as TASK B - ensure the right high prioirty and the standard protocl for McLane is followed and the calculations are accurate and properly correspeond with the optin - Reality check will be key but also a double check on which report line is reading it.  As per the error.  We are lmiting new Tasks but these two are approved and do not ride n other Cards - ensure to use the study as well with the plan"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-494 is DONE · next: owed: none named in the row text (checked: the row's done-condition and card task-494); task-494 BUILT, landed at 0ec47667e, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-112 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence 0ec47667e (task-494 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor). The twin McBylaws row MB-115 is held in QUEUE-ROWS-MB496.patch for lane mcdb496's records close (task-496).
```

### MF MF-113
Old:
```
Status: RUNNING · since 2026-12-03 · expires 2026-12-10 · next: the dev re-run (task-496) so the three Option 2 figures show values in place of the dash; a page card binds Option 1 after task-495; task-497 is BUILT, folded at 9ef946351 and pushed (origin 7fec3208e) · ruling: "successor card as you recommend"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-497 is DONE · next: owed: a page card binds Option 1 after task-495 (BUILT); the dev re-run is done (job MB119-GO2, dev PASS 2026-12-07 12:31:54); task-497 BUILT, landed at 9ef946351 (task-497) and 43b61c2ab (task-503 BUILT), on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-113 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence 9ef946351 (task-497 BUILT), 43b61c2ab (task-503 BUILT) and the dev job ~/Buildo-scratch/dbjobs/MB119-GO2/dev/PASS.txt (2026-12-07 12:31:54) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor). The next field no longer waits on the dev re-run, which is done. The twin McBylaws row MB-116 is held in QUEUE-ROWS-MB496.patch for lane mcdb496's records close (task-496).
```

### MF MF-114
Old:
```
Status: LATER · since 2026-12-03 · expires 2026-12-10 · next: the operator accepts a revised mock, then the plan is written from that mock's table of proposed changes and reviewed, then a lane launches · ruling: "yes to all"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-499 is DONE · next: owed: the task-574 frame-rate walk; task-499 BUILT, landed at ec383fa77, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-114 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from LATER to BUILT; evidence ec383fa77 (task-499 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-115
Old:
```
Status: RUNNING · since 2026-12-04 · expires 2026-12-11 · next: lane mcengine495 commits the pre-registration and panel record (commit A), then the generated files move with the engine commits; output review, close and fold · ruling: "yes to all.  Ensure TASK A/CARD A - go to the right lane as a high priority as well as TASK B - ensure the right high prioirty and the standard protocl for McLane is followed and the calculations are accurate and properly correspeond with the optin - Reality check will be key but also a double check on which report line is reading it.  As per the error.  We are lmiting new Tasks but these two are approved and do not ride n other Cards - ensure to use the study as well with the plan"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-495 is DONE · next: owed: none named in the row text (checked: the row's done-condition and card task-495); task-495 BUILT, landed at 508dbef03, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-115 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence 508dbef03 (task-495 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor). The twin McBylaws row MB-116 is held in QUEUE-ROWS-MB496.patch for lane mcdb496's records close (task-496).
```

### MF MF-116
Old:
```
Status: RUNNING · since 2026-12-04 · expires 2026-12-11 · next: lane mcapp501 builds the measure by its reviewed plan and commits the measured figures; the orchestrator brings the number to the operator, who then decides task-505 (the child process) · ruling: "Recommendation approved - 501A and then 501B (or new number) ensure the new task is properly labelled with prirority engine lane, optimization etc."
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-501 is DONE · next: owed: part B is task-505 (LATER); the walk read is owed by the orchestrator; task-501 BUILT, landed at 9efccddf6, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-116 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence 9efccddf6 (task-501 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-117
Old:
```
Status: WAITS · since 2026-12-04 · expires 2026-12-11 · next: lane mcengine130 launches directly after task-508 folds; the generated files are regenerated in the fold · ruling: "yess to all"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-130 is DONE · next: owed: none named in the row text (checked: the row's done-condition and card task-130); task-130 BUILT, landed at 78b60a0cc, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-117 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from WAITS to BUILT; evidence fold 78b60a0cc (task-130 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-118
Old:
```
Status: WAITS · since 2026-12-04 · expires 2026-12-11 · next: the plan review round 1 fold is posted, the grounder re-reads and the fold is checked; lane mcengine508 builds and regenerates the files in its build commit · ruling: "yess to all"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-508 is DONE · next: owed: none named in the row text (checked: the row's done-condition and card task-508); task-508 BUILT, landed at 7ee9b9c24, on origin
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-118 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from WAITS to BUILT; evidence 7ee9b9c24 (task-508 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MF MF-73
Old:
```
Status: WAITS · since 2026-11-13 · expires 2026-11-20 · next: G1 #7b · Build after MB-94 (c); size parts may proceed in parallel (recommended yes) (waits: MB-94 c, then E-COST MB-86 lines)
```
New:
```
(unchanged)
```
Note (inserted on the line after the status line):
```
  - Dated note 2026-12-24 (M-246, prior text kept; MF-73 · McFrontend queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): the status word is kept (no ruling closes this row). RR-1019 (b), operator, verbatim: "yes drop the dead engine cards - if they are dead." dropped the card task-217, not this row. Reading (lane, not a ruling): its wait on MB-94 (c) has no live card and the admin page wiring is not found on the board (the admin report-preview page reads "No state, no client bundle. Not stored lot data."); the row is listed in task-583's final summary for the operator.
```

### MB INC-6
Old:
```
  Status: RUNNING · since 2026-11-17 · expires when push 6 lands · next: G2 #6 · INC6-NIGHT is DONE (2026-11-17 11:54); then push 5 (operator), INC6-MIG330, INC6-RECAP (D7 once, test stack), INC6-PARTB (one commit), push 6; M-211(1) is ruled and lands in the Part B commit; the Layer 3 recapture on dev is INC8-RECAP · ruling: "All approved"
```
New:
```
  Status: DONE · since 2026-12-24 · expires none · next: none; increment 6 landed at 517df6c22 (Part B), 385b796f0 (night recapture) and a8ce7ad79 (records), on origin
```
Note (inserted on the line after the status line):
```
  Dated note 2026-12-24 (M-246, prior text kept; INC-6 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to DONE; evidence 517df6c22, 385b796f0, a8ce7ad79 and the job logs of INC6-MIG330 and INC6-RECAP (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor). The active stage is McAdopt (m-3), then McAdopt-SwitchOn (RR-1377); increment 6c is next in the increments table.
```

### MB INC6-MIG330
Old:
```
  Status: WAITS · since 2026-11-17 · expires when push 5 lands · next: after push 5 fill PIN and pin the blocks; rehearse on the test stack (minutes; it leaves 330 applied there); then the operator types `OPERATOR-GO INC6-MIG330` on dev, before the INC8-RECAP c1 (waits: push 5, operator) · ruling: "y"
```
New:
```
  Status: DONE · since 2026-12-24 · expires none · next: none; migration 330 applied on dev by job INC6-MIG330 (c1 to c4, 2026-11-17), landed with 517df6c22
```
Note (inserted on the line after the status line):
```
  Dated note 2026-12-24 (M-246, prior text kept; INC6-MIG330 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from WAITS to DONE; evidence ~/Buildo-scratch/mcbylaws/inc6/mig330/dev/job.log: "dblock taken (inc6-mig330-dev, INC6-MIG330-dev, go: OPERATOR-GO INC6-MIG330)", "c1 PASS: preconditions, locks, copies", "c2 PASS: 330_layer3_increment6_settings.sql applied", "c3 PASS: the post state matches", c4 closed 2026-11-17 13:55:08; 517df6c22 (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MB INC6-RECAP
Old:
```
  Status: WAITS · since 2026-11-17 · expires when push 6 lands · next: after push 5 and the 330 rehearsal: the D7 run once on the test stack (blocks, then hooks; about 10.5 h, unmeasured for increment 6; holds SUITE.lock c1..c4, so no suite or push in that window); no dev run and no `OPERATOR-GO INC6-RECAP`; one read-only dev-versus-test comparison (c1 fingerprints, counts, mmap) when the dev dblock is empty, before c1; then the Part B commit is made from that run (waits: push 5, INC6-MIG330) · ruling: "y add it to the plan."
```
New:
```
  Status: DONE · since 2026-12-24 · expires none · next: none; D7 ran once on the test stack (job INC6RECAP-teststack, c1 to c4, closed 2026-11-18 07:53:28), records a8ce7ad79
```
Note (inserted on the line after the status line):
```
  Dated note 2026-12-24 (M-246, prior text kept; INC6-RECAP · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from WAITS to DONE; evidence ~/Buildo-scratch/mcbylaws/inc6/recap/teststack/job.log: "c1 PASS: preconditions, locks, the whole table (624325 rows) copied", "c2 PASS: the table re-derived in place (624325 rows), rerun-zero PASS", "c3 PASS: 624325 rows, every old key kept, golden 25 = key, rerun zero, storage inside 1650 MiB", c4 closed 2026-11-18 07:53:28; a8ce7ad79 (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor). The test-stack job log is this row's evidence because the row is the D7 run once on the test stack with no dev run; job MB119-GO2 is not its evidence.
```

### MB INC6-PARTB
Old:
```
  Status: WAITS · since 2026-11-17 · expires when push 6 lands · next: ONE Part B commit, made after the D7 run (staged as the 53-file patch `inc6-partB-staged-20261116.patch`; stamp label-only: lots keep 07bc0ba7b615, rows end on 70bcf4259d2d; the D7 record states the caveat); the night recapture commit (5 files, ~/Buildo-wt-inc6cap) is its own commit in push 6 and the Rule 13 scorecard refresh commit goes on top; the operator pushes (push 6, own terminal) (waits: INC6-RECAP) · ruling: "y"
```
New:
```
  Status: DONE · since 2026-12-24 · expires none · next: none; the Part B commit landed at 517df6c22, on origin (push 6)
```
Note (inserted on the line after the status line):
```
  Dated note 2026-12-24 (M-246, prior text kept; INC6-PARTB · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from WAITS to DONE; evidence 517df6c22 (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MB INC6-NIGHT-COMMIT
Old:
```
  Status: WAITS · since 2026-11-17 · expires when push 6 lands · next: make the commit from ~/Buildo-wt-inc6cap as its own commit in push 6 (message drafted in `~/Buildo-scratch/lanes-20261117/inc6-records/COMMIT-6.7a-night-recapture.txt`), with an OUTPUT panel (regression plus one grounded reviewer) on the commit and the night record; after the Part B commit, diff the same 5 paths and report any overlap (a check, not a decision) (waits: push 5, INC6-PARTB order)
```
New:
```
  Status: DONE · since 2026-12-24 · expires none · next: none; the night recapture commit landed at 385b796f0, on origin (push 6)
```
Note (inserted on the line after the status line):
```
  Dated note 2026-12-24 (M-246, prior text kept; INC6-NIGHT-COMMIT · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from WAITS to DONE; evidence 385b796f0 (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MB INC-6c
Old:
```
Status: RUNNING · since 2026-12-09 · expires 2026-12-16 · next: lane mcengine191 (task-191) builds the Option 7 best fit on the folded task-97 engine (MB-121); then the close and the fold · ruling: "TASK 191 - approved - follow the standardized approach"
```
New:
```
Status: WAITS · since 2026-12-24 · expires when the open m-8 cards named here are closed · next: the open cards of milestone m-8, read after task-583: task-93, 95, 101, 102, 104, 116, 117, 119, 120, 140 and 537 (LATER), task-118, 136 and 164 (WAITS), task-311 and 312 (OPERATOR), and the switch-on proof task-282 (LATER); 17 cards
```
Note (inserted on the line after the status line):
```
Dated note 2026-12-24 (M-246, prior text kept; INC-6c · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to WAITS: task-97 (c1a279537) and task-191 (d95d21e46) are BUILT and on origin and no lane builds this increment now; the open cards of milestone m-8 are listed in next, read from the card files after this card's moves (task-91 DONE; task-99 OPERATOR with its work on origin). The active stage is McAdopt (m-3), then McAdopt-SwitchOn (RR-1377).
```

### MB INC-7
Old:
```
  Status: WAITS · since 2026-11-17 · expires when increment 6 closes (push 6 lands) · next: G2 #7 · Build from ~/Buildo-scratch/mcbylaws/inc-semi/BUILD-PLAN.md after push 6 (D-78 landed 2026-11-16; the semi seam reads the inc-6 renovation rows); the semi envelope turns ON at inc-7 close once the M-71 shadow passes; register note at the inc-7 build (waits: increment 6 closes, push 6; folds in MB-97, SEMI-O4 and MB-92; B1 and B2 gate on INC-6c) · ruling: "W-2 y"
```
New:
```
  Status: WAITS · since 2026-12-24 · expires when the McAdopt cards are folded · next: build from ~/Buildo-scratch/mcbylaws/inc-semi/BUILD-PLAN.md after the adoption cards; ruling: '3 after' (operator, RR-1377, to 'Do increments 7 and 8 run alongside the adoption cards, or after?')
```
Note (inserted on the line after the status line):
```
  Dated note 2026-12-24 (M-246, prior text kept; INC-7 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): the word stays WAITS; the wait changes from push 6 (landed, 517df6c22) to the McAdopt cards, by the operator's words '3 after' (RR-1377).
```

### MB INC-8
Old:
```
  Status: WAITS · since 2026-11-17 · expires when increment 6 closes (push 6 lands) · next: G2 #8 · Build from ~/Buildo-scratch/mcbylaws/inc-sixplex/BUILD-PLAN.md after push 6 (D-78 landed 2026-11-16; the increment 6 night is done, 2026-11-17 11:54, so the hard order is met; the plan is rebased from width 74 to 73 before INC8-NIGHT); then rows MF-88 and MF-90 (MB-110 is merged here); register notes at the inc-8 build (waits: push 6) · ruling: "all y"
```
New:
```
  Status: WAITS · since 2026-12-24 · expires when the McAdopt cards are folded · next: build from ~/Buildo-scratch/mcbylaws/inc-sixplex/BUILD-PLAN.md after the adoption cards and after increment 7; ruling: '3 after' (operator, RR-1377, to 'Do increments 7 and 8 run alongside the adoption cards, or after?')
```
Note (inserted on the line after the status line):
```
  Dated note 2026-12-24 (M-246, prior text kept; INC-8 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): the word stays WAITS; the wait changes from push 6 (landed, 517df6c22) to the McAdopt cards, by the operator's words '3 after' (RR-1377).
```

### MB INC8-RECAP
Old:
```
  Status: WAITS · since 2026-11-17 · expires when INC8-NIGHT closes (the last Layer 2 night) · next: rehearse on the test stack and run once on dev, after the last Layer 2 night and before MB-86 cost capture; estimate about 19.5 h (dev plus rehearsal, from the M14 analog, unmeasured); migration 330 must already be on dev before its c1 (waits: INC8-NIGHT, INC6-MIG330, operator-typed GO) · ruling: "y add it to the plan."
```
New:
```
(unchanged)
```
Note (inserted on the line after the status line):
```
  Dated note 2026-12-24 (M-246, prior text kept; INC8-RECAP · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): the status stays WAITS: no increment 8 Layer 2 night has run. Evidence that its wait on INC6-MIG330 is met and that dev content moved: job MB119-GO2 dev PASS 2026-12-07 12:31:54 (~/Buildo-scratch/dbjobs/MB119-GO2/dev/PASS.txt, 804,899 rows, 1,921 lots).
```

### MB INCTABLE
Old:
```
(no line: dated note added under the subsection heading)
```
New:
```

```
Note (inserted on the line after the status line):
```
Dated note 2026-12-24 (M-246, prior text kept; Increments table · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): the active stage is McAdopt (milestone m-3), then McAdopt-SwitchOn (RR-1377); increment 6 is DONE and increment 6c WAITS (rows below); increments 7 and 8 run after the adoption cards (RR-1377, '3 after'). The table above is not edited.
```

### MB MB-27
Old:
```
Status: RUNNING · since 2026-11-14 · expires 2026-11-21 · next: G2 #0 · INC-6 running (push 5, 330 job, D7, Part B, push 6); then INC-7
```
New:
```
Status: WAITS · since 2026-12-24 · expires when the McAdopt cards are folded · next: increment 7, then increment 8, after the adoption cards (INC-6 is DONE); ruling: '3 after' (operator, RR-1377)
```
Note (inserted on the line after the status line):
```
- Dated note 2026-12-24 (M-246, prior text kept; MB-27 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to WAITS; evidence INC-6 DONE at 517df6c22, 385b796f0 and a8ce7ad79; the operator's words '3 after' (RR-1377) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MB MB-42
Old:
```
Status: RUNNING · since 2026-12-09 · expires 2026-12-16 · next: the non-shadow part and MB-42(b) are in build on task-97 (lane mcengine97); the shadow-dependent part stays after MB-38 · ruling: "5, yes they are - can you add to increment?"
```
New:
```
Status: WAITS · since 2026-12-24 · expires when MB-38 is DONE · next: the shadow-dependent part waits on MB-38; the non-shadow part and MB-42(b) are BUILT on task-97, landed at c1a279537, on origin
```
Note (inserted on the line after the status line):
```
- Dated note 2026-12-24 (M-246, prior text kept; MB-42 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to WAITS; evidence c1a279537 (task-97 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor). What is left waits on MB-38.
```

### MB MB-114
Old:
```
Status: RUNNING · since 2026-12-03 · expires 2026-12-10 · next: BUILT and folded into wf2/board (merge a3e3eb653; build 92f89d5da, close fca33c59a; outputs identical, STATION PASS on 92f89d5da); owed before DONE: the push, then the 100-lot timing on dev by the orchestrator under the operator GO (RR-0686), then the operator accepts · ruling: "Task82 - yes (the report needs to be ready for after teh animation runs)"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-82 is DONE · next: owed: the 100-lot timing on dev under the operator GO (O3) and the operator's acceptance before MB-38; task-82 BUILT, landed at merge a3e3eb653 (build 92f89d5da), on origin
```
Note (inserted on the line after the status line):
```
- Dated note 2026-12-24 (M-246, prior text kept; MB-114 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence merge a3e3eb653 and build 92f89d5da (task-82 BUILT) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MB MB-117
Old:
```
Status: WAITS · since 2026-12-04 · expires 2026-12-11 · next: the plan review round 1 fold is posted, the grounder re-reads and the fold is checked; lane mcengine130 launches directly after task-508 folds (RR-0763) · ruling: "yess to all"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-130 is DONE · next: owed: none named in the row text (checked: the row and card task-130); whether the stored rows on dev carry the two rows is UNVERIFIED (no database read); task-130 BUILT, landed at fold 78b60a0cc, on origin
```
Note (inserted on the line after the status line):
```
- Dated note 2026-12-24 (M-246, prior text kept; MB-117 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from WAITS to BUILT; evidence fold 78b60a0cc (task-130 BUILT); migration 339 is on dev (~/Buildo-scratch/dbjobs/MB118-339/dev/job.log, c2 PASS 2026-12-05 19:28:51) and job MB119-GO2 recomputed dev after the fold (dev PASS 2026-12-07 12:31:54, "339 present: 1") (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MB MB-118
Old:
```
Status: WAITS · since 2026-12-04 · expires 2026-12-11 · next: plan review round 1 (lenses, seats, a separate grounder), the planner fold and the fold check; then lane mcengine508 builds; task-130 and task-507 follow it directly; migration 339 is rehearsed on the test stack after the fold and applied on dev only on the operator typed GO (task-143) · ruling: "yess to all"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-508 is DONE · next: owed: none named in the row text (checked: the row and card task-508); migration 339 is applied on dev (job MB118-339); task-508 BUILT, landed at 7ee9b9c24, on origin
```
Note (inserted on the line after the status line):
```
- Dated note 2026-12-24 (M-246, prior text kept; MB-118 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from WAITS to BUILT; evidence 7ee9b9c24 (task-508 BUILT); ~/Buildo-scratch/dbjobs/MB118-339/dev/job.log, "go: OPERATOR-GO MB118-339", "c2 PASS: 339_layer3_houseplex_min_units.sql applied", c3 PASS 2026-12-05 19:28:52; job MB119-GO2 shows 339 present on dev (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MB MB-120
Old:
```
Status: BUILT · since 2026-12-07 · expires 2026-12-14 · next: the station on the folded board, then the next push; task-524 carries the timing check before reports are switched on; task-124 and task-191 may now be planned · ruling: "move forward with 502 and 188"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-188 is DONE · next: owed: task-524 carries the timing check before reports are switched on; task-188 BUILT, landed at be89b3751, on origin
```
Note (inserted on the line after the status line):
```
- Dated note 2026-12-24 (M-246, prior text kept; MB-120 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): the word stays BUILT; the stale next is corrected: the station and the push it waited on are done (be89b3751 is on origin); task-124 is DROPPED (operator RR-1023, "TASK-124 - CLOSE it"; its pieces carried to task-132 and task-276) and task-191 is BUILT (d95d21e46).
```

### MB MB-121
Old:
```
Status: BUILT · since 2026-12-10 · expires 2026-12-17 · next: the station on the folded board, then the next push (RR-1057); task-138 binds the page text of the new words and the depth flag · ruling: "TASK 191 - approved - follow the standardized approach"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-191 is DONE · next: owed: task-138 binds the page text of the new words and the depth flag; task-191 BUILT, landed at d95d21e46, on origin
```
Note (inserted on the line after the status line):
```
- Dated note 2026-12-24 (M-246, prior text kept; MB-121 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): the word stays BUILT; the stale next is corrected: the station and the push it waited on are done (d95d21e46 is on origin).
```

### MB MB-26a
Old:
```
(no line: added after the row block of INC8-NIGHT)
```
New:
```
- Row MB-26a (MB-53) · held night patch mb26/held/MB-53.patch · sub-item of MB-26 (queue note)
  Status: LATER (unverified 2026-12-24) · since 2026-12-24 · expires when INC8-NIGHT closes · next: parked, rides INC8-NIGHT (task-197, task-186)
  Dated note 2026-12-24 (M-246, prior text kept; MB-26a · McBylaws queue · task-583 · lane mctrue583; orchestrator decision RR-1376 decision 4, not an operator ruling, reversible; undo: restore the prior line from git): row added with no status line before; the word LATER rests on the orchestrator decision only, so it is marked unverified.
```

### MB MB-26bcd
Old:
```
(no line: added after the row block of MB-27-E8-1b)
```
New:
```
- Row MB-26b (MB-54) · held night patch mb26/held/MB-54.patch · sub-item of MB-26 (queue note)
  Status: DROPPED · since 2026-12-24 · expires none · next: none · ruling: '1 yes' (operator, RR-1377, to 'Drop MB-54, MB-55 and MB-56?')
- Row MB-26c (MB-55) · held night patch mb26/held/MB-55.patch · sub-item of MB-26 (queue note)
  Status: DROPPED · since 2026-12-24 · expires none · next: none · ruling: '1 yes' (operator, RR-1377, to 'Drop MB-54, MB-55 and MB-56?')
- Row MB-26d (MB-56) · held night patch mb26/held/MB-56.patch · sub-item of MB-26 (queue note)
  Status: DROPPED · since 2026-12-24 · expires none · next: none · ruling: '1 yes' (operator, RR-1377, to 'Drop MB-54, MB-55 and MB-56?')
```

### MB AV3-RUNNER-T4
Old:
```
  Status: FROZEN · since 2026-11-14 · expires none · next: unpark after MB-46 (decision 9) · ruling: "1-11 y" (operator 2026-11-14, decision 9: the V3-CoA rows stay parked, now until after MB-46; first ruled "Q-COA A", operator 2026-11-03)
```
New:
```
(unchanged)
```
Note (inserted on the line after the status line):
```
  Dated note 2026-12-24 (M-246, prior text kept; AV3-RUNNER-T4 · McBylaws queue · task-583 · lane mctrue583; orchestrator decision RR-1376 decision 5, not an operator ruling, reversible; undo: restore the prior line from git): the status stays FROZEN under decision 9 (after MB-46); the saved copy ~/Buildo-scratch/worktree-saves-20261224/rfx4.tracked.patch is kept.
```

### MB MB-86
Old:
```
Status: RUNNING · since 2026-11-13 · expires 2026-11-20 · next: G1 #6 · Rehearse and run cost capture job (needs its own GO)
```
New:
```
Status: FROZEN · since 2026-12-24 · expires none · next: validate later · ruling: "We don't need this test or testing right now - validate later? should be straight forward - I can see teh sq footage" (operator, RR-0943, 2026-12-08; scope: the stored cost capture job and the one-time Q5 sameness check only)
```
Note (inserted on the line after the status line):
```
- Dated note 2026-12-24 (M-246, prior text kept; MB-86 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status from RUNNING to FROZEN on the operator's words above (RR-0943, quoted in full). The scope is the row's only named next step, the cost capture job, and the sameness check; the row's other built cost lines are not covered. Reading (lane, not a ruling): FROZEN is the planner's reading of RR-0943; RR-0852 said MB-86 and MB-27 were not changed by it. Undo: restore the prior line from git.
```

### MB MB-88
Old:
```
Status: LATER · since 2026-11-17 · expires 2026-11-24 · next: Schedule now; the wait (inc 5 Part B lands) is met, the Part B engine landed in D-78 (dc8bc58b7)
```
New:
```
Status: LATER · since 2026-12-24 · expires when task-205 is planned · next: parked; if wanted it rides task-205 (sixplex)
```
Note (inserted on the line after the status line):
```
- Dated note 2026-12-24 (M-246, prior text kept; MB-88 · McBylaws queue · task-583 · lane mctrue583; orchestrator decision RR-1376 decision 3, not an operator ruling, reversible; undo: restore the prior line from git): the word stays LATER; only the expiry and next change.
```

### MB MB-90
Old:
```
Status: WAITS · since 2026-11-17 · expires when MB-94 part (f) is about to show any cost to testers · next: G1 #6a · start: Plan the Spec 88 refresh as a rehearsed DB job; needs its own GO
```
New:
```
Status: WAITS · since 2026-12-24 · expires when task-146 is BUILT · next: task-146 builds the data-only migration as a rehearsed database job on the operator's typed GO, the StatCan index re-checked first
```
Note (inserted on the line after the status line):
```
- Dated note 2026-12-24 (M-246, prior text kept; MB-90 · McBylaws queue · task-583 · lane mctrue583; orchestrator decision RR-1376 decision 2 and RR-1384 item 1, not an operator ruling, reversible; undo: restore the prior line from git): the word stays WAITS; only the expiry and next change.
```

### MB MB-95
Old:
```
Status: LATER · since 2026-11-17 · expires 2026-11-24 · next: INC5-NIGHT is done (2026-11-15); operator says whether to queue the loader fix and data job
```
New:
```
Status: LATER · since 2026-12-24 · expires when the operator says whether to queue the loader fix and data job · next: the operator says whether to queue the loader fix and data job; the J5 storeys backfill chain is dropped (Q-H2 a)
```
Note (inserted on the line after the status line):
```
- Dated note 2026-12-24 (M-246, prior text kept; MB-95 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): the word stays LATER. Q-H2 a (operator, verbatim: "Q-H2 a"; option a "Drop it (keep 1.5)") dropped only the J5 storeys backfill chain (items 7.7 to 7.9 and 7.23); the row's other three checks stand. Reading (lane, not the ruling's words): the loader part of this row maps to J5.
```

### MB MB-96
Old:
```
Status: LATER · since 2026-11-17 · expires 2026-11-24 · next: Build red-first; the wait (inc 5 C2b Layer 3 landing) is met, D-78 landed 2026-11-16
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-583 operator point 1 is ruled · next: owed: run-time fail-closed is not built and the saved patch is kept (RR-1383); the card task-99 reads OPERATOR, an expected DRIFT whose route is task-583 operator point 1; task-99 BUILT, landed at ccc6d122d, on origin
```
Note (inserted on the line after the status line):
```
- Dated note 2026-12-24 (M-246, prior text kept; MB-96 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from LATER to BUILT; evidence ccc6d122d; scripts/lib/compute/maxbld/catalogue.js:269-272 refuses a switch state other than on or off at load; src/tests/steps/compute_maxbld_scenarios/switch-state-closed.logic.test.ts (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor). The row's done-when is met. Orchestrator decision RR-1383 (not an operator ruling): "Decision: the row MB-96 and task-99 are trued up to BUILT by the records card task-583".
```

### MB-held MB-113
Old:
```
Status: RUNNING · since 2026-12-01 · expires 2026-12-08 · next: the dev re-run of the three fitted rows on the operator's typed GO (task-496, the database card: plan, test-stack rehearsal, then dev); task-486 is BUILT, folded at e9d3bc8b5 and pushed · ruling: "Decisions 1. yes 2. No - as per the bylaw we need to follow the bylaws validate"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-486 is DONE · next: owed: none: the dev re-run of the three fitted rows is done (job MB119-GO2); task-486 BUILT, landed at e9d3bc8b5, on origin
```
Note (inserted on the line after the status line):
```
- Dated note 2026-12-24 (M-246, prior text kept; MB-113 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence e9d3bc8b5 (task-486 BUILT) and ~/Buildo-scratch/dbjobs/MB119-GO2/dev/PASS.txt (2026-12-07 12:31:54) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MB-held MB-115
Old:
```
Status: RUNNING · since 2026-12-03 · expires 2026-12-10 · next: task-495 (card B, MB-116) takes its plan review on this base and receives the 19 recorded LOW and NIT findings; a dev re-run stores the new rows (no card holds it yet); task-494 is BUILT, folded at 0ec47667e and pushed (origin 7fec3208e) · ruling: "yes to all.  Ensure TASK A/CARD A - go to the right lane as a high priority as well as TASK B - ensure the right high prioirty and the standard protocl for McLane is followed and the calculations are accurate and properly correspeond with the optin - Reality check will be key but also a double check on which report line is reading it.  As per the error.  We are lmiting new Tasks but these two are approved and do not ride n other Cards - ensure to use the study as well with the plan"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-494 is DONE · next: owed: none: the dev re-run is done (job MB119-GO2); the successor task-571 is BUILT; task-494 BUILT, landed at 0ec47667e, on origin
```
Note (inserted on the line after the status line):
```
- Dated note 2026-12-24 (M-246, prior text kept; MB-115 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence 0ec47667e (task-494 BUILT), job MB119-GO2 dev PASS 2026-12-07 12:31:54 and task-571 BUILT (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MB-held MB-116
Old:
```
Status: RUNNING · since 2026-12-04 · expires 2026-12-11 · next: lane mcengine495 builds the card by its reviewed plan (plan review round 1 ruled by a separate grounder, fold checked); then output review, close and fold; a dev re-run stores the new rows (task-496) · ruling: "yes to all.  Ensure TASK A/CARD A - go to the right lane as a high priority as well as TASK B - ensure the right high prioirty and the standard protocl for McLane is followed and the calculations are accurate and properly correspeond with the optin - Reality check will be key but also a double check on which report line is reading it.  As per the error.  We are lmiting new Tasks but these two are approved and do not ride n other Cards - ensure to use the study as well with the plan"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-495 is DONE · next: owed: none: the dev re-run is done (job MB119-GO2); task-495 BUILT, landed at 508dbef03, on origin
```
Note (inserted on the line after the status line):
```
- Dated note 2026-12-24 (M-246, prior text kept; MB-116 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence 508dbef03 (task-495 BUILT) and job MB119-GO2 dev PASS 2026-12-07 12:31:54 (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

### MB-held MB-119
Old:
```
Status: RUNNING · since 2026-12-06 · expires 2026-12-13 · next: lane mcengine507 runs the station on its tip, then the output review, a separate grounder, the close and the fold; then migration 340 and the one recompute are rehearsed together on the test stack and applied on dev only on the operator typed GO (GO-2, task-496) · ruling: "yes and yes"
```
New:
```
Status: BUILT · since 2026-12-24 · expires when task-507 is DONE · next: owed: none: migration 340 and the recompute are applied on dev (job MB119-GO2); task-507 BUILT, landed at cc64627fb, on origin
```
Note (inserted on the line after the status line):
```
- Dated note 2026-12-24 (M-246, prior text kept; MB-119 · McBylaws queue · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to BUILT; evidence cc64627fb (task-507 BUILT) and job MB119-GO2 dev PASS 2026-12-07 12:31:54 (migration 340 applied by the job) (each on origin wf1/mb-rulings 53cee2dbf by git merge-base --is-ancestor).
```

## Card table (refusing leg, lane folder, dead label; every launch commit is on wf2/board first-parent)
Leg 1 (bare @lane assignee): task-99 (launch 84631010b; no lane folder; no dead label).
Leg 3 (lane folder holds no TASK file naming the card): task-354 BL-MOBILECI 0fa1e0a64; task-90 BL-STN1 c4496e915; task-368 BL-GROUND 2ac8ebdd2 (GROUNDER present); task-373 BL-FIXSEMI 9336f2639; task-377 BL-VERIFYC 39f358286; task-372 BL-FIXPROJ c9c60948c; task-374 BL-FIXFOOT c20a2551d.
Leg 4 untraced (legs 2 and 3 pass): task-366 BL-COMPLY2; task-376 BL-FIXSPECS; task-381 BL-HOOKS3; task-383 BL-THINROUTE; task-389 BL-LEGAL; task-396 BL-MASSING (G); task-406 BL-V2LIST (G); task-411 BL-AREAFACTOR; task-375 BL-GATE375 (G, TRIAGE); task-378 BL-FIXTUNE; task-387 BL-RULESACC (G); task-395 BL-CFGBOUNDS; task-407 BL-V2LAYOUT (G); task-384 BL-REPORTOWN2. (G) = folder holds GROUNDER.md.
Correction to the plan: only 6 of the 22 lane folders hold GROUNDER.md (task-368, 375, 387, 396, 406, 407); 15 lack it (the plan's "nine" counted only TASK-named folders); task-99 has no lane. Dead label on 20 of 22 (not task-99, task-354) and on task-236; RR-0488 makes dead apply only to absorbed cards, so the label is recorded, not changed. No card cites RR-0852 or RR-0447.
Moves: C1 task-517 RUNNING to DONE (MB119-RECAP PASS 2026-12-06 23:34:56, undo PASS 2026-12-07 00:02:26, b10aeffc1); task-533 RUNNING to DONE (MB42-RECAP PASS 2026-12-09 09:57:34, undo PASS 11:16:43, c1a279537); task-91 LATER to DONE (Spec 08:521 dated note 2026-11-13 "Q4 b"); task-278 dependency TASK-124 (DROPPED, RR-1023) to TASK-276, stays LATER. C2 Form A to OPERATOR: task-99, 354, 366, 376, 381, 383, 389, 396, 406, 411. C3 Form B to OPERATOR: task-90, 368, 373, 375, 377, 378, 387, 395, 407; Form C to OPERATOR (no note): task-372, 374, 384.
Finding for operator point 1: task-377 carries an operator "approved" (MORNING-DECISIONS.md:1610, 2026-11-20) to record task-371 and task-377 as closed superseded; kept at OPERATOR per the plan and named in its note.

## Rows with an expired event, not changed by this card (read at 70018f733)
MF-85, MF-47, MF-12, MF-19, MF-36, MF-60 to MF-64, MF-67, MF-68, MF-71, MF-79, MF-80, MF-82, MF-84, MF-88 to MF-90, MF-65, MF-66, MF-69, MF-70, MF-50, MF-75, MF-77, MF-59, MF-08, MF-22; MB-109, MB-100, MB-101, MB-74, MB-104, MB-80, INC5-A0553, INC5-ADDON-LABELS, INC-9. Their waits are grouped by the McAdoption sort in task-583's final summary (RR-1377 "we should sort these by McAdoption"SwitchOn"").

## Unverified (no database read, or no target text)
- MB-117: whether the stored rows on dev carry task-130's two rows (migration 339 and job MB119-GO2 are shown; the rows are not read).
- AV3-F-SPEC08-28: the row gives no target text; Spec 08:28 and :369 read PLANNED since 3b9df6527 (2026-09-22), before the row's since 2026-10-27; unchanged.
- MB-26a: LATER rests on orchestrator decision RR-1376 decision 4 only, so marked unverified.
