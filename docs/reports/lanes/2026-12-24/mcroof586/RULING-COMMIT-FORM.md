Grounder: Commit-Form-Grounder-586 (read-only Explore, model sonnet), 2026-12-24
Question: C0b as planned stages red tests; the pre-commit related test run refuses a red staged test.
RULING: A. C0b = the refused attempt (tests + card staged) captured as c0-red.txt; the landed C0b commit holds only docs/reports/red-evidence/MF-171/ and the card note; C1 = the six source files plus both test files (green = the landed commit's hook tail).
Evidence: .husky/pre-commit-checks.sh:87 (the related test run on staged src/scripts files), :66-75 (skipped when none staged); BRIEF.md:166 (standing rule 18), :170; precedent task-574 C1 5c1605402 landed tests with code, red evidence trimmed in f8157dc47.
Conditions: the refused attempt stages only the two test files and the card; C0b stages no src/ or scripts/ file; the security GUARD is green at C1; no --no-verify.
