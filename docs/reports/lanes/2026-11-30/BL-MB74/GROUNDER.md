Grounder: Cairn-Ground-MB74-R1
Lane: BL-MB74

Ruled: out-code-review-p1.txt sha256:1efd0e595b28 findings:4

out-code-review-p1#1 REJECTED src/lib/parcels/consumer-lookup.ts:111 "num(row.lot_size_sqm) !== null && !plausibleSize(row.lot_size_sqm)" The rule keys on lot_size_sqm alone by design: project.ts:244 reads only lot_size_sqm, and plan default v keeps a lot with no recorded size as today. When sqm parses and is out of window, line 111 nulls both columns, so sqft cannot go out alone. A null-sqm row with a stray sqft is unchanged behaviour, and sqft is derived from sqm (scripts/seeds/logic_variables.json:8187).
out-code-review-p1#2 REJECTED src/lib/parcels/consumer-lookup.ts:229 "n >= LOT_SIZE_PLAUSIBLE_M2.min && n <= LOT_SIZE_PLAUSIBLE_M2.max" The definition the lens could not see is at consumer-lookup.ts:227-229. plausibleSize takes the raw value but runs num(v) first at :228, so '49.99' parses to 49.99 and is out of window, and '5000.00' parses to 5000 and is in window. LOT_SIZE_PLAUSIBLE_M2 is imported at :27 from project.ts, so there is one window and no second implementation.
out-code-review-p1#3 CONFIRMED .cursor/MCFRONTEND-QUEUE.md:5 "lane BL-MB74, task-74; RR-0607, operator, verbatim" LOW as a DEFER, wording only. The note's "MF-102" is true of this lane's own base (42e543fcf~1), but the board it merged with (6cc4be6d4) read MF-104. The MF-100 note beside it says MF-104 "still does", so a reader sees two priors. Nothing reads the prior value, only the first value on the line.
out-code-review-p1#4 CONFIRMED src/tests/report-checked-producer.logic.test.ts:212 "N-2: an area that rounds below 1 m² is omitted" NIT. The block now also pins the kept in-window format at :214, so the title covers only part of it. Test title only; no behaviour is wrong.
