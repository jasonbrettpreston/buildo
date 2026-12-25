# ARCHIVE-PROOF.md: task-588, the 22 moves of C4 proved by equal blob ids (written once, at C5)

Lane mcold588. Archive commit C4: 99e044fd1c97d1ab280e5871da64deb989b90d39 (parent d6aeb2caa). The 22 cards were moved with the card tool (node_modules/.bin/backlog task archive task-N, one call per card, in the lane worktree; every call printed Archived task TASK-N and exited 0). No hook checks the archive (check-lane-close.mjs:831 exempts backlog paths from the outside-Files refusal, :190-191 make the archive paths optional, and the close hashes only the covered diff, :152); these proofs are the check, and the separate output grounder re-runs them.

Bytes: the 22 moved files hold 95,694 bytes at C4. The plan's 92,984 was measured before C3 added one ruling line and one dated note to each of the three cards set DROPPED there (2,710 bytes); the plan's figure is not moved.

## The three proof commands

1. Blob equality per pair: for each R100 pair of C4, git rev-parse C4^:<old path>, git rev-parse C4:<new path> and git rev-parse HEAD:<new path> are equal (and, before the commit, git hash-object of each new file equalled git rev-parse HEAD:<old path>, 22 of 22).
2. git diff --find-renames=100% --name-status C4^ C4 shows 22 R100 lines and nothing else.
3. git status --porcelain before the commit showed only the 22 pairs (below); at HEAD the 22 old paths are gone and backlog/archive/tasks holds 22 files.

The script that prints all three at any tip (kept outside the repo at ~/Buildo-scratch/lanes-20261225/mcold588/proof.sh, run as bash proof.sh <worktree> <C4 sha>):

```
#!/bin/bash
# usage: proof.sh <worktree> <C4 sha> ; prints the three proofs at the current tip
W=$1; C4=$2; cd "$W" || exit 2
echo "## Proof 1: blob equality per pair (old path at $C4^, new path at $C4 and at HEAD)"
echo "| id | old path | new path | blob before | blob after (C4) | blob at HEAD | equal |"
echo "|---|---|---|---|---|---|---|"
n=0; eq=0
git diff --find-renames=100% --name-status -z "$C4^" "$C4" | node -e '
const p=require("fs").readFileSync(0,"utf8").split("\0").filter(Boolean);for(let i=0;i<p.length;){const s=p[i];if(s.startsWith("R")){console.log([s,p[i+1],p[i+2]].join("\t"));i+=3}else{console.log([s,p[i+1]].join("\t"));i+=2}}' > /tmp/.proof.$$ 
while IFS=$'\t' read -r st old new; do n=$((n+1)); b=$(git rev-parse "$C4^:$old"); a=$(git rev-parse "$C4:$new"); h=$(git rev-parse "HEAD:$new" 2>/dev/null || echo missing); id=$(basename "$old" | cut -d' ' -f1); e=no; [ "$b" = "$a" ] && [ "$a" = "$h" ] && { e=yes; eq=$((eq+1)); }; echo "| $id | $old | $new | ${b:0:12} | ${a:0:12} | ${h:0:12} | $e |"; done < /tmp/.proof.$$
rm -f /tmp/.proof.$$
echo; echo "pairs $n, equal $eq"
echo; echo "## Proof 2: git diff --find-renames=100% --name-status $C4^ $C4"
git -c core.quotepath=false diff --find-renames=100% --name-status "$C4^" "$C4" | cut -f1 | sort | uniq -c
echo "lines that are not R100: $(git diff --find-renames=100% --name-status "$C4^" "$C4" | grep -v -c '^R100')"
echo; echo "## Proof 3: archived paths at HEAD and the board folder"
echo "files in backlog/archive/tasks at HEAD: $(git ls-tree --name-only HEAD backlog/archive/tasks/ | wc -l | tr -d ' ')"
echo "any of the 22 old paths still at HEAD: $(git diff --find-renames=100% --name-status "$C4^" "$C4" | cut -f2 | while read -r o; do git cat-file -e "HEAD:$o" 2>/dev/null && echo "$o"; done | wc -l | tr -d ' ')"
echo "git status --porcelain (tracked, now): $(git status --porcelain --untracked-files=no | wc -l | tr -d ' ') lines"
```

## git status --porcelain before the C4 commit (staged), unchanged

```
R  "backlog/tasks/task-10 - INFRA.4-gate.mjs-the-results-gate-the-orchestrator-runs-before-relaying-a-lane-....md" -> "backlog/archive/tasks/task-10 - INFRA.4-gate.mjs-the-results-gate-the-orchestrator-runs-before-relaying-a-lane-....md"
R  "backlog/tasks/task-103 - 6c.14-MB-11-Save-and-clean-worktrees.md" -> "backlog/archive/tasks/task-103 - 6c.14-MB-11-Save-and-clean-worktrees.md"
R  "backlog/tasks/task-106 - 6c.20-Board-vs-reality-2-MB-27-TASK-27-next-step-still-reads-Finish.md" -> "backlog/archive/tasks/task-106 - 6c.20-Board-vs-reality-2-MB-27-TASK-27-next-step-still-reads-Finish.md"
R  "backlog/tasks/task-107 - 6c.21-Board-vs-reality-3-No-board-or-queue-rows-for-INC6-NIGHT.md" -> "backlog/archive/tasks/task-107 - 6c.21-Board-vs-reality-3-No-board-or-queue-rows-for-INC6-NIGHT.md"
R  "backlog/tasks/task-108 - 6c.22-Board-vs-reality-4-MF-47-TASK-2-MF-83-TASK-4-MF-19-TASK-162-are.md" -> "backlog/archive/tasks/task-108 - 6c.22-Board-vs-reality-4-MF-47-TASK-2-MF-83-TASK-4-MF-19-TASK-162-are.md"
R  "backlog/tasks/task-109 - 6c.23-Board-vs-reality-5-Rows-whose-waits-on-is-already-met-so.md" -> "backlog/archive/tasks/task-109 - 6c.23-Board-vs-reality-5-Rows-whose-waits-on-is-already-met-so.md"
R  "backlog/tasks/task-13 - LOAD.3-Raise-the-loading-screen-setting-report_check_min_ms-maximum-from-30000-to....md" -> "backlog/archive/tasks/task-13 - LOAD.3-Raise-the-loading-screen-setting-report_check_min_ms-maximum-from-30000-to....md"
R  "backlog/tasks/task-145 - 7.5-Operator-types-GO-on-dev-J4-MB-90-rates.md" -> "backlog/archive/tasks/task-145 - 7.5-Operator-types-GO-on-dev-J4-MB-90-rates.md"
R  "backlog/tasks/task-158 - 7.18-Board-vs-reality-9-Ids-with-no-queue-row-mig-326-inc-7-semi.md" -> "backlog/archive/tasks/task-158 - 7.18-Board-vs-reality-9-Ids-with-no-queue-row-mig-326-inc-7-semi.md"
R  "backlog/tasks/task-159 - 7.19-Board-vs-reality-13-Increments-7-8-9-have-pre-build-work-that.md" -> "backlog/archive/tasks/task-159 - 7.19-Board-vs-reality-13-Increments-7-8-9-have-pre-build-work-that.md"
R  "backlog/tasks/task-166 - 7.24-Push-8-operator-tty-pre-push-suite.md" -> "backlog/archive/tasks/task-166 - 7.24-Push-8-operator-tty-pre-push-suite.md"
R  "backlog/tasks/task-169 - 8.3-Next-free-n-for-MB-27-62-or-higher-61-is-inc-6.md" -> "backlog/archive/tasks/task-169 - 8.3-Next-free-n-for-MB-27-62-or-higher-61-is-inc-6.md"
R  "backlog/tasks/task-171 - 8.6-Board-vs-reality-12-Increment-8-plan-and-inc-7-mig-326-was.md" -> "backlog/archive/tasks/task-171 - 8.6-Board-vs-reality-12-Increment-8-plan-and-inc-7-mig-326-was.md"
R  "backlog/tasks/task-206 - 1.6-Measured-check-C-1-the-existing-L3b-design-fit-check-every-stored-headline....md" -> "backlog/archive/tasks/task-206 - 1.6-Measured-check-C-1-the-existing-L3b-design-fit-check-every-stored-headline....md"
R  "backlog/tasks/task-261 - L.10-Record-the-launch-definition-users-on-the-live-report.md" -> "backlog/archive/tasks/task-261 - L.10-Record-the-launch-definition-users-on-the-live-report.md"
R  "backlog/tasks/task-385 - GATE.B-EXT-Typed-behaviour-numbers-refused-in-routes-and-server-libs-as-on-the-phone-Gate-B-widened.md" -> "backlog/archive/tasks/task-385 - GATE.B-EXT-Typed-behaviour-numbers-refused-in-routes-and-server-libs-as-on-the-phone-Gate-B-widened.md"
R  "backlog/tasks/task-398 - FOLD.CHECK-The-close-check-runs-on-a-branch-range-before-a-fold.md" -> "backlog/archive/tasks/task-398 - FOLD.CHECK-The-close-check-runs-on-a-branch-range-before-a-fold.md"
R  "backlog/tasks/task-400 - FOLD.STALE-A-code-change-after-the-review-is-refused-as-unreviewed.md" -> "backlog/archive/tasks/task-400 - FOLD.STALE-A-code-change-after-the-review-is-refused-as-unreviewed.md"
R  "backlog/tasks/task-403 - FOLD.TABLE-Rule-list-rows-for-generated-reports-and-the-settings-seed.md" -> "backlog/archive/tasks/task-403 - FOLD.TABLE-Rule-list-rows-for-generated-reports-and-the-settings-seed.md"
R  "backlog/tasks/task-408 - V2.PROOF-The-board-shows-every-day-that-the-fold-gate-is-on-and-names-any-fold-that-went-around-it.md" -> "backlog/archive/tasks/task-408 - V2.PROOF-The-board-shows-every-day-that-the-fold-gate-is-on-and-names-any-fold-that-went-around-it.md"
R  "backlog/tasks/task-413 - GOLDEN.EXEMPT-generated-golden-before-images-are-exempt-from-review-material.md" -> "backlog/archive/tasks/task-413 - GOLDEN.EXEMPT-generated-golden-before-images-are-exempt-from-review-material.md"
R  "backlog/tasks/task-416 - TOOLING.VARS-review-gate-literals-registered-as-tooling_-variables.md" -> "backlog/archive/tasks/task-416 - TOOLING.VARS-review-gate-literals-registered-as-tooling_-variables.md"
```

## Proof output at C5 (HEAD 99e044fd1 = C4)

## Proof 1: blob equality per pair (old path at 99e044fd1^, new path at 99e044fd1 and at HEAD)
| id | old path | new path | blob before | blob after (C4) | blob at HEAD | equal |
|---|---|---|---|---|---|---|
| task-10 | backlog/tasks/task-10 - INFRA.4-gate.mjs-the-results-gate-the-orchestrator-runs-before-relaying-a-lane-....md | backlog/archive/tasks/task-10 - INFRA.4-gate.mjs-the-results-gate-the-orchestrator-runs-before-relaying-a-lane-....md | 255c18ce6648 | 255c18ce6648 | 255c18ce6648 | yes |
| task-103 | backlog/tasks/task-103 - 6c.14-MB-11-Save-and-clean-worktrees.md | backlog/archive/tasks/task-103 - 6c.14-MB-11-Save-and-clean-worktrees.md | 477520ffee08 | 477520ffee08 | 477520ffee08 | yes |
| task-106 | backlog/tasks/task-106 - 6c.20-Board-vs-reality-2-MB-27-TASK-27-next-step-still-reads-Finish.md | backlog/archive/tasks/task-106 - 6c.20-Board-vs-reality-2-MB-27-TASK-27-next-step-still-reads-Finish.md | 8d5cad233e57 | 8d5cad233e57 | 8d5cad233e57 | yes |
| task-107 | backlog/tasks/task-107 - 6c.21-Board-vs-reality-3-No-board-or-queue-rows-for-INC6-NIGHT.md | backlog/archive/tasks/task-107 - 6c.21-Board-vs-reality-3-No-board-or-queue-rows-for-INC6-NIGHT.md | 33cd26251ad4 | 33cd26251ad4 | 33cd26251ad4 | yes |
| task-108 | backlog/tasks/task-108 - 6c.22-Board-vs-reality-4-MF-47-TASK-2-MF-83-TASK-4-MF-19-TASK-162-are.md | backlog/archive/tasks/task-108 - 6c.22-Board-vs-reality-4-MF-47-TASK-2-MF-83-TASK-4-MF-19-TASK-162-are.md | 30f4206fd29b | 30f4206fd29b | 30f4206fd29b | yes |
| task-109 | backlog/tasks/task-109 - 6c.23-Board-vs-reality-5-Rows-whose-waits-on-is-already-met-so.md | backlog/archive/tasks/task-109 - 6c.23-Board-vs-reality-5-Rows-whose-waits-on-is-already-met-so.md | 6fafb3ae8fcf | 6fafb3ae8fcf | 6fafb3ae8fcf | yes |
| task-13 | backlog/tasks/task-13 - LOAD.3-Raise-the-loading-screen-setting-report_check_min_ms-maximum-from-30000-to....md | backlog/archive/tasks/task-13 - LOAD.3-Raise-the-loading-screen-setting-report_check_min_ms-maximum-from-30000-to....md | 481141621a6b | 481141621a6b | 481141621a6b | yes |
| task-145 | backlog/tasks/task-145 - 7.5-Operator-types-GO-on-dev-J4-MB-90-rates.md | backlog/archive/tasks/task-145 - 7.5-Operator-types-GO-on-dev-J4-MB-90-rates.md | dd29fda25f46 | dd29fda25f46 | dd29fda25f46 | yes |
| task-158 | backlog/tasks/task-158 - 7.18-Board-vs-reality-9-Ids-with-no-queue-row-mig-326-inc-7-semi.md | backlog/archive/tasks/task-158 - 7.18-Board-vs-reality-9-Ids-with-no-queue-row-mig-326-inc-7-semi.md | 7b79ba0970b8 | 7b79ba0970b8 | 7b79ba0970b8 | yes |
| task-159 | backlog/tasks/task-159 - 7.19-Board-vs-reality-13-Increments-7-8-9-have-pre-build-work-that.md | backlog/archive/tasks/task-159 - 7.19-Board-vs-reality-13-Increments-7-8-9-have-pre-build-work-that.md | 264b4a40af6e | 264b4a40af6e | 264b4a40af6e | yes |
| task-166 | backlog/tasks/task-166 - 7.24-Push-8-operator-tty-pre-push-suite.md | backlog/archive/tasks/task-166 - 7.24-Push-8-operator-tty-pre-push-suite.md | 4e2095855900 | 4e2095855900 | 4e2095855900 | yes |
| task-169 | backlog/tasks/task-169 - 8.3-Next-free-n-for-MB-27-62-or-higher-61-is-inc-6.md | backlog/archive/tasks/task-169 - 8.3-Next-free-n-for-MB-27-62-or-higher-61-is-inc-6.md | daef78622c46 | daef78622c46 | daef78622c46 | yes |
| task-171 | backlog/tasks/task-171 - 8.6-Board-vs-reality-12-Increment-8-plan-and-inc-7-mig-326-was.md | backlog/archive/tasks/task-171 - 8.6-Board-vs-reality-12-Increment-8-plan-and-inc-7-mig-326-was.md | d3fef7940502 | d3fef7940502 | d3fef7940502 | yes |
| task-206 | backlog/tasks/task-206 - 1.6-Measured-check-C-1-the-existing-L3b-design-fit-check-every-stored-headline....md | backlog/archive/tasks/task-206 - 1.6-Measured-check-C-1-the-existing-L3b-design-fit-check-every-stored-headline....md | 020fd720aae8 | 020fd720aae8 | 020fd720aae8 | yes |
| task-261 | backlog/tasks/task-261 - L.10-Record-the-launch-definition-users-on-the-live-report.md | backlog/archive/tasks/task-261 - L.10-Record-the-launch-definition-users-on-the-live-report.md | 562611b83f39 | 562611b83f39 | 562611b83f39 | yes |
| task-385 | backlog/tasks/task-385 - GATE.B-EXT-Typed-behaviour-numbers-refused-in-routes-and-server-libs-as-on-the-phone-Gate-B-widened.md | backlog/archive/tasks/task-385 - GATE.B-EXT-Typed-behaviour-numbers-refused-in-routes-and-server-libs-as-on-the-phone-Gate-B-widened.md | 56057a60310b | 56057a60310b | 56057a60310b | yes |
| task-398 | backlog/tasks/task-398 - FOLD.CHECK-The-close-check-runs-on-a-branch-range-before-a-fold.md | backlog/archive/tasks/task-398 - FOLD.CHECK-The-close-check-runs-on-a-branch-range-before-a-fold.md | 31ac40fcc4f6 | 31ac40fcc4f6 | 31ac40fcc4f6 | yes |
| task-400 | backlog/tasks/task-400 - FOLD.STALE-A-code-change-after-the-review-is-refused-as-unreviewed.md | backlog/archive/tasks/task-400 - FOLD.STALE-A-code-change-after-the-review-is-refused-as-unreviewed.md | d4c4a93f8c91 | d4c4a93f8c91 | d4c4a93f8c91 | yes |
| task-403 | backlog/tasks/task-403 - FOLD.TABLE-Rule-list-rows-for-generated-reports-and-the-settings-seed.md | backlog/archive/tasks/task-403 - FOLD.TABLE-Rule-list-rows-for-generated-reports-and-the-settings-seed.md | f09cb7ead839 | f09cb7ead839 | f09cb7ead839 | yes |
| task-408 | backlog/tasks/task-408 - V2.PROOF-The-board-shows-every-day-that-the-fold-gate-is-on-and-names-any-fold-that-went-around-it.md | backlog/archive/tasks/task-408 - V2.PROOF-The-board-shows-every-day-that-the-fold-gate-is-on-and-names-any-fold-that-went-around-it.md | 95b33b9afea0 | 95b33b9afea0 | 95b33b9afea0 | yes |
| task-413 | backlog/tasks/task-413 - GOLDEN.EXEMPT-generated-golden-before-images-are-exempt-from-review-material.md | backlog/archive/tasks/task-413 - GOLDEN.EXEMPT-generated-golden-before-images-are-exempt-from-review-material.md | deeae0bf1564 | deeae0bf1564 | deeae0bf1564 | yes |
| task-416 | backlog/tasks/task-416 - TOOLING.VARS-review-gate-literals-registered-as-tooling_-variables.md | backlog/archive/tasks/task-416 - TOOLING.VARS-review-gate-literals-registered-as-tooling_-variables.md | 70b3ae2e2bba | 70b3ae2e2bba | 70b3ae2e2bba | yes |

pairs 22, equal 22

## Proof 2: git diff --find-renames=100% --name-status 99e044fd1^ 99e044fd1
  22 R100
lines that are not R100: 0

## Proof 3: archived paths at HEAD and the board folder
files in backlog/archive/tasks at HEAD: 22
any of the 22 old paths still at HEAD: 0
git status --porcelain (tracked, now): 0 lines

## Undo

- In a worktree: node_modules/.bin/backlog task restore task-N for each of the 22 (the card comes back with the same id and status), or one git revert of C4 (one commit, one revert).
- No git reset (lane-guard B4); git restore only with the lane's claim confirmed, else copy the HEAD blob over the file; never backlog task delete.
- If a blob ever differs after a board merge: stop, revert, ask a grounder.
- The 22 carry no note. A later ruling that names one needs restore, edit and archive again. The id list is on task-588 and in RECOMPUTE.md.
