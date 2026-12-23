# Grounder ruling 3 (sonnet, read-only Explore), 2026-12-23, lane mclotset574: consumer registry and Target Files
RULING: yes. Add scripts/steps/_schema/consumer-registry.json, docs/specs/01-pipeline/55_source_parcels.md and docs/specs/01-pipeline/62_source_centreline.md to the card's Files line and commit the generator output (consumer-registry.mjs --write; generate-target-files.mjs).
- Gate D is enforced: src/tests/gate-consumer-registry.infra.test.ts:153 (T3 fresh against its sources) fails on a stale registry.
- Precedents: faa6515fb (task-338: registry + Target Files lines in specs 56 and 62, all on its Files line); 97694499c (task-555 MF-143 C1).
- The C1 reads (what-we-checked.ts is_corner_lot, abuts_laneway, centreline stamp; read-stored.ts abuts_laneway) add 5 registry rows and one consumers line in each of specs 55 and 62. system-map regenerated: no change.
- Disclosure: the grounder ran generate-target-files.mjs once by accident (it ignores --help and writes); its output is the needed regeneration, kept as generator output.
