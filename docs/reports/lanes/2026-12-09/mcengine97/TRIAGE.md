# TRIAGE mcengine97 (task-97), output round 2 (re-made at HEAD after the J6 schema fix)

Outcome lines for the CONFIRMED ids of GROUNDER.md (Sonnet-Rule-O97R2B, ruled at c9dae5f52). The last line of an id is judged. Ten LOW or NIT are piled and the one MED (p4#1) takes the round 2 outcome ruling:RR-0385 as the grounder ruled; the five REJECTED ids (p1#1, p1#2, p1#3, p3#2, p3#6) need no line; no code or test change; no third round (RR-0385).

- out-code-review-p2#1 pile:"golden explanation credits the 7,684 baseline rows to MB-119, task-130 and MB-117 origin kept only in history"
- out-code-review-p3#1 pile:"comment says G row status, code keeps the first non-computed field; the type is refused either way, only the reason text differs"
- out-code-review-p3#3 pile:"non-finite entered area not reachable, the value is Number of a NUMERIC column and read-stored throws on a non-finite area"
- out-code-review-p3#4 pile:"offboarding null-out of reverted_by scans a small table, rare sweep, the migration is pinned so add the partial index when the table grows"
- out-code-review-p3#5 pile:"missing key row unreachable, allRows builds every key, a throw would be a hardening only"
- out-code-review-p4#1 ruling:RR-0385
- out-code-review-p4#2 pile:"null arm unreachable under the declared type, harmless defence against an untyped JS core output, align the type when the file is next edited"
- out-code-review-p4#3 pile:"redundant lot_area_sqm sub-select in the record read, no consumer in src, drop when the record read is next edited"
- out-code-review-p4#4 pile:"dead arm after migration 342 CHECKs, a dropped key would still refuse downstream as a missing field, throw when the file is next edited"
- out-code-review-p4#5 pile:"read side looser than the CHECK but the input is numeric text from the table, tighten when the file is next edited"
- out-code-review-p4#6 pile:"test factory union widened by the trailing string, no run-time effect, declare plain string when the factory is next edited"
