# Seat: regression: task-94 plan (PLAN-94-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.

I found no CRITICAL or HIGH finding. None of the three edits removes or rewrites prior text. All three append after it, which is the M-246 form. The findings below are 1 MED, 3 LOW and 1 NIT.

### regression#1 MED: N1 would be the first Record line under any NOT-DOING row, and it names a next step on a row whose status line says "next: none"
Evidence:
- .cursor/MCBYLAWS-QUEUE.md:1387 reads `Status: DROPPED · since 2026-10-30 · expires none · next: none · ruling: "The CoA u-fit: LC-60."`.
- The other four Not-doing rows (:1381, :1383, :1385, :1389, :1391) are each a single Status line with no Record line. I found no precedent for a Record under any of them.
- The only edit ever made to a Not-doing row went into the status line itself. On :1383 the parenthesis was extended with "semi detection only since operator 2026-11-13".
- Existing Records sit under real rows only, at :1225-1227 and :1298.
- Spec 137 (docs/specs/00-architecture/137_mcqueue.md) says:
  - :59 rule 1: "ONE status line, REPLACED ... never appended. The row prose stays as it was".
  - :125 rule 10: "A ruling enters a row as a verbatim dated note".
  - :84: DROPPED means "Closed by an operator ruling".
  - Nothing says DROPPED rows are frozen, and nothing bars a Record line under one.
- LC-60 (131:90) says "CoA `u` is unfitted at the first release ... The CoA tier stays in the first release (O-18)".

Why it matters:
- A Record line is allowed by form, so it is not a rule breach.
- N1 says "the CoA catalogue rows come after MB-35/MB-38, with the u fit (M-70) as their entry condition" and "un-dropped only by a dated amendment ... if Q-COA rules the fit".
- A reader could take that as a live path to re-opening a dropped item, and the Status line's `next: none` now disagrees with it.
- Q-COA is open, so the note rests on an unruled premise.

Smallest plan change:
- Add a first sentence to N1 saying the note changes no status and re-opens nothing.
- Say the Q-MF7 ordering applies only if and when a later ruling un-drops the row.
- Keep the Status line untouched, as planned.
- Optionally, in the task file, name the :1383 status-line extension as the nearest precedent and say why N1 uses a Record instead.

### regression#2 LOW: the red/green lock only proves word presence in lines, and the Q lock does not guard the Status line against a later edit
Evidence:
- The plan's case (a) checks that the next line "still contains" `Status: DROPPED · since 2026-10-30`.
- It does not check that exactly one `Status:` line sits between the Row line and the Record.

Why it matters: Spec 137 rule 1 is the one-status-line rule. A later "amendment" that appended a second Status line would pass the test.

Smallest plan change: add a case (b2) that counts lines starting with `  Status:` between the Row line and the next `- Row ` line, and expects 1.

### regression#3 LOW: N2 in the table cell is safe, but the plan's "no pipe" check is the only guard
Evidence:
- 78:1241 is `| rear-suite add-on | none | no CoA figure: ... (RULED, LC-49) |`.
- Its readers are:
  - The generator, which reads only the generated blocks :1105-1217 and :1463-1493. :1241 sits outside them.
  - scripts/lib/maxbld-coa-tier.js:24, which has the comment "RA / RI / RB and the rear-suite add-on have none". That is a comment, not a parser of the table.
- grep found no script or test that reads that row or :1234.
- N2 uses italics, backticks, colons and quotes, with no pipes and no line breaks. It is safe as drafted.

Why it matters: the planned test case (b) checks "before its last ` |`", but nothing asserts the row still has exactly 3 cells.

Smallest plan change: add an assertion in the S78 case that `line.split(' | ').length` is unchanged. Alternatively assert that N2 contains no `|`.

### regression#4 LOW: N3 on :1234 feeds no reader, but it sits in prose that a later generator could take over
Evidence:
- :1234 is `**The CoA fields** (registry rows ... `coa_gfa_sqm` ...):`.
- It ends with a colon and introduces the table at :1236 onward.
- :1236 is the table header and :1237-1243 are its rows.
- Appending N3 after the colon puts a long italic sentence between the lead-in and the table, with a blank line between them.
- The dated-note form is acceptable. I found nothing that parses this paragraph.

Why it matters: the paragraph's colon now ends a note, not a lead-in to the table. Readability is a little worse. No gate or reader breaks.

Smallest plan change: put N3 as its own line after the table's last row (:1243), or as a line directly after :1234, not appended on the same line. This is optional.

### regression#5 NIT: dependency edge on task-93 is passed by ruling but left in front matter
Evidence:
- The task file lists `dependencies: - TASK-93`, and task-93 is LATER.
- Spec 137 :21 says `dependencies` is "what it waits on".
- The plan's commit 0 moves status WAITS to RUNNING with a dated note, but does not edit `dependencies`.
- I found no rule in 137 that gates a WAITS card from RUNNING beyond the ruling.
- RR-0607's "yes to task 94 and 74" is the go-ahead.

Why it matters: a future status derivation or backlog-next run will still show task-94 as waiting on TASK-93 while it reads RUNNING or BUILT. That is a noisy mismatch, not a regression.

Smallest plan change: the commit 0 dated note already says the edge is passed. Add a sentence that `dependencies` is kept as prior text, or tick it off by name.

## Checked, no finding
- (4) The test file: existing blocks use shared constants (MARK, METER_WORDS, rt, noteIn, ROOT). A new describe block with its own local constants, as the task-444 block at :139 does, changes none of them.
- (6) No earlier ruling I found requires anything else in the same commit. The one thing 137 :84 requires is the status line moving with the work, and the plan does that.
- LC-49 and Q-4 are not weakened. N2 restates the Q-4 amendment already at 131:78.

## UNVERIFIED
- I did not run the queue-check script. A grep of scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs for DROPPED, Record, Row and NOT-DOING returned no hits, so I could not confirm how it treats Record lines under Not-doing rows.
- I did not check which line the `Record` regex of any hook accepts after :1387.
- I did not verify the commit-0 gate behaviour for a status move from WAITS to RUNNING.
- I did not read ~/Buildo-scratch files, so I did not confirm the quotes the plan attributes to them.
