// SPEC LINK: docs/specs/01-pipeline/122_pipeline_step_optimization.md §6.6.1
// Plan: .cursor/wf2_registry_truth_active_task.md P1-C-src (a)/(b), Fold 14
//
// Logic suite for `scripts/analysis/src-sql-ledger.mjs` (P1-C-src). It locks the
// three-file-in / three-class-out static pass over every SQL-bearing file under
// `src/`: the pure extractor (`extractSql`) over an AST, the classifier
// (`classifyFile`) over the witness resolver, the NOT_POSTGRES two-file carve-out,
// the closed-set check (`closedSetViolations`), and the committed-ledger freshness
// proof (`checkSrcSqlLedger`). The two `live:`/`exit criterion` tests are GREEN
// only once the orchestrator has written `scripts/steps/_schema/src-sql-ledger.json`
// and filled `CLOSED_INTERPOLATED_SET`; they are red on a fresh worktree by design.

import { describe, it, expect, beforeAll, vi } from 'vitest';

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import * as ssl from '../../scripts/analysis/src-sql-ledger.mjs';
import { makeSqlCatalog } from './factories';

const REPO_ROOT = fileURLToPath(new URL('../../', import.meta.url)).replace(/[/\\]$/, '');

// The fixture (rel `src/app/api/x/route.ts`) — one file exercising every rule:
//   L1  literal call            → literal
//   L2  interpolated call       → interpolated
//   L3  const → literal         → literal (resolved through the binding)
//   L4  const → template        → interpolated
//   L5  parameter pass-through  → NOT counted (passthrough)
//   L6  route-label string      → keyword-start but not a query argument and
//                                 unparseable → skipped as non-SQL
//   L7  lowercase literal call  → still a literal (parsed regardless of keyword)
const FIXTURE = [
  'export async function GET() {',
  "  await query('SELECT id FROM permits WHERE id = $1', [a]);", // L1
  '  await pool.query(`SELECT ${col} FROM permits`);', // L2
  "  const Q = 'SELECT name FROM entities';", // L3a
  '  await query(Q);', // L3b
  '  const T = `UPDATE permits SET status = ${s}`;', // L4a
  '  await query(T);', // L4b
  '  function run(text: string) {', // L5a
  '    return pool.query(text);', // L5b
  '  }',
  "  const label = 'DELETE /api/admin/x';", // L6
  "  await query('select 1 from permits');", // L7
  '}',
].join('\n');

const FIXTURE_REL = 'src/app/api/x/route.ts';

// task-456 D4 (Std §5.1): the catalog comes from the typed builder in factories.ts.
const CATALOG = makeSqlCatalog();

describe('src-sql-ledger — extractSql (pure AST extraction)', () => {
  beforeAll(async () => {
    await ssl.initParser();
  });

  it('splits literals / interpolated / skipped / passthrough for the fixture', () => {
    const e = ssl.extractSql(FIXTURE_REL, FIXTURE);

    // 3 literals: the permits call (L1), the entities call via `Q` (L3b), and the
    // lowercase call (L7) — each reached via a query call.
    expect(e.literals).toHaveLength(3);
    for (const lit of e.literals) {
      expect(lit.viaQueryCall).toBe(true);
      expect(typeof lit.line).toBe('number');
      expect(typeof lit.sql).toBe('string');
    }
    expect(e.literals.map((l) => l.line)).toEqual([2, 5, 12]);
    expect(e.literals[0]!.sql).toContain('FROM permits');
    expect(e.literals[1]!.sql).toContain('FROM entities');
    expect(e.literals[2]!.sql.toLowerCase()).toContain('from permits');

    // 2 interpolated: the inline template call (L2) and the `T` binding (L4b).
    expect(e.interpolated).toHaveLength(2);
    expect(e.interpolated.map((i) => i.line)).toEqual([3, 7]);

    // The route label is keyword-start but not a query argument and unparseable.
    expect(e.skipped).toBe(1);

    // The parameter pass-through in `run(text)` is never counted as SQL.
    expect(e.passthrough).toBe(1);
  });
});

describe('src-sql-ledger — classifyFile', () => {
  beforeAll(async () => {
    await ssl.initParser();
  });

  it('classifies the mixed fixture as interpolated with resolved reads and fingerprints', () => {
    const e = ssl.extractSql(FIXTURE_REL, FIXTURE);
    const c = ssl.classifyFile(FIXTURE_REL, e, CATALOG) as { class: string; reads: Record<string, string[]>; fingerprints: string[]; unparsed: number[] };

    expect(c.class).toBe('interpolated');
    expect(c.reads.permits).toContain('id');
    expect(c.reads.entities).toContain('name');
    expect(Array.isArray(c.fingerprints)).toBe(true);
    expect(c.fingerprints.length).toBeGreaterThan(0);
    // sorted + unique + non-empty strings
    expect(c.fingerprints).toEqual([...new Set(c.fingerprints)].sort());
    for (const fp of c.fingerprints) expect(fp.length).toBeGreaterThan(0);
    expect(c.unparsed).toEqual([]);
  });

  it('classifies a literal-only file as static', () => {
    const text = "await query('SELECT id FROM permits');\n";
    const e = ssl.extractSql('src/app/api/y/route.ts', text);
    const c = ssl.classifyFile('src/app/api/y/route.ts', e, CATALOG);
    expect(c.class).toBe('static');
    expect(c.unparsed).toEqual([]);
  });

  it('reports a literal query argument that fails to parse as unparsed, still static', () => {
    const text = "await query('SELEC id FROM');\n";
    const e = ssl.extractSql('src/app/api/z/route.ts', text);
    const c = ssl.classifyFile('src/app/api/z/route.ts', e, CATALOG);
    expect(c.class).toBe('static');
    expect(c.unparsed).toEqual([1]);
  });
});

describe('src-sql-ledger — NOT_POSTGRES carve-out', () => {
  it('is a frozen two-key object with non-empty reasons, sorted', () => {
    expect(Object.isFrozen(ssl.NOT_POSTGRES)).toBe(true);
    expect(Object.keys(ssl.NOT_POSTGRES).sort()).toEqual([
      'src/lib/admin/posthog-client.ts',
      'src/lib/db/generated/schema.ts',
    ]);
    for (const reason of Object.values(ssl.NOT_POSTGRES)) {
      expect(typeof reason).toBe('string');
      expect(reason.length).toBeGreaterThan(0);
    }
  });

  it('classifyFile on a NOT_POSTGRES rel returns only { class, reason }', () => {
    const rel = 'src/lib/admin/posthog-client.ts';
    const c = ssl.classifyFile(rel, { literals: [], interpolated: [], skipped: 0, passthrough: 0 }, {});
    expect(c).toEqual({ class: 'not_postgres', reason: ssl.NOT_POSTGRES[rel] });
  });
});

describe('src-sql-ledger — closedSetViolations', () => {
  const ledger = {
    files: {
      'a.ts': { class: 'interpolated', unparsed: [] },
      'b.ts': { class: 'static', unparsed: [7] },
      'c.ts': { class: 'static', unparsed: [] },
    },
  };

  it('flags grew / stale / unparsed, sorted', () => {
    const v = ssl.closedSetViolations(ledger, ['c.ts']);
    expect(v).toEqual(['grew:a.ts', 'stale:c.ts', 'unparsed:b.ts:7']);
  });

  it('is silent when the set is exactly the interpolated set and no file is unparsed', () => {
    const clean = {
      files: {
        'a.ts': { class: 'interpolated', unparsed: [] },
        'b.ts': { class: 'static', unparsed: [] },
        'c.ts': { class: 'static', unparsed: [] },
      },
    };
    expect(ssl.closedSetViolations(clean, ['a.ts'])).toEqual([]);
  });
});

// WF3 2026-10-04 (sync-permit-trades): the ledger recorded `src/lib/sync/process.ts`
// writing permit_trades.trade_slug/trade_name and `lead-detail-query.ts` reading
// coa_applications.updated_at — columns that do not exist — and nothing compared
// them to the catalog the ledger is built against. catalogMembership closes that.
describe('src-sql-ledger — catalogMembership (every ledger column exists in the catalog)', () => {
  const catalog = { permits: ['id', 'status'], permit_trades: ['permit_num', 'trade_id'] };

  it('flags a read or written column the catalogued table does not have, sorted', () => {
    const ledger = {
      files: {
        'src/b.ts': { class: 'static', writes: { permit_trades: ['permit_num', 'trade_slug'] } },
        'src/a.ts': { class: 'static', reads: { permits: ['id', 'nope'] } },
      },
    };
    expect(ssl.catalogMembership(ledger, catalog)).toEqual({
      missing: [
        'missing-column:src/a.ts:reads:permits.nope',
        'missing-column:src/b.ts:writes:permit_trades.trade_slug',
      ],
      uncatalogued: [],
    });
  });

  it('skips and lists a table the catalog does not carry (a matview), never flagging its columns', () => {
    const ledger = {
      files: {
        'src/a.ts': { class: 'static', reads: { mv_x: ['anything'], permits: ['status'] } },
        'src/c.ts': { class: 'static', reads: { mv_x: ['other'] } },
      },
    };
    expect(ssl.catalogMembership(ledger, catalog)).toEqual({ missing: [], uncatalogued: ['mv_x'] });
  });

  it('ignores not_postgres entries (no reads/writes) and tolerates an empty ledger', () => {
    expect(ssl.catalogMembership({ files: { 'src/n.ts': { class: 'not_postgres', reason: 'x' } } }, catalog)).toEqual({
      missing: [],
      uncatalogued: [],
    });
    expect(ssl.catalogMembership({ files: {} }, catalog)).toEqual({ missing: [], uncatalogued: [] });
  });
});

describe('src-sql-ledger — parse errors vs resolution notes', () => {
  it('a resolution note on SQL that parsed is NOT unparsed: the statement counts and resolve_errors records it', () => {
    // Only a PARSE failure is `FAIL:INPUT:parse:`; everything else is a note on
    // SQL that parsed (its reads/writes are still populated), so it must not be
    // treated as unparsed.
    expect(ssl.isParseError('FAIL:INPUT:parse:syntax error')).toBe(true);
    expect(ssl.isParseError('FAIL:RESOLVE:ambiguous:x')).toBe(false);
    expect(ssl.isParseError(null)).toBe(false);
  });

  it('the extraction skips are carried into the file entry', () => {
    const c = ssl.classifyFile(
      'src/x.ts',
      { literals: [], interpolated: [], skipped: 2, passthrough: 0 },
      {},
    );
    expect(c.skipped).toBe(2);
  });
});

describe('src-sql-ledger — CLOSED_INTERPOLATED_SET (measured)', () => {
  it('CLOSED_INTERPOLATED_SET is the measured 29-file set plus the LOAD.1 compute entry (30), frozen and sorted (growth lock)', () => {
    const set = ssl.CLOSED_INTERPOLATED_SET;
    expect(Object.isFrozen(set)).toBe(true);
    expect(set).toHaveLength(30); // LOAD.1 (task-266): 29 measured 2026-10-03 + src/lib/parcels/report-compute.ts
    expect(set).toEqual([...set].sort());
    expect(set).toContain('src/app/api/permits/route.ts');
    expect(set).toContain('src/lib/admin/step-output-query.ts');
    expect(set).toContain('src/lib/parcels/report-compute.ts');
  });
});

describe('runtime confirmation comparator (P1-C-src (c), PARTIAL until a live test:db run)', () => {
  beforeAll(async () => {
    await ssl.initParser();
  });

  it('judges each recorded statement once per caller against the static pass (or the closed interpolated set)', () => {
    const FP_A = ssl.fingerprintOf('SELECT id FROM permits WHERE id = $1');
    const ledger = {
      files: {
        'src/a.ts': { class: 'static', fingerprints: [FP_A] },
        'src/b.ts': { class: 'interpolated', fingerprints: [] },
      },
    };

    const r = ssl.confirmRecorded(ledger, [
      { text: 'SELECT id FROM permits WHERE id = $1', callers: ['src/a.ts'] },
      { text: 'SELECT name FROM entities', callers: ['src/a.ts'] },
      { text: 'SELECT 1', callers: ['src/b.ts'] },
      { text: 'SELECT 2', callers: ['src/zzz.ts'] },
      { text: 'SELECT 3' },
    ]);

    expect(r).toEqual({
      confirmed: 1,
      dynamic: 1,
      untagged: 1,
      rows: [
        'unclassified:src/zzz.ts',
        `unconfirmed:src/a.ts:${ssl.fingerprintOf('SELECT name FROM entities')}`,
      ],
    });
  });

  it('confirms a recorded statement the static pass parsed (GREEN control)', () => {
    const FP_A = ssl.fingerprintOf('SELECT id FROM permits WHERE id = $1');
    const ledger = {
      files: {
        'src/a.ts': { class: 'static', fingerprints: [FP_A] },
        'src/b.ts': { class: 'interpolated', fingerprints: [] },
      },
    };

    const r = ssl.confirmRecorded(ledger, [
      { text: 'SELECT id FROM permits WHERE id = $1', callers: ['src/a.ts'] },
    ]);

    expect(r).toEqual({ confirmed: 1, dynamic: 0, untagged: 0, rows: [] });
  });

  it('readRecordedStatements reads one NDJSON trace file per process: statement lines only', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'src-sql-ledger-trace-'));
    try {
      fs.writeFileSync(
        path.join(dir, '123.ndjson'),
        [
          JSON.stringify({ type: 'header', pid: 123, distinct: 2, calls: 2 }),
          JSON.stringify({ type: 'statement', i: 0, text: 'SELECT id FROM permits', count: 1, rowCount: 1, clients: [1], callers: ['src/a.ts'] }),
          JSON.stringify({ type: 'statement', i: 1, text: 'SELECT name FROM entities', count: 1, rowCount: 1, clients: [1] }),
          JSON.stringify({ type: 'client', id: 1, seq: [[0, 1]] }),
        ].join('\n') + '\n',
      );
      expect(ssl.readRecordedStatements(dir)).toEqual([
        { text: 'SELECT id FROM permits', callers: ['src/a.ts'] },
        { text: 'SELECT name FROM entities' },
      ]);
      expect(ssl.readRecordedStatements(path.join(dir, 'missing'))).toEqual([]);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  // task-456 D2 (mcfixreborn-g2 GROUNDER-B.md:67): --confirm with no recorded statements is a failure that names the folder, never a silent exit 0.
  it('--confirm on a missing folder exits 1 and names it', async () => {
    const dir = path.join(os.tmpdir(), `src-sql-ledger-missing-${process.pid}-${Date.now()}`);
    const err = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);
    const out = vi.spyOn(process.stdout, 'write').mockImplementation(() => true);
    try {
      expect(await ssl.main(['--confirm', dir])).toBe(1);
      expect(err.mock.calls.map((c) => String(c[0])).join('')).toContain(`no recorded statements in ${dir}`);
    } finally {
      err.mockRestore();
      out.mockRestore();
    }
  });

  it('--confirm on an empty folder exits 1', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'src-sql-ledger-empty-'));
    const err = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);
    const out = vi.spyOn(process.stdout, 'write').mockImplementation(() => true);
    try {
      expect(await ssl.main(['--confirm', dir])).toBe(1);
      expect(err.mock.calls.map((c) => String(c[0])).join('')).toContain(`no recorded statements in ${dir}`);
    } finally {
      err.mockRestore();
      out.mockRestore();
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe('src-sql-ledger — committed ledger (live)', () => {
  beforeAll(async () => {
    await ssl.initParser();
  });

  it('live: the committed ledger is fresh and its closed interpolated set holds', async () => {
    const r = await ssl.checkSrcSqlLedger(REPO_ROOT);
    expect(r.violations).toEqual([]);
    expect(r.fresh).toBe(true);
  });

  it('live: every column the ledger reads/writes on a catalogued table exists in the catalog; only the matview is skipped', async () => {
    const r = await ssl.checkSrcSqlLedger(REPO_ROOT);
    expect(r.membership.missing).toEqual([]);
    // MF-37 (2026-11-10): media_assets (migration 300) is in the recaptured witness catalog (the operator applied 300/301; the catalog is a
    // DB snapshot, never hand-edited), so the matview is again the only uncatalogued name.
    // MF-40 (2026-11-10): advertisers, offers and placements (migration 302) are in the recaptured witness catalog (the operator's DB job applied
    // 302; the catalog is a DB snapshot, never hand-edited), so the matview is again the only uncatalogued name (the MF-37 precedent).
    // MF-45 (2026-11-11): usage_events (migration 303) is in the recaptured witness catalog (the orchestrator DB job MF45-303 applied 303; the
    // catalog is a DB snapshot, never hand-edited), so the matview is again the only uncatalogued name (the MF-37 / MF-40 precedent).
    // MF-19 (2026-11-11): parcel_user_inputs (migration 305, written, not applied) is uncatalogued until the operator applies 305 and recaptures
    // docs/reports/witness/_catalog.json; then this list returns to the matview alone (the MF-37 / MF-40 / MF-45 precedent, a follow-up of the DB job).
    // MB-93 (2026-11-11, operator "D-1 b and D-2 to D-8 a"): src/lib/admin/report-preview-live/stored-page.ts reads parcel_maxbld_scenarios, which
    // does not exist until MB-35 applies migration 287; the producer guards the read with to_regclass. It leaves this list when MB-35's catalog
    // recapture lands (the MF-37 / MF-40 / MF-45 precedent: the catalog is a DB snapshot, never hand-edited).
    // MB-35 (2026-11-12): the capture commit lands the witness catalog recaptured on the dev DB (MB35-RECAP, migrations 305 and 309 applied), so
    // parcel_user_inputs and parcel_maxbld_scenarios are catalogued and the matview is again the only uncatalogued name (the precedent above).
    // SEMI-B (2026-11-13, operator "semi all y"): src/lib/parcels/lot-form.ts reads the view parcel_lot_form (migration 320, written, not applied), so it is
    // uncatalogued until the orchestrator DB job SEMI-320 applies 320 and the witness catalog is recaptured; then this list returns to the matview alone.
    // INC5-NIGHT recapture (2026-11-15): the witness catalog now lists parcel_lot_form (migration 320 applied, catalog recaptured), so this list is the matview alone again.
    // MF-83 group 3 (2026-11-15, operator "Accepted"): src/lib/parcels/lot-view.ts reads the table parcel_lot_view (the pipeline task MB-109's job, not yet written), so it is
    // uncatalogued until that job applies its migration and the witness catalog is recaptured, the same precedent as parcel_lot_form above.
    // task-269 / MF-51 (2026-11-28; pre-approved decision D-92): user_tracked_lots (migration 335, applied on dev by job MF51-335) is uncatalogued until the witness catalog
    // is recaptured; then it leaves this list (the precedent above).
    // task-265 / ST.P1 (2026-11-29; pre-approved decision D-92): parcel_report_records (migration 337, written, not applied; the DB job and the operator's typed
    // GO apply it) is uncatalogued until the witness catalog is recaptured; then it leaves this list (the precedent above). Inserted in sorted place.
    // task-97 / MB-42 (2026-12-09; pre-approved decision D-92): parcel_owner_inputs (migration 342, written, not applied; J6 (task-100) and the operator's
    // typed GO (task-163) apply it) is read by RECORD_INPUT_SQL and uncatalogued until the witness catalog is recaptured; then it leaves this list. Inserted in sorted place.
    expect(r.membership.uncatalogued).toEqual(['mv_monthly_permit_stats', 'parcel_lot_view', 'parcel_owner_inputs', 'parcel_report_records', 'user_tracked_lots']);
  });

  it('exit criterion: every SQL-bearing src/ file is classified', async () => {
    const built = await ssl.buildSrcSqlLedger(REPO_ROOT);
    for (const [, e] of Object.entries(built.files)) {
      expect(['static', 'interpolated', 'not_postgres']).toContain(e.class);
    }
    expect(Object.keys(built.files).length).toBeGreaterThanOrEqual(70);
  });
});
