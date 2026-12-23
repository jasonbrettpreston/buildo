// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.1 (the binding rule), 11a.7 (golden = fixture + rendered tree), 11a.10 (ad slots), 5.3 (the server projects),
//            docs/specs/02-web-admin/128_surface_standard_policy.md Rule 16 (no maths), Rule 17 (honest display),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05, FE-24;
//            ~/Buildo-scratch/mcfrontend/CARD-Q-FE.answered.md Q-G4 a (declared pending entries: content text only, no value).
//
// MF-57 · McFrontend queue. The v21 report page (approved mock v21, open-questions.md "mock v21: APPROVED") in the shared REPORT renderer:
// buildPage (the capture), assertPage (the throw), pageViewOf (the projection). Every datum is injected, so planted tables prove each rule.
// Assertions look for a problem line starting `RR-<KIND> <subject>`. No DB, no network.
// task-484 Option 8 name (dated 2026-12-01; RR-0674, RR-0676): run with the "Houseplex (6 Units)" title and Tracked Lots name and the goldens it moved; no pin moves.
import { describe, expect, it, vi } from 'vitest';
import fc from 'fast-check';
import fs from 'node:fs';
import path from 'node:path';
import { ReportRenderError, assertPage, buildPage, buildTree, pageViewOf } from '../../lib/surfaces/report/core';
import { reportCtx } from '../../lib/surfaces/report/data';
import { applyIllustrative, capturePages, LANDING_SAMPLE, PAGE_GOLDEN_DIR } from '../../../scripts/surfaces/report-page-capture'; // task-138 (dated 2026-12-20): + applyIllustrative (T5 capture twin)
import { TARGETS } from '../../../scripts/surfaces/report-checks.mjs';
import { bylawRowsOf, pageBindings, projectStoredPage, type BylawResultRow, type StoredRow } from '../../lib/report-projection/project';
import bylawContract from '../../../scripts/surfaces/_schema/bylaw-results-contract.json';
import { CURRENT_SEED_SHAS } from '../../lib/report-projection/seed-shas';
import { categoryCounts, type CountsPage } from '../../lib/report-projection/counts'; // task-564 C3 (T10)
import { makeLotStamp, makeStoredScenarioRow } from '../factories';
import { pickFooterText } from '../../components/surfaces/web/footerNode';
import { SEARCH_CONTENT } from '../../lib/surfaces/maxbld-web';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON under test
const ROOT = process.cwd();
const GOLD = path.join(ROOT, PAGE_GOLDEN_DIR);
const golden = (t: string): Json => JSON.parse(fs.readFileSync(path.join(GOLD, `v21.${t}.json`), 'utf8'));
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));
const problemsOf = (fn: () => unknown): string[] => {
  try { fn(); } catch (e) { if (e instanceof ReportRenderError) return e.problems; throw e; }
  return [];
};
const has = (ps: string[], prefix: string): boolean => ps.some((p) => p.startsWith(prefix));
const table = (): Json => reportCtx.page as Json;
const parts = (t: Json): Json[] => (t.sections as Json[]).flatMap((s) => s.parts as Json[]);
const response = (): Json => golden('web').response_fixture;
// task-132 (MF-119 C1b, dated 2026-12-18): a hand-built response sends the plain title flag of each roof option, since Option 3 (and Option 4 at C2) builds
// exactly one of its three title parts, by flag; a response with no title flag builds no title and the summary ref throws. Prior form: flags {}.
const TITLE_PLAIN: Record<string, boolean> = { title_plain_o3: true, title_plain_o4: true };
/** The sorted set of element ids a table places: its parts, its sections, its frames and its owed entries (P1). */
const placedIds = (t: Json): string[] => {
  const placed = new Set<string>([...parts(t).map((p) => p.brief), ...(t.sections as Json[]).filter((s) => s.brief).map((s) => s.brief)]);
  for (const x of [...t.frames, ...t.owed] as Json[]) placed.add(x.brief);
  return [...placed].sort();
};
// The element ids of fields/REPORT-LAYOUT-BRIEF-v4.md (A0..H0), copied as a closed list: the brief is outside the repo. (task-519 review round 1 fold, grounder
// Sonnet-Rule-OG519 p5#6, dated 2026-12-08: the count is dropped; it read 63 and the list moves with every card, B16 retired by task-519.)
const BRIEF_IDS = ['A0', 'A1', 'A2', 'A3', 'A4', 'B0', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'B9.1', 'B9.2', 'B9.3', 'B9.4', 'B9.5', 'B9.6', 'B9.7', 'B9.8', 'B9.9', 'B9.10',
  'B9.11', 'B9.12', 'B9.13', 'B9.14', 'B9.15', 'B9.16', 'B9.17', 'B9.18', 'B9.19', 'B10', 'B10.1', 'B10.2', 'B10.3', 'B10.4', 'B10.5', 'B10.6', 'B11', 'B12', 'B13',
  'B14', 'B15', 'B17', 'B18', 'C1', 'C2', 'D1', 'D2', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'G1', 'G2', 'G3', 'G4', 'H0',
  // task-484 (MF-106), dated 2026-12-01: E1 (Coming soon) is retired (RR-0604 item 4, RR-0605 item 7, RR-0634: all eight options are drawn); the address
  // (A2) and Frontage × depth (F3) are drawn from more than one part: A2.1 the space, A2.2 the street, A2.3 the city; F3.1 frontage, F3.2 the "×", F3.3 depth.
  'A2.1', 'A2.2', 'A2.3', 'F3.1', 'F3.2', 'F3.3',
  // task-519 (MF-122 C1), dated 2026-12-08: B16 (the o2 pointer "Same projects as Option 1") is retired: draft v3 draws Option 2's own strip (RR-0794
  // "obviously the current one", RR-0867 item 3 "scope - yes"), which supersedes the one-card reading of the brief; prior list: B14, B15, B16, B17 above.
  // task-489 (MF-106; RR-0738 Q-B), dated 2026-12-04: task-128's About this lot rows, beyond the v4 brief: F9 through lot, F10 irregular, F11 sixplex area,
  // F12 holding zone, F13 exception number, F14 zoning ambiguous, F15 abuts a major street, F16 neighbourhood (Not yet available, RR-0742 item 2).
  'F9', 'F10', 'F11', 'F12', 'F13', 'F14', 'F15', 'F16',
  // task-345 (MF-120; RR-0866, RR-0868), dated 2026-12-07: the elements the approved report (draft v3, RR-0794) draws that the page table lacks,
  // each placed as an owed entry with its section and task. Nothing is removed from this list (RR-0868: no row is retired).
  // task-138 (MF-141 C2, dated 2026-12-20; route ruling Sonnet-Route-138-C2): RR-0868 point 1 is about task-345's own step (draft v3 rows kept and marked not a gap; 'nothing retired by task-345; task-518 retires what he later rules'); it does not bar a card that builds the element from leaving the list, as E1 (task-484) and B16 (task-519) did. REN, REN-UB and RIMG leave under acceptance 9: the six renovation sections place them and P1 would otherwise fail; their remaining pieces are owed rows 9.9 and 9.10.
  'GAL', 'BP', 'VIEW-S', 'R+15', 'R+15.C', 'B9.21', 'B9.14.1', 'B9.22', 'RR.2', 'OS.1', 'F2.1',
  // task-138 (MF-141 C2, dated 2026-12-20; PLAN-138-v2 section 3.1; acceptance 9; RR-1225): REN, REN-UB and RIMG are retired: the six renovation option sections place the renovation
  // scenarios (REN), the underpinning option o12 (REN-UB) and the gallery places (RIMG), and their owed entries are removed; prior list: ... 'R+22', 'REN',
  // 'REN-UB', 'RIMG', 'R+24', 'R+31'.
  'ROOF', 'SUITE', 'GS-HS', 'GS-SS', 'GS-SC', 'R+22', 'R+24', 'R+31',
  // task-554 (MF-142 C2, dated 2026-12-20; PLAN-554-v4 section 3.3 and pin 1; RR-1224, RR-1225): + B9.17.1, the "(estimated)" sub part under the Addition row
  // of the Addition Back size sheet (the B9.14.1 form); prior list: ... 'R+22', 'R+24', 'R+31'.
  'B9.17.1'];
// The brief's screen order: A page top, Option 1, the lot-size box, Option 2, ad, Option 3, (ad D2 owed), Coming soon, About this lot, legal, footer; H is the sheet.
// MF-19 (D-5): the after-entry line (C2) follows the lot-size box in the table; the page flags decide which of the two is built.
// task-484 (MF-106): Options 4 to 8 follow Option 3 in the frozen round 4 mock order (RR-0634); the Coming soon list is retired.
// task-132 (MF-119 C3, dated 2026-12-19; plan section 9 point A; RR-1018): the legal line moves before About this lot; prior order: lot_facts, legal, footer.
// task-138 (MF-141 C2, dated 2026-12-20; PLAN-138-v2 section 2): o7 and the five renovation sections o9 to o13 then the renovation ad section before o8; prior order: ... 'option' x6 after the ad, then 'legal'.
// task-556 (MF-144 C2, dated 2026-12-21; PLAN-556-v5 section 3.1; RR-1228): the house_details section (shown when house_details_open) sits before o7, the
// first renovation option; prior order: ... 'option' x4 after the ad, then 'option' x6 (o7, o9 to o13).
// task-560 (MF-148 C4, dated 2026-12-22; RR-1287, RR-1270 item 4): every option section is followed by its own ad section (ad_oN, option oN, bound to ad_position_1), 25 kinds become 37; prior pin: ['title',
// 'address', 'summary', 'option', 'lot_size', 'lot_size_entered', 'option', 'ad', 'option', 'option', 'option', 'option', 'house_details', 'option' x6, 'ad', 'option', 'legal', 'lot_facts', 'footer', 'sheet'].
const SCREEN_ORDER = ['title', 'address', 'summary', 'option', 'lot_size', 'lot_size_entered', 'ad', 'option', 'ad', 'option', 'ad', 'option', 'ad', 'option', 'ad', 'option', 'ad', 'house_details', 'option', 'ad', 'option', 'ad', 'option', 'ad', 'option', 'ad', 'option', 'ad', 'option', 'ad', 'ad', 'option', 'ad', 'legal', 'lot_facts', 'footer', 'sheet'];

describe('P1 the page table covers the brief and binds only what exists', () => {
  it('every brief v4 element id is placed, a frame, or listed owed; nothing else', () => {
    expect(placedIds(table())).toEqual([...BRIEF_IDS].sort());
  });
  // task-345 (MF-120): P1 checks the set of ids only, both ways; each plant is a mutated copy of the committed table.
  // task-518 (MF-121 commit 1b, dated 2026-12-07; plan C1b, integration#5): F2.1 is now a content part, not an owed entry, so the plant drops the owed
  // entries holding R+15.C (Options 1 to 4), which stay owed after task-522 (NO TASK, RR-0868 OP-2); prior plant: the only owed entry holding F2.1.
  // task-535 (MF-132), dated 2026-12-09: RR-1001 item 3 now holds the R+15.C rows (it removes the size-sheet Confidence row); they stay owed NO TASK until
  // the mock drops the row, so this plant holds; prior reason: RR-0868 OP-2 (no confidence stored).
  it('task-345: dropping the owed entries holding R+15.C, or adding an id not in the list, breaks P1', () => {
    const drop = clone(table());
    expect((drop.owed as Json[]).filter((o) => o.brief === 'R+15.C').map((o) => o.section)).toEqual(['o1', 'o2', 'o3', 'o4']);
    drop.owed = (drop.owed as Json[]).filter((o) => o.brief !== 'R+15.C');
    expect(placedIds(drop)).not.toEqual([...BRIEF_IDS].sort());
    const add = clone(table());
    (add.owed as Json[]).push({ brief: 'ZZ.9', section: 'o1', task: 'NO TASK', why: 'Planted: an id outside the list' });
    expect(placedIds(add)).not.toEqual([...BRIEF_IDS].sort());
    // task-554 (MF-142 C2, dated 2026-12-20; pin 1 twin): a part with the brief B9.17.2 (not in the list) on o7 breaks P1
    const sub = clone(table());
    ((sub.sections as Json[]).find((s) => s.id === 'o7')!.parts as Json[]).push({ role: 'size.row.sub', brief: 'B9.17.2', content: 'row.estimated', when: 'est_o7' });
    expect(placedIds(sub)).not.toEqual([...BRIEF_IDS].sort());
  });
  it('every value part binds a field declared in report-v2.decl.json (no invented field)', () => {
    const declared = new Set((reportCtx.decl.sections as Json[]).flatMap((s) => (s.fields as Json[]).map((f) => f.name)));
    const vs = parts(table()).filter((p) => p.field !== undefined);
    expect(vs.length).toBeGreaterThan(0);
    for (const p of vs) expect(declared.has(p.field), p.field).toBe(true);
  });
  it('FE-05: no value part binds a display rule flagged FE-05 in brief v4 (those stay pending until the server sends the text)', () => {
    const flagged = new Set(table().fe05_flagged_rules as string[]);
    expect(flagged.size).toBe(15); // display-rules-v4.json v4.1 (brief v4 review fold): 12 plus notes_h, coa_answer, coa_neighbours
    for (const p of parts(table()).filter((q) => q.field !== undefined)) {
      expect(typeof p.rule, JSON.stringify(p)).toBe('string');
      expect(flagged.has(p.rule), p.rule).toBe(false);
    }
  });
  it('every part has exactly one binding, and every pending part says why', () => {
    for (const p of parts(table())) {
      expect(['field', 'content', 'pending', 'ref'].filter((k) => p[k] !== undefined).length, JSON.stringify(p)).toBe(1);
      if (p.pending !== undefined) expect(String(p.why ?? '').length, JSON.stringify(p)).toBeGreaterThan(0);
    }
  });
  it('the sections follow the brief screen order', () => {
    expect((table().sections as Json[]).map((s) => s.kind)).toEqual(SCREEN_ORDER);
  });
});

// task-345 (MF-120; RR-0866 "simple solution", RR-0868; Spec 126 5.0 one source): every gap of the approved report carries
// the task that owns it, or the words NO TASK, in the page table itself; report-schema.mjs prints them as one table.
// Form only: no board status is read. Every plant is a mutated copy of the committed table (fe.56: both directions).
const TAG_RE = /^(task-\d+(, task-\d+)*|NO TASK)( \(.+\))?$/;
const waiting = (t: Json): Json[] => parts(t).filter((p) => p.pending !== undefined);
const tagProblems = (t: Json): string[] => {
  const out: string[] = [];
  for (const p of waiting(t)) if (typeof p.task !== 'string' || !TAG_RE.test(p.task)) out.push(`part ${p.brief} ${p.role}: task ${JSON.stringify(p.task)}`);
  for (const o of t.owed as Json[]) {
    if (typeof o.task !== 'string' || !TAG_RE.test(o.task)) out.push(`owed ${o.brief}: task ${JSON.stringify(o.task)}`);
    if (typeof o.section !== 'string' || o.section.length === 0) out.push(`owed ${o.brief}: no section`);
  }
  return out;
};
const tagTaskIds = (t: Json): string[] =>
  [...new Set([...waiting(t), ...(t.owed as Json[])].flatMap((x) => [...String(x.task ?? '').matchAll(/task-\d+/g)].map((m) => m[0])))].sort();
const owedBySection = (t: Json): Record<string, number> => {
  const c: Record<string, number> = {};
  for (const o of t.owed as Json[]) c[o.section] = (c[o.section] ?? 0) + 1;
  return c;
};

describe('TG1 task-345: every waiting part and every owed entry carries a task tag, and every owed entry a section', () => {
  it('the committed table has no untagged or malformed row', () => {
    expect(tagProblems(table())).toEqual([]);
  });
  it('a part with no task, a tag task-, a tag maybe and an owed entry with no section are each refused', () => {
    const noTask = clone(table());
    delete waiting(noTask)[0]!.task;
    const bare = clone(table());
    waiting(bare)[0]!.task = 'task-';
    const maybe = clone(table());
    (maybe.owed as Json[])[0]!.task = 'maybe';
    const noSection = clone(table());
    delete (noSection.owed as Json[])[0]!.section;
    for (const t of [noTask, bare, maybe, noSection]) expect(tagProblems(t).length).toBe(1);
  });
});

describe('TG2 task-345: every task a tag names has a card on the board', () => {
  const cards = fs.readdirSync(path.join(ROOT, 'backlog/tasks'));
  const missing = (ids: string[]): string[] => ids.filter((id) => !cards.some((f) => f.startsWith(`${id} - `)));
  it('the tags name at least one task, and each named task has a card in backlog/tasks', () => {
    const ids = tagTaskIds(table());
    expect(ids.length).toBeGreaterThan(0);
    expect(missing(ids)).toEqual([]);
  });
  it('a tag naming task-99999 is refused', () => {
    const t = clone(table());
    (t.owed as Json[])[0]!.task = 'task-99999';
    expect(missing(tagTaskIds(t))).toEqual(['task-99999']);
  });
});

// task-535 (MF-132; RR-0997, RR-1000, RR-1001, RR-1005, RR-1007; Spec 126 :1190 "A card that closes a gap removes its tag in the same commit"), dated
// 2026-12-09: TG2 checks only that a named card file exists; TG3 adds that every id named before the first bracket of a tag is an OPEN card (status LATER,
// WAITS or RUNNING, no dead label). Ids inside the bracket are checked for existence only (TG2). A board-only status change turns TG3 red by design:
// the card that closes a gap retags it in the same commit. Every plant is a mutated copy of the committed table (fe.56: both directions).
const OPEN_STATUSES = new Set(['LATER', 'WAITS', 'RUNNING']);
type TagRow = { where: string; task: string };
const tagRows = (t: Json): TagRow[] => [
  ...(t.sections as Json[]).flatMap((s) => (s.parts as Json[]).filter((p) => p.pending !== undefined).map((p) => ({ where: `${String(s.id)} ${String(p.brief)} ${String(p.role)}`, task: String(p.task ?? '') }))),
  ...(t.owed as Json[]).map((o) => ({ where: `${String(o.section)} ${String(o.brief)} owed`, task: String(o.task ?? '') })),
];
/** The ids a tag names before its first " (" (the owners); bracket ids are not owners. */
const ownerIds = (task: string): string[] => [...task.split(' (')[0]!.matchAll(/task-\d+/g)].map((m) => m[0]);
type Card = { status: string | null; dead: boolean } | null;
/** The status and dead label of a card file's front matter; null when no card file exists. */
const readCard = (dir: string, id: string): Card => {
  const f = fs.readdirSync(dir).find((n) => n.startsWith(`${id} - `));
  if (f === undefined) return null;
  const front = /^---\n([\s\S]*?)\n---/.exec(fs.readFileSync(path.join(dir, f), 'utf8'))?.[1] ?? '';
  const status = /^status:[ \t]*([A-Z][A-Z-]*)[ \t]*$/m.exec(front)?.[1] ?? null;
  const labels = /^labels:\n((?:[ \t]+- .*\n?)*)/m.exec(front)?.[1] ?? '';
  const dead = labels.split('\n').some((l) => /^[ \t]+- ['"]?dead['"]?[ \t]*$/.test(l));
  return { status, dead };
};
const openCardProblems = (t: Json, card: (id: string) => Card): string[] => {
  const out: string[] = [];
  for (const r of tagRows(t)) {
    for (const id of ownerIds(r.task)) {
      const c = card(id);
      const why = c === null ? 'no card file' : c.status === null ? 'no readable status' : !OPEN_STATUSES.has(c.status) ? `status ${c.status}` : c.dead ? 'labelled dead' : '';
      if (why !== '') out.push(`${id} (${why}) named before the bracket at ${r.where}: retag to the next owner or to NO TASK with the ruling; never just delete the tag`);
    }
  }
  return out;
};
// task-191 (MB-121, TG3, named re-pin): the R+24 tag is retagged to task-138 (report-page.json), so task-191 leaves the owners; was 10 with task-191
// task-485 (MF-130, dated 2026-12-10; plan section 4 TG3, named re-pin): A4 and B4 are built (frames), so task-485 leaves the owners; was 9 with task-485
// task-520 (MF-125 C2, dated 2026-12-11): task-520 leaves with its last tags (the o1 and o2 B9.22 owed entries closed; o3 and o4 re-tagged task-132); prior pin: + task-520.
// task-525 (MF-135 C7, dated 2026-12-11; plan section 8 C7): task-525 leaves with its last tags (the five VIEW-S owed entries placed as parts); prior pin: + task-525.
// task-132 (MF-119 C1b, dated 2026-12-18; RR-1192 item 3, RR-1195): the later card task-553 joins with the re-tagged Building bigger rows; prior pin without it.
// task-132 (MF-119 C2, dated 2026-12-19; plan section 4): task-132 leaves with its last tags (the o4 owed entries closed by the Option 4 body, ROOF to task-277,
// B13 to task-553); prior pin: + task-132.
// task-553 (MF-140 C2, dated 2026-12-20; RR-1192 item 3, RR-1195, RR-1198 item 2): task-553 leaves with its last tags (the four B13 and two note-1 owed
// entries closed, the four pending steps parts built); prior pin: + task-553.
// task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 1): task-138 leaves (its owed entries REN, REN-UB and RIMG removed, R+24 to task-556, the o7 parts built) and the later cards
// task-554 (the six B17 view entries) and task-556 (R+24) join; prior pin ['task-135', 'task-138', 'task-262', 'task-276', 'task-277'].
// task-554 (MF-142 C2, dated 2026-12-20; plan section 5 pin 2; RR-1018, RR-1225): task-554 leaves (its six B17 view entries placed as parts and re-tagged
// task-288, the From above drawing producer) and task-126 (six VIEW-S entries, the renovation side pictures) and task-288 join; both cards are open (LATER,
// WAITS); prior pin ['task-135', 'task-262', 'task-276', 'task-277', 'task-554', 'task-556'], prior title '... exactly the pinned 8'.
// task-556 (MF-144 C2, dated 2026-12-21; PLAN-556-v5 section 5 pin table): task-556 leaves (its one owed entry R+24 closes: the house_details section places
// it); prior pin [..., 'task-288', 'task-556'], prior title '... exactly the pinned 7'.
// task-564 (MF-152 C1, dated 2026-12-23; PLAN-564-v2 section 7; decision RR-1336): task-126 leaves (folded BUILT; its six VIEW-S owed entries close, the
// six renovation side keys landed at report-images.json and the task-544 note owns making the six pictures); prior pin ['task-126', 'task-135', 'task-262',
// 'task-276', 'task-277', 'task-288'], prior title '... exactly the pinned 6'; prior twin plant task-126.
const PINNED_OWNERS = ['task-135', 'task-262', 'task-276', 'task-277', 'task-288'];

describe('TG3 task-535: a tag names only open cards before its first bracket', () => {
  const dir = path.join(ROOT, 'backlog/tasks');
  const card = (id: string): Card => readCard(dir, id);
  it('every owner id of the committed table is LATER, WAITS or RUNNING with no dead label, and the owners are exactly the pinned 5', () => {
    const t = table();
    expect(openCardProblems(t, card)).toEqual([]);
    const owners = [...new Set(tagRows(t).flatMap((r) => ownerIds(r.task)))].sort();
    expect(owners.length).toBeGreaterThan(0);
    expect(owners).toEqual(PINNED_OWNERS);
  });
  it('task-554 (pin 2 twin): an owed entry tagged task-554 breaks the pinned owners; an unknown id fails by name', () => {
    const ownersOf = (t: Json): string[] => [...new Set(tagRows(t).flatMap((r) => ownerIds(r.task)))].sort();
    const t = clone(table());
    (t.owed as Json[]).find((o) => o.task === 'task-288')!.task = 'task-554';
    expect(ownersOf(t)).not.toEqual(PINNED_OWNERS);
    const u = clone(table());
    (u.owed as Json[]).find((o) => o.task === 'task-288')!.task = 'task-99998';
    expect(openCardProblems(u, card)).toEqual([expect.stringMatching(/^task-99998 \(no card file\)/)]);
  });
  it('a BUILT card before a bracket fails, by name', () => {
    const t = clone(table());
    (t.owed as Json[])[0]!.task = 'task-188';
    expect(openCardProblems(t, card)).toEqual([expect.stringMatching(/^task-188 \(status BUILT\) named before the bracket at /)]);
  });
  it('a bracket naming a BUILT card passes (bracket ids are checked for existence only, by TG2)', () => {
    const t = clone(table());
    // RR-1204 (dated 2026-12-19; one-off board edit in the form of RR-1087): the open example card is task-135; prior: task-132, which the task-132 close made BUILT.
    (t.owed as Json[])[0]!.task = 'task-135 (data: task-188)';
    expect(openCardProblems(t, card)).toEqual([]);
  });
  it('a dead-labelled card, an absent card file and an unreadable status each fail by name', () => {
    const t = clone(table());
    // task-560 (MF-148 C4, dated 2026-12-22; RR-1287, RR-1270 item 4): the dead example is a made-up id through the fake card (task-216 loses its dead label when it is rescoped after this card); prior: task-216 read from its card file.
    (t.owed as Json[])[0]!.task = 'task-77776';
    (t.owed as Json[])[1]!.task = 'task-99999';
    (t.owed as Json[])[2]!.task = 'task-77777';
    const fake = (id: string): Card => (id === 'task-77777' ? { status: null, dead: false } : id === 'task-77776' ? { status: 'LATER', dead: true } : card(id));
    const ps = openCardProblems(t, fake);
    expect(ps).toHaveLength(3);
    expect(ps[0]).toMatch(/^task-77776 \(labelled dead\)/);
    expect(ps[1]).toMatch(/^task-99999 \(no card file\)/);
    expect(ps[2]).toMatch(/^task-77777 \(no readable status\)/);
  });
});

// task-535 (MF-132), dated 2026-12-09: the NO TASK gap rows and the retire rows, pinned by section, brief and role. A 25th NO TASK gap, or a swapped
// retire row, needs a re-pin with its reason (a not-a-gap row is neither).
// task-525 (MF-135 C2, dated 2026-12-11; plan section 8, the card's 2026-12-09 note, RR-1018): the five VIEW-S rows of o1 to o5 are re-tagged task-525 (C7 builds
// them), so 24 -> 19; prior pin: + 'o1 VIEW-S owed' to 'o5 VIEW-S owed'. C7 re-points the plant below to a task-132 owed entry.
// task-132 (MF-119 C1b, dated 2026-12-18): the o3 B9.8, B9.9 and B9.10 rows go to owed as NO TASK (RR-0697 10 a holds them out) and the o3 D2 ad slot
// is re-tagged NO TASK (plan grounder round 2, D2), so 19 -> 23 (B9.6 and B9.7 go to owed as not a gap); prior pin without the four.
const PINNED_NO_TASK_GAPS = [
  'o1 R+15.C owed', 'o2 R+15.C owed', 'o3 R+15.C owed', 'o4 R+15.C owed',
  'o6 B17 owed', 'o6 B6 size.badge', 'o6 B6 size.value', 'o6 B14 nbr.answer',
  'o8 R+31 owed', 'o8 B8 owed', 'o8 B17 owed', 'o8 ROOF owed', 'o8 B5 owed', 'o8 B6 size.badge', 'o8 B6 size.value', 'o8 B14 nbr.answer',
  'o8 B7 cost.value',
  // task-560 (MF-148 C4, dated 2026-12-22; RR-1287, RR-1270 item 4): the o3 D2 row closes (ad_o3 places D2) and the ad_o2 D1 owed row opens (per-caller serving and the scenario_card rework, NO TASK); prior pin 'o3 D2 owed'.
  'o3 B9.8 owed', 'o3 B9.9 owed', 'o3 B9.10 owed', 'ad_o2 D1 owed',
  'lot F8 row.value',
].sort();
// task-132 (MF-119 C1a, dated 2026-12-18; RR-0997, RR-1016): the o1 and o2 cost badge, cost rate and B10.5 cost row value are removed, so 12 -> 6;
// prior pin: + 'o1 B7 cost.badge', 'o1 B7 cost.rate', 'o1 B10.5 cost.row.value', 'o2 B7 cost.badge', 'o2 B7 cost.rate', 'o2 B10.5 cost.row.value'.
// task-132 (MF-119 C1b, dated 2026-12-18): the six o3 retire parts are removed (the cost form, RR-0997, RR-1016; B9.6, B9.8, B9.10 to owed), so 6 -> 0;
// prior pin: 'o3 B7 cost.badge', 'o3 B7 cost.rate', 'o3 B10.5 cost.row.value', 'o3 B9.6 size.row.value', 'o3 B9.8 size.row.value', 'o3 B9.10 size.row.value'.
const PINNED_RETIRE: string[] = [];
const noTaskGaps = (t: Json): string[] => tagRows(t).filter((r) => r.task.startsWith('NO TASK') && !r.task.startsWith('NO TASK (not a gap:') && !r.task.includes('(retire:')).map((r) => r.where).sort();
const retireRows = (t: Json): string[] => tagRows(t).filter((r) => r.task.includes('(retire:')).map((r) => r.where).sort();

// task-132 (MF-119 C3, dated 2026-12-19; plan section 9 point A; RR-1018): G2 is built (the footer Sources line, RR-1001 item 6), so 'footer G2 owed' leaves and 23 -> 22.
describe('TG3b task-535: the 22 NO TASK gap rows and no retire row', () => {
  it('the NO TASK gaps are exactly the pinned 22 and no retire row is left', () => {
    expect(PINNED_NO_TASK_GAPS).toHaveLength(22); // task-132 C3: prior pin 23; task-132 C1b: prior pin 19; task-525 C2: prior pin 24
    expect(PINNED_RETIRE).toHaveLength(0); // task-132 C1b: prior pin 6; task-132 C1a: prior pin 12
    expect(noTaskGaps(table())).toEqual(PINNED_NO_TASK_GAPS);
    expect(retireRows(table())).toEqual(PINNED_RETIRE);
  });
  it('a 24th NO TASK gap, or a planted retire row, breaks the pins', () => {
    const add = clone(table());
    // task-525 (MF-135 C7, dated 2026-12-11; plan C7 (e)): no task-525 row is left, so the plant is re-pointed to a task-132 owed entry; prior: o.task === 'task-525'.
    // task-132 (MF-119 C2, dated 2026-12-19; plan section 4, the task-525 C7 form): no task-132 row is left, so the plant is re-pointed to a surviving
    // task-277 owed entry; prior: o.task === 'task-132'.
    (add.owed as Json[]).find((o) => o.task === 'task-277')!.task = 'NO TASK (owed: planted)';
    expect(noTaskGaps(add)).not.toEqual(PINNED_NO_TASK_GAPS);
    const swap = clone(table());
    // task-132 C1b (dated 2026-12-18): no retire row is left, so a waiting part is planted as one; prior: a retire row swapped to task-132.
    waiting(swap).find((p) => String(p.task).startsWith('task-277'))!.task = 'NO TASK (retire: planted)';
    expect(retireRows(swap)).not.toEqual(PINNED_RETIRE);
  });
});

// task-518 (MF-121 commit 1b, dated 2026-12-07): the F2.1 owed entry is closed (City lot record is a content part), so 75 -> 74 and lot 1 -> 0;
// prior pin: { summary: 3, lot: 1, options: 1, o1: 10, o2: 11, o3: 15, o4: 15, o5: 6, o6: 1, o7: 4, o8: 7, footer: 1 }, 75 entries.
// task-522 (MF-127 commit 1, dated 2026-12-07): the owed entries R+15, B9.21 and B9.14.1 of Options 1 and 2 are closed (bound rows), so 74 -> 68, o1 10 -> 7,
// o2 11 -> 8; prior pin: { summary: 3, options: 1, o1: 10, o2: 11, o3: 15, o4: 15, o5: 6, o6: 1, o7: 4, o8: 7, footer: 1 }, 74 entries.
// task-519 (MF-122 C1, dated 2026-12-08): the B15 owed entries (Project strip) of o2, o3 and o4 are closed (the strip parts), so 68 -> 65, o2 8 -> 7, o3 15 -> 14,
// o4 15 -> 14; prior pin: { summary: 3, options: 1, o1: 7, o2: 8, o3: 15, o4: 15, o5: 6, o6: 1, o7: 4, o8: 7, footer: 1 }, 68 entries.
// task-521 (MF-126 C1, dated 2026-12-08): the RR.2 (This lot box) and OS.1 (Phone options sheet) owed entries of the summary are closed (the box and sheet
// parts), so 65 -> 63, summary 3 -> 1; prior pin: { summary: 3, options: 1, o1: 7, o2: 7, o3: 14, o4: 14, o5: 6, o6: 1, o7: 4, o8: 7, footer: 1 }, 65 entries.
// task-485 (MF-130 page table, dated 2026-12-10; plan section 4 TG4): the A4 (summary tile pictures) and B4 (options picture) owed entries are closed
// (frames), so 63 -> 61 and summary and options leave the map; prior pin: { summary: 1, options: 1, o1: 7, o2: 7, o3: 14, o4: 14, o5: 6, o6: 1, o7: 4, o8: 7, footer: 1 }, 63 entries.
// task-553 (MF-140 C2, dated 2026-12-20; RR-1192 item 3, RR-1195, RR-1198 item 2): the four B13 owed entries (o1 to o4) and the two B9 note-1 owed entries (o1, o2)
// close, so 33 -> 27; prior title: 'TG4 task-345: the owed entries by section (33 after task-132 C3)'.
// task-138 (MF-141 C2, dated 2026-12-20; plan section 5 rows 3 and 4): REN, REN-UB and RIMG leave o7 (R+24 stays, to task-556) and three B12 (task-276) and six B17 (task-554) entries
// join, so 27 -> 33; prior title: 'TG4 task-345: the owed entries by section (27 after task-553 C2)'.
// task-554 (MF-142 C2, dated 2026-12-20; plan section 5 pin 4; RR-1018, RR-1225): one VIEW-S owed entry (task-126, the side picture) joins each of the six
// renovation sections; the six B17 entries are re-tagged task-288 and stay, so 33 -> 39; prior title: 'TG4 task-345: the owed entries by section (33 after task-138 C2)'.
// task-564 (MF-152 C1, dated 2026-12-23): the six VIEW-S entries close, 38 -> 32; prior title: 'TG4 task-345: the owed entries by section (39 after task-554 C2)'.
describe('TG4 task-345: the owed entries by section (32 after task-564 C1)', () => {
  // task-520 (MF-125 C2, dated 2026-12-11): the o1 and o2 B9.22 owed entries are closed; prior pin: o1 7, o2 7.
  // task-525 (MF-135 C2, dated 2026-12-11): the GAL owed entries of o1 to o5 and o8 and the BP owed entries of o1 to o4 and o8 are closed (the gallery parts);
  // prior pin: { o1: 6, o2: 6, o3: 14, o4: 14, o5: 6, o6: 1, o7: 4, o8: 7, footer: 1 }, 59 entries.
  // task-525 (MF-135 C7, dated 2026-12-11; plan section 8 C7): the VIEW-S owed entries of o1 to o5 are closed (the From the side picture parts);
  // prior pin: { o1: 4, o2: 4, o3: 12, o4: 12, o5: 5, o6: 1, o7: 4, o8: 5, footer: 1 }, 48 entries.
  // task-132 (MF-119 C1b, dated 2026-12-18): o3 loses B17, B9.2, B9.11, B9.21, B9.14.1, R+15 and B9.22 (built) and gains B9.6 to B9.10 (removed parts), so
  // o3 11 -> 9; o1 gains the B10.5 not-a-gap entry that keeps the removed cost Confidence row placed (RR-0997, RR-1016), so o1 3 -> 4; 43 -> 42; re-tags move no count; prior pin: { o1: 3, o2: 3, o3: 11, o4: 11, o5: 4, o6: 1, o7: 4, o8: 5, footer: 1 }, 43 entries.
  // task-132 (MF-119 C2, dated 2026-12-19): o4 loses B17, B5, B6, B7, B9, B10, SUITE and B9.22 (built), so o4 11 -> 3 (ROOF, R+15.C, B13 stay); 42 -> 34;
  // re-tags move no count; prior pin: { o1: 4, o2: 3, o3: 9, o4: 11, o5: 4, o6: 1, o7: 4, o8: 5, footer: 1 }, 42 entries.
  // task-132 (MF-119 C3, dated 2026-12-19; plan section 9 point A; RR-1018): the footer G2 owed entry closes, so footer 1 -> 0 (the footer leaves the map); 34 -> 33; prior pin: { o1: 4, o2: 3, o3: 9, o4: 3, o5: 4, o6: 1, o7: 4, o8: 5, footer: 1 }, 34 entries.
  // task-553 (MF-140 C2, dated 2026-12-20): o1 4 -> 2, o2 3 -> 1, o3 9 -> 8, o4 3 -> 2; prior pin: { o1: 4, o2: 3, o3: 9, o4: 3, o5: 4, o6: 1, o7: 4, o8: 5 }, 33 entries.
  // task-138 (MF-141 C2, dated 2026-12-20): o7 4 -> 3 (R+24, B12, B17), + o9 2, o10 2, o11 1, o12 1, o13 1; prior pin: { o1: 2, o2: 1, o3: 8, o4: 2, o5: 4, o6: 1, o7: 4, o8: 5 }, 27 entries.
  // task-554 (MF-142 C2, dated 2026-12-20): + one VIEW-S entry on each of o7 and o9 to o13; prior pin { o1: 2, o2: 1, o3: 8, o4: 2, o5: 4, o6: 1, o7: 3, o8: 5, o9: 2, o10: 2, o11: 1, o12: 1, o13: 1 }, 33 entries.
  // task-556 (MF-144 C2, dated 2026-12-21; PLAN-556-v5 section 5 pin table): R+24 closes, so o7 4 -> 3 and 39 -> 38; prior pin { ..., o7: 4, ... }, 39 entries,
  // prior title 'the owed list holds 39 entries, pinned by section'.
  // task-560 (MF-148 C4, dated 2026-12-22; RR-1287, RR-1270 item 4): o3 8 -> 7 (the D2 row closes) and ad_o2 1 (the per-caller serving row); the total holds at 38; prior pin { ..., o3: 8, ... } with no ad_o2.
  // task-564 (MF-152 C1, dated 2026-12-23; PLAN-564-v2 section 7): the six VIEW-S entries (task-126) close, one on each of o7 and o9 to o13, so 38 -> 32;
  // prior pin { ..., o7: 3, o9: 3, o10: 3, o11: 2, o12: 2, o13: 2 }, prior title 'the owed list holds 38 entries, pinned by section'.
  const PINNED = { o1: 2, o2: 1, o3: 7, ad_o2: 1, o4: 2, o5: 4, o6: 1, o7: 2, o8: 5, o9: 2, o10: 2, o11: 1, o12: 1, o13: 1 };
  it('the owed list holds 32 entries, pinned by section', () => {
    expect(owedBySection(table())).toEqual(PINNED);
    expect((table().owed as Json[]).length).toBe(32); // task-564 C1: prior pin 38; // task-556 C2: prior pin 39; // task-554 C2: prior pin 33; task-138 C2: prior pin 27; // task-553 C2: prior pin 33; task-132 C3: prior pin 34; task-132 C2: prior pin 42; task-132 C1b: prior pin 43; task-525 C7: prior pin 48
  });
  it('dropping one owed entry breaks the pin', () => {
    const t = clone(table());
    (t.owed as Json[]).pop();
    expect(owedBySection(t)).not.toEqual(PINNED);
  });
  it('task-554 (pin 4 twin): one extra owed entry on o11, or one removed from o11, breaks the pin', () => {
    const add = clone(table());
    (add.owed as Json[]).push({ brief: 'B17', section: 'o11', task: 'task-288', why: 'Planted: an extra entry' });
    expect(owedBySection(add)).not.toEqual(PINNED);
    const drop = clone(table());
    // task-564 C1 (dated 2026-12-23): the o11 VIEW-S entry is closed, so the drop plant removes the o11 B17 entry; prior plant brief 'VIEW-S'.
    drop.owed = (drop.owed as Json[]).filter((o) => !(o.section === 'o11' && o.brief === 'B17'));
    expect(owedBySection(drop)).not.toEqual(PINNED);
  });
});

// task-518 (MF-121 commit 1b; RR-0866, RR-0867 item 1; FE-05 no maths in the UI): the lot section and the footer. F2 shows the City's lot_size_sqm as
// stored, with the fixed words City lot record (F2.1, the existing page text sheet.now) after it; G4 is the page text footer.copyright, the same words as
// the shared web footer (footerNode.ts pickFooterText of SEARCH_CONTENT, the source the web report footer draws), so the two copies cannot drift.
const pageTexts = (): Record<string, string> => (reportCtx as unknown as { content: { page: Record<string, string> } }).content.page;
/** Every content part of a table whose page text is missing or empty, one line each. */
const contentProblems = (t: Json, texts: Record<string, string>): string[] =>
  parts(t).filter((p) => p.content !== undefined && (typeof texts[p.content] !== 'string' || texts[p.content] === '')).map((p) => `${String(p.brief)} ${String(p.role)}: no page text ${String(p.content)}`);
/** The phone copyright differs from the shared web footer's copyright. */
const copyrightProblems = (texts: Record<string, string>): string[] =>
  texts['footer.copyright'] === pickFooterText(SEARCH_CONTENT)['footer.copyright'] ? [] : [`footer.copyright ${JSON.stringify(texts['footer.copyright'])} is not the shared footer's`];
describe('task-518 the lot section and the footer', () => {
  const sec = (id: string): Json[] => ((table().sections as Json[]).find((s) => s.id === id) as Json).parts as Json[];
  it('F2 still binds lot_size_sqm (area_sqft_m2_dot, key lot.size); F2.1 is a content part, row.source with sheet.now, right after it, with no field', () => {
    const lot = sec('lot');
    const i = lot.findIndex((p) => p.brief === 'F2' && p.role === 'row.value');
    expect([lot[i]?.field, lot[i]?.rule, lot[i]?.key]).toEqual(['lot_size_sqm', 'area_sqft_m2_dot', 'lot.size']);
    expect(lot[i + 1]).toEqual({ role: 'row.source', brief: 'F2.1', content: 'sheet.now' });
    expect(pageTexts()['sheet.now']).toBe('City lot record');
    expect((table().kinds as Json).lot_facts).toContain('row.source');
  });
  it('G4 is the content part footer.copyright, "© MaxBLD"', () => {
    const g4 = sec('footer').find((p) => p.brief === 'G4') as Json;
    expect([g4.role, g4.content, g4.pending, g4.task]).toEqual(['copyright', 'footer.copyright', undefined, undefined]);
    expect(pageTexts()['footer.copyright']).toBe('© MaxBLD');
  });
  it('every content part of the page table resolves to a non-empty page text', () => {
    expect(contentProblems(table(), pageTexts())).toEqual([]);
    const t = clone(table());
    (t.sections as Json[]).find((s) => s.id === 'lot')!.parts.push({ role: 'row.source', brief: 'F2.1', content: 'no.such.key' });
    expect(contentProblems(t, pageTexts())).toEqual(['F2.1 row.source: no page text no.such.key']);
  });
  it('RED (planted): a page-text footer.copyright that differs from the shared footer text fails', () => {
    expect(copyrightProblems(pageTexts())).toEqual([]);
    expect(copyrightProblems({ ...pageTexts(), 'footer.copyright': '© MaxBLD Inc.' })).toHaveLength(1);
  });
  it('no waiting part or owed entry of the page table reads task-518 any more (closed or retagged task-520, task-521 or task-522)', () => {
    expect([...waiting(table()), ...(table().owed as Json[])].filter((x) => String(x.task ?? '').includes('task-518')).map((x) => x.brief)).toEqual([]);
  });
});

describe('P2b MF-19 page flags fail closed (OUTPUT folds CR-1, RG-2)', () => {
  const T = (): Json => clone(reportCtx.page as Json);
  const withPage = (page: Json): typeof reportCtx => ({ ...reportCtx, page }) as typeof reportCtx;
  it('an unknown flag, a non-boolean flag and a flags value that is not an object each throw', () => {
    expect(() => buildPage({ ...response(), flags: { no_such_flag: true } }, reportCtx)).toThrow(/RR-PAGE flag no_such_flag: not a flag of the page table/);
    expect(() => buildPage({ ...response(), flags: { lot_size_entered: 'yes' } }, reportCtx)).toThrow(/RR-PAGE flag lot_size_entered: not a boolean/);
    expect(() => buildPage({ ...response(), flags: [] }, reportCtx)).toThrow(/RR-PAGE response: flags is not an object/);
  });
  it('a when naming no table flag throws, on a section and on a part', () => {
    const a = T();
    (a.sections as Json[]).find((s) => s.kind === 'lot_size')!.when = 'no_such_flag';
    expect(() => buildPage(response(), withPage(a))).toThrow(/RR-PAGE lot_size: when no_such_flag is not a flag of the page table/);
    const b = T();
    (b.sections as Json[]).find((s) => s.kind === 'lot_size_entered')!.parts[0].when = 'no_such_flag';
    expect(() => buildPage(response(), withPage(b))).toThrow(/when no_such_flag is not a flag of the page table/);
  });
  it('an ad section carrying when throws (an ad section is shown by its creative only, never by a flag)', () => {
    const a = T();
    (a.sections as Json[]).find((s) => s.kind === 'ad')!.when = 'lot_size_entered';
    expect(() => buildPage(response(), withPage(a))).toThrow(/RR-PAGE ad_o1: an ad section takes no when/); // task-560 (MF-148 C4, dated 2026-12-22; RR-1287, RR-1270 item 4): the first ad section is ad_o1; prior pin ad_o2
  });
  it('control: the committed table and fixture build', () => {
    expect(() => buildPage(response(), reportCtx)).not.toThrow();
  });
});

describe('P2 buildPage: the capture, the throw and Q-G4 a', () => {
  for (const t of TARGETS as string[]) {
    it(`v21.${t}: the committed tree is buildPage(response_fixture) and passes assertPage`, () => {
      const g = golden(t);
      expect(g.response_fixture.synthetic).toBe(true);
      expect(buildPage(g.response_fixture, reportCtx)).toEqual(g.rendered_tree);
      expect(() => assertPage(g.rendered_tree, reportCtx)).not.toThrow();
    });
  }
  it('S-parity: the four target files carry the same tree', () => {
    const trees = (TARGETS as string[]).map((t) => JSON.stringify(golden(t).rendered_tree));
    expect(new Set(trees).size).toBe(1);
  });
  it('capture twice writes identical bytes and equals the committed files', () => {
    const a = capturePages(ROOT);
    const b = capturePages(ROOT);
    expect([...a.entries()]).toEqual([...b.entries()]);
    // task-525 (MF-135 C2, dated 2026-12-11): + the four gallery page goldens; prior pin 32.
    // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 5): + the four renovation page goldens (PAGE_STATES gains renovation); prior pin 36.
    expect(a.size).toBe(40); // MF-19: v21 plus the three entry states on four targets; MF-83: plus the four lot-view states
    for (const [file, text] of a) expect(fs.readFileSync(path.join(GOLD, file), 'utf8')).toBe(text);
  });
  it('a pending part shows one of the two ruled texts and never a value', () => {
    const texts = new Set(Object.values(reportCtx.page.pending_texts as Json).map((k) => reportCtx.content.page[k as string]));
    // task-552 (MF-139; RR-1198): available and estimated both read Not yet evaluated; prior pin: the three texts
    // ['Not yet available', 'not yet classified', 'not yet estimated'] (task-484: + "Not yet available", RR-0661 A2).
    expect([...texts].sort()).toEqual(['Not yet evaluated', 'not yet classified']);
    const tree = buildPage(response(), reportCtx);
    const pend = parts(tree).filter((p) => p.kind === 'pending');
    expect(pend.length).toBeGreaterThan(0);
    for (const p of pend) expect(texts.has(p.text)).toBe(true);
  });
  it('Q-G4 a: a response value for a pending or content part throws', () => {
    for (const bind of ['pending', 'content']) {
      const c = clone(reportCtx) as Json;
      const p = (c.page.sections as Json[]).flatMap((s) => s.parts as Json[]).find((x) => x[bind] !== undefined) as Json;
      p.key = 'planted.key';
      const r = clone(response());
      r.values['planted.key'] = 'x';
      expect(has(problemsOf(() => buildPage(r, c)), 'RR-PAGE planted.key'), bind).toBe(true);
    }
  });
  it('an unknown response key throws RR-PAGE', () => {
    const r = clone(response());
    r.values.not_a_key = 'x';
    expect(has(problemsOf(() => buildPage(r, reportCtx)), 'RR-PAGE not_a_key')).toBe(true);
  });
  it('a value part on an undeclared field throws RR-FIELD', () => {
    const c = clone(reportCtx) as Json;
    const p = (c.page.sections as Json[]).flatMap((s) => s.parts as Json[]).find((x) => x.field !== undefined) as Json;
    p.field = 'not_declared_anywhere';
    expect(has(problemsOf(() => buildPage(response(), c)), 'RR-FIELD not_declared_anywhere')).toBe(true);
  });
  it('a content part whose key is missing throws RR-CONTENT', () => {
    const c = clone(reportCtx) as Json;
    const p = (c.page.sections as Json[]).flatMap((s) => s.parts as Json[]).find((x) => x.content !== undefined) as Json;
    p.content = 'no.such.key';
    expect(has(problemsOf(() => buildPage(response(), c)), 'RR-CONTENT no.such.key')).toBe(true);
  });
  it('a role outside its kind vocabulary throws RR-PAGE', () => {
    const c = clone(reportCtx) as Json;
    (c.page.sections[0].parts[0] as Json).role = 'invented_role';
    expect(has(problemsOf(() => buildPage(response(), c)), 'RR-PAGE')).toBe(true);
  });
  it('a missing value shows the declared null dash, never a blank (11a.7 note (6))', () => {
    const r = clone(response());
    delete r.values['o1.size.value'];
    const tree = buildPage(r, reportCtx);
    const p = parts(tree).find((x) => x.key === 'o1.size.value') as Json;
    expect(p.text).toBe(reportCtx.content.states.null_value);
  });
  it('a declared ad slot with no creative yields no section (no empty box, MF-20)', () => {
    const r = clone(response());
    const ad = (table().sections as Json[]).find((s) => s.kind === 'ad') as Json;
    r.values[ad.field] = null;
    expect((buildPage(r, reportCtx).sections as Json[]).some((s) => s.kind === 'ad')).toBe(false);
  });
  it('a hidden option is left out; the lot-size box follows the first SHOWN option; a scenario ad follows its own option (no fixed positions)', () => {
    const order = (patch: Json): string[] => (buildPage({ ...clone(response()), ...patch }, reportCtx).sections as Json[]).map((s) => s.id);
    // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 6): the patch replaces the v21 hidden list, so the six renovation options draw (no renovation creative in v21, so no ad_reno);
    // prior list ['o4', 'o5', 'o6', 'o7', 'o8'].
    // task-560 (MF-148 C4, dated 2026-12-22; RR-1287, RR-1270 item 4): each shown option is followed by its ad section on the one shared field; o5, o6 and o8 are hidden by the server's ready list (project.ts),
    // which this patched response does not pass through; prior: o5 to o8 carry no scenario, so the server never hides them; prior pin ['o4', 'o5', 'o6', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13', 'o8'].
    const rest = ['o4', 'ad_o4', 'o5', 'ad_o5', 'o6', 'ad_o6', 'o7', 'ad_o7', 'o9', 'ad_o9', 'o10', 'ad_o10', 'o11', 'ad_o11', 'o12', 'ad_o12', 'o13', 'ad_o13', 'o8', 'ad_o8'];
    const tail = [...rest, 'legal', 'lot', 'footer', 'sheet']; // task-132 (MF-119 C3, dated 2026-12-19; plan section 9 point A; RR-1018): legal before lot; prior: lot, legal
    expect(order({ hidden: ['o1'] })).toEqual(['title', 'address', 'summary', 'o2', 'lot_size', 'ad_o2', 'o3', 'ad_o3', ...tail]);
    expect(order({ hidden: ['o3'] })).toEqual(['title', 'address', 'summary', 'o1', 'lot_size', 'ad_o1', 'o2', 'ad_o2', ...tail]);
    expect(order({ hidden: ['o1', 'o3'] })).toEqual(['title', 'address', 'summary', 'o2', 'lot_size', 'ad_o2', ...tail]);
    expect(order({ hidden: ['o1', 'o2', 'o3'] })).toEqual(['title', 'address', 'summary', 'o4', 'lot_size', ...rest.slice(1), 'legal', 'lot', 'footer', 'sheet']); // task-560 (MF-148 C4, dated 2026-12-22; RR-1287, RR-1270 item 4): + the ad sections; prior pin ['title', 'address', 'summary', 'o4', 'lot_size', 'o5', 'o6', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13', 'o8', 'legal', 'lot', 'footer', 'sheet']. // task-138 (MF-141 C2, dated 2026-12-20): + o9 to o13 (hidden patched); prior ... 'o7', 'o8', ... // task-132 C3: legal before lot
    const r = clone(response());
    // task-560 (MF-148 C4, dated 2026-12-22; RR-1287, RR-1270 item 4): the one shared field ad_position_1 null draws no ad section at all; prior plant: ad_scenario_detached_house_flat_or_shallow_roof null.
    r.values.ad_position_1 = null;
    r.hidden = ['o1'];
    expect((buildPage(r, reportCtx).sections as Json[]).map((s) => s.id)).toEqual(['title', 'address', 'summary', 'o2', 'lot_size', 'o3', ...tail.filter((id) => !id.startsWith('ad_'))]);
  });
  it('MF-20 D-7 in the page path: no scenario ad beside a hidden or not_evaluated option', () => {
    const order = (patch: Json): string[] => (buildPage({ ...clone(response()), ...patch }, reportCtx).sections as Json[]).map((s) => s.id);
    expect(order({ hidden: ['o2'] })).not.toContain('ad_o2');
    expect(order({ not_evaluated: ['o2'] })).toEqual(['title', 'address', 'summary', 'o1', 'lot_size', 'ad_o1', 'o2', 'o3', 'ad_o3', 'o4', 'ad_o4', 'o5', 'ad_o5', 'o6', 'ad_o6', 'o8', 'ad_o8', 'legal', 'lot', 'footer', 'sheet']); // task-560 (MF-148 C4, dated 2026-12-22; RR-1287, RR-1270 item 4): the shown options keep their ad sections; prior pin without them. // task-138 (MF-141 C2, dated 2026-12-20): the v21 response hides o7 and o9 to o13 (no stored renovation row); prior ... 'o6', 'o7', 'o8', ... // task-132 C3: legal before lot
    expect(order({ not_evaluated: ['o1'] })).toContain('ad_o2');
    expect(order({ not_evaluated: ['o1'] })).not.toContain('ad_o1');
    expect(order({ not_evaluated: ['o4'] })).not.toContain('ad_o4');
  });
  // task-560 (MF-148 C4, dated 2026-12-22; RR-1287, RR-1270 item 4), plan 3.5 and 3.6: the ad anchor and the position switch. Each case is a planted copy.
  it('task-560: each ad section follows its own option and its after_option sections; two on one option keep table order; one field may bind 13 sections', () => {
    const ids = (buildPage(clone(response()), reportCtx).sections as Json[]).map((s) => s.id);
    expect(ids.slice(ids.indexOf('o1'), ids.indexOf('o1') + 4)).toEqual(['o1', 'lot_size', 'ad_o1', 'o2']);
    expect((table().sections as Json[]).filter((s) => s.kind === 'ad' && s.field === 'ad_position_1').map((s) => s.option)).toEqual(['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13', 'o8']);
    const t = clone(table());
    const at = (t.sections as Json[]).findIndex((s) => s.id === 'ad_o2');
    (t.sections as Json[]).splice(at + 1, 0, { kind: 'ad', id: 'ad_o2_p2', field: 'ad_position_2', option: 'o2', brief: 'D1', parts: [] });
    const r = clone(response());
    r.values.ad_position_2 = 'Second sponsor';
    const on2 = clone(reportCtx.content);
    ((on2.ad_placements.placements as Json[]).find((p) => p.key === 'ad_position_2') as Json).on = true;
    const two = (buildPage(r, { ...reportCtx, page: t, content: on2 }).sections as Json[]).map((s) => s.id);
    expect(two.slice(two.indexOf('o2'), two.indexOf('o2') + 4)).toEqual(['o2', 'ad_o2', 'ad_o2_p2', 'o3']);
    // position 2 off (the seeded default) draws no section for it, never an empty box
    const off = (buildPage(r, { ...reportCtx, page: t }).sections as Json[]).map((s) => s.id);
    expect(off).not.toContain('ad_o2_p2');
  });
  it('task-560: position 1 switched off, or its placement entry missing, draws no ad section and throws nothing', () => {
    const offCtx = clone(reportCtx.content);
    ((offCtx.ad_placements.placements as Json[]).find((p) => p.key === 'ad_position_1') as Json).on = false;
    expect((buildPage(clone(response()), { ...reportCtx, content: offCtx }).sections as Json[]).some((s) => s.kind === 'ad')).toBe(false);
    const gone = clone(reportCtx.content);
    gone.ad_placements.placements = (gone.ad_placements.placements as Json[]).filter((p) => p.key !== 'ad_position_1');
    expect((buildPage(clone(response()), { ...reportCtx, content: gone }).sections as Json[]).some((s) => s.kind === 'ad')).toBe(false);
  });
  it('task-560: an ad section whose option is not an option section is refused by name', () => {
    const t = clone(table());
    ((t.sections as Json[]).find((s) => s.id === 'ad_o1') as Json).option = 'o99';
    expect(has(problemsOf(() => buildPage(clone(response()), { ...reportCtx, page: t })), 'RR-PAGE ad_o1: option o99 is not an option section')).toBe(true);
  });
  it('the shown-option lists are option ids in a list', () => {
    for (const k of ['hidden', 'not_evaluated']) {
      const r = clone(response());
      r[k] = ['not_an_option'];
      expect(has(problemsOf(() => buildPage(r, reportCtx)), `RR-PAGE ${k} not_an_option`), k).toBe(true);
      r[k] = 'o1';
      expect(has(problemsOf(() => buildPage(r, reportCtx)), `RR-PAGE response: ${k} is not a list`), k).toBe(true);
    }
  });
  it('a raw number from the producer throws: the server formats (R17, FE-05)', () => {
    const r = clone(response());
    r.values['o1.size.value'] = 2670;
    expect(has(problemsOf(() => buildPage(r, reportCtx)), 'RR-PAGE o1.size.value: value is not a string')).toBe(true);
  });
  it('page_text is the renderer\'s content field and is never accepted in a node response', () => {
    expect(has(problemsOf(() => buildTree({ status: 'permitted', page_text: 'x' }, reportCtx)), 'RR-FIELD page_text: produced by the renderer')).toBe(true);
  });
  it('no maths: a value is shown exactly as the producer sent it', () => {
    const r = clone(response());
    r.values['o1.size.value'] = '0.30000000000000004 sq ft';
    const p = parts(buildPage(r, reportCtx)).find((x) => x.key === 'o1.size.value') as Json;
    expect(p.text).toBe('0.30000000000000004 sq ft');
  });
  it('assertPage: the committed tree passes (control), and each planted defect throws its own line', () => {
    const base = (): Json => clone(golden('web').rendered_tree);
    expect(problemsOf(() => assertPage(base(), reportCtx))).toEqual([]);
    const ad = (t: Json): Json => (t.sections as Json[]).find((s) => s.kind === 'ad') as Json;
    const opt = (t: Json): Json => (t.sections as Json[]).find((s) => s.kind === 'option') as Json;
    const plant = (fn: (t: Json) => void, prefix: string): void => { const t = base(); fn(t); expect(has(problemsOf(() => assertPage(t, reportCtx)), prefix), prefix).toBe(true); };
    // task-560 (MF-148 C4, dated 2026-12-22; RR-1287, RR-1270 item 4): the first ad section is ad_o1 on the shared field ad_position_1; prior plants named ad_scenario_detached_house_flat_or_shallow_roof and ad_o2.
    plant((t) => { ad(t).ad.disclosure = 'Ad'; }, 'RR-SLOT ad_position_1: disclosure is not content.sponsored_label');
    plant((t) => { ad(t).ad.slot = 'bogus'; }, 'RR-SLOT ad_position_1: slot bogus is not in the ad contract');
    plant((t) => { ad(t).parts = [clone(opt(t).parts[0])]; }, 'RR-SLOT ad_o1: an ad section has no parts');
    plant((t) => { opt(t).ad = clone(ad(t).ad); }, 'RR-SLOT o1: an ad is never inside a option section');
    plant((t) => { ((opt(t).parts as Json[]).find((p) => p.kind === 'pending') as Json).text = 'Medium confidence'; }, 'RR-CONTENT o1.');
    plant((t) => { ((opt(t).parts as Json[]).find((p) => p.kind === 'value') as Json).field = 'nope'; }, 'RR-FIELD nope');
    plant((t) => { ((opt(t).parts as Json[])[0] as Json).role = 'invented_role'; }, 'RR-PAGE o1.invented_role');
  });
  it('a schema-invalid tree throws RR-SCHEMA', () => {
    const tree = clone(golden('web').rendered_tree);
    tree.sections[0].kind = 'invented_kind';
    expect(has(problemsOf(() => assertPage(tree, reportCtx)), 'RR-SCHEMA')).toBe(true);
  });
});

describe('P3a MF-83 (FE-41) the summary: references to built option parts, never copies', () => {
  const T = (): Json => clone(reportCtx.page as Json);
  const withPage = (page: Json): typeof reportCtx => ({ ...reportCtx, page }) as typeof reportCtx;
  const sum = (resp: Json): Json => (buildPage(resp, reportCtx).sections as Json[]).find((s) => s.kind === 'summary') as Json;
  const texts = (s: Json, role: string): string[] => (s.parts as Json[]).filter((p) => p.role === role).map((p) => p.text);
  it('the summary is the third section on every target and its size texts equal the option tiles exactly (a reference, not a second value)', () => {
    for (const t of TARGETS as string[]) {
      const tree = golden(t).rendered_tree as Json;
      const secs = tree.sections as Json[];
      const s = secs[2] as Json;
      expect(s.kind, t).toBe('summary');
      const opts = secs.filter((s) => s.kind === 'option');
      expect(texts(s, 'item.value'), t).toEqual(opts.map((o) => (o.parts as Json[]).find((p) => p.role === 'size.value')!.text));
      expect(texts(s, 'item.title'), t).toEqual(opts.map((o) => (o.parts as Json[]).find((p) => p.role === 'title')!.text));
      expect(texts(s, 'heading'), t).toEqual([`${opts.length} options`]);
    }
  });
  // task-132 (MF-119 C1b, dated 2026-12-18; RR-1174 (4): no roof word in the summary bubble is the operator's drop of the roof in the TOP bubble, so the summary
  // item reads the one built title, whatever its arm): one assertion per arm that the Option 3 summary item equals the built title.
  it('task-132: the Option 3 summary item equals the one built title on the flat, pitched and plain arms', () => {
    const page = (JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/surfaces/_schema/report-presentation.json'), 'utf8')) as Json).page as Record<string, string>;
    for (const [arm, key] of [['flat', 'option.o3.title_flat'], ['pitched', 'option.o3.title_pitched'], ['plain', 'option.o3.title']] as const) {
      const flags = { ...response().flags, title_flat_o3: arm === 'flat', title_pitched_o3: arm === 'pitched', title_plain_o3: arm === 'plain' };
      const tree = buildPage({ ...response(), flags }, reportCtx);
      const o3 = (tree.sections as Json[]).find((x) => x.id === 'o3') as Json;
      const titles = (o3.parts as Json[]).filter((p) => p.role === 'title').map((p) => p.text);
      expect(titles, arm).toEqual([page[key]]);
      const items = ((tree.sections as Json[]).find((x) => x.kind === 'summary')!.parts as Json[]).filter((p) => p.role === 'item.title' && p.option === 'o3').map((p) => p.text);
      expect(items, arm).toEqual([page[key]]);
    }
  });
  it('task-132: a planted response with two Option 3 title flags builds two titles (red), and one with none builds no title and throws at the summary (red)', () => {
    const two = buildPage({ ...response(), flags: { ...response().flags, title_flat_o3: true, title_pitched_o3: true, title_plain_o3: false } }, reportCtx);
    expect(((two.sections as Json[]).find((x) => x.id === 'o3')!.parts as Json[]).filter((p) => p.role === 'title')).toHaveLength(2);
    expect(() => buildPage({ ...response(), flags: { ...response().flags, title_flat_o3: false, title_pitched_o3: false, title_plain_o3: false } }, reportCtx)).toThrow(/option o3 has no built part title/);
  });
  // task-132 (MF-119 C2, dated 2026-12-19): the same per-arm check on Option 4, and its two-title and no-title plants.
  it('task-132: the Option 4 summary item equals the one built title on the flat, pitched and plain arms; two titles or none are red', () => {
    const page = (JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/surfaces/_schema/report-presentation.json'), 'utf8')) as Json).page as Record<string, string>;
    for (const [arm, key] of [['flat', 'option.o4.title_flat'], ['pitched', 'option.o4.title_pitched'], ['plain', 'option.o4.title']] as const) {
      const flags = { ...response().flags, title_flat_o4: arm === 'flat', title_pitched_o4: arm === 'pitched', title_plain_o4: arm === 'plain' };
      const tree = buildPage({ ...response(), flags }, reportCtx);
      const o4 = (tree.sections as Json[]).find((x) => x.id === 'o4') as Json;
      expect((o4.parts as Json[]).filter((p) => p.role === 'title').map((p) => p.text), arm).toEqual([page[key]]);
      const items = ((tree.sections as Json[]).find((x) => x.kind === 'summary')!.parts as Json[]).filter((p) => p.role === 'item.title' && p.option === 'o4').map((p) => p.text);
      expect(items, arm).toEqual([page[key]]);
    }
    const two = buildPage({ ...response(), flags: { ...response().flags, title_flat_o4: true, title_pitched_o4: true, title_plain_o4: false } }, reportCtx);
    expect(((two.sections as Json[]).find((x) => x.id === 'o4')!.parts as Json[]).filter((p) => p.role === 'title')).toHaveLength(2);
    expect(() => buildPage({ ...response(), flags: { ...response().flags, title_flat_o4: false, title_pitched_o4: false, title_plain_o4: false } }, reportCtx)).toThrow(/option o4 has no built part title/);
  });
  // task-560 (MF-148 C4, dated 2026-12-22; RR-1287, RR-1270 item 4): Option 4 gains its ad section ad_o4 on the shared per-caller field (prior: no ad section); the nbr.pointer half holds.
  it('task-132: Option 4 has its ad section on the shared field and no nbr.pointer part; its Can you build bigger? answer stays the pending available text (RR-0762 D2)', () => {
    const t = table();
    expect((t.sections as Json[]).find((x) => x.id === 'ad_o4')).toEqual({ kind: 'ad', id: 'ad_o4', field: 'ad_position_1', option: 'o4', brief: 'D1', parts: [] });
    const o4 = (t.sections as Json[]).find((x) => x.id === 'o4') as Json;
    expect((o4.parts as Json[]).some((p) => p.role === 'nbr.pointer')).toBe(false);
    expect((o4.parts as Json[]).filter((p) => p.role === 'bigger.answer').map((p) => p.pending)).toEqual(['available']);
  });
  it('task-132: no part or owed entry carries a task-132 tag (the point B default; plan section 4); a planted one is red', () => {
    const tagged = (t: Json): string[] => tagRows(t).filter((r) => ownerIds(r.task).includes('task-132')).map((r) => r.where);
    expect(tagged(table())).toEqual([]);
    const planted = clone(table());
    (planted.owed as Json[])[0]!.task = 'task-132';
    expect(tagged(planted)).toHaveLength(1);
  });
  it('task-132: the three payload_only ids (RR-0697 10 a) are bound by no part', () => {
    const bound = (table().sections as Json[]).flatMap((x) => ((x.parts ?? []) as Json[]).map((p) => p.field)).filter(Boolean);
    for (const id of ['units_flat', 'units_pitched_a', 'units_pitched_b']) expect(bound, id).not.toContain(id);
  });
  it('task-132: no cost badge, cost rate or B10.5 cost row on Options 1 to 3 (RR-0997, RR-1016); a planted one is red', () => {
    const costForm = (t: Json): string[] => (t.sections as Json[]).filter((x) => ['o1', 'o2', 'o3'].includes(String(x.id))).flatMap((x) => ((x.parts ?? []) as Json[]).filter((p) => p.role === 'cost.badge' || p.role === 'cost.rate' || p.brief === 'B10.5').map((p) => `${String(x.id)} ${String(p.brief)} ${String(p.role)}`));
    expect(costForm(table())).toEqual([]);
    const planted = clone(table());
    ((planted.sections as Json[]).find((x) => x.id === 'o2')!.parts as Json[]).push({ role: 'cost.rate', brief: 'B7', pending: 'estimated', task: 'task-277' });
    expect(costForm(planted)).toEqual(['o2 B7 cost.rate']);
  });
  it('a hidden option has no item and is not counted', () => {
    const s = sum({ ...response(), hidden: ['o2'] });
    // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 rows 7 and 40): the patch replaces the v21 hidden list, so the six renovation options are listed; prior pins o1, o3 to o8 and '7 options'.
    expect([...new Set((s.parts as Json[]).filter((p) => p.option).map((p) => p.option))]).toEqual(['o1', 'o3', 'o4', 'o5', 'o6', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13', 'o8']);
    expect(texts(s, 'heading')).toEqual(['12 options']);
  });
  it('a not-evaluated option is listed with the not-evaluated text and no size, no "Max build:" and no unit (FE-06)', () => {
    const s = sum({ ...response(), not_evaluated: ['o2'] });
    const of = (role: string): Json[] => (s.parts as Json[]).filter((p) => p.option === 'o2' && p.role === role);
    expect(of('item.value').map((p) => p.text)).toEqual(['Not yet evaluated']); // task-552 (MF-139; RR-1198, RR-1018); prior pin 'Not yet estimated'
    expect(of('item.max')).toEqual([]);
    expect(of('item.unit')).toEqual([]);
    expect(texts(s, 'heading')).toEqual(['7 options']); // task-138 (MF-141 C2, dated 2026-12-20; row 40): the six are hidden by the v21 fixture; prior pin '8 options'
  });
  it('with no drawn option the summary is left out (no empty "0 options" box)', () => {
    const planted = clone(reportCtx) as Json; // task-484: o5 to o8 are always drawn, so the empty case is proven on a table without them
    // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 8): + o9 to o13 in the planted drop list; prior list o5 to o8.
    const DROP = ['o5', 'o6', 'o7', 'o8', 'o9', 'o10', 'o11', 'o12', 'o13'];
    // task-560 (MF-148 C4, dated 2026-12-22; RR-1287): an ad section names its option, so the dropped options take their ad sections with them; prior filter: the id only.
    planted.page.sections = (planted.page.sections as Json[]).filter((s) => !DROP.includes(s.id) && !DROP.includes(s.option));
    const sm = (planted.page.sections as Json[]).find((s) => s.kind === 'summary') as Json;
    sm.parts = (sm.parts as Json[]).filter((p) => !DROP.includes(p.option));
    // task-506 (MF-110 stage 2), dated 2026-12-04: the v21 response now sends o5.nbr.answer and o7.nbr.answer, keys of the dropped sections, so the planted
    // response drops them too; prior: the v21 response as it is.
    const values = Object.fromEntries(Object.entries(response().values as Json).filter(([k]) => !/^o([5-9]|1[0-3])\./.test(k))); // task-138 (MF-141 C2, dated 2026-12-20): + o9 to o13; prior /^o[5-8]\./
    expect((buildPage({ ...response(), values, hidden: ['o1', 'o2', 'o3', 'o4'] }, planted as typeof reportCtx).sections as Json[]).some((s) => s.kind === 'summary')).toBe(false);
  });
  it('RED (planted): a ref to a role the option kind lacks, to an unknown option, a ref outside a summary, and a binding on a value part each throw RR-PAGE', () => {
    const a = T();
    (a.sections as Json[]).find((s) => s.kind === 'summary')!.parts.push({ role: 'item.value', brief: 'A4', option: 'o1', ref: 'no.such.role' });
    expect(has(problemsOf(() => buildPage(response(), withPage(a))), 'RR-PAGE summary.item.value: ref no.such.role is not a role')).toBe(true);
    const b = T();
    (b.sections as Json[]).find((s) => s.kind === 'summary')!.parts.push({ role: 'item.value', brief: 'A4', option: 'o14', ref: 'size.value' }); // task-138 (MF-141 C2, dated 2026-12-20): o9 is a section now; prior unknown option 'o9'
    expect(has(problemsOf(() => buildPage(response(), withPage(b))), 'RR-PAGE summary.item.value: a ref part names an option section id')).toBe(true);
    const c = T();
    (c.sections as Json[]).find((s) => s.id === 'o1')!.parts.push({ role: 'label', brief: 'B1', option: 'o1', ref: 'label' });
    expect(has(problemsOf(() => buildPage(response(), withPage(c))), 'RR-PAGE o1.label: a ref part is only in a summary section')).toBe(true);
  });
  it('assertPage RED: a ref part outside a summary, and a summary ref with no option, are refused', () => {
    const tree = clone(golden('web').rendered_tree) as Json;
    (tree.sections as Json[]).find((s) => s.kind === 'summary')!.parts.find((p: Json) => p.kind === 'ref').option = undefined;
    expect(problemsOf(() => assertPage(tree, reportCtx)).length).toBeGreaterThan(0);
    const t2 = clone(golden('web').rendered_tree) as Json;
    (t2.sections as Json[]).find((s) => s.kind === 'title')!.parts.push({ role: 'title', brief: 'A1', kind: 'ref', option: 'o1', ref: 'title', text: 'x' });
    expect(has(problemsOf(() => assertPage(t2, reportCtx)), 'RR-PAGE title.title: a ref part is only in a summary')).toBe(true);
  });
});

describe('P3c MF-83 (FE-42) the lot-view drawing part: server-built geometry, fail closed', () => {
  const DRAWN = {
    state: 'drawn',
    outline: [[100, 100], [900, 100], [900, 900], [100, 900]],
    edges: [{ class: 'front', line: [[100, 900], [900, 900]] }, { class: 'side', line: [[900, 900], [900, 100]] }, { class: 'rear', line: [[900, 100], [100, 100]] }, { class: 'side', line: [[100, 100], [100, 900]] }],
    envelope: [[200, 200], [800, 200], [800, 800], [200, 800]],
  };
  const lot = (resp: Json): Json[] => ((buildPage(resp, reportCtx).sections as Json[]).find((s) => s.id === 'o1') as Json).parts.filter((p: Json) => p.role.startsWith('lotview.'));
  const roles = (resp: Json): string[] => lot(resp).map((p) => p.role);
  const withD = (d: unknown): Json => ({ ...response(), drawings: { o1: d } });
  it('data absent: no drawing, no label, no note, no caption on any option (the panel is left out)', () => {
    for (const r of [response(), { ...response(), drawings: {} }, { ...response(), drawings: { o1: null } }]) expect(roles(r)).toEqual([]);
  });
  it('drawn: label+drawing, then the caption; the drawing part carries the geometry as sent and its text is the content label', () => {
    const l = lot(withD(DRAWN));
    expect(l.map((p) => p.role)).toEqual(['lotview.above', 'lotview.caption']);
    expect(l[0]).toMatchObject({ kind: 'drawing', text: 'From above', drawing: DRAWN });
    expect(l[1]).toMatchObject({ kind: 'content', text: 'Not from a survey. Illustrative.' });
  });
  it('each outline state shows its own ruled fallback line (shape, edges, unevaluated) and the one caption; never the other lines', () => {
    const lines: Record<string, string> = { outline_shape: 'Irregular lot: setbacks listed in details', outline_edges: 'Lot edges unclear: setbacks listed in details', outline_unevaluated: 'Some setbacks not worked out yet: listed in details' };
    for (const [state, text] of Object.entries(lines)) {
      const l = lot(withD({ ...DRAWN, state, envelope: undefined }));
      expect(l.map((p) => p.role), state).toEqual(['lotview.above', 'lotview.note', 'lotview.caption']);
      expect(l[1]!.text, state).toBe(text);
    }
  });
  it('fail closed: an unknown state, a coordinate outside 0..1000, a non-number, too few points, an unknown edge class, an edge/outline count mismatch or a bad envelope drops the WHOLE entry', () => {
    const bad: unknown[] = [
      { ...DRAWN, state: 'maybe' }, { ...DRAWN, outline: [[100, 100], [1001, 100], [900, 900], [100, 900]] }, { ...DRAWN, outline: [[100, 100], [-1, 100], [900, 900], [100, 900]] },
      { ...DRAWN, outline: [[100, 100], ['9', 100], [900, 900], [100, 900]] }, { ...DRAWN, outline: [[100, 100], [900, 100]] }, { ...DRAWN, edges: [{ class: 'back', line: [[1, 1], [2, 2]] }, ...DRAWN.edges.slice(1)] },
      { ...DRAWN, edges: DRAWN.edges.slice(1) }, { ...DRAWN, envelope: [[0, 0], [2000, 0], [5, 5]] }, 'drawn', [], 42,
    ];
    for (const d of bad) expect(roles(withD(d)), JSON.stringify(d).slice(0, 60)).toEqual([]);
  });
  it('a drawings key that is not an object, or names a section that is not an option, throws RR-PAGE (a stray key is a defect, not silent dead data)', () => {
    expect(has(problemsOf(() => buildPage({ ...response(), drawings: [] }, reportCtx)), 'RR-PAGE response: drawings is not an object')).toBe(true);
    expect(has(problemsOf(() => buildPage({ ...response(), drawings: { lot: DRAWN } }, reportCtx)), 'RR-PAGE drawings lot: not an option section id')).toBe(true);
  });
  it('assertPage: a drawing part with invalid geometry, or outside the option kind, is refused', () => {
    const tree = clone(buildPage(withD(DRAWN), reportCtx)) as Json;
    const o1 = (tree.sections as Json[]).find((s) => s.id === 'o1')!;
    (o1.parts as Json[]).find((p) => p.kind === 'drawing')!.drawing.outline[1] = [5000, 5];
    expect(has(problemsOf(() => assertPage(tree, reportCtx)), 'RR-PAGE o1.lotview.above: drawing geometry is not valid')).toBe(true);
    const t2 = clone(buildPage(withD(DRAWN), reportCtx)) as Json;
    (t2.sections as Json[]).find((s) => s.kind === 'title')!.parts.push({ role: 'title', brief: 'A1', kind: 'drawing', content: 'page.title', text: 'x', drawing: DRAWN });
    expect(has(problemsOf(() => assertPage(t2, reportCtx)), 'RR-PAGE title.title: a drawing part is only in an option section')).toBe(true);
  });
  it('the table: drawing parts need a drawing state, the table names no coordinate, and the caption is one key for every state', () => {
    const ps = ((table().sections as Json[]).find((s) => s.id === 'o1')!.parts as Json[]).filter((p) => p.role.startsWith('lotview.'));
    expect(ps.length).toBeGreaterThan(0);
    for (const p of ps) expect(Array.isArray(p.needs) && p.needs.length > 0, p.role).toBe(true);
    expect(ps.filter((p) => p.role === 'lotview.caption').map((p) => p.needs.length)).toEqual([4]);
  });
});

describe('P3b MF-83 (FE-43) details_view: a second closed layout key, no existing value moves', () => {
  const L = reportCtx.layout as Json;
  it('the closed set is inline | sheet; web and mobile open See details as a sheet, admin and pdf keep it inline', () => {
    expect(L.closed.details_view).toEqual(['inline', 'sheet']);
    expect(Object.fromEntries((TARGETS as string[]).map((t) => [t, L.targets[t].details_view]))).toEqual({ mobile: 'sheet', web: 'sheet', admin: 'inline', pdf: 'inline' });
  });
  it('the existing details values are unchanged (the six readers of collapsed keep their meaning)', () => {
    expect(Object.fromEntries((TARGETS as string[]).map((t) => [t, L.targets[t].details]))).toEqual({ mobile: 'collapsed', web: 'collapsed', admin: 'expanded', pdf: 'expanded' });
  });
  it('pageViewOf carries the row verbatim, so every target sees its details_view', () => {
    for (const t of TARGETS as string[]) expect((pageViewOf(golden(t).rendered_tree, { target: t }, reportCtx) as Json).layout.details_view, t).toBe(L.targets[t].details_view);
  });
});

describe('P3 pageViewOf: the layout row', () => {
  it('an unknown target throws RR-TARGET', () => {
    expect(has(problemsOf(() => pageViewOf(golden('web').rendered_tree, { target: 'tv' }, reportCtx)), 'RR-TARGET')).toBe(true);
  });
  for (const t of TARGETS as string[]) {
    it(`${t}: the view carries the target's layout row`, () => {
      const v = pageViewOf(golden(t).rendered_tree, { target: t }, reportCtx) as Json;
      expect(v.layout).toEqual((reportCtx.layout as Json).targets[t]);
      // D-K: a section the page table marks with a `details` value is drawn only on rows with that value; every other section is kept, in order.
      const only = new Map((table().sections as Json[]).filter((s) => s.details !== undefined).map((s) => [s.id, s.details]));
      const kept = (golden(t).rendered_tree.sections as Json[]).filter((s) => !only.has(s.id) || only.get(s.id) === v.layout.details);
      expect(v.sections).toEqual(kept);
    });
  }
});

// MF-57 and MF-38 follow-ups (operator 2026-11-11, verbatim "y to all as built"; record ~/Buildo-scratch/mcfrontend/MF-57/decisions.md bottom).
describe('P4 the 2026-11-11 rulings: D-J unit part, D-K expanded rows, MF-38 picture', () => {
  const options = (): Json[] => (table().sections as Json[]).filter((s) => s.kind === 'option');
  it('D-J: every tile value bound to an area field has its unit as its own value part on the same field and rule (no screen maths)', () => {
    let n = 0;
    for (const s of options()) for (const pre of ['size', 'unit']) {
      const v = (s.parts as Json[]).find((p) => p.role === `${pre}.value`);
      if (!v || v.field === undefined) continue;
      const u = (s.parts as Json[]).find((p) => p.role === `${pre}.unit`) as Json;
      expect(u, `${s.id} ${pre}.unit`).toBeDefined();
      expect([u.field, u.rule, u.brief]).toEqual([v.field, v.rule, v.brief]);
      expect(u.key).toBe(`${s.id}.${pre}.unit`);
      n += 1;
    }
    // task-138 (MF-141 C2, dated 2026-12-20): + the size of the six renovation options (o7, o9 to o13), each with its unit part; prior pin 6.
    expect(n).toBe(12); // o1 size, o2 size, o3 size, o3 size per unit; task-484: o4 size; task-132 C2 (dated 2026-12-19): o4 Suite Size (flat arm first); prior pin 5
  });
  it('D-J: the producer sends the number and the unit as two server-formatted strings; the page shows each as sent', () => {
    const tree = buildPage(response(), reportCtx);
    const pv = parts(tree).filter((p) => /[.](size|unit)[.](value|unit)$/.test(String(p.key)));
    expect(pv.length).toBe(10); // task-484: + o4 size value and unit (not in the synthetic response: the dash)
    // task-484 round 2 (out-code-review-p8#3): only o4's two keys may be unsent (the synthetic response has no o4 size); any other missing key fails here
    const unsent = pv.map((p) => String(p.key)).filter((k) => response().values[k] === undefined).sort();
    expect(unsent).toEqual(['o4.size.unit', 'o4.size.value']);
    for (const p of pv) {
      if (unsent.includes(String(p.key))) { expect(p.text, p.key).toBe(reportCtx.content.states.null_value); continue; }
      expect(p.text, p.key).toBe(response().values[p.key]);
      if (String(p.key).endsWith('.unit')) expect(p.text).toBe('sq ft');
      else expect(p.text.includes('sq ft'), p.key).toBe(false);
    }
  });
  it('D-J: a null number and a null unit each show the declared null dash in their own part (no screen logic joins them)', () => {
    const r = clone(response());
    r.values['o1.size.value'] = null;
    r.values['o1.size.unit'] = null;
    const ps = parts(buildPage(r, reportCtx));
    for (const k of ['o1.size.value', 'o1.size.unit']) expect((ps.find((p) => p.key === k) as Json).text, k).toBe(reportCtx.content.states.null_value);
  });
  it('D-K: the table marks exactly the lot-size box and the sheet as drawn only where details is collapsed (a closed layout value)', () => {
    const marked = (table().sections as Json[]).filter((s) => s.details !== undefined).map((s) => [s.kind, s.details]);
    expect(marked).toEqual([['lot_size', 'collapsed'], ['sheet', 'collapsed']]);
    for (const [, d] of marked) expect((reportCtx.layout as Json).closed.details).toContain(d);
  });
  it('D-K: expanded rows (admin, pdf) leave out the lot-size box and the sheet; collapsed rows (mobile, web) keep them; no target is named', () => {
    for (const t of TARGETS as string[]) {
      const v = pageViewOf(golden(t).rendered_tree, { target: t }, reportCtx) as Json;
      const kinds = (v.sections as Json[]).map((s) => s.kind);
      const expanded = (reportCtx.layout as Json).targets[t].details === 'expanded';
      expect(kinds.includes('lot_size'), t).toBe(!expanded);
      expect(kinds.includes('sheet'), t).toBe(!expanded);
    }
    // Exact kinds per row (panel fold B: an independent count, not the filter re-implemented).
    // task-132 (MF-119 C3, dated 2026-12-19; plan section 9 point A; RR-1018): legal before lot_facts; prior: lot_facts, legal.
    // task-138 (MF-141 C2, dated 2026-12-20; RR-1228): the v21 golden hides the six renovation options, so Options 1 to 6 and 8 draw; prior list held six options after the ad.
    // task-560 (MF-148 C4, dated 2026-12-22; RR-1287, RR-1270 item 4): an ad follows each shown option (the v21 response carries the one shared field); prior pin ['title', 'address', 'summary', 'option', 'lot_size', 'option', 'ad', 'option' x5, 'legal', 'lot_facts', 'footer', 'sheet'].
    const KINDS = ['title', 'address', 'summary', 'option', 'lot_size', 'ad', 'option', 'ad', 'option', 'ad', 'option', 'ad', 'option', 'ad', 'option', 'ad', 'option', 'ad', 'legal', 'lot_facts', 'footer', 'sheet'];
    for (const t of TARGETS as string[]) {
      const v = pageViewOf(golden(t).rendered_tree, { target: t }, reportCtx) as Json;
      const expanded = (reportCtx.layout as Json).targets[t].details === 'expanded';
      expect((v.sections as Json[]).map((s) => s.kind), t).toEqual(expanded ? KINDS.filter((k) => k !== 'lot_size' && k !== 'sheet') : KINDS);
    }
    const c = clone(reportCtx) as Json;
    c.layout.targets.web.details = 'expanded'; // the layout row decides, not the target name
    expect((pageViewOf(golden('web').rendered_tree, { target: 'web' }, c).sections as Json[]).some((s) => s.kind === 'lot_size')).toBe(false);
  });
  it('D-K: a table details value outside the layout closed set throws RR-PAGE', () => {
    const c = clone(reportCtx) as Json;
    ((c.page.sections as Json[]).find((s) => s.kind === 'sheet') as Json).details = 'folded';
    expect(has(problemsOf(() => pageViewOf(golden('web').rendered_tree, { target: 'web' }, c)), 'RR-PAGE sheet: details folded')).toBe(true);
  });
  // task-485 (MF-130, dated 2026-12-10; plan section 4 "B4 is in frames, and the MF-38 B4 test is rewritten to read B4 from frames"; departure ruling 5):
  // the caption is the page TEXT picture.caption, never a page part.
  it('MF-38: no option carries a caption part; B4 is a built frame whose why keeps MF-44, MF-22 and caption_default and names picture.caption', () => {
    for (const s of options()) expect((s.parts as Json[]).some((p) => p.role === 'picture.caption' || p.brief === 'B4'), s.id).toBe(false);
    expect((table().kinds as Json).option).not.toContain('picture.caption');
    expect((table().owed as Json[]).find((x) => x.brief === 'B4'), 'B4 not owed').toBeUndefined();
    const b4 = (table().frames as Json[]).find((x) => x.brief === 'B4') as Json;
    expect(b4, 'B4 frame').toBeDefined();
    for (const w of ['MF-44', 'MF-22', 'caption_default', 'picture.caption']) expect(String(b4.why)).toContain(w);
    expect(String(reportCtx.content.illustrations.caption_default)).toBe('Illustrative — not this lot');
    expect(String((reportCtx.content.page as Json)['picture.caption'])).toBe('Not from a survey. Illustrative.');
  });
  it('task-485: A4 is a built frame (no owed entry), and A0 says the column widens from 768 px', () => {
    expect((table().owed as Json[]).find((x) => x.brief === 'A4'), 'A4 not owed').toBeUndefined();
    expect((table().frames as Json[]).find((x) => x.brief === 'A4'), 'A4 frame').toBeDefined();
    expect(String((table().frames as Json[]).find((x) => x.brief === 'A0')?.why)).toContain('768 px');
  });
  // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 9; acceptance 4): the six renovation options carry no label and no number part (the mock has none); Option 8 keeps 8; prior title
  // 'task-485: every option carries one number part right after its label, its text the option number, from the content key option.<id>.number'.
  it('task-485: every option but the six renovation options carries one number part right after its label, its text the option number, from the content key option.<id>.number', () => {
    expect((table().kinds as Json).option).toContain('number');
    const RENO = ['o7', 'o9', 'o10', 'o11', 'o12', 'o13'];
    expect(options().map((s) => s.id)).toEqual(['o1', 'o2', 'o3', 'o4', 'o5', 'o6', ...RENO, 'o8']);
    for (const s of options().filter((x) => RENO.includes(String(x.id)))) expect([s.id, (s.parts as Json[]).filter((p) => p.role === 'number' || p.role === 'label').length]).toEqual([s.id, 0]);
    for (const s of options().filter((x) => !RENO.includes(String(x.id)))) {
      const ps = s.parts as Json[];
      const i = ps.findIndex((p) => p.role === 'number');
      expect([s.id, i, ps[i]?.content, ps.filter((p) => p.role === 'number').length]).toEqual([s.id, 1, `option.${s.id}.number`, 1]);
      expect([s.id, String((reportCtx.content.page as Json)[`option.${s.id}.number`])]).toEqual([s.id, s.id.slice(1)]);
    }
  });
  // task-485 output review round 1, out-code-review-p5#1 (grounder Sonnet-Out-G485, MED, dated 2026-12-10): the landing sample's cloned Options 4 to 8 carried
  // their source option's number part (option.o1.number or option.o3.number, text 1 or 3). The number is filled per cloned option in the sample's illustrative
  // input, as label and title are; a filled part carries its text and no content key, a built one keeps option.<id>.number.
  // task-138 (MF-141 C2, dated 2026-12-20; RR-1227): the sample draws thirteen options; the six renovation options carry no number part; prior title 'task-485: the landing sample draws eight
  // options, each with one number part whose text is its own number, never a cloned option\'s' and pin o1 to o8.
  it('task-485: the landing sample draws thirteen options; each but the six renovation options has one number part whose text is its own number, never a cloned option\'s', () => {
    const sample = JSON.parse(fs.readFileSync(path.join(ROOT, LANDING_SAMPLE), 'utf8')) as Json;
    const RENO = ['o7', 'o9', 'o10', 'o11', 'o12', 'o13'];
    const all = (sample.rendered_tree.sections as Json[]).filter((s) => s.kind === 'option');
    expect(all.map((s) => s.id)).toEqual(['o1', 'o2', 'o3', 'o4', 'o5', 'o6', ...RENO, 'o8']);
    for (const s of all.filter((x) => RENO.includes(String(x.id)))) expect([s.id, (s.parts as Json[]).filter((p) => p.role === 'number').length]).toEqual([s.id, 0]);
    const opts = all.filter((x) => !RENO.includes(String(x.id)));
    for (const s of opts) {
      const nums = (s.parts as Json[]).filter((p) => p.role === 'number');
      expect([s.id, nums.length, nums[0]?.text, nums[0]?.content ?? `option.${s.id}.number`]).toEqual([s.id, 1, s.id.slice(1), `option.${s.id}.number`]);
    }
  });
});

describe('P5 MF-19 plan v3: the sheet takes width and depth and the closed role link (Spec 128 section 4 dated note 2026-11-15)', () => {
  const sheet = (): Json => (table().sections as Json[]).find((s) => s.kind === 'sheet')!;
  it('the closed sheet role list: ft / m replace the two area units, link joins; width then depth in the repeated label and placeholder roles', () => {
    const roles = (table().kinds as Json).sheet as string[];
    expect(roles).toEqual(['title', 'body', 'record.label', 'record.value', 'input.label', 'input.placeholder', 'unit.ft', 'unit.m', 'error', 'link', 'note', 'submit', 'cancel']);
    expect(roles).not.toContain('unit.sqft');
    const ps = sheet().parts as Json[];
    expect(ps.map((p) => p.role).filter((r) => r === 'input.label' || r === 'input.placeholder')).toEqual(['input.label', 'input.placeholder', 'input.label', 'input.placeholder']);
    expect(ps.filter((p) => p.role === 'input.label').map((p) => p.content)).toEqual(['sheet.width_label', 'sheet.depth_label']);
  });
  it('every sheet part role is in the closed list (a planted unknown role is not)', () => {
    const roles = (table().kinds as Json).sheet as string[];
    for (const p of sheet().parts as Json[]) expect(roles).toContain(p.role);
    expect(roles).not.toContain('button');
  });
  it('the link part is a text part bound to the ruled words (no href, no action) and the page text carries the R-2 sheet words', () => {
    const link = (sheet().parts as Json[]).find((p) => p.role === 'link')!;
    expect(Object.keys(link).sort()).toEqual(['brief', 'content', 'role']);
    const page = (JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/surfaces/_schema/report-presentation.json'), 'utf8')).page) as Record<string, string>;
    expect(page[link.content]).toBe('My lot isn\'t a rectangle — enter the area instead');
    expect(page['sheet.link_dims']).toBe('Enter width and depth instead');
    expect([page['sheet.width_label'], page['sheet.width_placeholder'], page['sheet.depth_label'], page['sheet.depth_placeholder'], page['sheet.unit_ft'], page['sheet.unit_m']]).toEqual(['Lot width (frontage)', 'e.g. 50', 'Lot depth', 'e.g. 120', 'ft', 'm']);
    expect(page['sheet.p']).toBe('Use the lot width and depth from your survey. They replace the City lot record for this report, and every option is recalculated.');
    expect(page['sheet.err_side_ft']).toBe('Enter a {side} between {lo} and {hi} ft.');
    expect(page['sheet.err_dims_area_sqft']).toBe('Those numbers give a lot size of {area}, outside {lo} to {hi} sq ft. Check the numbers and the unit.');
    expect(page['sheet.err_range_sqft']).toBe('Enter a lot size between {lo} and {hi} sq ft.'); // the area link keeps the v2 messages
  });
  it('the collapsed web and mobile views carry the sheet with the link part; every one of its parts is placed (the mobile binding throws on a dropped part)', () => {
    for (const t of ['web', 'mobile']) {
      const sec = ((golden(t).tree ?? golden(t)) as Json).sections?.find?.((s: Json) => s.kind === 'sheet');
      if (sec) expect((sec.parts as Json[]).some((p) => p.role === 'link')).toBe(true);
    }
  });
});

// task-491 (MF-108; RR-0663 "Absolutely  - approved Recommendation: the fitted house"; RR-0703 items 1 to 3; RR-0706; RR-0646 "the report should be a schema
// and match to the existing database fields"): the Options 1 and 2 size sheet. Option 2 (flat) reads the stored fitted house rows; Option 1 (pitched) has no
// pitched fitted row (task-495 builds it) so its fitted rows read Not yet available, except the front setback actually used (no roof form). Lengths use the one
// length rule len_ft_m_paren (feet first, metres in brackets). B9.16 (side setbacks) and the version line have no source kind (RR-0661 A2).
type SizeRow = [brief: string, field: string | null, rule: string | null, key: string | null];
// task-522 (MF-127 commit 1, dated 2026-12-07; RR-0867 item 3 and RR-0794 as a Reading, draft v3 B-current.html:1806): the three lot rows first (R+15) and
// Buildable width (B9.21) after Footprint, on both options; prior tables: from B9.1 to B9.19 without them (13 rows each).
const O2_SIZE: SizeRow[] = [
  ['R+15', 'is_heritage_designated', 'yes_no', 'o2.row.heritage'],
  ['R+15', 'is_in_ravine_protection_area', 'yes_no', 'o2.row.ravine'],
  ['R+15', 'is_corner_lot', 'yes_no', 'o2.row.corner'],
  ['B9.1', 'gfa_flat_m2', 'area_sqft_m2_paren', 'o2.row.max'],
  ['B9.2', 'storeys_fit', 'int', 'o2.row.storeys'],
  ['B9.2', 'wall_storeys_fit', 'int', 'o2.row.wall_storeys'],
  ['B9.3', 'height_fit_m', 'len_ft_m_paren', 'o2.row.height'],
  ['B9.11', 'footprint_fit_m2', 'area_sqft_m2_paren', 'o2.row.footprint'],
  ['B9.21', 'front_rear_wall_width_m', 'len_ft_m_paren', 'o2.row.buildable_width'],
  ['B9.12', null, null, null], ['B9.13', null, null, null],
  ['B9.14', 'front_setback_used_m', 'len_ft_m_paren', 'o2.row.front'],
  ['B9.15', 'rear_yard_fit_m', 'len_ft_m_paren', 'o2.row.rear'],
  ['B9.16', null, null, null],
  ['B9.17', 'depth_fit_m', 'len_ft_m_paren', 'o2.row.depth'],
  ['B9.18', 'main_wall_height_fit_m', 'len_ft_m_paren', 'o2.row.main_wall'],
  ['B9.19', 'units_max', 'int', 'o2.row.homes'],
];
// task-503 (MF-113; RR-0777 b "it should show them all amoung other numbers"), dated 2026-12-06, prior form: Option 1 rows B9.2, B9.3, B9.11, B9.15,
// B9.17 and B9.18 pending (no pitched fitted row). Option 1 now reads the pitched fitted rows task-495 stores, in the Option 2 forms (T2).
const O1_SIZE: SizeRow[] = [
  ['R+15', 'is_heritage_designated', 'yes_no', 'o1.row.heritage'],
  ['R+15', 'is_in_ravine_protection_area', 'yes_no', 'o1.row.ravine'],
  ['R+15', 'is_corner_lot', 'yes_no', 'o1.row.corner'],
  ['B9.1', 'gfa_pitched_m2', 'area_sqft_m2_paren', 'o1.row.max'],
  ['B9.2', 'storeys_fit_pitched', 'int', 'o1.row.storeys'],
  ['B9.2', 'wall_storeys_fit_pitched', 'int', 'o1.row.wall_storeys'],
  ['B9.3', 'height_fit_pitched_m', 'len_ft_m_paren', 'o1.row.height'],
  ['B9.11', 'footprint_fit_pitched_m2', 'area_sqft_m2_paren', 'o1.row.footprint'],
  ['B9.21', 'front_rear_wall_width_m', 'len_ft_m_paren', 'o1.row.buildable_width'],
  ['B9.12', null, null, null], ['B9.13', null, null, null],
  ['B9.14', 'front_setback_used_m', 'len_ft_m_paren', 'o1.row.front'],
  ['B9.15', 'rear_yard_fit_pitched_m', 'len_ft_m_paren', 'o1.row.rear'],
  ['B9.16', null, null, null],
  ['B9.17', 'depth_fit_pitched_m', 'len_ft_m_paren', 'o1.row.depth'],
  ['B9.18', 'main_wall_height_fit_pitched_m', 'len_ft_m_paren', 'o1.row.main_wall'],
  ['B9.19', 'units_max', 'int', 'o1.row.homes'],
];
const sizeRowsOf = (t: Json, id: string): SizeRow[] => (((t.sections as Json[]).find((s) => s.id === id) as Json).parts as Json[])
  .filter((p) => p.role === 'size.row.value').map((p) => [String(p.brief), p.field ?? null, p.rule ?? null, p.key ?? null]);
/** Every way the size rows of Options 1 and 2 differ from the field table (empty = the table holds). */
const sizeSheetProblems = (t: Json): string[] => {
  const out: string[] = [];
  for (const [id, want] of [['o1', O1_SIZE], ['o2', O2_SIZE]] as Array<[string, SizeRow[]]>) {
    const got = sizeRowsOf(t, id);
    if (got.length !== want.length) out.push(`${id}: ${got.length} size rows, want ${want.length}`);
    want.forEach((w, i) => { if (JSON.stringify(got[i]) !== JSON.stringify(w)) out.push(`${id} row ${i}: ${JSON.stringify(got[i])} want ${JSON.stringify(w)}`); });
  }
  return out;
};
describe('task-491 size sheet: Options 1 and 2 read the stored field the field table names (AC #1)', () => {
  const sec = (t: Json, id: string): Json[] => ((t.sections as Json[]).find((s) => s.id === id) as Json).parts as Json[];
  it('(a) the Option 2 size rows bind the fitted fields with the length rule; (b) the Option 1 rows bind the pitched fitted fields, Front bound', () => {
    expect(sizeSheetProblems(table())).toEqual([]);
    // task-522 (dated 2026-12-07): re-pinned by label name, not by index (three lot rows now come first); prior pin labels.slice(1, 4).
    const labels = sec(table(), 'o2').filter((p) => p.role === 'size.row.label').map((p) => p.content);
    const at = labels.indexOf('row.storeys');
    expect(labels.slice(at, at + 3)).toEqual(['row.storeys', 'row.wall_storeys', 'row.height']);
    expect(labels.slice(0, 3)).toEqual(['lot.heritage', 'lot.ravine', 'lot.corner']);
  });
  // task-503 T3 (MF-113), dated 2026-12-06, prior test: every Option 1 fitted row waited with available, naming MF-108, RR-0703 and task-495.
  // task-522 (dated 2026-12-07): the version line is bound (FE-64 second member), so four wait; prior pin: five, the fifth size.panel.ver available.
  // task-520 (MF-125 C1, dated 2026-12-11): the face Sides is bound, so three wait; prior pin: four, the first above.row.value B9.16 available.
  it('(b) T3 the ONE pending set: among the Option 1 face values, size rows and version line exactly three wait, and none names task-495', () => {
    const roles = ['above.row.value', 'side.row.value', 'size.row.value', 'size.panel.ver'];
    const pend = sec(table(), 'o1').filter((p) => roles.includes(p.role) && p.pending !== undefined);
    expect(pend.map((p) => [p.role, p.brief, p.pending])).toEqual([
      ['size.row.value', 'B9.12', 'estimated'],
      ['size.row.value', 'B9.13', 'estimated'],
      ['size.row.value', 'B9.16', 'available'],
    ]);
    for (const p of sec(table(), 'o1')) expect(String(p.why ?? ''), JSON.stringify(p)).not.toContain('task-495');
  });
  // task-522 (dated 2026-12-07): the version line is bound (bylaw_version, rule version_line) and is the last part of the sheet; B9.16 stays pending until
  // task-520. Prior test: B9.16 and the version line both read Not yet available.
  // task-520 (MF-125 C1, dated 2026-12-11; RR-0868): the size-sheet B9.16 row is NO TASK (not a gap: c5 draws Sides on the face and in the list only), not a
  // task-520 gap; it stays Not yet available. Prior title: (c) B9.16 reads Not yet available on both options (task-520).
  it('(c) the size-sheet B9.16 row reads the pending text available on both options, NO TASK (not a gap, RR-0868); the version line is bound', () => {
    for (const id of ['o1', 'o2']) {
      const ps = sec(table(), id).filter((p) => p.role === 'size.row.value' && p.brief === 'B9.16');
      expect(ps.map((p) => p.pending), id).toEqual(['available']);
      expect(ps.map((p) => String(p.task).startsWith('NO TASK (not a gap')), id).toEqual([true]);
      const ver = sec(table(), id).find((p) => p.role === 'size.panel.ver') as Json;
      expect([ver.field, ver.rule, ver.key, ver.pending], id).toEqual(['bylaw_version', 'version_line', `${id}.size.ver`, undefined]);
    }
    expect(reportCtx.content.page[(table().pending_texts as Json).available]).toBe('Not yet evaluated'); // task-552 (MF-139; RR-1198); prior pin 'Not yet available'
  });
  it('(d) RED (planted): a copy binding Option 1 Storeys to storeys_fit, or Option 2 Storeys to storeys_max, is refused', () => {
    const a = clone(table());
    Object.assign(sec(a, 'o1').filter((p) => p.role === 'size.row.value' && p.brief === 'B9.2')[0] as Json, { field: 'storeys_fit', rule: 'int', key: 'o1.row.storeys', pending: undefined });
    // task-522 (dated 2026-12-07): re-indexed, Storeys is size row 4 after the three lot rows and Max build size; prior index 1.
    expect(sizeSheetProblems(a).some((x) => x.startsWith('o1 row 4:'))).toBe(true);
    const b = clone(table());
    (sec(b, 'o2').find((p) => p.key === 'o2.row.storeys') as Json).field = 'storeys_max';
    expect(sizeSheetProblems(b)).toEqual([expect.stringMatching(/^o2 row 4:/)]);
  });
  it('the About this lot frontage and depth take the same length rule (RR-0706); no page part binds len2', () => {
    expect(sec(table(), 'lot').filter((p) => p.field === 'frontage_m' || p.field === 'depth_m').map((p) => p.rule)).toEqual(['len_ft_m_paren', 'len_ft_m_paren']);
    expect(parts(table()).some((p) => p.rule === 'len2')).toBe(false);
  });
});

// task-522 (MF-127 commit 1, dated 2026-12-07; RR-0867 item 3 "scope - yes" and RR-0794 "obviously the current one" as a Reading of draft v3): the Options 1
// and 2 size-sheet rows and words. Front setback reads Front yard with "(estimated)" after the value (B9.14.1, role size.row.sub, shown when yard_<o>);
// the tile sub-line is "(estimate)" (open-questions.md:1087); the brief pattern takes B9.14.1 and R+15.
describe('task-522 the Options 1 and 2 size sheet rows and words', () => {
  const sec = (t: Json, id: string): Json[] => ((t.sections as Json[]).find((s) => s.id === id) as Json).parts as Json[];
  const briefOk = (b: string): boolean => new RegExp((reportCtx as unknown as { pageSchema: Json }).pageSchema.$defs.brief.pattern).test(b);
  it('B9.14 reads Front yard; the sub part (estimated) follows its value, when yard_<o>; size.row.sub is an option role', () => {
    for (const id of ['o1', 'o2']) {
      const ps = sec(table(), id);
      const v = ps.findIndex((p) => p.key === `${id}.row.front`);
      expect(ps[v - 1]).toEqual({ role: 'size.row.label', brief: 'B9.14', content: 'row.front_yard' });
      expect(ps[v + 1]).toEqual({ role: 'size.row.sub', brief: 'B9.14.1', content: 'row.estimated', when: `yard_${id}` });
    }
    expect((table().kinds as Json).option).toContain('size.row.sub');
    expect([pageTexts()['row.front_yard'], pageTexts()['row.estimated'], pageTexts()['row.buildable_width']]).toEqual(['Front yard', '(estimated)', 'Buildable width']);
  });
  it('RED (planted): a page-text key row.front_setback that comes back, or a part that names it, is refused', () => {
    expect(Object.hasOwn(pageTexts(), 'row.front_setback')).toBe(false);
    expect(parts(table()).some((p) => p.content === 'row.front_setback')).toBe(false);
    const t = clone(table());
    (sec(t, 'o1').find((p) => p.content === 'row.front_yard') as Json).content = 'row.front_setback';
    expect(contentProblems(t, pageTexts())).toEqual(['B9.14 size.row.label: no page text row.front_setback']);
  });
  it('the brief pattern both ways: R+15 and B9.14.1 pass; B9.14.1.2, R15, R+ and I1 fail', () => {
    expect(['R+15', 'B9.14.1', 'B9.21', 'B9'].map(briefOk)).toEqual([true, true, true, true]);
    expect(['B9.14.1.2', 'R15', 'R+', 'I1'].map(briefOk)).toEqual([false, false, false, false]);
    const tree = buildPage(clone(response()), reportCtx);
    expect(() => assertPage(tree, reportCtx)).not.toThrow();
    for (const bad of ['B9.14.1.2', 'R15', 'R+', 'I1']) {
      const planted = clone(tree);
      ((planted.sections as Json[]).find((s) => s.id === 'o1') as Json).parts[0].brief = bad;
      expect(() => assertPage(planted, reportCtx), bad).toThrow(/RR-SCHEMA/);
    }
  });
  it('the o1 and o2 tiles read Total build cost and (estimate)', () => {
    for (const id of ['o1', 'o2']) {
      const ps = sec(table(), id);
      expect([ps.find((p) => p.role === 'cost.label')?.content, ps.find((p) => p.role === 'cost.sub')?.content]).toEqual(['tile.cost.label', 'tile.cost.sub']);
    }
    expect([pageTexts()['tile.cost.label'], pageTexts()['tile.cost.sub']]).toEqual(['Total build cost', '(estimate)']); // task-552 (MF-139; RR-1181); prior pin 'Cost to Build'
  });
  it('the version line reads the exact string on a built tree, and is the last part of the o1 and o2 sheets before the hide button', () => {
    const tree = buildPage(clone(response()), reportCtx);
    for (const id of ['o1', 'o2']) {
      const ps = ((tree.sections as Json[]).find((s) => s.id === id) as Json).parts as Json[];
      expect(ps.find((p) => p.role === 'size.panel.ver')?.text, id).toBe('Calculated 11 Nov 2026 · by-law data version 4e7ea5d1');
      const sizeParts = ps.filter((p) => String(p.role).startsWith('size.row.') || p.role === 'size.panel.ver');
      expect(sizeParts.at(-1)?.role, id).toBe('size.panel.ver');
    }
  });
  const stored = (o: Record<string, number | null>): StoredRow[] => [
    makeStoredScenarioRow({ ...CURRENT_SEED_SHAS }),
    ...Object.entries(o).map(([field_id, v]) => makeStoredScenarioRow({ ...CURRENT_SEED_SHAS, field_id, status: v === null ? 'not_evaluated' : 'computed', value: v === null ? null : String(v), reason: v === null ? 'planted' : null })),
  ];
  const project = (o: Record<string, number | null>, cols: Record<string, unknown> = {}) =>
    projectStoredPage({ lot: { id: 522, parcel_id: 'T522', address: null, zoning: null, columns: { lot_size_sqm: '300', ...cols } }, stamp: makeLotStamp(), rows: stored(o), current: CURRENT_SEED_SHAS }).response;
  it('RED: no stored front_setback_used_m row shows the dash alone (yard false); a stored value sets yard true', () => {
    const none = project({ front_setback_used_m: null });
    expect([Object.hasOwn(none.values, 'o1.row.front'), none.flags.yard_o1, none.flags.yard_o2]).toEqual([false, false, false]);
    const some = project({ front_setback_used_m: 4.37 });
    expect([some.values['o2.row.front'], some.flags.yard_o2]).toEqual(['14.3 ft (4.37 m)', true]);
  });
  it('RED: no stored front_rear_wall_width_m row shows the dash on Buildable width for both options; a stored 0 shows 0.0 ft (0.00 m), unclamped', () => {
    const none = project({ front_rear_wall_width_m: null });
    expect(['o1.row.buildable_width', 'o2.row.buildable_width'].some((k) => Object.hasOwn(none.values, k))).toBe(false);
    const zero = project({ front_rear_wall_width_m: 0 });
    expect(zero.values['o2.row.buildable_width']).toBe('0.0 ft (0.00 m)');
  });
  it('RED: Corner lot with null lineage (the read nulls it) shows the dash on F7 and on the o1 and o2 Corner lot rows; a checked lot reads Yes or No', () => {
    const nul = project({}, { is_corner_lot: null });
    const f7 = pageBindings().find((b) => b.section === 'lot' && b.field === 'is_corner_lot')?.key as string;
    expect([f7, 'o1.row.corner', 'o2.row.corner'].some((k) => Object.hasOwn(nul.values, k))).toBe(false);
    const yes = project({}, { is_corner_lot: true });
    expect([yes.values[f7], yes.values['o1.row.corner'], yes.values['o2.row.corner']]).toEqual(['Yes', 'Yes', 'Yes']);
  });
  it('RED: a lot with no by-law results row sends no size.ver value, so the built o1 and o2 sheets show the dash alone', () => {
    const r = clone(response());
    delete r.values['o1.size.ver']; delete r.values['o2.size.ver'];
    const tree = buildPage(r, reportCtx);
    for (const id of ['o1', 'o2']) expect((((tree.sections as Json[]).find((s) => s.id === id) as Json).parts as Json[]).find((p) => p.role === 'size.panel.ver')?.text).toBe('—');
  });
});

// task-522 (MF-127 commit 2, dated 2026-12-07; RR-0794 "obviously the current one" and RR-0867 item 3 "scope - yes" as a Reading of draft v3
// B-current.html:1810 and :1845): the Options 1 and 2 notes (reason, Option 2 narrowest, three fixed notes, exception) in the v3 order, the producer's flags
// sheet, reason, exception and width, and the counts: the chip reads the built rows plus the built notes, the heading the built notes (fill details, fill notes).
describe('task-522 commit 2 the Options 1 and 2 notes and counts', () => {
  const secOf = (tree: Json, id: string): Json[] => (((tree.sections as Json[]).find((s) => s.id === id) ?? { parts: [] }) as Json).parts as Json[];
  const textOf = (ps: Json[], role: string): string | undefined => ps.find((p) => p.role === role)?.text;
  const notesOf = (ps: Json[]): string[] => ps.filter((p) => p.role === 'size.panel.notes').map((p) => String(p.text));
  const rowsOf = (ps: Json[]): number => ps.filter((p) => p.role === 'size.row.label').length;
  const FIXED = ['The front yard depth is estimated; a survey confirms it.', 'The house is worked out as a simple box on the lot.', 'Storeys are counted from the height and a minimum ceiling height.'];
  const NARROW = 'The front and rear walls are taken at the narrowest width of the lot.';
  // task-553 (MF-140 C2, dated 2026-12-20; RR-1198 item 2; draft v4 candidate 5 note 1): the best-fit note, first after the reason on both options.
  const BEST_FIT = 'The drawings on the card show the house that best fits this lot, not the most the rules allow.';
  const exc = (n: string): string => `This lot is in zoning exception area x${n}; some of its rules may replace the base rules.`;
  const withPage = (page: Json, texts?: Record<string, string>) => ({ ...reportCtx, page, content: { ...reportCtx.content, page: texts ?? pageTexts() } }) as typeof reportCtx;
  const stored = (o: Record<string, number | null>): StoredRow[] => [
    makeStoredScenarioRow({ ...CURRENT_SEED_SHAS }),
    ...Object.entries(o).flatMap(([field_id, v]) => (v === null ? [] : [makeStoredScenarioRow({ ...CURRENT_SEED_SHAS, field_id, status: 'computed', value: String(v) })])),
  ];
  const project = (o: Record<string, number | null>, cols: Record<string, unknown> = {}) =>
    projectStoredPage({ lot: { id: 522, parcel_id: 'T522', address: null, zoning: null, columns: { lot_size_sqm: '300', ...cols } }, stamp: makeLotStamp(), rows: stored(o), current: CURRENT_SEED_SHAS }).response;
  it('the page texts: the fixed notes, the narrowest and exception notes, Notes ({count}) and the bare count chip', () => {
    const t = pageTexts();
    expect(['panel.note.front_estimated', 'panel.note.simple_box', 'panel.note.storeys'].map((k) => t[k])).toEqual(FIXED);
    expect([t['panel.note.narrowest'], t['panel.note.exception'], t['panel.notes_h'], t['tile.size.count']]).toEqual([NARROW, exc('{number}'), 'Notes ({count})', '{count}']);
  });
  it('the table: the notes in the v3 order on both options; the chip and the heading are content parts with fill details and fill notes', () => {
    const sec = (id: string): Json[] => ((table().sections as Json[]).find((s) => s.id === id) as Json).parts as Json[];
    for (const id of ['o1', 'o2']) {
      const ns = sec(id).filter((p) => p.role === 'size.panel.notes').map((p) => [p.content ?? p.rule, p.when]);
      // task-553 (MF-140 C2, dated 2026-12-20): + ['panel.note.best_fit', sheet flag] after the reason pair; prior pin without it.
      expect(ns, id).toEqual([
        ['reason_text', `reason_${id}`],
        ['panel.note.best_fit', `sheet_${id}`],
        ...(id === 'o2' ? [['panel.note.narrowest', 'width_o2']] : []),
        ['panel.note.front_estimated', `sheet_${id}`], ['panel.note.simple_box', `sheet_${id}`], ['panel.note.storeys', `sheet_${id}`],
        ['exception_note', `exception_${id}`],
      ]);
      expect(sec(id).find((p) => p.rule === 'exception_note'), id).toMatchObject({ field: 'exception_number', key: `${id}.panel.exception` });
      expect([sec(id).find((p) => p.role === 'size.count'), sec(id).find((p) => p.role === 'size.panel.notes_h')], id).toEqual([
        { role: 'size.count', brief: 'B6', content: 'tile.size.count', fill: 'details' },
        { role: 'size.panel.notes_h', brief: 'B9', content: 'panel.notes_h', fill: 'notes' },
      ]);
    }
  });
  // task-553 (MF-140 C2, dated 2026-12-20): each option gains the best-fit note first; prior pins: o1 '21', 'Notes (4)' (notes FIXED, exception); o2 '22',
  // 'Notes (5)' (NARROW first); no exception '20', 'Notes (3)'. Prior title: '... the chip 21 and Notes (4) with an exception number, 20 and Notes (3) without one ...'.
  it('the fill over the committed o1 and o2 sections: 17 rows; the chip 22 and Notes (5) with an exception number, 21 and Notes (4) without one; o2 reads its own figure', () => {
    const tree = buildPage(clone(response()), reportCtx);
    const o1 = secOf(tree, 'o1');
    const o2 = secOf(tree, 'o2');
    expect([rowsOf(o1), textOf(o1, 'size.count'), textOf(o1, 'size.panel.notes_h')]).toEqual([17, '22', 'Notes (5)']);
    expect(notesOf(o1)).toEqual([BEST_FIT, ...FIXED, exc('604')]);
    expect([rowsOf(o2), textOf(o2, 'size.count'), textOf(o2, 'size.panel.notes_h')]).toEqual([17, '23', 'Notes (6)']);
    expect(notesOf(o2)).toEqual([BEST_FIT, NARROW, ...FIXED, exc('604')]); // the candidate 5 order on Option 2
    const r = clone(response());
    r.flags.exception_o1 = false;
    const n1 = secOf(buildPage(r, reportCtx), 'o1');
    expect([textOf(n1, 'size.count'), textOf(n1, 'size.panel.notes_h')]).toEqual(['21', 'Notes (4)']);
  });
  it('RED (planted): one extra lot row moves details only; one extra note part moves both', () => {
    const row = clone(table());
    const p1 = ((row.sections as Json[]).find((s) => s.id === 'o1') as Json).parts as Json[];
    p1.splice(p1.findIndex((p) => p.role === 'size.panel.ver'), 0, { role: 'size.row.label', brief: 'B9.19', content: 'row.homes' }, { role: 'size.row.value', brief: 'B9.19', pending: 'estimated' });
    const a = secOf(buildPage(clone(response()), withPage(row)), 'o1');
    // task-553 (MF-140 C2, dated 2026-12-20): + the best-fit note; prior pin ['22', 'Notes (4)'].
    expect([textOf(a, 'size.count'), textOf(a, 'size.panel.notes_h')]).toEqual(['23', 'Notes (5)']);
    const note = clone(table());
    const p2 = ((note.sections as Json[]).find((s) => s.id === 'o1') as Json).parts as Json[];
    p2.splice(p2.findIndex((p) => p.role === 'size.panel.all'), 0, { role: 'size.panel.notes', brief: 'B9', content: 'panel.note.storeys', when: 'sheet_o1' });
    const b = secOf(buildPage(clone(response()), withPage(note)), 'o1');
    // task-553 (MF-140 C2, dated 2026-12-20): + the best-fit note; prior pin ['22', 'Notes (5)'].
    expect([textOf(b, 'size.count'), textOf(b, 'size.panel.notes_h')]).toEqual(['23', 'Notes (6)']);
  });
  it('RED (planted): a fill on a non-content part, a fill that is not count, details or notes, and a fill text with no {count} fail assertPage', () => {
    const tree = buildPage(clone(response()), reportCtx);
    expect(() => assertPage(tree, reportCtx)).not.toThrow();
    const a = clone(table());
    ((((a.sections as Json[]).find((s) => s.id === 'o1') as Json).parts as Json[]).find((p) => p.role === 'size.panel.ver') as Json).fill = 'details';
    expect(has(problemsOf(() => assertPage(tree, withPage(a))), 'RR-PAGE o1.size.panel.ver: a fill part is a content part')).toBe(true);
    const b = clone(table());
    ((((b.sections as Json[]).find((s) => s.id === 'o2') as Json).parts as Json[]).find((p) => p.role === 'size.count') as Json).fill = 'rows';
    expect(has(problemsOf(() => assertPage(tree, withPage(b))), 'RR-PAGE o2.size.count: fill rows')).toBe(true);
    expect(has(problemsOf(() => assertPage(tree, withPage(table(), { ...pageTexts(), 'tile.size.count': 'many' }))), 'RR-CONTENT o1.size.count: the fill text tile.size.count has no {count}')).toBe(true);
  });
  // task-553 (MF-140 C2, dated 2026-12-20; plan 4.1 (d)): this property sets sheet and reason freely, so with both true it builds seven notes by design (reason,
  // best-fit, narrowest, three fixed, exception); the producer never sends sheet and reason together, and the phone's six markers are held by the projection pin
  // of the task-553 describe (the phone notesList still throws on a seventh note).
  it('a fast-check property: on generated option sections the chip is the built rows plus the built notes, and the heading the built notes (none at 0)', () => {
    fc.assert(fc.property(fc.record({ sheet: fc.boolean(), reason: fc.boolean(), exception: fc.boolean(), width: fc.boolean(), extra: fc.nat({ max: 3 }) }), (g) => {
      const t = clone(table());
      const ps = ((t.sections as Json[]).find((s) => s.id === 'o2') as Json).parts as Json[];
      for (let i = 0; i < g.extra; i += 1) ps.splice(ps.findIndex((p) => p.role === 'size.panel.ver'), 0, { role: 'size.row.label', brief: 'B9.19', content: 'row.homes' }, { role: 'size.row.value', brief: 'B9.19', pending: 'estimated' });
      const r = clone(response());
      Object.assign(r.flags, { sheet_o2: g.sheet, reason_o2: g.reason, exception_o2: g.exception, width_o2: g.width });
      const o2 = secOf(buildPage(r, withPage(t)), 'o2');
      const notes = o2.filter((p) => p.role === 'size.panel.notes');
      expect(textOf(o2, 'size.count')).toBe(String([...o2.filter((p) => p.role === 'size.row.label'), ...notes].length));
      expect(textOf(o2, 'size.panel.notes_h')).toBe(notes.length === 0 ? undefined : `Notes (${String(notes.length)})`);
    }), { numRuns: 40 });
  });
  it('a not-evaluated option (planted implausible lot): the reason note only, rows plus that note; the lot rows and the version line shown, Buildable width the dash', () => {
    const r = project({ front_rear_wall_width_m: 8 }, { lot_size_sqm: '10', is_heritage_designated: false, exception_number: '604', resolved_at: '2026-11-11T15:00:00Z', table_version: '4e7ea5d17e90aa' });
    expect([r.flags.sheet_o1, r.flags.reason_o1, r.flags.exception_o1, r.flags.width_o2]).toEqual([false, true, false, false]);
    const o1 = secOf(buildPage(r, reportCtx), 'o1');
    expect(notesOf(o1)).toEqual(['Not yet evaluated']);
    expect([rowsOf(o1), textOf(o1, 'size.count'), textOf(o1, 'size.panel.notes_h')]).toEqual([17, '18', 'Notes (1)']);
    const v = (k: string): string | undefined => o1.find((p) => p.key === k)?.text;
    expect([v('o1.row.heritage'), v('o1.row.buildable_width'), v('o1.size.ver')]).toEqual(['No', '—', 'Calculated 11 Nov 2026 · by-law data version 4e7ea5d1']);
  });
  it('RED: a not-evaluated option with no worded reason builds no Notes heading and its chip reads 17', () => {
    const r = clone(response());
    r.not_evaluated = ['o1'];
    Object.assign(r.flags, { sheet_o1: false, reason_o1: false, exception_o1: false });
    const o1 = secOf(buildPage(r, reportCtx), 'o1');
    expect([notesOf(o1), textOf(o1, 'size.count'), o1.some((p) => p.role === 'size.panel.notes_h')]).toEqual([[], '17', false]);
  });
  it('RED: the producer flags: sheet follows shown_as, exception needs a shown option and a number, width_o2 needs a stored wall width', () => {
    const shown = project({ front_rear_wall_width_m: 8 }, { exception_number: '604' });
    expect([shown.flags.sheet_o1, shown.flags.sheet_o2, shown.flags.reason_o1, shown.flags.exception_o1, shown.flags.exception_o2, shown.flags.width_o2]).toEqual([true, true, false, true, true, true]);
    expect(shown.values['o1.panel.exception']).toBe(exc('604'));
    // task-553 (MF-140 C2, dated 2026-12-20): the best-fit note now leads a shown option, so the narrowest note is second; prior pin: [0] toBe NARROW.
    expect(notesOf(secOf(buildPage(shown, reportCtx), 'o2')).slice(0, 2)).toEqual([BEST_FIT, NARROW]);
    const plain = project({ front_rear_wall_width_m: null }, { exception_number: '  ' });
    expect([plain.flags.exception_o1, plain.flags.width_o2, Object.hasOwn(plain.values, 'o1.panel.exception')]).toEqual([false, false, false]);
    // task-553 (MF-140 C2, dated 2026-12-20): + the best-fit note first (the option is shown); prior pin: toEqual(FIXED).
    expect(notesOf(secOf(buildPage(plain, reportCtx), 'o2'))).toEqual([BEST_FIT, ...FIXED]); // no stored wall width: no narrowest note on Option 2
  });
  it('RED (planted): the exception_note rule on another field is refused', () => {
    const t = clone(table());
    ((((t.sections as Json[]).find((s) => s.id === 'o1') as Json).parts as Json[]).find((p) => p.rule === 'exception_note') as Json).field = 'zoning_holding';
    expect(() => pageBindings(t)).toThrow(/the exception_note rule binds the parcels column exception_number only/);
  });
  it('RED (planted): a panel.note.exception page text with no {number} is refused when the producer loads', async () => {
    vi.resetModules();
    const real = (await import('../../../scripts/surfaces/_schema/report-presentation.json')).default as unknown as Json;
    vi.doMock('../../../scripts/surfaces/_schema/report-presentation.json', () => ({ default: { ...real, page: { ...real.page, 'panel.note.exception': 'This lot is in an exception area.' } } }));
    await expect(import('../../lib/report-projection/project')).rejects.toThrow('MF-127: the page text panel.note.exception has no {number}');
    vi.doUnmock('../../../scripts/surfaces/_schema/report-presentation.json');
    vi.resetModules();
  });
});

describe('task-491 the producer sends the stored fitted values in the ruled forms (AC #1, AC #2)', () => {
  const fitted = (o: Record<string, number | null>): StoredRow[] => [
    makeStoredScenarioRow({ ...CURRENT_SEED_SHAS }),
    ...Object.entries(o).map(([field_id, v]) => makeStoredScenarioRow({ ...CURRENT_SEED_SHAS, field_id, status: v === null ? 'not_evaluated' : 'computed', value: v === null ? null : String(v), reason: v === null ? 'planted' : null })),
  ];
  // golden-25 case A0175_26NY (parcel 173273) as the engine stores it (expected.jsonl and the fitted oracle test increment5-fitted-walls.logic.test.ts)
  const A0175 = { storeys_fit: 2, wall_storeys_fit: 2, wall_storeys: 3, height_fit_m: 5.536, footprint_fit_m2: 76.626, front_setback_used_m: 4.37, rear_yard_fit_m: 16.01136, depth_fit_m: 13.18864, main_wall_height_fit_m: 5.236, front_rear_wall_width_m: 5.81 };
  const run = (rows: StoredRow[]) => projectStoredPage({
    lot: { id: 173273, parcel_id: 'P-173273', address: null, zoning: null, columns: { lot_size_sqm: 255.4, frontage_m: 7.61, depth_m: 33.57 } },
    stamp: makeLotStamp(), rows, current: CURRENT_SEED_SHAS,
  }).response.values;
  it('Option 2 reads every fitted row; the lengths are feet first with metres in brackets', () => {
    const v = run(fitted(A0175));
    expect([v['o2.row.storeys'], v['o2.row.wall_storeys'], v['o2.row.rear'], v['o2.row.main_wall'], v['o2.row.height'], v['o2.row.depth'], v['o2.row.front'], v['o2.row.footprint']])
      .toEqual(['2', '2', '52.5 ft (16.01 m)', '17.2 ft (5.24 m)', '18.2 ft (5.54 m)', '43.3 ft (13.19 m)', '14.3 ft (4.37 m)', '825 sq ft (77 m²)']);
    expect([v['lot.frontage'], v['lot.depth']]).toEqual(['25.0 ft (7.61 m)', '110.1 ft (33.57 m)']);
  });
  // task-503 T4 (MF-113; RR-0777 b; RR-0730 Q3), dated 2026-12-06, prior test: Option 1 read only the front setback actually used and sent no other
  // fitted key. A0175's pitched fitted set as task-495 stores it (task-495 section 15; increment5-fitted-pitched.logic.test.ts).
  const A0175_PITCHED = { storeys_fit_pitched: 2, wall_storeys_fit_pitched: 1, footprint_fit_pitched_m2: 81.051, depth_fit_pitched_m: 13.95, height_fit_pitched_m: 5.976,
    rear_yard_fit_pitched_m: 15.25, main_wall_height_fit_pitched_m: 3.476 };
  const O1_FACE_KEYS = ['o1.above.footprint', 'o1.above.depth', 'o1.above.width', 'o1.above.front', 'o1.above.rear', 'o1.side.storeys', 'o1.side.wall_storeys', 'o1.side.height', 'o1.side.walls'];
  const O1_ROW_KEYS = ['o1.row.storeys', 'o1.row.wall_storeys', 'o1.row.height', 'o1.row.footprint', 'o1.row.rear', 'o1.row.depth', 'o1.row.main_wall'];
  const O1_TWIN: Record<string, string> = { 'o1.above.depth': 'o1.row.depth', 'o1.above.front': 'o1.row.front', 'o1.above.rear': 'o1.row.rear', 'o1.side.storeys': 'o1.row.storeys',
    'o1.side.wall_storeys': 'o1.row.wall_storeys', 'o1.side.height': 'o1.row.height', 'o1.side.walls': 'o1.row.main_wall' };
  it('T4: Option 1 reads the pitched fitted rows on A0175 in the ruled forms; each face equals its size-sheet twin; width times depth is the footprint', () => {
    const v = run(fitted({ ...A0175, ...A0175_PITCHED }));
    expect(Object.fromEntries(O1_FACE_KEYS.map((k) => [k, v[k]]))).toEqual({
      'o1.above.footprint': '872 sq ft · 81 m²', 'o1.above.depth': '45.8 ft (13.95 m)', 'o1.above.width': '19.1 ft (5.81 m)', 'o1.above.front': '14.3 ft (4.37 m)',
      'o1.above.rear': '50.0 ft (15.25 m)', 'o1.side.storeys': '2', 'o1.side.wall_storeys': '1', 'o1.side.height': '19.6 ft (5.98 m)', 'o1.side.walls': '11.4 ft (3.48 m)',
    });
    expect(Object.fromEntries(O1_ROW_KEYS.map((k) => [k, v[k]]))).toEqual({
      'o1.row.storeys': '2', 'o1.row.wall_storeys': '1', 'o1.row.height': '19.6 ft (5.98 m)', 'o1.row.footprint': '872 sq ft (81 m²)',
      'o1.row.rear': '50.0 ft (15.25 m)', 'o1.row.depth': '45.8 ft (13.95 m)', 'o1.row.main_wall': '11.4 ft (3.48 m)',
    });
    for (const [face, row] of Object.entries(O1_TWIN)) expect(v[face], face).toBe(v[row]);
    expect(A0175.front_rear_wall_width_m * A0175_PITCHED.depth_fit_pitched_m).toBeCloseTo(A0175_PITCHED.footprint_fit_pitched_m2, 2); // 5.81 x 13.95 = 81.0495
  });
  it('T4: a refused pitched row sends no key and the page draws the null dash', () => {
    const v = run(fitted({ ...A0175, ...A0175_PITCHED, rear_yard_fit_pitched_m: null }));
    expect([v['o1.above.rear'], v['o1.row.rear']]).toEqual([undefined, undefined]);
    const page = parts(buildPage({ page: 'v21', values: v, hidden: [], not_evaluated: [], flags: TITLE_PLAIN }, reportCtx));
    for (const k of ['o1.above.rear', 'o1.row.rear']) expect((page.find((p) => p.key === k) as Json).text, k).toBe(reportCtx.content.states.null_value);
  });
  it('T4: with the base rows stored and no pitched row, Option 1 sends only Width and Front among its face keys; the rest draw the dash', () => {
    const v = run(fitted(A0175));
    expect(Object.keys(v).filter((k) => O1_FACE_KEYS.includes(k)).sort()).toEqual(['o1.above.front', 'o1.above.width']);
    expect([v['o1.above.width'], v['o1.above.front'], v['o1.row.front']]).toEqual(['19.1 ft (5.81 m)', '14.3 ft (4.37 m)', '14.3 ft (4.37 m)']);
    for (const k of O1_ROW_KEYS) expect(v[k], k).toBeUndefined();
    const page = parts(buildPage({ page: 'v21', values: v, hidden: [], not_evaluated: [], flags: TITLE_PLAIN }, reportCtx));
    for (const k of [...O1_FACE_KEYS.filter((x) => x !== 'o1.above.width' && x !== 'o1.above.front'), ...O1_ROW_KEYS]) {
      expect((page.find((p) => p.key === k) as Json).text, k).toBe(reportCtx.content.states.null_value);
    }
  });
  it('a fitted row that is not computed (before the dev re-run, or not_evaluated) sends no key: the page draws the ruled null dash', () => {
    const v = run(fitted({ ...A0175, rear_yard_fit_m: null }));
    expect(v['o2.row.rear']).toBeUndefined();
    const w = run(fitted({ storeys_fit: 2, height_fit_m: 5.536 }));
    for (const k of ['rear', 'wall_storeys', 'main_wall']) expect(w[`o2.row.${k}`], k).toBeUndefined();
    const page = parts(buildPage({ page: 'v21', values: w, hidden: [], not_evaluated: [], flags: TITLE_PLAIN }, reportCtx));
    expect((page.find((p) => p.key === 'o2.row.rear') as Json).text).toBe(reportCtx.content.states.null_value);
  });
  it('a lot that can tell a wrong binding apart (golden-25 A0561: storeys_fit 4, wall_storeys_fit 3)', () => {
    const v = run(fitted({ ...A0175, storeys_fit: 4, wall_storeys_fit: 3, main_wall_height_fit_m: 7.748 }));
    expect([v['o2.row.storeys'], v['o2.row.wall_storeys'], v['o2.row.main_wall']]).toEqual(['4', '3', '25.4 ft (7.75 m)']);
  });
  // task-497 (MF-113; RR-0652 (f) "Just to confirm From above and From the side viws are for the fitted house and not bylaw maximums"; RR-0632 "just state the
  // total nbr of stories"): the From above and From the side faces of Option 2 read the same stored fitted rows as its size sheet (T6b, T6c, the T2 A0561 case).
  describe('task-497 the faces read the stored fitted house (T6b the storeys agree, T6c the face values)', () => {
    it('T6b: face Storeys = size-sheet Storeys = the stored storeys_fit, on A0175 and on the A0561 plant; both bind one field', () => {
      const v = run(fitted(A0175));
      expect([v['o2.side.storeys'], v['o2.row.storeys']]).toEqual([String(A0175.storeys_fit), String(A0175.storeys_fit)]);
      const w = run(fitted({ ...A0175, storeys_fit: 4, wall_storeys_fit: 3, main_wall_height_fit_m: 7.748 }));
      expect([w['o2.side.storeys'], w['o2.row.storeys'], w['o2.side.wall_storeys'], w['o2.side.walls']]).toEqual(['4', '4', '3', '25.4 ft (7.75 m)']);
      const fieldOf = (t: Json, key: string): unknown => pageBindings(t).find((b) => b.key === key)?.field;
      expect(fieldOf(table(), 'o2.side.storeys')).toBe('storeys_fit');
      expect(fieldOf(table(), 'o2.side.storeys')).toBe(fieldOf(table(), 'o2.row.storeys'));
      const planted = clone(table());
      (parts(planted).find((p) => p.key === 'o2.side.storeys') as Json).field = 'storeys_max';
      expect(fieldOf(planted, 'o2.side.storeys')).not.toBe(fieldOf(planted, 'o2.row.storeys'));
    });
    // task-503 T4 (MF-113), dated 2026-12-06, prior pin: no Option 1 face key; with no pitched row Option 1 now sends Width and Front (base rows) only.
    it('T6c: the Option 2 face values on A0175 in the ruled forms; Option 1 sends only Width and Front with no pitched row; the width times the depth is the fitted footprint', () => {
      const v = run(fitted(A0175));
      expect(Object.fromEntries(Object.entries(v).filter(([k]) => /^o2\.(above|side)\./.test(k)))).toEqual({
        'o2.above.footprint': '825 sq ft · 77 m²', 'o2.above.depth': '43.3 ft (13.19 m)', 'o2.above.width': '19.1 ft (5.81 m)', 'o2.above.front': '14.3 ft (4.37 m)',
        'o2.above.rear': '52.5 ft (16.01 m)', 'o2.side.storeys': '2', 'o2.side.wall_storeys': '2', 'o2.side.height': '18.2 ft (5.54 m)', 'o2.side.walls': '17.2 ft (5.24 m)',
      });
      expect(Object.keys(v).filter((k) => /^o1\.(above|side)\./.test(k)).sort()).toEqual(['o1.above.front', 'o1.above.width']);
      expect(A0175.front_rear_wall_width_m * A0175.depth_fit_m).toBeCloseTo(A0175.footprint_fit_m2, 3); // 5.81 x 13.18864 = 76.626 (the fitted house is that wide)
      const r = run(fitted({ ...A0175, rear_yard_fit_m: null }));
      expect(r['o2.above.rear']).toBeUndefined();
      const page = parts(buildPage({ page: 'v21', values: r, hidden: [], not_evaluated: [], flags: TITLE_PLAIN }, reportCtx));
      expect((page.find((p) => p.key === 'o2.above.rear') as Json).text).toBe(reportCtx.content.states.null_value);
    });
  });
});

// task-497 (MF-113; RR-0652 (f); RR-0703 item 2 "Option 1 view - Not yet available is fine" and item 4; RR-0705, RR-0706 the one length rule; RR-0661 A2):
// the From above and From the side faces of Options 1 and 2. Each value part binds the fitted field its size-sheet twin binds (the face Width reads
// front_rear_wall_width_m, the width of the fitted house: depth_fit_m = footprint_fit_m2 / front_rear_wall_width_m), or waits with Not yet available.
type FaceRow = [view: string, label: string, brief: string, field: string | null, rule: string | null, key: string | null];
const FACE: Array<[view: string, label: string, brief: string, field: string | null, rule: string | null, name: string | null]> = [
  ['above', 'row.footprint', 'B9.11', 'footprint_fit_m2', 'area_sqft_m2_dot', 'footprint'],
  ['above', 'above.depth', 'B9.17', 'depth_fit_m', 'len_ft_m_paren', 'depth'],
  ['above', 'above.width', 'B17', 'front_rear_wall_width_m', 'len_ft_m_paren', 'width'],
  ['above', 'above.front', 'B9.14', 'front_setback_used_m', 'len_ft_m_paren', 'front'],
  // task-520 (MF-125 C1, dated 2026-12-11; RR-1068): Sides binds the by-law's side yard (bylaw_results:principal.side_setback_m); prior row: B9.16 null, null, null.
  ['above', 'above.sides', 'B9.16', 'bylaw_side_setback_m', 'len_ft_m_paren', 'sides'],
  ['above', 'above.rear', 'B9.15', 'rear_yard_fit_m', 'len_ft_m_paren', 'rear'],
  ['side', 'row.storeys', 'B9.2', 'storeys_fit', 'int', 'storeys'],
  ['side', 'row.wall_storeys', 'B9.2', 'wall_storeys_fit', 'int', 'wall_storeys'],
  ['side', 'row.height', 'B9.3', 'height_fit_m', 'len_ft_m_paren', 'height'],
  ['side', 'side.walls', 'B9.18', 'main_wall_height_fit_m', 'len_ft_m_paren', 'walls'],
];
const O2_FACE: FaceRow[] = FACE.map(([v, l, b, f, r, n]) => [v, l, b, f, r, n === null ? null : `o2.${v}.${n}`]);
// task-503 T1 (MF-113; RR-0777 b), dated 2026-12-06, prior form: every Option 1 face value waited for the pitched fitted house (task-495). Option 1 now
// reads the pitched fitted rows; Width and Front read the base rows Option 2 reads (one row per type, no roof form); Sides still waits (RR-0661 A2).
const PITCHED: Record<string, string> = { footprint_fit_m2: 'footprint_fit_pitched_m2', depth_fit_m: 'depth_fit_pitched_m', rear_yard_fit_m: 'rear_yard_fit_pitched_m',
  storeys_fit: 'storeys_fit_pitched', wall_storeys_fit: 'wall_storeys_fit_pitched', height_fit_m: 'height_fit_pitched_m', main_wall_height_fit_m: 'main_wall_height_fit_pitched_m' };
const O1_FACE: FaceRow[] = FACE.map(([v, l, b, f, r, n]) => [v, l, b, f === null ? null : (PITCHED[f] ?? f), r, n === null ? null : `o1.${v}.${n}`]);
const faceRowsOf = (t: Json, id: string): FaceRow[] => {
  const ps = ((t.sections as Json[]).find((s) => s.id === id) as Json).parts as Json[];
  return ['above', 'side'].flatMap((view) => {
    const ls = ps.filter((p) => p.role === `${view}.row.label`);
    return ps.filter((p) => p.role === `${view}.row.value`).map((p, i): FaceRow => [view, String(ls[i]?.content), String(p.brief), p.field ?? null, p.rule ?? null, p.key ?? null]);
  });
};
/** Every way the faces of Options 1 and 2 differ from the face table (empty = the table holds). */
const faceProblems = (t: Json): string[] => {
  const out: string[] = [];
  for (const [id, want] of [['o1', O1_FACE], ['o2', O2_FACE]] as Array<[string, FaceRow[]]>) {
    const got = faceRowsOf(t, id);
    if (got.length !== want.length) out.push(`${id}: ${got.length} face rows, want ${want.length}`);
    want.forEach((w, i) => { if (JSON.stringify(got[i]) !== JSON.stringify(w)) out.push(`${id} face row ${i}: ${JSON.stringify(got[i])} want ${JSON.stringify(w)}`); });
  }
  return out;
};
describe('task-497 the From above and From the side faces (T6)', () => {
  const sec = (t: Json, id: string): Json[] => ((t.sections as Json[]).find((s) => s.id === id) as Json).parts as Json[];
  it('(a) the face table holds: Option 2 binds the fitted fields, Option 1 the pitched fitted fields; each face opens with its own label', () => {
    expect(faceProblems(table())).toEqual([]);
    for (const id of ['o1', 'o2']) {
      const labels = sec(table(), id).filter((p) => p.role === 'above.label' || p.role === 'side.label').map((p) => [p.role, p.content]);
      expect(labels, id).toEqual([['above.label', 'lotview.above.label'], ['side.label', 'lotview.side.label']]);
    }
    expect([reportCtx.content.page['lotview.above.label'], reportCtx.content.page['lotview.side.label']]).toEqual(['From above', 'From the side']);
  });
  // task-503 T3 (MF-113), dated 2026-12-06, prior test: every Option 1 face value and both Sides read Not yet available, naming MF-113, task-495 and RR-0703.
  // task-520 (MF-125 C1, dated 2026-12-11; RR-1068), prior test: both Sides read Not yet available (RR-0661 A2), the one waiting face value of each option.
  it('(a) no Option 1 or Option 2 face value waits; both Sides bind the by-law side yard with no task tag', () => {
    for (const id of ['o1', 'o2']) {
      const pend = sec(table(), id).filter((x) => (x.role === 'above.row.value' || x.role === 'side.row.value') && x.pending !== undefined);
      expect(pend, id).toEqual([]);
      const sides = sec(table(), id).find((x) => x.role === 'above.row.value' && x.brief === 'B9.16') as Json;
      expect([sides.field, sides.rule, sides.key, sides.task], id).toEqual(['bylaw_side_setback_m', 'len_ft_m_paren', `${id}.above.sides`, undefined]);
    }
  });
  // task-503 T1 (MF-113), dated 2026-12-06, prior plant: Option 1 Width bound to front_rear_wall_width_m (refused while Option 1 waited); now three plants on Option 1.
  it('(a) RED (planted): Option 2 side Storeys on storeys_max, Option 1 Storeys on storeys_fit, Option 1 Footprint on footprint_fit_m2, Option 1 Width and Option 2 Width on the by-law buildable_width_m are refused', () => {
    const a = clone(table());
    (sec(a, 'o2').find((p) => p.key === 'o2.side.storeys') as Json).field = 'storeys_max';
    expect(faceProblems(a)).toEqual([expect.stringMatching(/^o2 face row 6:/)]);
    for (const [key, field, row] of [['o1.side.storeys', 'storeys_fit', 6], ['o1.above.footprint', 'footprint_fit_m2', 0], ['o1.above.width', 'buildable_width_m', 2]] as Array<[string, string, number]>) {
      const b = clone(table());
      (sec(b, 'o1').find((p) => p.key === key) as Json).field = field;
      expect(faceProblems(b), key).toEqual([expect.stringMatching(new RegExp(`^o1 face row ${row}:`))]);
    }
    const c = clone(table());
    (sec(c, 'o2').find((p) => p.key === 'o2.above.width') as Json).field = 'buildable_width_m';
    expect(faceProblems(c)).toEqual([expect.stringMatching(/^o2 face row 2:/)]);
  });
  // task-520 (MF-125 C1, dated 2026-12-11): o2.above.sides and o1.above.sides join (no size-sheet twin: that row waits); prior pin: nine face keys each.
  it('(d) every page golden and page props fixture sends the ten face keys, each equal to its size-sheet twin where the form is the same', () => {
    const KEYS = O2_FACE.flatMap((r) => (r[5] === null ? [] : [r[5]]));
    expect(KEYS).toHaveLength(10);
    const TWIN: Record<string, string> = { 'o2.above.depth': 'o2.row.depth', 'o2.above.front': 'o2.row.front', 'o2.above.rear': 'o2.row.rear', 'o2.side.storeys': 'o2.row.storeys',
      'o2.side.wall_storeys': 'o2.row.wall_storeys', 'o2.side.height': 'o2.row.height', 'o2.side.walls': 'o2.row.main_wall' };
    // task-503 T5 (MF-113), dated 2026-12-06: the nine Option 1 face keys (each equal to its twin) and the seven Option 1 size-sheet keys join the set.
    const O1_KEYS = O1_FACE.flatMap((r) => (r[5] === null ? [] : [r[5]]));
    const O1_ROWS = ['o1.row.storeys', 'o1.row.wall_storeys', 'o1.row.height', 'o1.row.footprint', 'o1.row.rear', 'o1.row.depth', 'o1.row.main_wall'];
    expect(O1_KEYS).toHaveLength(10);
    for (const [k, t] of Object.entries(TWIN)) TWIN[k.replace(/^o2\./, 'o1.')] = t.replace(/^o2\./, 'o1.');
    const files = [...fs.readdirSync(GOLD).filter((f) => f.endsWith('.json')).map((f) => path.join(GOLD, f)),
      ...fs.readdirSync(path.join(GOLD, 'props')).filter((f) => f.startsWith('page_')).map((f) => path.join(GOLD, 'props', f))];
    // task-525 (MF-135 C2, dated 2026-12-11): + the four gallery page goldens (PAGE_STATES gains gallery); prior pin 37.
    // task-525 (MF-135 C4, dated 2026-12-11): + the page_gallery props golden (MOBILE_PAGE_STATES gains page_gallery); prior pin 41.
    // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 10): + the four renovation page goldens and the page_renovation props golden; prior pin 42.
    // task-556 (MF-144 C2, dated 2026-12-21; PLAN-556-v5 section 3.11): + the page_house_details_open props golden (MOBILE_PAGE_STATES 7 -> 8); prior pin 47.
    expect(files).toHaveLength(48);
    for (const f of files) {
      const v = (JSON.parse(fs.readFileSync(f, 'utf8')) as Json).response_fixture.values as Json;
      const allNull = path.basename(f).startsWith('page_all_null');
      for (const k of [...KEYS, ...O1_KEYS, ...O1_ROWS]) {
        if (allNull) { expect(v[k], `${f} ${k}`).toBeNull(); continue; }
        expect(typeof v[k] === 'string' && v[k] !== '', `${f} ${k}`).toBe(true);
        if (TWIN[k]) expect(v[k], `${f} ${k}`).toBe(v[TWIN[k] as string]);
      }
    }
  });
});

// task-506 (MF-110 stage 2; RR-0667 ASK 1 and DEFAULTS, RR-0661 A2, RR-0762 D2): the answer to "Did the neighbours build bigger?" on every option.
describe('T8 task-506 the neighbours answer: the flag pair, the pending text available, and Can you build bigger? on Options 4 to 8', () => {
  const FAMILY = ['o1', 'o2', 'o3', 'o4', 'o5', 'o7'];
  const opt = (tree: Json, id: string): Json[] => ((tree.sections as Json[]).find((x) => x.id === id)?.parts ?? []) as Json[];
  const nbrFlags = (read: boolean): Record<string, boolean> => Object.fromEntries(FAMILY.flatMap((o) => [[`nbr_read_${o}`, read], [`nbr_unread_${o}`, !read]]));
  it('the page table: o1 to o5 and o7 carry the nbr.answer pair (a value part on nbr_read_<o>, the pending text available on nbr_unread_<o>); o6 and o8 one pending text available part', () => {
    for (const s of (table().sections as Json[]).filter((x) => x.kind === 'option')) {
      const ans = (s.parts as Json[]).filter((p) => p.role === 'nbr.answer');
      if (FAMILY.includes(s.id)) {
        expect(ans.map((p) => p.when), s.id).toEqual([`nbr_read_${s.id}`, `nbr_unread_${s.id}`]);
        expect(ans[0]).toMatchObject({ field: 'nbr_answer', rule: 'neighbours_answer', key: `${s.id}.nbr.answer` });
        expect(ans[1]).toMatchObject({ pending: 'available' });
      } else {
        expect(ans, s.id).toEqual([expect.objectContaining({ pending: 'available' })]);
        expect(ans[0]?.when, s.id).toBeUndefined();
      }
      expect((s.parts as Json[]).filter((p) => p.role === 'nbr.q').map((p) => p.content), s.id).toEqual(['q.neighbours']);
      expect((s.parts as Json[]).filter((p) => p.role === 'var_label').length, s.id).toBe(1);
    }
    for (const f of FAMILY) expect(table().flags).toEqual(expect.arrayContaining([`nbr_read_${f}`, `nbr_unread_${f}`]));
    // task-519 (MF-122 C1, dated 2026-12-08): + nbr_cards_o1 to nbr_cards_o4 (the strip flags); prior pin 12.
    expect((table().flags as string[]).filter((f) => f.startsWith('nbr_'))).toHaveLength(16);
  });
  it('the pair shows exactly one part on every option, read or unread', () => {
    for (const read of [true, false]) {
      const r = clone(response());
      r.flags = { ...r.flags, ...nbrFlags(read) };
      const tree = buildPage(r, reportCtx);
      // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 12): the ids drawn in the v21 state (the six renovation options hidden); prior list o1 to o8.
      for (const id of ['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o8']) {
        const ans = opt(tree, id).filter((p) => p.role === 'nbr.answer');
        expect(ans, `${id} ${read}`).toHaveLength(1);
        const shown = read && FAMILY.includes(id) ? 'value' : 'pending';
        expect(ans[0]?.kind, `${id} ${read}`).toBe(shown);
        // task-552 (MF-139; RR-1198): the text reads Not yet evaluated and the key stays available; prior pin text 'Not yet available'.
        if (shown === 'pending') expect([ans[0]?.text, ans[0]?.pending]).toEqual(['Not yet evaluated', 'available']);
      }
    }
  });
  it('fail closed: a response with no neighbours flag shows no answer line on a family option (Options 6 and 8 keep their one pending part)', () => {
    const r = clone(response());
    r.flags = Object.fromEntries(Object.entries(r.flags as Json).filter(([k]) => !k.startsWith('nbr_')));
    const tree = buildPage(r, reportCtx);
    for (const id of FAMILY) expect(opt(tree, id).filter((p) => p.role === 'nbr.answer'), id).toEqual([]);
    // task-552 (MF-139; RR-1198): text Not yet evaluated, key available; prior pin text ['Not yet available'].
    for (const id of ['o6', 'o8']) {
      expect(opt(tree, id).filter((p) => p.role === 'nbr.answer').map((p) => p.text), id).toEqual(['Not yet evaluated']);
      expect(opt(tree, id).filter((p) => p.role === 'nbr.answer').map((p) => p.pending), id).toEqual(['available']);
    }
  });
  it('the projection always sends the pair: with no neighbours read every family option is unread, so the pending text available shows', () => {
    const { response: pr } = projectStoredPage({ lot: { id: 1, parcel_id: 'P', address: null, zoning: null, columns: {} }, stamp: makeLotStamp(), rows: [], current: CURRENT_SEED_SHAS });
    // task-519 (MF-122 C1, dated 2026-12-08): + the four strip flags, false with no read; prior pin: nbrFlags(false) alone.
    expect(Object.fromEntries(Object.entries(pr.flags).filter(([k]) => k.startsWith('nbr_')))).toEqual({ ...nbrFlags(false), nbr_cards_o1: false, nbr_cards_o2: false, nbr_cards_o3: false, nbr_cards_o4: false });
    expect(Object.keys(pr.values).filter((k) => k.endsWith('.nbr.answer'))).toEqual([]);
  });
  // task-552 (MF-139; RR-1198, RR-1023): prior title "Can you build bigger? reads Not yet available on Options 4 to 8 (RR-0762 D2) and not yet estimated
  // on Options 1 to 3"; prior pins text ['not yet estimated'] on o1 to o3 and ['Not yet available'] on o4 to o8.
  it('Can you build bigger? reads Not yet evaluated on all eight options; the pending key stays estimated on Options 1 to 3 and available on Options 4 to 8 (RR-0762 D2, RR-1198)', () => {
    const tree = buildPage(response(), reportCtx);
    const big = (id: string): Json[] => opt(tree, id).filter((p) => p.role === 'bigger.answer');
    for (const id of ['o1', 'o2', 'o3']) expect([big(id).map((p) => p.text), big(id).map((p) => p.pending)], id).toEqual([['Not yet evaluated'], ['estimated']]);
    // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 13; RR-1222 item 2): o7 carries no Can you build bigger? part now; prior list o4 to o8.
    for (const id of ['o4', 'o5', 'o6', 'o8']) expect([big(id).map((p) => p.text), big(id).map((p) => p.pending)], id).toEqual([['Not yet evaluated'], ['available']]);
  });
  it('every pending available part of the neighbours and of Can you build bigger? names its owner task in why', () => {
    for (const s of (table().sections as Json[]).filter((x) => x.kind === 'option')) {
      for (const p of (s.parts as Json[]).filter((q) => (q.role === 'nbr.answer' || q.role === 'bigger.answer') && q.pending === 'available')) expect(String(p.why), `${s.id} ${p.role}`).toMatch(/task-\d+/);
    }
  });
  it('the v21 golden reads the answer on the six family options, with the reach in both units', () => {
    const v = response().values as Json;
    expect(v['o1.nbr.answer']).toBe('At least 3 nearby applications to build bigger were approved within 1,312.3 ft (400.00 m), some with conditions. 1 were refused.');
    expect(v['o3.nbr.answer']).toMatch(/within 3,280\.8 ft \(1,000\.00 m\)/);
    expect(v['o5.nbr.answer']).toMatch(/within 2,460\.6 ft \(750\.00 m\)/);
  });
});

// task-503 C2 (MF-113; RR-0777 a "task 503 a) yes"; RR-0772 "yes Question: shall Option 6 become"; RR-0732, RR-0654, RR-0655; RR-0794 "obviously the current one",
// RR-0797 the approved draft v3 side label, B-current.html:1105, :1176): the Option 5 and Option 6 report names and the From the side label of the walls row.
describe('task-503 N1 and N4: the Option 5 and Option 6 names and the side label Main wall height', () => {
  // Dated 2026-12-18 (task-551, MF-138; RR-1181): the ruled names move to the mock wording. Prior pin: "Garden Suite + Detached House" and "Laneway Suite + Detached House".
  const NAMES = { 'option.o5.title': 'Garden Suite + House', 'option.o6.title': 'Laneway Suite + House' };
  /** Every way the page texts differ from the ruled names and side label (empty = they hold). */
  const nameProblems = (page: Record<string, string>): string[] => [
    ...Object.entries(NAMES).filter(([k, want]) => page[k] !== want).map(([k]) => `${k}: ${JSON.stringify(page[k])}`),
    ...(page['side.walls'] === 'Main wall height' ? [] : [`side.walls: ${JSON.stringify(page['side.walls'])}`]),
  ];
  it('N1 and N4: option.o5.title, option.o6.title and side.walls read the ruled texts', () => {
    expect(nameProblems(reportCtx.content.page)).toEqual([]);
  });
  it('N1 and N4 RED (planted): the old names and the old side label are refused', () => {
    const planted = { ...reportCtx.content.page, 'option.o5.title': 'Garden Suite + Detached house', 'option.o6.title': 'Laneway Suite', 'side.walls': 'Walls' };
    expect(nameProblems(planted)).toHaveLength(3);
  });
  it('N4: the o1 and o2 walls rows keep the content side.walls (no part or key moves)', () => {
    for (const id of ['o1', 'o2']) {
      const ps = ((table().sections as Json[]).find((s) => s.id === id) as Json).parts as Json[];
      expect(ps.filter((p) => p.role === 'side.row.label' && p.brief === 'B9.18').map((p) => p.content), id).toEqual(['side.walls']);
    }
  });
});

// task-551 (MF-138; light path, Spec 137 7.1; RR-1181 "I like the Mock wording for the examples above", RR-0950 and RR-1136 item 13 for Option 7, RR-1188,
// RR-1189), dated 2026-12-18: the operator's chosen wording for seven option names and the lot heading, read from report-presentation.json `page` (the
// seed's output, which every target renders). Option 3, the tile labels, the not-yet words and the View report button are not on this card.
describe('task-551 the chosen wording: seven option names and the lot heading', () => {
  const PRESENTATION = path.join(ROOT, 'scripts/surfaces/_schema/report-presentation.json');
  const WANT: Record<string, string> = {
    'option.o1.title': 'Detached House · Pitched Roof',
    'option.o2.title': 'Detached House · Flat Roof',
    'option.o4.title': 'House + Secondary Suite',
    'option.o5.title': 'Garden Suite + House',
    'option.o6.title': 'Laneway Suite + House',
    'option.o7.title': 'Addition Back',
    // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 14): + the five renovation titles (the phone mock v25 names).
    'option.o9.title': 'Addition Back/Up',
    'option.o10.title': 'Expand Envelope · Full',
    'option.o11.title': 'Full Gut Job',
    'option.o12.title': 'Basement Reno · With Underpinning',
    'option.o13.title': 'Basement Reno · No Underpinning',
    'option.o8.title': 'Houseplex · 6 Units',
    'lot.h': 'Lot details',
  };
  const page = (): Record<string, string> => (JSON.parse(fs.readFileSync(PRESENTATION, 'utf8')) as Json).page as Record<string, string>;
  it('each of the eight page keys reads its chosen text in report-presentation.json page', () => {
    const p = page();
    expect(Object.fromEntries(Object.keys(WANT).map((k) => [k, p[k]]))).toEqual(WANT);
  });
  // task-132 (MF-119 C1b, dated 2026-12-18; RR-1181, RR-1107, RR-1192 item 1): Option 3 reads the mock wording from the frozen v19 labels file; prior pin "Houseplex".
  it('Option 3 reads "Houseplex · 2–4 Units" (task-132)', () => {
    expect(page()['option.o3.title']).toBe('Houseplex · 2–4 Units');
  });
});

// task-519 (MF-122 C1; RR-0867 item 2 "Approved new task s", RR-0794 draft v3, RR-0667 reply 6, RR-0655 item 2): the neighbours project strip of Options 1 to 4.
describe('T5 task-519 the project strip on Options 1 to 4', () => {
  const sec = (t: Json, id: string): Json[] => ((t.sections as Json[]).find((s) => s.id === id) as Json).parts as Json[];
  const STRIP = ['nbr.recent', 'nbr.swipe', 'nbr.scroll', 'nbr.projects'];
  it('o1 to o4 carry the strip after the answer pair, each part on nbr_cards_<o>; o2 has no nbr.pointer; Options 5 to 8 have no strip', () => {
    for (const id of ['o1', 'o2', 'o3', 'o4']) {
      const ps = sec(table(), id);
      const at = ps.findIndex((p) => p.role === 'nbr.recent');
      expect(ps.slice(at).map((p) => [p.role, p.content ?? p.field, p.when]), id).toEqual([
        ['nbr.recent', 'row.most_recent', `nbr_cards_${id}`], ['nbr.swipe', 'nbr.swipe_touch', `nbr_cards_${id}`], ['nbr.scroll', 'nbr.swipe_pointer', `nbr_cards_${id}`], ['nbr.projects', 'nbr_projects', `nbr_cards_${id}`],
      ]);
      expect(ps[at - 1]?.role, id).toBe('nbr.answer');
      expect(ps.some((p) => p.role === 'nbr.pointer'), id).toBe(false);
    }
    for (const id of ['o5', 'o6', 'o7', 'o8']) expect(sec(table(), id).filter((p) => STRIP.includes(p.role)), id).toEqual([]);
    expect(((table().kinds as Json).option as string[]).includes('nbr.pointer')).toBe(false);
    expect((table().flags as string[]).filter((x) => x.startsWith('nbr_cards_'))).toEqual(['nbr_cards_o1', 'nbr_cards_o2', 'nbr_cards_o3', 'nbr_cards_o4']);
  });
  it('the words: Most recent, Swipe (touch) and Scroll (pointer), the arrow and its screen-reader word, Approved and Refused; no "Not yet" text in the strip', () => {
    const t = pageTexts();
    expect(['row.most_recent', 'nbr.swipe_touch', 'nbr.swipe_pointer', 'nbr.arrow', 'nbr.arrow_sr', 'nbr.decision.approved', 'nbr.decision.refused', 'nbr.permit_area'].map((k) => t[k]))
      .toEqual(['Most recent', 'Swipe', 'Scroll', '→', 'to', 'Approved', 'Refused', 'Floor area on the City permit']);
    expect([t['nbr.region'], t['nbr.var.allowed'], t['nbr.var.asked']]).toEqual(['Most recent nearby projects, {label}', '{what} allowed', '{what} asked']);
  });
  it('every target of the target map has a word; no two words are equal, none equals the permit label, and no word holds a digit', () => {
    const targets = (JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/lib/coa-notices/target-map.json'), 'utf8')).entries as Json[]).map((e) => String(e.target));
    expect(targets).toHaveLength(22);
    const t = pageTexts();
    const words = targets.map((x) => t[`nbr.target.${x}`]);
    for (const [i, w] of words.entries()) expect(typeof w === 'string' && w !== '' && !/\d/.test(w), targets[i]).toBe(true);
    expect(new Set(words).size).toBe(22);
    expect(words).not.toContain(t['nbr.permit_area']);
    expect(Object.keys(t).filter((k) => k.startsWith('nbr.target.')).sort()).toEqual(targets.map((x) => `nbr.target.${x}`).sort());
  });
  it('every card dropped (or no projects sent) with the flags false: no strip parts on o1 to o4; the answer sentence still built', () => {
    const r = clone(response());
    delete r.projects;
    for (const o of ['o1', 'o2', 'o3', 'o4']) r.flags[`nbr_cards_${o}`] = false;
    const tree = buildPage(r, reportCtx);
    for (const id of ['o1', 'o2', 'o3', 'o4']) {
      const ps = ((tree.sections as Json[]).find((x) => x.id === id) as Json).parts as Json[];
      expect(ps.filter((p) => STRIP.includes(p.role) || p.role === 'nbr.region' || String(p.role).startsWith('nbr.card.')), id).toEqual([]);
      expect(ps.filter((p) => p.role === 'nbr.answer'), id).toHaveLength(1);
    }
  });
});

// task-521 (MF-126; RR-0867 item 3 "3. scope - yes", RR-0794 "obviously the current one": draft v3 B-current.html:1585-1595 the This lot box, :2079-2085 the
// phone options sheet; FE-41 and FE-18 dated note 2026-12-08): the summary's box and sheet parts. The lot rows are references to About this lot's BUILT parts
// (role and element id), never copies; the list heading counts the drawn options as the summary heading does.
describe('task-521 the This lot box and the phone options sheet parts', () => {
  const sum = (resp: Json, ctx = reportCtx): Json => (buildPage(resp, ctx).sections as Json[]).find((x) => x.kind === 'summary') as Json;
  const lotOf = (resp: Json): Json => (buildPage(resp, reportCtx).sections as Json[]).find((x) => x.kind === 'lot_facts') as Json;
  const withPage = (page: Json): typeof reportCtx => ({ ...reportCtx, page }) as typeof reportCtx;
  const T = (): Json => clone(reportCtx.page as Json);
  const summaryOf = (t: Json): Json[] => ((t.sections as Json[]).find((x) => x.id === 'summary') as Json).parts as Json[];
  const BOX = [['lot.label', 'F2'], ['lot.value', 'F2'], ['lot.label', 'F3'], ['lot.value', 'F3.1'], ['lot.value', 'F3.2'], ['lot.value', 'F3.3'], ['lot.label', 'F4'], ['lot.value', 'F4']];
  const lotRole = (r: string): string => (r === 'lot.label' ? 'row.label' : 'row.value');
  it('the table: after the eight option items, list.heading, lot.heading, the eight lot refs, lot.all and close, with their element ids; the vocabulary has the six roles', () => {
    const ps = summaryOf(table());
    const tail = ps.slice(ps.findIndex((p) => p.role === 'list.heading'));
    expect(tail.map((p) => [p.role, p.brief])).toEqual([['list.heading', 'RR.2'], ['lot.heading', 'RR.2'], ...BOX, ['lot.all', 'RR.2'], ['close', 'OS.1']]);
    for (const p of tail.filter((x) => x.from !== undefined)) expect([p.from, p.ref, p.option, p.field, p.content]).toEqual(['lot', lotRole(p.role), undefined, undefined, undefined]);
    expect((table().kinds as Json).summary).toEqual(expect.arrayContaining(['list.heading', 'lot.heading', 'lot.label', 'lot.value', 'lot.all', 'close']));
  });
  it('the box parts are refs to the lot section built F2, F3, F3.1 to F3.3 and F4 parts, with equal text, on every target', () => {
    for (const t of TARGETS as string[]) {
      const tree = golden(t).rendered_tree as Json;
      const s = (tree.sections as Json[]).find((x) => x.kind === 'summary') as Json;
      const lot = (tree.sections as Json[]).find((x) => x.kind === 'lot_facts') as Json;
      const refs = (s.parts as Json[]).filter((p) => p.role.startsWith('lot.') && p.kind === 'ref');
      expect(refs.map((p) => [p.role, p.brief]), t).toEqual(BOX);
      for (const p of refs) {
        const src = (lot.parts as Json[]).filter((q) => q.role === p.ref && q.brief === p.brief);
        expect([src.length, p.text, Object.keys(p).sort()], `${t} ${p.brief}`).toEqual([1, src[0]?.text, ['brief', 'kind', 'ref', 'role', 'text']]);
      }
    }
  });
  it('"8 Possibilities", and "7 Possibilities" with o2 hidden; the hidden option is in neither list nor the count', () => {
    const heading = (s: Json): string => (s.parts as Json[]).find((p) => p.role === 'list.heading')?.text;
    expect(heading(sum(response()))).toBe('7 Possibilities'); // task-138 (MF-141 C2, dated 2026-12-20): the v21 fixture hides the six renovation options; prior pin '8 Possibilities'
    const h = sum({ ...response(), hidden: ['o2'] });
    expect(heading(h)).toBe('12 Possibilities'); // task-138 (MF-141 C2, dated 2026-12-20): the patch replaces the v21 hidden list, so the six renovation options draw (from the run); prior pin '7 Possibilities'
    expect((h.parts as Json[]).some((p) => p.option === 'o2')).toBe(false);
  });
  it('a lot with no stored lot size, frontage, depth or zone builds the dash for each box lot part, equal to About this lot', () => {
    const r = clone(response());
    for (const k of ['lot.size', 'lot.frontage', 'lot.depth', 'lot.zone.value']) r.values[k] = null;
    const dash = String(reportCtx.content.states.null_value);
    const s = sum(r);
    const lot = lotOf(r);
    const vals = (s.parts as Json[]).filter((p) => p.role === 'lot.value');
    expect(vals.filter((p) => p.brief !== 'F3.2').map((p) => p.text)).toEqual([dash, dash, dash, dash]);
    for (const p of vals) expect(p.text).toBe((lot.parts as Json[]).find((q) => q.role === 'row.value' && q.brief === p.brief)?.text);
  });
  it('RED (planted): a lot ref whose text differs is refused by assertPage', () => {
    const tree = buildPage(response(), reportCtx);
    const s = (tree.sections as Json[]).find((x) => x.kind === 'summary') as Json;
    (s.parts as Json[]).find((p) => p.role === 'lot.value' && p.brief === 'F2')!.text = '9,999 sq ft';
    expect(has(problemsOf(() => assertPage(tree, reportCtx)), 'RR-PAGE summary.lot.value: a ref part is only in a summary section and names its ref')).toBe(true);
    expect(problemsOf(() => assertPage(buildPage(response(), reportCtx), reportCtx))).toEqual([]);
  });
  it('RED (planted): a lot ref naming an element id the lot section lacks is refused', () => {
    const t = T();
    summaryOf(t).find((p) => p.role === 'lot.value' && p.brief === 'F4')!.brief = 'F6.9';
    expect(has(problemsOf(() => buildPage(response(), withPage(t))), 'RR-PAGE summary.lot.value: 0 built row.value parts')).toBe(true);
  });
  it('RED (planted): a from outside the summary, a from that is not the lot_facts section, a ref that is not a lot_facts role, and a lot ref with an option are refused', () => {
    const t1 = T();
    ((t1.sections as Json[]).find((x) => x.id === 'legal') as Json).parts.push({ role: 'line', brief: 'F2', from: 'lot', ref: 'row.value' });
    expect(has(problemsOf(() => buildPage(response(), withPage(t1))), 'RR-PAGE legal.line: a from part is only in a summary section')).toBe(true);
    const t2 = T();
    summaryOf(t2).find((p) => p.role === 'lot.label')!.from = 'o1';
    expect(has(problemsOf(() => buildPage(response(), withPage(t2))), 'RR-PAGE summary.lot.label: from o1 is not a lot_facts section id')).toBe(true);
    const t3 = T();
    summaryOf(t3).find((p) => p.role === 'lot.label')!.ref = 'size.value';
    expect(has(problemsOf(() => buildPage(response(), withPage(t3))), 'RR-PAGE summary.lot.label: ref size.value is not a role of the lot_facts kind')).toBe(true);
    const t4 = T();
    summaryOf(t4).find((p) => p.role === 'lot.label')!.option = 'o1';
    expect(has(problemsOf(() => buildPage(response(), withPage(t4))), 'RR-PAGE summary.lot.label: a from part names no option')).toBe(true);
  });
  it('RED (planted, kept): an item. ref with no option is refused by assertPage', () => {
    const tree = buildPage(response(), reportCtx);
    const s = (tree.sections as Json[]).find((x) => x.kind === 'summary') as Json;
    delete (s.parts as Json[]).find((p) => p.role === 'item.title')!.option;
    expect(has(problemsOf(() => assertPage(tree, reportCtx)), 'RR-PAGE summary.item.title: a ref part is only in a summary section')).toBe(true);
  });
  it('the widened brief pattern: RR.2 and OS.1 pass; RR, R.2 and RRR.2 fail', () => {
    const ok = (b: string): boolean => new RegExp((reportCtx as unknown as { pageSchema: Json }).pageSchema.$defs.brief.pattern).test(b);
    expect(['RR.2', 'OS.1', 'RR', 'R.2', 'RRR.2'].map(ok)).toEqual([true, true, false, false, false]);
  });
  // task-525 (MF-135; plan C2 (d) and (e); grounder Sonnet-Schema-G525 ruling 1 (a), the task-521 form): the gallery and See blueprint ids. Old-red: before
  // the widening GAL, GAL.1, GAL.12 and BP read false.
  // task-525 (MF-135 C7, dated 2026-12-11; grounder Sonnet-C7-G525 ruling A, option (i)): VIEW-S moves to the pass side (bare only); VIEW, VIEW-T, VIEWS and
  // VIEW-S.1 are refusals. Old-red: VIEW-S read false before the C7 widening. Prior case: '... GA, GALL, GAL.1.2, BP.1.3 and VIEW-S fail', VIEW-S false.
  it('the widened brief pattern: GAL, GAL.n, BP, BP.n and VIEW-S pass; GA, GALL, GAL.1.2, BP.1.3, VIEW, VIEW-T, VIEWS and VIEW-S.1 fail', () => {
    const ok = (b: string): boolean => new RegExp((reportCtx as unknown as { pageSchema: Json }).pageSchema.$defs.brief.pattern).test(b);
    expect(['GAL', 'GAL.1', 'GAL.12', 'BP', 'BP.1', 'VIEW-S', 'GA', 'GALL', 'GAL.1.2', 'BP.1.3', 'VIEW', 'VIEW-T', 'VIEWS', 'VIEW-S.1'].map(ok))
      .toEqual([true, true, true, true, true, true, false, false, false, false, false, false, false, false]);
  });
  // task-132 (MF-119 C2, dated 2026-12-19; plan 2.4 brief SUITE; the task-525 C7 form): SUITE passes, bare only; SUITE.1, SUITE2, SUIT and SUITES fail.
  // Old-red: SUITE read false before the C2 widening.
  it('the widened brief pattern: SUITE passes; SUITE.1, SUITE2, SUIT and SUITES fail', () => {
    const ok = (b: string): boolean => new RegExp((reportCtx as unknown as { pageSchema: Json }).pageSchema.$defs.brief.pattern).test(b);
    expect(['SUITE', 'SUITE.1', 'SUITE2', 'SUIT', 'SUITES'].map(ok)).toEqual([true, false, false, false, false]);
  });
  it('no waiting part or owed entry of the page table reads task-521 (the twin of the task-518 case)', () => {
    expect([...waiting(table()), ...(table().owed as Json[])].filter((x) => String(x.task ?? '').includes('task-521')).map((x) => x.brief)).toEqual([]);
  });
});

// task-520 (MF-125 C2; RR-1068, RR-1070 draft v4 candidate 5 :1821 and :1856; RR-1075 item 1 both units; RR-1076 the overlay words; FE-05, FE-41, FE-45, fe.42):
// the By-laws that apply list of the Option 1 and 2 size sheets. The producer writes every row (bylawRowsOf), buildPage checks them (validBylaws) and builds
// the heading, the chips, the groups and the rows; a renderer counts and sorts nothing.
describe('task-520 C2 the By-laws that apply list (AC #2 to #5)', () => {
  const C = bylawContract as unknown as { categories: Array<{ id: string; label: string }>; targets: Record<string, { view: string; cat: string; label: string }> };
  const CATS = C.categories.map((c) => c.id);
  const LOT = { id: 7, parcel_id: 'P', address: null, zoning: null, columns: { exception_number: '604', is_in_ravine_protection_area: false, is_heritage_designated: false } };
  const r = (target: string, o: Partial<BylawResultRow> = {}): BylawResultRow => ({ class: 'detached_house', structure: 'principal', target, option: null, status: 'applies', value_kind: 'number', value: 1, evidence_ref: 'x.1', lot_gate: null, ...o });
  const golden = (): Json => JSON.parse(fs.readFileSync(path.join(GOLD, 'v21.web.json'), 'utf8')) as Json;
  const sec = (resp: Json, id: string): Json[] => (((buildPage(resp as never, reportCtx) as unknown as Json).sections as Json[]).find((x) => x.id === id)?.parts ?? []) as Json[];
  it('(a) the contract: five categories in the c5 order, 26 targets each in one view (the roof-split three in the option view), no target twice', () => {
    expect(CATS).toEqual(['size', 'setbacks', 'coverage', 'units', 'overlays']);
    const t = Object.entries(C.targets);
    expect(t).toHaveLength(26);
    expect(t.filter(([, v]) => v.view === 'option').map(([k]) => k)).toEqual(['principal.height_m', 'principal.main_wall_height_m', 'principal.upper_storey_setback_m']);
    expect(new Set(t.map(([k]) => k)).size).toBe(26);
    for (const [k, v] of t) expect(reportCtx.content.page[v.label], k).toEqual(expect.any(String));
  });
  it('(b) the c5 sample: o1 and o2 each send 29 rows, 16, 7, 1, 2 and 3; the heading reads By-laws that apply (29); All is the sum of the five; briefs B9.22.1 upward', () => {
    const g = golden();
    for (const o of ['o1', 'o2']) {
      const rows = g.response_fixture.bylaws[o] as Json[];
      expect(rows, o).toHaveLength(29);
      expect(CATS.map((c) => rows.filter((x) => x.cat === c).length), o).toEqual([16, 7, 1, 2, 3]);
      const ps = sec(g.response_fixture, o);
      expect(ps.find((p) => p.role === 'bylaws.heading')?.text).toBe('By-laws that apply (29)');
      const n = (role: string): number => Number(ps.find((p) => p.role === role)?.text);
      expect(n('bylaws.chip_n.all')).toBe(CATS.map((c) => n(`bylaws.chip_n.${c}`)).reduce((a, b) => a + b, 0));
      expect(CATS.map((c) => n(`bylaws.group_n.${c}`))).toEqual([16, 7, 1, 2, 3]);
      const briefs = [...new Set(ps.filter((p) => String(p.role).startsWith('bylaws.row.')).map((p) => p.brief))];
      expect(briefs).toEqual(Array.from({ length: 29 }, (_, i) => `B9.22.${i + 1}`));
      expect(ps.filter((p) => p.role === 'bylaws.chip.all' || /^bylaws\.chip\.[a-z]+$/.test(String(p.role))).map((p) => p.text)).toEqual(['All', 'Size and height', 'Setbacks', 'Coverage and density', 'Units', 'Overlays and exceptions']);
    }
    expect((g.response_fixture.bylaws.o1 as Json[]).find((x) => x.label === 'Upper storey step-back')?.value).toBe('Does not apply');
    expect((g.response_fixture.bylaws.o2 as Json[]).find((x) => x.label === 'Upper storey step-back')?.value).toBe('4.6 ft (1.40 m)');
  });
  it('(c) one word per state: a number in its unit, No limit, Does not apply, Not yet evaluated; a number row with no number, or a count not whole, is not sent', () => {
    const rows = bylawRowsOf([
      r('side_setback_m', { value: 0.9 }), r('height_storeys', { value_kind: 'unlimited', value: null }), r('lot_coverage_pct', { value_kind: 'unregulated', value: null }),
      r('building_length_m', { status: 'not_applicable', value_kind: null, value: null }), r('bedrooms', { status: 'not_evaluated', value_kind: null, value: null }),
      r('rear_setback_m', { value: null }), r('dwelling_units_max', { value: 2.5 }), r('fsi', { value: 0.6 }), r('roof_slope_max', { value: 5 / 3 }),
      r('attic_qualifying_area_m2', { value: 10 }),
    ], 'detached_house', 'pitched', LOT);
    const by = Object.fromEntries(rows.map((x) => [x.label, x.value]));
    expect(by).toMatchObject({ 'Side yards': '3.0 ft (0.90 m) each', Storeys: 'No limit', 'Lot coverage': 'No limit', 'Building length': 'Does not apply', Bedrooms: 'Not yet evaluated',
      'Floor space index': '0.6 × lot area', 'Roof slope above the 2nd storey': '5 up for 3 across', 'Attic area that qualifies': '108 sq ft (10 m²)' });
    expect(by['Rear yard']).toBeUndefined();
    expect(by['Dwelling units']).toBeUndefined();
  });
  it('(d) the clause is the stored evidence_ref or blank (no clause part); the overlays: exception, In the area, Designated, a null flag reads Not yet evaluated, no number no row (RR-1076)', () => {
    const base = [r('side_setback_m', { evidence_ref: null })];
    const a = bylawRowsOf(base, 'detached_house', 'pitched', LOT);
    expect(a.map((x) => [x.label, x.clause, x.value])).toEqual([['Side yards', '', '3.3 ft (1.00 m) each'], ['Zoning exception x604', '900.2.10(604)', 'Applies; some rules may replace the base rules'], ['Ravine protection area', '', 'Not in the area'], ['Heritage', '', 'Not designated']]);
    const b = bylawRowsOf(base, 'detached_house', 'pitched', { ...LOT, columns: { exception_number: null, is_in_ravine_protection_area: true, is_heritage_designated: null } });
    expect(b.map((x) => [x.label, x.value])).toEqual([['Side yards', '3.3 ft (1.00 m) each'], ['Ravine protection area', 'In the area'], ['Heritage', 'Not yet evaluated']]);
    const ps = sec({ ...golden().response_fixture, bylaws: { o1: a } }, 'o1');
    expect(ps.filter((p) => p.role === 'bylaws.row.setbacks.clause')).toEqual([]);
    expect(ps.filter((p) => p.role === 'bylaws.row.setbacks.label').map((p) => p.text)).toEqual(['Side yards']);
  });
  it('(e) a gated lot reads Not yet evaluated in each row; no stored row, an empty or absent list gives no part (fe.41)', () => {
    const g = bylawRowsOf([r('side_setback_m', { lot_gate: 'G', status: 'not_evaluated', value_kind: null, value: null }), r('fsi', { lot_gate: 'G' })], 'detached_house', 'pitched', LOT);
    expect(g.filter((x) => x.cat !== 'overlays').map((x) => x.value)).toEqual(['Not yet evaluated', 'Not yet evaluated']);
    expect(bylawRowsOf([], 'detached_house', 'pitched', LOT)).toEqual([]);
    expect(bylawRowsOf(undefined, 'detached_house', 'pitched', LOT)).toEqual([]);
    const resp = golden().response_fixture;
    for (const v of [undefined, {}, { o1: [] }]) {
      const x = { ...resp, ...(v === undefined ? {} : { bylaws: v }) };
      if (v === undefined) delete (x as Json).bylaws;
      expect(sec(x, 'o1').filter((p) => String(p.role).startsWith('bylaws.')), JSON.stringify(v)).toEqual([]);
    }
  });
  it('(f) RED (planted): a row with no label, a clause missing or not a string, a value not a string or an unknown category is dropped whole, and every count follows the drawn rows', () => {
    const g = golden().response_fixture;
    const good = g.bylaws.o1 as Json[];
    const bad = [{ ...good[0], label: '' }, (() => { const x = { ...good[1] }; delete x.clause; return x; })(), { ...good[2], clause: 7 }, { ...good[3], value: 3 }, { ...good[4], cat: 'height' }, { ...good[5], extra: 'x' }];
    const ps = sec({ ...g, bylaws: { o1: [...bad, ...good.slice(6)] } }, 'o1');
    expect(ps.find((p) => p.role === 'bylaws.heading')?.text).toBe('By-laws that apply (23)');
    expect(Number(ps.find((p) => p.role === 'bylaws.chip_n.all')?.text)).toBe(23);
    expect(ps.filter((p) => String(p.role).endsWith('.label') && String(p.role).startsWith('bylaws.row.'))).toHaveLength(23);
    expect(() => assertPage(buildPage({ ...g, bylaws: { o1: [...bad, ...good.slice(6)] } } as never, reportCtx), reportCtx)).not.toThrow();
  });
  it('(g) the response key: bylaws is accepted, a non-object bylaws and a non-option key are refused; the list part takes no value; a bylaws part outside an option section is refused', () => {
    const g = golden().response_fixture;
    expect(() => buildPage({ ...g, bylaws: [] } as never, reportCtx)).toThrow(/bylaws is not an object/);
    expect(() => buildPage({ ...g, bylaws: { footer: g.bylaws.o1 } } as never, reportCtx)).toThrow(/bylaws footer: not an option section id/);
    expect(() => buildPage({ ...g, values: { ...g.values, 'o1.bylaws': 'x' } } as never, reportCtx)).toThrow(/a bylaws part takes no value/);
    const t = clone(table());
    const foot = (t.sections as Json[]).find((x) => x.kind === 'footer') as Json;
    (foot.parts as Json[]).push({ role: 'bylaws', brief: 'G1', field: 'bylaw_list', rule: 'bylaws_list', key: 'footer.bylaws', bylaws: true });
    expect(() => buildPage(g as never, { ...reportCtx, page: t } as never)).toThrow(/a bylaws part is only in an option section/);
  });
  // task-132 (MF-119 C1b, dated 2026-12-18): the list joins Option 3 (built from the c5 sheet), so the o3 B9.22 owed entry closes; Option 4 joins at C2.
  // Prior form: the list on Options 1 and 2 only; the o3 and o4 B9.22 owed entries read task-132.
  // task-132 (MF-119 C2, dated 2026-12-19): Option 4 joins, so no B9.22 owed entry is left; prior form: Options 1 to 3, the o4 entry reading task-132.
  it('(h) the list is on Options 1 to 4, before the version line; no B9.22 owed entry is left and none reads task-520', () => {
    const t = table();
    const at = (id: string): string[] => (((t.sections as Json[]).find((x) => x.id === id) as Json).parts as Json[]).map((p) => String(p.role));
    for (const id of ['o1', 'o2', 'o3', 'o4']) expect(at(id).indexOf('bylaws'), id).toBe(at(id).indexOf('size.panel.ver') - 1);
    expect((t.sections as Json[]).filter((x) => (x.parts as Json[]).some((p) => p.bylaws === true)).map((x) => x.id)).toEqual(['o1', 'o2', 'o3', 'o4']);
    const owed = (t.owed as Json[]).filter((e) => e.brief === 'B9.22');
    expect(owed.map((e) => [e.section, e.task])).toEqual([]);
    expect(JSON.stringify(t)).not.toContain('"task-520"');
  });
  it('(i) the projection sends the rows on o1 and o2 from the stored read, the same rows bylawRowsOf builds', () => {
    const rows: BylawResultRow[] = [r('side_setback_m', { value: 0.9 }), r('height_m', { option: 'pitched', value: 11 }), r('height_m', { option: 'flat_or_shallow_roof', value: 10 })];
    const out = projectStoredPage({ lot: { ...LOT, columns: { ...LOT.columns } }, stamp: makeLotStamp(), current: CURRENT_SEED_SHAS, rows: [makeStoredScenarioRow()], bylaws: rows }).response;
    expect(out.bylaws?.o1?.map((x) => x.value).slice(0, 2)).toEqual(['36.1 ft (11.00 m)', '3.0 ft (0.90 m) each']);
    expect(out.bylaws?.o2?.map((x) => x.value).slice(0, 2)).toEqual(['32.8 ft (10.00 m)', '3.0 ft (0.90 m) each']);
    expect(Object.keys(out.bylaws ?? {})).toEqual(['o1', 'o2']);
    expect(projectStoredPage({ lot: LOT, stamp: makeLotStamp(), current: CURRENT_SEED_SHAS, rows: [makeStoredScenarioRow()], bylaws: [] }).response.bylaws).toBeUndefined();
  });
});

// task-552 (MF-139; regular path; RR-1198 "let's use one phrase for everything - even dahsed lines", RR-1181 "I like the Mock wording for the examples above",
// RR-1192 item 1 "1 yes 2 yes 3 yes", RR-1018 "but yes to all" for summary.not_evaluated (task-532 plan item 10), RR-1178 "I like the view the interactive
// report button text." for checked.open), dated 2026-12-19: the two tile labels, the three waiting texts and the button text, read from
// report-presentation.json (the seed's output, which every target renders). The three pending keys stay three keys and still tell the cases apart.
describe('task-552 the chosen wording: two tile labels, three Not yet evaluated texts and View interactive report (MF-139)', () => {
  const PRESENTATION = path.join(ROOT, 'scripts/surfaces/_schema/report-presentation.json');
  const pres = (): Json => JSON.parse(fs.readFileSync(PRESENTATION, 'utf8')) as Json;
  it('(a) the five page keys and states.checked.open read the six chosen texts', () => {
    const p = pres();
    expect({
      'tile.size.label': p.page['tile.size.label'],
      'tile.cost.label': p.page['tile.cost.label'],
      'pending.available': p.page['pending.available'],
      'pending.estimated': p.page['pending.estimated'],
      'summary.not_evaluated': p.page['summary.not_evaluated'],
      'checked.open': p.states?.checked?.open,
    }).toEqual({
      'tile.size.label': 'Max build size',
      'tile.cost.label': 'Total build cost',
      'pending.available': 'Not yet evaluated',
      'pending.estimated': 'Not yet evaluated',
      'summary.not_evaluated': 'Not yet evaluated',
      'checked.open': 'View interactive report',
    });
  });
  const KEYS = { estimated: 'pending.estimated', classified: 'pending.classified', available: 'pending.available' };
  it('(b) pending_texts keeps three keys, each to its own content key; a planted twin pointing available at pending.estimated does not equal', () => {
    expect(table().pending_texts).toEqual(KEYS);
    const planted = { ...clone(table().pending_texts as Json), available: 'pending.estimated' };
    expect(planted).not.toEqual(KEYS);
  });
  const ROLES = ['cost.value', 'nbr.answer', 'bigger.answer', 'size.badge', 'size.value', 'unit.value'];
  const pendingOf = (t: Json): Record<string, Record<string, string[]>> => {
    const out: Record<string, Record<string, string[]>> = {};
    for (const s of (t.sections as Json[]).filter((x) => x.kind === 'option')) {
      for (const p of s.parts as Json[]) {
        const role = p.role === 'size.row.value' && p.brief === 'B9.16' ? 'B9.16' : String(p.role);
        if (!p.pending || !(ROLES.includes(role) || role === 'B9.16')) continue;
        ((out[role] ??= {})[s.id] ??= []).push(String(p.pending));
      }
    }
    for (const r of Object.values(out)) for (const id of Object.keys(r)) r[id] = [...new Set(r[id])].sort();
    return out;
  };
  const all = (ids: string[], key: string): Record<string, string[]> => Object.fromEntries(ids.map((id) => [id, [key]]));
  // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 16): the thirteen option ids; bigger.answer without o7 (removed, RR-1222 item 2); size.badge and size.value without o7 and o9 to
  // o13 (bound); prior: O18 o1 to o8, bigger.answer o4 to o8 available, size.badge and size.value o5 to o8.
  const O18 = ['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13', 'o8'];
  const WANT = {
    'cost.value': all(O18, 'available'),
    'nbr.answer': all(O18, 'available'),
    'bigger.answer': { ...all(['o1', 'o2', 'o3'], 'estimated'), ...all(['o4', 'o5', 'o6', 'o8'], 'available') },
    'size.badge': all(['o5', 'o6', 'o8'], 'available'),
    'size.value': all(['o5', 'o6', 'o8'], 'available'),
    'unit.value': all(['o4'], 'available'),
    'B9.16': all(['o1', 'o2'], 'available'),
  };
  it('(c) each waiting part keeps its pending key by role and option; a planted twin with o5 cost.value on estimated does not equal', () => {
    expect(pendingOf(table())).toEqual(WANT);
    const planted = clone(table());
    const o5 = (planted.sections as Json[]).find((s) => s.id === 'o5') as Json;
    for (const p of (o5.parts as Json[]).filter((q) => q.role === 'cost.value' && q.pending)) p.pending = 'estimated';
    expect(pendingOf(planted)).not.toEqual(WANT);
  });
});

// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.7 (dated note 2026-12-20), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-70.
// task-553 (MF-140, dated 2026-12-20; RR-1192 item 3 "1 yes 2 yes 3 yes", RR-1195 "yes.", RR-1198 item 2, RR-1185, RR-1070; draft v4 candidate 5 :1836-1841 and
// note 1 of :1820): the Building bigger sheet of Options 1 to 4 (the title, three steps and the note, five content parts after How?, each bound to a new page
// text) and the best-fit note of the Options 1 and 2 size sheets; the floor-area sentence is built nowhere. Each lock has a planted twin.
describe('task-553 the Building bigger sheet and the best-fit note (MF-140)', () => {
  const PRESENTATION = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/surfaces/_schema/report-presentation.json'), 'utf8')) as Json;
  const KEYS = {
    'how.h': 'Building bigger',
    'how.step.1': "You apply to the City's Committee of Adjustment for a minor variance.",
    'how.step.2': 'Neighbours are notified and can comment at a public hearing.',
    'how.step.3': 'The Committee decides. Its decision can be appealed.',
    'how.note': 'Approval is not guaranteed.',
    'panel.note.best_fit': 'The drawings on the card show the house that best fits this lot, not the most the rules allow.',
  };
  const SHEET = [['bigger.how', 'btn.how'], ['bigger.how.h', 'how.h'], ['bigger.how.steps', 'how.step.1'], ['bigger.how.steps', 'how.step.2'], ['bigger.how.steps', 'how.step.3'], ['bigger.how.note', 'how.note']];
  const sec = (t: Json, id: string): Json[] => ((t.sections as Json[]).find((s) => s.id === id) as Json).parts as Json[];
  const howOf = (t: Json, id: string): unknown[][] => sec(t, id).filter((p) => String(p.role).startsWith('bigger.how')).map((p) => [p.role, p.content]);
  it('(a) the key-to-text table: the six page texts read the mock words', () => {
    const page = PRESENTATION.page as Record<string, string>;
    expect(Object.fromEntries(Object.keys(KEYS).map((k) => [k, page[k]]))).toEqual(KEYS);
  });
  it('(b) the part order: Options 1 to 4 carry How? then the title, three steps and the note, none pending or tagged; Options 5 to 8 carry none; planted twin', () => {
    const t = table();
    for (const id of ['o1', 'o2', 'o3', 'o4']) {
      expect([id, howOf(t, id)]).toEqual([id, SHEET]);
      expect([id, sec(t, id).filter((p) => String(p.role).startsWith('bigger.how') && (p.pending !== undefined || p.task !== undefined))]).toEqual([id, []]);
    }
    for (const id of ['o5', 'o6', 'o7', 'o8']) expect([id, howOf(t, id)]).toEqual([id, []]);
    const planted = clone(t);
    const ps = sec(planted, 'o1');
    const i2 = ps.findIndex((p) => p.content === 'how.step.2');
    const i3 = ps.findIndex((p) => p.content === 'how.step.3');
    const [p2, p3] = [ps[i2]!, ps[i3]!];
    ps.splice(i2, 1, p3);
    ps.splice(i3, 1, p2);
    expect(howOf(planted, 'o1')).not.toEqual(SHEET);
  });
  it('(c) the title lock: the parts bound to how.h are four bigger.how.h parts, never the role title; planted twin', () => {
    const roles = (t: Json): string[] => parts(t).filter((p) => p.content === 'how.h').map((p) => String(p.role));
    expect(roles(table())).toEqual(['bigger.how.h', 'bigger.how.h', 'bigger.how.h', 'bigger.how.h']);
    const planted = clone(table());
    parts(planted).find((p) => p.content === 'how.h')!.role = 'title';
    expect(roles(planted)).not.toEqual(['bigger.how.h', 'bigger.how.h', 'bigger.how.h', 'bigger.how.h']);
  });
  // (d) the note cap: the phone draws at most six note markers (note.marker.0 to .5). The table: with the reason part left out (reason and sheet never hold
  // together), no option carries more than six size.panel.notes parts. The projection: sheet_oN and reason_oN are never both true, for a shown option, the
  // implausible lot, a lot with no engine rows and a hidden option.
  const notesNoReason = (t: Json): Record<string, number> => Object.fromEntries((t.sections as Json[]).filter((s) => s.kind === 'option')
    .map((s) => [s.id, (s.parts as Json[]).filter((p) => p.role === 'size.panel.notes' && p.rule !== 'reason_text').length]));
  const capProblems = (t: Json): string[] => Object.entries(notesNoReason(t)).filter(([, n]) => n > 6).map(([id, n]) => `${id}: ${String(n)} notes`);
  it('(d) the note cap in the table: no option has more than six notes beside the reason; planted twin: a seventh fails', () => {
    expect(capProblems(table())).toEqual([]);
    expect(notesNoReason(table()).o2).toBe(6);
    const planted = clone(table());
    const ps = sec(planted, 'o2');
    ps.splice(ps.findIndex((p) => p.role === 'size.panel.all'), 0, { role: 'size.panel.notes', brief: 'B9', content: 'panel.note.storeys', when: 'sheet_o2' });
    expect(capProblems(planted)).toEqual(['o2: 7 notes']);
  });
  it('(d) the note cap in the projection: sheet and reason are never both true (shown, implausible lot, no engine rows, hidden option)', () => {
    const lot = (cols: Record<string, unknown>) => ({ id: 553, parcel_id: 'T553', address: null, zoning: null, columns: { lot_size_sqm: '300', ...cols } });
    const run = (rows: StoredRow[], cols: Record<string, unknown> = {}) => projectStoredPage({ lot: lot(cols), stamp: makeLotStamp(), rows, current: CURRENT_SEED_SHAS }).response;
    const permitted = [makeStoredScenarioRow({ ...CURRENT_SEED_SHAS })];
    const cases = {
      shown: run(permitted, { exception_number: '604' }),
      implausible: run(permitted, { lot_size_sqm: '10' }),
      no_rows: run([]),
      hidden: run([makeStoredScenarioRow({ ...CURRENT_SEED_SHAS, status: 'not_permitted' })]),
    };
    const both = (f: Record<string, boolean>): boolean[] => ['o1', 'o2'].map((o) => f[`sheet_${o}`] === true && f[`reason_${o}`] === true);
    for (const [name, r] of Object.entries(cases)) expect([name, both(r.flags as Record<string, boolean>)]).toEqual([name, [false, false]]);
    // each case reaches the state it names: o1 shown, then not evaluated with a reason (twice), then hidden
    expect(Object.values(cases).map((r) => [(r.flags as Record<string, boolean>).sheet_o1, (r.flags as Record<string, boolean>).reason_o1])).toEqual([[true, false], [false, true], [false, true], [false, false]]);
    expect((cases.hidden as Json).hidden).toContain('o1');
  });
  it('(e) the floor-area sentence is built nowhere: no page text names it; planted twin', () => {
    const FLOOR = /floor-area limit|caps this house/;
    const hits = (page: Record<string, string>): string[] => Object.keys(page).filter((k) => FLOOR.test(page[k]!));
    expect(hits(PRESENTATION.page as Record<string, string>)).toEqual([]);
    expect(hits({ ...(PRESENTATION.page as Record<string, string>), planted: 'The floor-area limit (0.6 × lot area) caps this house at 1,650 sq ft.' })).toEqual(['planted']);
  });
});

// task-138 (MF-141; PLAN-138-v2 sections 2, 3.1 to 3.3 and 4.1 T1 to T6, T11, T16, T19; RR-1222, RR-1225, RR-1226, RR-1228): the six renovation option sections.
// Each lock is a function returning its problem lines, so each planted twin is seen to fail.
describe('task-138 the six renovation option sections (MF-141)', () => {
  const SIX: Array<[string, string, string]> = [
    ['o7', 'renovation_addition', 'reno_back_gfa_m2'], ['o9', 'renovation_addition', 'reno_addition_gfa_m2'], ['o10', 'renovation_expand', 'reno_expand_gain_m2'],
    ['o11', 'renovation_interior', 'reno_existing_gfa_m2'], ['o12', 'renovation_basement_underpinned', 'reno_basement_underpinned_m2'], ['o13', 'renovation_basement_finish', 'reno_basement_finish_m2'],
  ];
  const IDS = SIX.map(([o]) => o);
  const sec = (t: Json, id: string): Json => (t.sections as Json[]).find((x) => x.id === id) as Json;
  // T1: the six in the order o7, o9 to o13 before o8, each an option with its scenario
  const orderProblems = (t: Json): string[] => {
    const opts = (t.sections as Json[]).filter((x) => x.kind === 'option').map((x) => x.id);
    const out: string[] = [];
    if (JSON.stringify(opts) !== JSON.stringify(['o1', 'o2', 'o3', 'o4', 'o5', 'o6', ...IDS, 'o8'])) out.push(`option order ${opts.join(' ')}`);
    for (const [o, scen] of SIX) if (sec(t, o)?.scenario !== scen) out.push(`${o}: scenario ${String(sec(t, o)?.scenario)}`);
    return out;
  };
  it('T1: the six sections in the order o7, o9 to o13, before o8, each with its renovation scenario; planted: two swapped', () => {
    expect(orderProblems(table())).toEqual([]);
    const t = clone(table());
    const i9 = (t.sections as Json[]).findIndex((x) => x.id === 'o9'), i10 = (t.sections as Json[]).findIndex((x) => x.id === 'o10');
    [t.sections[i9], t.sections[i10]] = [t.sections[i10], t.sections[i9]];
    expect(orderProblems(t)).toEqual([expect.stringMatching(/^option order /)]);
  });
  // T2: the role list of plan 3.1, in order, and the sheet, reason and exception flags declared for each
  // task-554 (MF-142 C2, dated 2026-12-20; PLAN-554-v4 sections 3.1 to 3.4 and pin 5; RR-1224, RR-1225; T2 encodes task-138's plan, re-pinned by hand, kept
  // exact): the single ROLES list splits. Every one of the six gains, after its gallery parts, the Option 1 view parts (the lot view, its three notes and its
  // caption, the From above label and four label/value rows, the From the side label, the side picture and three label/value rows); o7's size sheet gains
  // the seven Back pairs after the B9.1 row, with the "(estimated)" sub after the Addition value. Prior pin: ROLES for the five and ROLES plus nbr.answer for
  // o7, where ROLES was HEAD, TILES, LOT4 and TAIL below with no view part and no Back pair.
  const HEAD = ['title', 'tag', 'gal.region', 'gal.concepts', 'gal.prev', 'gal.next', 'gal.dock', 'gal.slides'];
  const PAIR = (f: string, n: number): string[] => Array.from({ length: n }, () => [`${f}.row.label`, `${f}.row.value`]).flat();
  const FACE = ['lotview.above', 'lotview.note', 'lotview.note', 'lotview.note', 'lotview.caption', 'above.label', ...PAIR('above', 4), 'side.label', 'view.picture', ...PAIR('side', 3)];
  const TILES = ['size.badge', 'size.label', 'size.sub', 'size.suffix', 'size.value', 'size.unit', 'size.m2', 'size.button', 'size.count',
    'cost.label', 'cost.sub', 'cost.value', 'cost.button', 'cost.suffix',
    'size.panel.h', 'size.panel.why', 'size.panel.notes_h', 'size.panel.notes', 'size.panel.notes', 'size.panel.all'];
  const LOT4 = PAIR('size', 4);
  const BACK7 = ['size.row.label', 'size.row.value', 'size.row.sub', ...PAIR('size', 6)];
  const TAIL = ['size.panel.ver', 'size.panel.hide',
    'cost.panel.h', 'cost.row.label', 'cost.row.value', 'cost.row.label', 'cost.row.value', 'cost.row.label', 'cost.row.value', 'cost.row.label', 'cost.row.value', 'cost.row.label', 'cost.row.value',
    'cost.panel.note', 'cost.panel.ver', 'cost.panel.hide', 'var_label', 'nbr.q', 'nbr.answer'];
  const ROLES_O7 = [...HEAD, ...FACE, ...TILES, ...LOT4, ...BACK7, ...TAIL, 'nbr.answer']; // o7 keeps its bound neighbours answer and its fallback
  const ROLES_FIVE = [...HEAD, ...FACE, ...TILES, ...LOT4, ...TAIL];
  const roleProblems = (t: Json): string[] => IDS.flatMap((o) => {
    const want = o === 'o7' ? ROLES_O7 : ROLES_FIVE;
    const got = (sec(t, o).parts as Json[]).map((p) => p.role);
    const flags = ['sheet_', 'reason_', 'exception_', 'most_space_', 'gal_', 'side_', ...(o === 'o7' ? ['est_'] : [])].filter((f) => !(t.flags as string[]).includes(`${f}${o}`));
    return [...(JSON.stringify(got) === JSON.stringify(want) ? [] : [`${o}: roles ${got.join(',')}`]), ...flags.map((f) => `${o}: flag ${f}${o} not declared`)];
  });
  it('T2: each of the six carries the role list of plan 3.1 in order and declares its sheet, reason, exception, Most space, gallery and side flags (o7 also est_o7); planted: o11 without cost.button, an extra role on o7, the sub before its value', () => {
    expect(roleProblems(table())).toEqual([]);
    expect((table().kinds.option as string[]).filter((r) => r.endsWith('.suffix'))).toEqual(['size.suffix', 'cost.suffix']);
    const t = clone(table());
    sec(t, 'o11').parts = (sec(t, 'o11').parts as Json[]).filter((p) => p.role !== 'cost.button');
    expect(roleProblems(t)).toEqual([expect.stringMatching(/^o11: roles /)]);
    const extra = clone(table());
    (sec(extra, 'o7').parts as Json[]).splice(10, 0, { role: 'above.row.label', brief: 'B9.14', content: 'above.front' });
    expect(roleProblems(extra)).toEqual([expect.stringMatching(/^o7: roles /)]);
    const swap = clone(table());
    const ps = sec(swap, 'o7').parts as Json[];
    const si = ps.findIndex((p) => p.role === 'size.row.sub');
    [ps[si - 1], ps[si]] = [ps[si] as Json, ps[si - 1] as Json];
    expect(roleProblems(swap)).toEqual([expect.stringMatching(/^o7: roles /)]);
  });
  // T3: two sections on renovation_addition bind different size fields (the binding is by section and key)
  const fieldProblems = (t: Json): string[] => SIX.flatMap(([o, , field]) => (sec(t, o).parts as Json[]).filter((p) => ['size.badge', 'size.value', 'size.unit', 'size.m2'].includes(p.role) || (p.role === 'size.row.value' && p.key === `${o}.row.max`))
    .filter((p) => p.field !== field || p.key !== `${o}.${p.role === 'size.row.value' ? 'row.max' : p.role}`).map((p) => `${o}.${p.role}: ${String(p.field)} ${String(p.key)}`));
  it('T3: o7 and o9 share renovation_addition and bind reno_back_gfa_m2 and reno_addition_gfa_m2 by section and key; planted: o9 pointed at reno_back_gfa_m2', () => {
    expect(fieldProblems(table())).toEqual([]);
    const b = pageBindings();
    expect([b.find((x) => x.key === 'o7.size.value')?.field, b.find((x) => x.key === 'o9.size.value')?.field]).toEqual(['reno_back_gfa_m2', 'reno_addition_gfa_m2']);
    const t = clone(table());
    (sec(t, 'o9').parts as Json[]).find((p) => p.role === 'size.value')!.field = 'reno_back_gfa_m2';
    expect(fieldProblems(t)).toEqual(['o9.size.value: reno_back_gfa_m2 o9.size.value']);
  });
  // T4: no Can you build bigger? part on the six (RR-1222 item 2); three owed entries tagged task-276 for o7, o9 and o10
  const biggerProblems = (t: Json): string[] => [
    ...IDS.flatMap((o) => (sec(t, o).parts as Json[]).filter((p) => String(p.role).startsWith('bigger.')).map((p) => `${o}: ${p.role}`)),
    ...(JSON.stringify((t.owed as Json[]).filter((e) => e.brief === 'B12').map((e) => `${e.section} ${e.task}`)) === JSON.stringify(['o7 task-276', 'o9 task-276', 'o10 task-276']) ? [] : ['B12 owed entries']),
  ];
  it('T4: no bigger part on any of the six; the B12 owed entries are o7, o9 and o10, tagged task-276; planted: bigger.q on o10', () => {
    expect(biggerProblems(table())).toEqual([]);
    const t = clone(table());
    (sec(t, 'o10').parts as Json[]).push({ role: 'bigger.q', brief: 'B12', content: 'q.bigger' });
    expect(biggerProblems(t)).toEqual(['o10: bigger.q']);
  });
  // T5: by exact ids, a label and a number part on o1 to o6 and o8, none on the six; the two o7 texts are gone
  const numberProblems = (t: Json, texts: Record<string, unknown>): string[] => [
    ...(t.sections as Json[]).filter((x) => x.kind === 'option').flatMap((x) => {
      const n = (x.parts as Json[]).filter((p) => p.role === 'label' || p.role === 'number').map((p) => p.role).join(',');
      const want = IDS.includes(x.id) ? '' : 'label,number';
      return n === want ? [] : [`${x.id}: ${n || 'none'}`];
    }),
    ...['option.o7.label', 'option.o7.number'].filter((k) => k in texts).map((k) => `text ${k}`),
  ];
  it('T5: a label and a number part on o1 to o6 and o8 only; no option.o7.label or option.o7.number text; planted: the o7 number restored; capture twin: an own section without size.unit stops the summary rebuild', () => {
    expect(numberProblems(table(), pageTexts())).toEqual([]);
    const t = clone(table());
    (sec(t, 'o7').parts as Json[]).unshift({ role: 'label', brief: 'B1', content: 'option.o7.label' }, { role: 'number', brief: 'B1', content: 'option.o7.number' });
    expect(numberProblems(t, { ...pageTexts(), 'option.o7.label': 'Option 7' })).toEqual(['o7: label,number', 'text option.o7.label']);
    const sample = JSON.parse(fs.readFileSync(path.join(ROOT, LANDING_SAMPLE), 'utf8')) as Json;
    const tree = buildPage(sample.response_fixture, reportCtx);
    const o7 = (tree.sections as Json[]).find((x) => x.id === 'o7') as Json;
    o7.parts = (o7.parts as Json[]).filter((p) => p.role !== 'size.unit');
    expect(() => applyIllustrative(tree, sample.illustrative)).toThrow(/o7 has no size.unit for the summary/);
  });
  // T6: task-554 (MF-142 C2, dated 2026-12-20; plan section 5 pin 6; RR-1018, RR-1225; T6 encodes task-138's hand-over, rewritten): no owed entry is tagged
  // task-554; the six B17 entries (the From above drawing) are tagged task-288 and the six VIEW-S entries (the side picture) task-126, one per section; each
  // of the six holds lotview.above, above.label, side.label and view.picture (TA1 below holds the full form). Prior pin: viewProblems kept the entries tagged
  // task-554 and expected the six B17 entries.
  // task-564 (MF-152 C1, dated 2026-12-23; PLAN-564-v2 section 7; decision RR-1336): the six VIEW-S entries close (task-126 folded BUILT, the six side keys
  // landed), so the VIEW-S arm expects none on the six; prior pin: the VIEW-S arm expected IDS.map((o) => o + ' task-126'), prior title 'T6: no owed entry
  // tagged task-554; the six B17 entries tagged task-288, the six VIEW-S entries task-126; the view parts placed; planted: ...'.
  const VIEW_ROLES = ['lotview.above', 'above.label', 'side.label', 'view.picture'];
  const viewProblems = (t: Json): string[] => {
    const owed = t.owed as Json[];
    const of = (brief: string): string[] => owed.filter((e) => e.brief === brief && IDS.includes(e.section)).map((e) => `${e.section} ${e.task}`);
    return [
      ...owed.filter((e) => String(e.task).includes('task-554')).map((e) => `owed ${e.section} ${e.brief} tagged task-554`),
      ...(JSON.stringify(of('B17')) === JSON.stringify(IDS.map((o) => `${o} task-288`)) ? [] : [`B17 entries: ${of('B17').join(', ')}`]),
      ...(of('VIEW-S').length === 0 ? [] : [`VIEW-S entries: ${of('VIEW-S').join(', ')}`]),
      ...IDS.flatMap((o) => VIEW_ROLES.filter((r) => !(sec(t, o).parts as Json[]).some((p) => p.role === r)).map((r) => `${o}: no ${r}`)),
    ];
  };
  it('T6: no owed entry tagged task-554; the six B17 entries tagged task-288; no VIEW-S entry on the six (task-564 C1); the view parts placed; planted: a B17 entry on o7 tagged task-554, the same entry tagged task-126, a VIEW-S entry re-added on o9', () => {
    expect(viewProblems(table())).toEqual([]);
    const t = clone(table());
    (t.owed as Json[]).find((e) => e.brief === 'B17' && e.section === 'o7')!.task = 'task-554';
    expect(viewProblems(t)).toEqual(['owed o7 B17 tagged task-554', expect.stringMatching(/^B17 entries: /)]);
    const w = clone(table());
    (w.owed as Json[]).find((e) => e.brief === 'B17' && e.section === 'o7')!.task = 'task-126';
    expect(viewProblems(w)).toEqual([expect.stringMatching(/^B17 entries: o7 task-126/)]);
    // T6b (task-564 C1): one VIEW-S entry re-added on o9 fails by name.
    const v = clone(table());
    (v.owed as Json[]).push({ brief: 'VIEW-S', section: 'o9', task: 'task-126', why: 'Planted: a re-added side picture entry' });
    expect(viewProblems(v)).toEqual(['VIEW-S entries: o9 task-126']);
  });
  // TA1 (task-554, PLAN-554-v4 section 3.1; RR-1224, RR-1225): the six hold the Option 1 view parts in its form, and the side flag of each is declared.
  const o1Part = (role: string): Json => (sec(table(), 'o1').parts as Json[]).find((p) => p.role === role) as Json;
  const viewFormProblems = (t: Json): string[] => IDS.flatMap((o) => {
    const ps = sec(t, o).parts as Json[];
    const got = (role: string): Json[] => ps.filter((p) => p.role === role);
    const out: string[] = [];
    if (JSON.stringify(got('lotview.above')) !== JSON.stringify([o1Part('lotview.above')])) out.push(`${o}: lotview.above`);
    if (JSON.stringify(got('lotview.note')) !== JSON.stringify((sec(table(), 'o1').parts as Json[]).filter((p) => p.role === 'lotview.note'))) out.push(`${o}: lotview.note`);
    for (const r of ['lotview.caption', 'above.label', 'side.label']) if (JSON.stringify(got(r)) !== JSON.stringify([o1Part(r)])) out.push(`${o}: ${r}`);
    if (JSON.stringify(got('view.picture')) !== JSON.stringify([{ ...o1Part('view.picture'), when: `side_${o}` }])) out.push(`${o}: view.picture`);
    if (!(t.flags as string[]).includes(`side_${o}`)) out.push(`${o}: flag side_${o} not declared`);
    return out;
  });
  it('TA1: each of the six holds lotview.above, the three notes, the caption, above.label, side.label and view.picture in the Option 1 form, with side_<o> declared; planted: o10 without view.picture, side_o12 undeclared', () => {
    expect(viewFormProblems(table())).toEqual([]);
    const t = clone(table());
    sec(t, 'o10').parts = (sec(t, 'o10').parts as Json[]).filter((p) => p.role !== 'view.picture');
    t.flags = (t.flags as string[]).filter((f) => f !== 'side_o12');
    expect(viewFormProblems(t)).toEqual(['o10: view.picture', 'o12: flag side_o12 not declared']);
  });
  // TA2 / TA3 (task-554, PLAN-554-v4 sections 3.2 and 3.3; RR-1224, RR-1225): the seven Back figures of Addition Back on the faces and in the size sheet.
  const BACK: Array<[string, string, string, string, string, string, string, string]> = [
    // [face, face brief, content, field, face rule, face key, sheet brief, sheet key]
    ['above', 'B9.17', 'above.addition', 'reno_back_depth_fit_m', 'len_ft_m_paren', 'o7.above.addition', 'B9.17', 'o7.row.addition'],
    ['above', 'B17', 'above.width', 'reno_back_width_m', 'len_ft_m_paren', 'o7.above.width', 'B9.21', 'o7.row.width'],
    ['above', 'B9.15', 'above.rear', 'reno_back_rear_yard_m', 'len_ft_m_paren', 'o7.above.rear', 'B9.15', 'o7.row.rear'],
    ['above', 'B9.11', 'row.footprint', 'reno_back_footprint_fit_m2', 'area_sqft_m2_dot', 'o7.above.footprint', 'B9.11', 'o7.row.footprint'],
    ['side', 'B9.2', 'row.storeys', 'reno_back_storeys', 'int', 'o7.side.storeys', 'B9.2', 'o7.row.storeys'],
    ['side', 'B9.3', 'row.height', 'reno_back_height_m', 'len_ft_m_paren', 'o7.side.height', 'B9.3', 'o7.row.height'],
    ['side', 'B9.18', 'side.walls', 'reno_back_main_wall_m', 'len_ft_m_paren', 'o7.side.walls', 'B9.18', 'o7.row.wall'],
  ];
  const faceBindingProblems = (t: Json): string[] => {
    const ps = sec(t, 'o7').parts as Json[];
    const got = ps.filter((p) => /^(above|side)\.row\./.test(p.role)).map((p) => JSON.stringify(p));
    const want = BACK.flatMap(([f, brief, content, field, rule, key]) => [JSON.stringify({ role: `${f}.row.label`, brief, content }), JSON.stringify({ role: `${f}.row.value`, brief, field, rule, key })]);
    return JSON.stringify(got) === JSON.stringify(want) ? [] : ['o7 face rows'];
  };
  const sheetBindingProblems = (t: Json): string[] => {
    const ps = sec(t, 'o7').parts as Json[];
    const from = ps.findIndex((p) => p.role === 'size.row.value' && p.brief === 'B9.1');
    const to = ps.findIndex((p) => p.role === 'size.panel.ver');
    const got = ps.slice(from + 1, to).map((p) => JSON.stringify(p));
    const want = BACK.flatMap(([, , content, field, rule, , brief, key]) => [
      JSON.stringify({ role: 'size.row.label', brief, content }),
      JSON.stringify({ role: 'size.row.value', brief, field, rule: rule === 'area_sqft_m2_dot' ? 'area_sqft_m2_paren' : rule, key }),
      ...(key === 'o7.row.addition' ? [JSON.stringify({ role: 'size.row.sub', brief: 'B9.17.1', content: 'row.estimated', when: 'est_o7' })] : []),
    ]);
    return JSON.stringify(got) === JSON.stringify(want) ? [] : ['o7 sheet rows'];
  };
  /** The planted Back rows (makeStoredScenarioRow): every o7 figure computed, then the over map applied by field. */
  const BACK_ROWS: Record<string, string> = { reno_back_gfa_m2: '50.2', reno_back_depth_fit_m: '4.32', reno_back_width_m: '5.81', reno_back_rear_yard_m: '6.08', reno_back_footprint_fit_m2: '25.1', reno_back_storeys: '2', reno_back_height_m: '5.54', reno_back_main_wall_m: '5.24' };
  const backRows = (over: Record<string, Partial<StoredRow>> = {}): StoredRow[] => Object.entries(BACK_ROWS).map(([f, v]) => makeStoredScenarioRow({ ...CURRENT_SEED_SHAS, building_type: 'renovation_addition', field_id: f, status: 'computed', value: v, unit: null, reason: null, ...(over[f] ?? {}) }));
  const backPage = (rows: StoredRow[], t: Json = table(), drop: string[] = []): Json[] => {
    const r = projectStoredPage({ lot: { id: 554, parcel_id: 'T554', address: null, zoning: null, columns: { lot_size_sqm: 300 } }, stamp: makeLotStamp(), rows, current: CURRENT_SEED_SHAS }).response;
    for (const k of drop) delete r.values[k]; // a planted table without a part also drops its key from the response (buildPage refuses a key no part names)
    return (buildPage(r, { ...reportCtx, page: t }).sections as Json[]).find((x) => x.id === 'o7')?.parts as Json[];
  };
  /** The k-th label beside the k-th value of one role group (the renderers' pairing, ReportPage.tsx Rows and ReportBinding.tsx rows). */
  const pairs = (ps: Json[], f: string): string[][] => {
    const ls = ps.filter((p) => p.role === `${f}.row.label`), vs = ps.filter((p) => p.role === `${f}.row.value`);
    return ls.map((l, k) => [String(l.text), String(vs[k]?.text)]);
  };
  const DASH = String(reportCtx.content.states.null_value);
  it('TA2: the o7 face rows bind the seven stored Back fields; a Rear row not computed sends no key, reads the dash and the rows after it keep their figures; planted: the Rear value part dropped shifts the pairs', () => {
    expect(faceBindingProblems(table())).toEqual([]);
    const ps = backPage(backRows({ reno_back_rear_yard_m: { status: 'not_evaluated', value: null, reason: 'existing_depth_beyond_lot' } }));
    expect(pairs(ps, 'above')).toEqual([['Addition', '14.2 ft (4.32 m)'], ['Width', '19.1 ft (5.81 m)'], ['Rear', DASH], ['Footprint', '270 sq ft · 25 m²']]);
    expect(pairs(ps, 'side')).toEqual([['Storeys', '2'], ['Height', '18.2 ft (5.54 m)'], ['Main wall height', '17.2 ft (5.24 m)']]);
    const t = clone(table());
    sec(t, 'o7').parts = (sec(t, 'o7').parts as Json[]).filter((p) => p.key !== 'o7.above.rear');
    expect(faceBindingProblems(t)).toEqual(['o7 face rows']);
    expect(pairs(backPage(backRows(), t, ['o7.above.rear']), 'above')[2]).toEqual(['Rear', '270 sq ft · 25 m²']);
  });
  it('TA3: the o7 size sheet holds the seven Back pairs after the B9.1 row and the "(estimated)" sub after the Addition value; a Rear row not computed reads the dash with the later pairs aligned; planted: the sub moved before its value', () => {
    expect(sheetBindingProblems(table())).toEqual([]);
    const ps = backPage(backRows({ reno_back_rear_yard_m: { status: 'not_evaluated', value: null, reason: 'existing_depth_beyond_lot' } }));
    expect(pairs(ps, 'size').slice(4)).toEqual([['Addition', '14.2 ft (4.32 m)'], ['Width', '19.1 ft (5.81 m)'], ['Rear', DASH], ['Footprint', '270 sq ft (25 m²)'], ['Storeys', '2'], ['Height', '18.2 ft (5.54 m)'], ['Main wall height', '17.2 ft (5.24 m)']]);
    const t = clone(table());
    const sp = sec(t, 'o7').parts as Json[];
    const si = sp.findIndex((p) => p.role === 'size.row.sub');
    [sp[si - 1], sp[si]] = [sp[si] as Json, sp[si - 1] as Json];
    expect(sheetBindingProblems(t)).toEqual(['o7 sheet rows']);
  });
  // TA11 (task-554, PLAN-554-v4 section 3.4; RR-1198, RR-1018): o9 to o13 hold seven waiting label/value pairs each, every value a pending part tagged task-276.
  const WAIT_BRIEFS = ['above B9.17', 'above B17', 'above B9.15', 'above B9.11', 'side B9.2', 'side B9.3', 'side B9.18'];
  const waitProblems = (t: Json): string[] => IDS.slice(1).flatMap((o) => {
    const vs = (sec(t, o).parts as Json[]).filter((p) => /^(above|side)\.row\.value$/.test(p.role));
    const got = vs.map((p) => `${String(p.role).split('.')[0]} ${p.brief}`);
    const out = JSON.stringify(got) === JSON.stringify(WAIT_BRIEFS) ? [] : [`${o}: rows ${got.join(',')}`];
    for (const p of vs) if (p.pending !== 'available' || p.task !== 'task-276' || p.field !== undefined) out.push(`${o} ${p.brief}: not a task-276 waiting part`);
    return out;
  });
  it('TA11: o9 to o13 hold 35 waiting face values tagged task-276 (seven each, no number); planted: one tag removed', () => {
    expect(waitProblems(table())).toEqual([]);
    expect(IDS.slice(1).flatMap((o) => (sec(table(), o).parts as Json[]).filter((p) => /^(above|side)\.row\.value$/.test(p.role) && p.task === 'task-276')).length).toBe(35);
    const t = clone(table());
    delete ((sec(t, 'o12').parts as Json[]).find((p) => p.role === 'side.row.value') as Json).task;
    expect(waitProblems(t)).toEqual(['o12 B9.2: not a task-276 waiting part']);
  });
  // T11: one Sponsored slot after o13, the declared renovation_section, inside no option
  it('T11: ad_reno follows o13 and binds renovation_section; planted: an undeclared field (RR-FIELD) and a declared non-slot field (RR-SLOT); page_no_ad holds no renovation_section value', () => {
    const ids = (table().sections as Json[]).map((x) => x.id);
    expect(ids.slice(ids.indexOf('o13'), ids.indexOf('o13') + 3)).toEqual(['o13', 'ad_o13', 'ad_reno']); // task-560 (MF-148 C4, dated 2026-12-22; RR-1287, RR-1270 item 4): o13's own ad section comes first; prior pin ['o13', 'ad_reno', 'o8']
    expect(sec(table(), 'ad_reno')).toEqual({ kind: 'ad', id: 'ad_reno', field: 'renovation_section', brief: 'D1', parts: [] });
    const plant = (field: string): string[] => {
      const t = clone(table());
      sec(t, 'ad_reno').field = field;
      return problemsOf(() => buildPage(clone(response()), { ...reportCtx, page: t }));
    };
    expect(has(plant('renovation_section_x'), 'RR-FIELD renovation_section_x')).toBe(true);
    expect(has(plant('reno_back_gfa_m2'), 'RR-SLOT reno_back_gfa_m2')).toBe(true);
    const noAd = JSON.parse(fs.readFileSync(path.join(GOLD, 'props', 'page_no_ad.mobile.json'), 'utf8')) as Json;
    expect(noAd.response_fixture.values.renovation_section ?? null).toBeNull();
  });
  // review#3 of Sonnet-Review-138 (dated 2026-12-20): the suffix branch reads its own roles only (Object.hasOwn); a part whose role is an inherited object key
  // (constructor) is refused as an unknown role and never taken for a See details spoken name.
  it('review#3: a planted part with role constructor is refused by its vocabulary only, never read as a tile suffix', () => {
    const t = clone(table());
    (sec(t, 'o1').parts as Json[]).push({ role: 'constructor', brief: 'B6', content: 'tile.cost.label' });
    const ps = problemsOf(() => buildPage(clone(response()), { ...reportCtx, page: t }));
    expect(has(ps, 'RR-PAGE o1.constructor: role not in the option vocabulary')).toBe(true);
    expect(ps.filter((p) => p.includes('spoken name'))).toEqual([]);
  });
  // T16: the page-level dash case: a not_evaluated renovation row draws the dash on size.value and the waiting phrase on cost.value
  it('T16: a not_evaluated Addition Back row draws the dash on the size and Not yet evaluated on the cost; planted: the same row computed draws the value', () => {
    const page = (status: string, value: number | null): Json[] => {
      const rows = [makeStoredScenarioRow({ ...CURRENT_SEED_SHAS, building_type: 'renovation_addition', field_id: 'reno_back_gfa_m2', status, value, unit: 'm2', reason: status === 'computed' ? null : 'fit_inputs_missing' })];
      const r = projectStoredPage({ lot: { id: 1, parcel_id: 'P', address: null, zoning: null, columns: { lot_size_sqm: 300 } }, stamp: makeLotStamp(), rows, current: CURRENT_SEED_SHAS }).response;
      return (buildPage(r, reportCtx).sections as Json[]).find((x) => x.id === 'o7')?.parts as Json[];
    };
    const text = (ps: Json[], role: string): unknown => ps.find((p) => p.role === role)?.text;
    const ne = page('not_evaluated', null);
    expect([text(ne, 'size.value'), text(ne, 'size.badge'), text(ne, 'cost.value')]).toEqual([reportCtx.content.states.null_value, reportCtx.content.states.null_value, 'Not yet evaluated']);
    expect(text(page('computed', 50.17), 'size.value')).toBe('540');
  });
  // T19: the nine existing page states hide the six as a real response does; the renovation state hides none
  const NINE = ['v21', 'entry_off', 'entered', 'entered_used', 'lot_view_drawn', 'lot_view_shape', 'lot_view_edges', 'lot_view_unevaluated', 'gallery'];
  const hiddenProblems = (fx: Record<string, Json>): string[] => Object.entries(fx).flatMap(([name, r]) => {
    const want = name.startsWith('renovation.') ? [] : IDS;
    const got = ((r.hidden ?? []) as string[]).filter((h) => IDS.includes(h));
    return JSON.stringify(got) === JSON.stringify(want) ? [] : [`${name}: hidden ${got.join(',')}`];
  });
  it('T19: every response fixture of the nine existing page states lists exactly the six in hidden; renovation lists none; page_option_hidden hides the six and o1; planted: one removed', () => {
    const fx: Record<string, Json> = {};
    for (const st of [...NINE, 'renovation']) for (const tg of TARGETS as string[]) fx[`${st}.${tg}`] = JSON.parse(fs.readFileSync(path.join(GOLD, `${st}.${tg}.json`), 'utf8')).response_fixture;
    expect(Object.keys(fx)).toHaveLength(40);
    expect(hiddenProblems(fx)).toEqual([]);
    const oh = JSON.parse(fs.readFileSync(path.join(GOLD, 'props', 'page_option_hidden.mobile.json'), 'utf8')) as Json;
    expect(oh.response_fixture.hidden).toEqual([...IDS, 'o1']);
    const planted = clone(fx);
    planted['entered.web']!.hidden = (planted['entered.web']!.hidden as string[]).filter((h) => h !== 'o11');
    expect(hiddenProblems(planted)).toEqual(['entered.web: hidden o7,o9,o10,o12,o13']);
  });
});

// task-556 (MF-144, PLAN-556-v5 sections 3.1, 3.9, 3.11 and 5 TC7; RR-1228 "the input are required to see any renovation option as per the mock"): the house
// details section of the page table, its phone page state and the landing sample's two flags.
describe('TC7 task-556 the house details section', () => {
  const sec = (t: Json, id: string): Json => (t.sections as Json[]).find((s) => s.id === id) as Json;
  const readGold = (rel: string): Json => JSON.parse(fs.readFileSync(path.join(GOLD, rel), 'utf8')) as Json;
  it('R+24 is gone from the owed list; the house_details section sits just before o7, shown when house_details_open', () => {
    expect(((table().owed as Json[]).map((o) => o.brief))).not.toContain('R+24');
    const ids = (table().sections as Json[]).map((x) => x.id);
    expect(ids[ids.indexOf('o7') - 1]).toBe('house_details');
    const s = sec(table(), 'house_details');
    expect([s.kind, s.when]).toEqual(['house_details', 'house_details_open']);
    expect(((table().flags as string[]).filter((f) => f.startsWith('house_details_'))).sort()).toEqual(['house_details_entered', 'house_details_open']);
  });
  it('the phone page state page_house_details_open: the flag on, the six renovation options hidden, no renovation ad slot value (ad_reno absent)', () => {
    const g = readGold('props/page_house_details_open.mobile.json');
    const r = g.response_fixture as Json;
    expect([r.flags.house_details_open, r.flags.house_details_entered]).toEqual([true, false]);
    for (const o of ['o7', 'o9', 'o10', 'o11', 'o12', 'o13']) expect(r.hidden as string[]).toContain(o);
    expect(r.values.renovation_section ?? null).toBeNull();
    expect(() => buildPage(clone(r), reportCtx)).not.toThrow();
  });
  it('the eight stepper labels at storeys_max 4, the start at 2', () => {
    const h = (readGold('props/page_house_details_open.mobile.json').response_fixture as Json).house as Json;
    expect((h.storeys as Json[]).map((x) => x.label)).toEqual(['0.5', '1', '1.5', '2', '2.5', '3', '3.5', '4']);
    expect((h.storeys as Json[])[h.start as number]?.value).toBe(2);
  });
  it('the landing sample: house_details_entered true and house_details_open false (47 -> 49 flags), the six options drawn as today (RR-1227)', () => {
    const s = JSON.parse(fs.readFileSync(path.join(ROOT, LANDING_SAMPLE), 'utf8')) as Json;
    const f = s.response_fixture.flags as Json;
    expect([f.house_details_entered, f.house_details_open]).toEqual([true, false]);
    expect(Object.keys(f)).toHaveLength(49);
  });
});

// TC11 task-556 (MF-144; PLAN-556-v5 sections 3.7 and 5 TC11; route ruling Sonnet-Route-556-C2 amendment A1; FE-07): the phone draws the F02 house details
// form from the page table's house_details parts, so each part that has an F02 content line holds the same words (the equality half), and the F02 entry
// declares the mobile platform with its declared phone golden test (the platform half). The page-only parts (Existing house, the prompt, the form heading,
// the unit, the input label, Fewer storeys and More storeys, and the footprint, too-large and too-many-attempts lines) have no F02 line.
describe('TC11 task-556 the F02 house details states: each page part equals its F02 content line', () => {
  const F02 = 'report_house_details_entry';
  const content = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.content.json'), 'utf8')) as Record<string, string>;
  const page = (JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/surfaces/_schema/report-presentation.json'), 'utf8')) as Json).page as Record<string, string>;
  const sec = ((reportCtx.page as Json).sections as Json[]).find((s) => s.id === 'house_details') as Json;
  const textOf = (role: string): string | undefined => page[String(((sec.parts as Json[]).find((p) => p.role === role) as Json | undefined)?.content)];
  const PAIRS: Array<[string, string]> = [
    ['footprint.label', 'field.footprint_sqft'], ['footprint.placeholder', 'placeholder.footprint_sqft'], ['storeys.label', 'field.storeys'],
    ['basement.label', 'field.basement'], ['basement.none', 'field.basement.option.none'], ['basement.unfinished', 'field.basement.option.unfinished'],
    ['basement.finished', 'field.basement.option.finished'], ['submit', 'submit'], ['line.basement', 'errors.enum'], ['line.hit', 'state.hit'],
    ['line.sign_in', 'state.unauthorized'], ['line.offline', 'state.offline'], ['line.error', 'state.error'],
  ];
  it('each mapped part equals its F02 content line, and every F02 state line is mapped', () => {
    for (const [role, key] of PAIRS) expect([role, textOf(role)]).toEqual([role, content[`${F02}.${key}`]]);
    for (const k of Object.keys(content).filter((x) => x.startsWith(`${F02}.state.`))) expect([k, PAIRS.some(([, key]) => `${F02}.${key}` === k)]).toEqual([k, true]);
  });
  it('the platform half: the F02 entry declares web and mobile, and its phone golden test is declared', async () => {
    const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.descriptor.json'), 'utf8')) as Json;
    expect((d.identity as Json).platforms).toEqual(['web', 'mobile']);
    const { MOBILE_GOLDEN_TESTS } = await import('./surface-goldens');
    expect(MOBILE_GOLDEN_TESTS[F02]).toBe('mobile/__tests__/reportScreens.golden.test.ts');
  });
  it('RED (planted): a page text that drifts from its F02 line fails the equality', () => {
    const drifted: Record<string, string> = { ...page, 'house.hit': 'Saved.' };
    const role = 'line.hit';
    const key = String(((sec.parts as Json[]).find((p) => p.role === role) as Json).content);
    expect(drifted[key]).not.toBe(content[`${F02}.state.hit`]);
  });
});

// task-557 (MF-145 C1; PLAN-557-v2 sections 2.2, 2.5 and 12 rows 14 and 15; FE-34): the built option sections carry the table's category (the chip data),
// no other section does, and the tree contract refuses an empty category.
describe('T14 and T15 task-557 the category on the built page tree (MF-145)', () => {
  const tableCategory = new Map(((table().sections as Json[]).filter((s) => s.kind === 'option')).map((s) => [String(s.id), s.category]));
  it('T14 buildPage carries category on every built option section, equal to the table, and on no other section; the tree validates', () => {
    const tree = buildPage(clone(response()), reportCtx);
    const opts = (tree.sections as Json[]).filter((s) => s.kind === 'option');
    expect(opts.length).toBeGreaterThan(0);
    for (const s of opts) {
      expect(typeof s.category === 'string' && s.category !== '', String(s.id)).toBe(true);
      expect(s.category, String(s.id)).toBe(tableCategory.get(String(s.id)));
    }
    expect((tree.sections as Json[]).filter((s) => s.kind !== 'option' && 'category' in s).map((s) => s.id)).toEqual([]);
    expect((tree.sections as Json[]).filter((s) => 'roof_forms' in s).map((s) => s.id)).toEqual([]);
    expect(() => assertPage(tree, reportCtx)).not.toThrow();
  });
  it('T15 the tree schema refuses a section with category "" (planted)', () => {
    const tree = buildPage(clone(response()), reportCtx);
    const o = (tree.sections as Json[]).find((s) => s.kind === 'option') as Json;
    o.category = '';
    expect(problemsOf(() => assertPage(tree, reportCtx)).some((p) => p.startsWith('RR-SCHEMA') && p.includes('/category'))).toBe(true);
  });
});

// task-557 (MF-145 C2; PLAN-557-v2 sections 2.5 and 12 row 31): the counts response key is closed: checked only when sent and only against the table's
// categories list (ids and order), each item exactly { category, word, count, locked }; an authored response with no counts passes unchanged.
describe('T31 task-557 the closed counts value in buildPage (MF-145)', () => {
  const COUNTS = [
    { category: 'nb', word: 'New Build', count: 4, locked: false },
    { category: 'ren', word: 'Renovate Existing', count: 6, locked: true },
    { category: 'rent', word: 'Rental Build', count: 2, locked: false },
  ];
  const withCounts = (counts: unknown): Json => ({ ...clone(response()), counts });
  const COUNTS_DEFECT = 'RR-PAGE response: counts is not the closed counts value';
  // task-564 (MF-152 C3, dated 2026-12-23; PLAN-564-v2 section 2.8): the v21 response fixture now carries the server counts, so the authored response with
  // no counts is that fixture with counts deleted (bare); prior pin: expect('counts' in response()).toBe(false) and buildPage(clone(response())) here.
  const bare = (): Json => { const r = clone(response()); delete r.counts; return r; };
  it('a valid counts and an authored response with no counts both pass', () => {
    expect(problemsOf(() => buildPage(withCounts(COUNTS), reportCtx))).toEqual([]);
    expect(response().counts).toEqual(COUNTS); // task-564 C3
    expect('counts' in bare()).toBe(false);
    expect(problemsOf(() => buildPage(bare(), reportCtx))).toEqual([]);
  });
  it('a ctx with no categories: no counts passes, and a sent counts raises no counts defect', () => {
    const ctx = { ...reportCtx, page: { ...(reportCtx.page as Json) } } as typeof reportCtx;
    delete (ctx.page as Json).categories;
    expect(problemsOf(() => buildPage(bare(), ctx))).toEqual([]); // task-564 C3: prior clone(response())
    expect(problemsOf(() => buildPage(withCounts([{ anything: 1 }]), ctx))).not.toContain(COUNTS_DEFECT);
  });
  it('refuses not an array, wrong order, an unknown category, a count of -1 or 1.5, a non-boolean locked, an empty word, a stray item key and a missing item', () => {
    const [nb, ren, rent] = COUNTS as unknown as [Json, Json, Json];
    const bad: Array<[string, unknown]> = [
      ['not an array', { nb: 4 }],
      ['wrong order', [ren, nb, rent]],
      ['unknown category', [nb, ren, { ...rent, category: 'garden' }]],
      ['count -1', [{ ...nb, count: -1 }, ren, rent]],
      ['count 1.5', [{ ...nb, count: 1.5 }, ren, rent]],
      ['locked not a boolean', [nb, { ...ren, locked: 'yes' }, rent]],
      ['empty word', [nb, ren, { ...rent, word: '' }]],
      ['stray item key', [nb, { ...ren, extra: 1 }, rent]],
      ['missing item', [nb, ren]],
    ];
    for (const [label, counts] of bad) expect(problemsOf(() => buildPage(withCounts(counts), reportCtx)), label).toContain(COUNTS_DEFECT);
  });
});

// task-564 (MF-152 C3; PLAN-564-v2 sections 2.8 and 5 T10): the response fixtures of the v21 and entered states carry the server's counts, each equal to
// what the server's own categoryCounts makes over that response and the page table (no house_details_entered flag, so Renovate reads 6, locked). The
// renovation state carries none: it sets no house_details_entered flag, so categoryCounts would read Renovate locked over a page that shows the six
// renovation cards, a state the server cannot produce. The other states are inline test views on the phone, not fixtures.
describe('task-564 T10 the page goldens carry the server counts', () => {
  const TEXTS = (JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/surfaces/_schema/report-presentation.json'), 'utf8')) as Json).page as Record<string, string>;
  const countsOf = (r: Json): unknown => categoryCounts({ page: table() as unknown as CountsPage, hidden: (r.hidden as string[]) ?? [], not_evaluated: (r.not_evaluated as string[]) ?? [], flags: r.flags as Record<string, unknown>, texts: TEXTS, vacant: false });
  const goldens = (): Array<[string, Json]> => fs.readdirSync(GOLD).filter((n) => n.endsWith('.json')).sort()
    .map((n) => [n, (JSON.parse(fs.readFileSync(path.join(GOLD, n), 'utf8')) as Json).response_fixture as Json]);
  const countsProblems = (gs: Array<[string, Json]>): string[] => gs.flatMap(([n, r]) => {
    const want = /^(v21|entered)\./.test(n);
    if (!want) return r.counts === undefined ? [] : [`${n}: carries counts`];
    return JSON.stringify(r.counts) === JSON.stringify(countsOf(r)) ? [] : [`${n}: counts differ from categoryCounts`];
  });
  it('T10 exactly the 8 v21 and entered page goldens carry counts, each equal to categoryCounts over its response and the table; the renovation golden carries none; planted: ren 6 read as 5', () => {
    const gs = goldens();
    expect(gs.filter(([, r]) => r.counts !== undefined).map(([n]) => n)).toEqual(['entered.admin.json', 'entered.mobile.json', 'entered.pdf.json', 'entered.web.json', 'v21.admin.json', 'v21.mobile.json', 'v21.pdf.json', 'v21.web.json']);
    expect(countsProblems(gs)).toEqual([]);
    expect((gs.find(([n]) => n === 'v21.mobile.json')![1].counts as Json[]).map((c) => [c.category, c.count, c.locked])).toEqual([['nb', 4, false], ['ren', 6, true], ['rent', 2, false]]);
    const planted = clone(gs);
    ((planted.find(([n]) => n === 'v21.web.json')![1].counts as Json[])[1] as Json).count = 5;
    expect(countsProblems(planted)).toEqual(['v21.web.json: counts differ from categoryCounts']);
  });
});
