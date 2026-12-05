reality-check#1 MED | backlog/tasks/task-130 - 3.1-Houseplex-with-fewer-than-2-units-catalogue-row-change-behind-its-own-switch-sets....md:514 | A stale planted-case line survives next to the corrected one and contradicts it.
:514 reads "Planted: fitted pitched on gfa_pitched_b_m2 turns R5 red on A0166 and A0553."
The corrected :305 and :541 say red only on A0553|detached_houseplex.
A0166 cannot go red. Its pitched set carries reason footprint_max_m2, not fitted_ridge_runs_other_way (fitted-pitched.json:239-243). It is also head-null, so it is refused before the new rule runs. This follows from the fixture and the code; I did not run it.
An implementer following :514 would write a plant that cannot go red on A0166.

reality-check#2 LOW | src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:314-316 | Three line cites in the card are off by a few lines.
The card says "area is null at :313-314", but the code is `const area = kind === 'flat' ? ...` at :314-315, with `if (area === null) { refused.push(k); continue; }` at :316.
The card says "ROOF_PAIRING constant (:291-294)". The object runs :291-295 and the closing `};` is :295.
The card says "The comment at :289-290". The R5 comment starts at :288.
The refuse branch at :310 is correct. So are the pitched_b to flat plant at :340-341 and the R5_TYPES line at :296.

reality-check#3 LOW | backlog/tasks/task-130 - 3.1-Houseplex-with-fewer-than-2-units-catalogue-row-change-behind-its-own-switch-sets....md:268 | The headline-word cite is split between two lines.
:268 says "headline:<label>, evaluate-l3.mjs:189", while :298 and :507 say :188.
In scripts/analysis/bylaw/evaluate-l3.mjs, :188 is `[`${LEX.p.headline_}${winner.label}`]` and :189 is only the labelOf doc comment.
:188 is right. The file sits in scripts/analysis/bylaw/, and the card gives only the bare name.

Confirmed as true (no finding):
- **best_of candidates:** the gfa_max_m2 increment-2 revision in scripts/seeds/bylaw/layer3-catalogue.json:238 reads `best_of(gfa_flat_m2; gfa_pitched_a_m2; gfa_pitched_b_m2; ceiling: ...)`. That is three candidates, matching the key. The row's building_type list covers detached_houseplex and house_with_secondary_suite.
- **refuse_reasons:** the top-level array (layer3-catalogue.json:136) contains fitted_ridge_runs_other_way. P1's "null with a reason in refuse_reasons" check is satisfiable.
- **Where the ridge refusal comes from:** the rows at layer3-catalogue.json:370-372 use `if(gfa_pitched_m2 > gfa_pitched_a_m2; refuse(fitted_ridge_runs_other_way); ...)`. That fires only when pitched_b leads. A pitched_a headline therefore cannot carry the reason, so the real run stays green for pitched_a lots.
- **Fixture facts:** in fitted-pitched.json, only A0553 detached_houseplex (:207-212) and A0553 house_with_secondary_suite (:215-220) carry fitted_ridge_runs_other_way. Both state "ridge b leads (headline:gfa_pitched_b_m2, 237.362)". The reason appears twice in the whole fixture. A0166 carries footprint_max_m2 on all its types.
- **Real run and R5_REFUSED:** the new rule would not fire on any real golden lot. This matches R5_REFUSED, the four A0166/A0553 cases on the two types, as the card says.
- **Catalogue comment:** layer3-catalogue.json:228 contains "The roof pairing for Options 3 and 4 is a test check on this card (RR-0746)". That is the exact "from" text for the edit.
- **Size table:** it sums to 102,400, and the +5 to +15% band gives about 107,500 to 118,000. That matches the stated range of 107,000 to 118,000.
- **FP files and catalogue pin:** FP_FILES is scripts/surfaces/report-checks.mjs:22-28 and does not include the catalogue. The catalogue sha pin is layer3-catalogue.logic.test.ts:46.
- **Fold before GO-2:** the task-143 card line 96 (FINAL ORDER, RR-0786) puts "5 task-130 builds and folds" before "8 GO-2 on dev". It also says task-130 touches none of the four fingerprinted files.
- **Decision-file cites:** RR-0746 is at MORNING-DECISIONS.md:3868, with the ruled text at :3871 and the operator's words at :3869. RR-0786 is at :4122 and RR-0799 at :4200. LOOKAHEAD-20261204.md:25-26 lists the seeds, including layer3-catalogue.json, under "does NOT make it stale".

UNVERIFIED:
- Whether A0166's gfa_max_m2 is actually head-null when computed live. The fixture shows footprint_max_m2 not_evaluated, so it is very likely null; running the engine was not allowed.
- Whether A0553's computed gfa_max_m2 headline flag is exactly headline:gfa_pitched_b_m2 on both types. The fixture comment says so, but I did not recompute it.
- That roof_form values flat_or_shallow_roof and pitched are design_option values, which P1 requires. I did not grep for them.
- That validateCatalogue and the name-space checks accept the new fitted_family.headline_pairing key. The card itself flags this as proven at D.
- That a pairingOf spread (`...pairingOf(CAT())`) will replace the three plants at :340-345 that spread ROOF_PAIRING. The card does not say so explicitly.

STATUS: DONE
