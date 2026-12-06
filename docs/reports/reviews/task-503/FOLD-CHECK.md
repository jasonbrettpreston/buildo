Checked by: Curlew-Rule-P503b

No fold was owed in this round (round 2 on plan v4). Plan v4 was re-read whole against the card at HEAD a778d5c59; code and specs are byte-identical to e256c0d85, the head the plan states. The four moved cites (layer3-catalogue.json :241, .cursor/MCFRONTEND-QUEUE.md :822-823, next free id MF-120 at :5, rule-lists.json :261) are true.
Two stale cites remain, both NIT and neither blocking:
1. T8 cites customer-report-read ROWS :111-121 and EXPECTED_CURRENT :144-172; at HEAD they are :112-121 and :154-178.
2. Round 247 (246 is the highest) is out of date: prereg-MB-118-2.json holds round 248, and 247 is unused.
The lane re-reads cites at launch, so neither needs a plan change.

Verdict: PASS

Plan: task-503 sha256:aad8d4a44bf0
