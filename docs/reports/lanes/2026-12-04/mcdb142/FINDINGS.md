# FINDINGS (task-142, lane mcdb142, output review round 1; untriaged: a separate grounder rules every finding)

```
Ruled: out-code-review-p1.txt sha256:0c7978764f25 findings:1
out-code-review-p1#1	DEFER severity=NIT — src/tests/migration-338-nearby-coa-reach.infra.test.ts "expect(read(MIGRATION)).toContain(sql(SECONDARY_SUITE_FAMILY));" — SECONDARY_SUITE_FAMILY contains no single quote, so sql() is an identity call here and the assertion does not actually exercise SQL escaping — either drop sql() for this constant or keep it knowingly, since the seed assertion already uses the raw string
```
