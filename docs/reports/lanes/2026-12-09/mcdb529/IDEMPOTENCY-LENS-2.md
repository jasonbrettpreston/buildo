Addendum to IDEMPOTENCY-LENS · MB94-343 · re-read after rebuild, digest 4320e8c1d8f2 · read-only, nothing run

1. Listings. The previous listing is at ~/Buildo-scratch/dbjobs/MB94-343/BLOCKS-bdeaf56e7594.sha256.prev (job root, not blocks/). A diff against blocks/BLOCKS.sha256 shows only lines 14 and 15 changed: costleg.zsh (9edba6c3... to 7cb8cf9a...) and costback.sql.txt (e2b93b05... to c581d59f...). The other 13 lines are identical. I did not recompute any digest.

2. F1 and F4.
- F1 is closed. costleg.zsh:88 now dies with `report`, and the message names costleg back, not r-release. A STOP naming report makes r-release and r-restore refuse (common.zsh:33), so the F1 path (pre run twice, then r-release) is shut.
- F4 is closed. costleg.zsh:130 is `[ ! -e $RIDF ] || (( $(wc -l < $RIDF) < 2 )) || die report`.
- Run A must record exactly one id to pass (:76), so RIDF has 1 line after pre and 2 after run B. A second post is therefore refused.
- The `[ ! -e $RIDF ] ||` prefix opens no path. With no RIDF, the next line (:131) still requires ENVF and CPY, or dies r-restore. A post with no RIDF can only follow a c2 that ran without pre, and it stops there.
- An RIDF holding 0 or 1 lines allows post. That is the intended case, or run B died unrecorded. That second case needs a kill, which leaves no STOP but leaves the `running` claim dir, so the next run refuses. It falls under F5's RUN.md line.

3. F3. costback.sql.txt:7 is now `n <> NRUNS AND n <> 0`. It is closed.
- With n=0 the second guard (:10-14) passes trivially. The UPDATE is IS DISTINCT guarded and the DELETE matches nothing, so a re-run is a no-op. The md5 and count checks at costleg.zsh:155-158 still run after the SQL.
- Run A wrote no row but rewrote columns: RIDS is empty, so NRUNS=0 and n=0. This passed the original guard too. The UPDATE restores the columns, and the md5 check at :156 verifies it.
- A row exists that the leg did not record (a killed run): NRUNS=0 and n=1, so it raises. Or NRUNS=1 with n=1: the second guard raises, because the id is not in RIDS. Both are the stop we want.
- No wrong state gets through. The one residue is n=1 with NRUNS=2 (one leg row already gone). That still raises, but only a hand edit could produce it, because the SQL is atomic.

4. RUN.md.
- F2 is at RUN.md:38. It is a rule only, with no enforcement, as the grounder ruled. It says: no r-release or r-restore by hand while teststack/run/costleg-pre.env exists and teststack/costleg-back.txt does not read backout=PASS.
- F5 is at RUN.md:39. It points to the "pipeline_runs max id before" line in job.log and tells the operator to send the unrecorded rows to the orchestrator.

5. New finding.
| id | sev | where | what happens | smallest fix |
|---|---|---|---|---|
| N1 | LOW | RUN.md:38; rehearse.zsh:35 | The F2 rule trusts teststack/costleg-back.txt. rehearse.zsh:35 removes only REHEARSAL.fail, REHEARSAL.pass and timings, not costleg-back.txt. A backout=PASS left by an earlier attempt can make the check read PASS before this attempt's back has run. rehearse.zsh is not in BLOCKS.sha256; its mtime is 10:45, and I re-read only line 35. | Add `rm -f $NS/costleg-back.txt` to rehearse.zsh:35, or have the RUN.md line also require run/costleg-pre.env to be older than costleg-back.txt. |

Closed or not closed:
- F1: closed.
- F3: closed.
- F4: closed.
- F2: not code-closed, by the grounder's ruling (documented at RUN.md:38). It is open as a doc-only control, and N1 is its weak point.
- F5: not code-closed, by the grounder's ruling (documented at RUN.md:39). It is open as a doc-only control.
- F6 to F12: no action, per the ruling. F7 and F10 are unchanged.

STATUS: 0 CRITICAL, 0 HIGH open
