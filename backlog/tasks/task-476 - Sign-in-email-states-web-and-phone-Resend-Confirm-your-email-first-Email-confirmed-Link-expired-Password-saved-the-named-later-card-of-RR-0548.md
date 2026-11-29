---
id: TASK-476
title: >-
  Sign-in email states, web and phone: Resend, Confirm your email first, Email
  confirmed, Link expired, Password saved (the named later card of RR-0548)
status: LATER
assignee: []
created_date: '2026-11-29T00:04:00Z'
labels:
  - McWeb
  - McApp
milestone: m-2
dependencies:
  - TASK-474
references:
  - >-
    decision:RR-0557 RR-0558
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
type: build
ordinal: 170210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened by the operator's rulings RR-0557 and RR-0558 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2879-2890; verbatim "A - aligned with web", "aligned with web and phone", "1. Fine but let's try to limit scope creep in the future - we just want to get this working first"). It is the "named later card" of RR-0548 Q2 B (MD:2837) for the sign-in states card 9 (task-474) leaves out because they need new server behaviour.
Scope as approved, nothing more. Web: the Resend link; the "Email confirmed", "Link expired" and "Password saved" pages as the Small Pages v8 mock draws them (frames 2 to 4); "Confirm your email first." shown when it should (wording exists: scripts/surfaces/platform_shared/F16/surfaces/web_login.content.json:14; whether it is wired is UNVERIFIED). Phone: "Confirm your email first.", "Email confirmed" and "Password saved"; the built Resend (mobile/app/(auth)/sign-in.tsx:665-680, sign-up.tsx:240-255) and "Link expired" (mobile/app/(auth)/confirm.tsx:72) are kept. One wording and one rule set on both (for example the 30-second resend wait). Out by earlier rulings: the terms checkbox (MF-46 D-2 b), Continue with Apple (MF-46 DECISIONS-v1.md:66). Every page is Daylight (RR-0546, RR-0558): not a choice; the planner measures whether the phone sign-in pages MaxBLD users see are dark (mobile/app/(auth)/ reads zinc dark with Buildo wording on wf2/board; UNVERIFIED which users reach them) and reports it as a defect with its card, without widening this one. Cut after card 9 (task-474) folds: card 9 restyles the same web sign-in pages. No plan yet: Files line, queue row and acceptance criteria come from the planner.
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [ ] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [ ] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->
