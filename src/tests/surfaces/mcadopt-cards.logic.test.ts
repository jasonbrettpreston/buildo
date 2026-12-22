// SPEC LINK: docs/specs/02-web-admin/mcadopt-standard.md (the one copy of the adoption block; section 5, the fixed acceptance lines M1 to M7);
//            docs/specs/00-architecture/137_mcqueue.md section 7.6 trap 15 (every McAdopt card names the standard); RR-1281 (no tooling card: the first
//            adoption card carries the ordinary test that every McAdopt card names the file); plan PLAN-559-v2 section 9.
//
// MF-147 · task-559 · McAdopt card 1 (ADOPT.COMPARE). The McAdopt card test. It reads the cards at test time from backlog/tasks, backlog/archive/tasks
// and backlog/completed (when that folder exists). A card is McAdopt when its labels list holds exactly McAdopt. Pinned text only: (1) the Description
// holds "Standard: docs/specs/02-web-admin/mcadopt-standard.md" alone on a line (trailing space ignored); (2) the Acceptance Criteria hold a line
// "- [ ] #n M<k>:" or "- [x] #n M<k>:" for each of M1 to M7; (3) the forward-name stems of task-559, task-560 and task-561 (whitespace squashed);
// (4) each of task-559 to task-569 is found and labelled McAdopt; (5) one copy: the standard file exists and no other .md under docs/ outside
// docs/reports/ holds the standard's section 2 heading or its role line. Status, plan text, AC answers, sizes and Files lines are not pinned.
// Removing or renumbering a McAdopt card edits REQUIRED below in a dated line.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = process.cwd();
export const STANDARD = 'docs/specs/02-web-admin/mcadopt-standard.md';
const STANDARD_LINE = `Standard: ${STANDARD}`;
const COPY_MARKERS = ['## 2. Rules that bind a builder', '> **Role: standard.** The one copy of the block'];
/** task-559 to task-569, the McAdopt cards the standard's card plan registered (plan section 9 item 4). */
const REQUIRED = Array.from({ length: 11 }, (_, i) => `task-${559 + i}`);
/** The forward-name stems (plan section 9 item 3), matched with whitespace squashed. */
const STEMS: Record<string, string[]> = {
  'task-559': ['This card is ADOPT.COMPARE', 'the card the McAdopt standard calls card 1', 'The approved phone report mock is the mock page named by path and sha256', 'The whole McAdopt plan is every backlog card labelled McAdopt'],
  'task-560': ['This card is ADOPT.GEN-1', 'RS-13: report-schema', 'accepted is the list in scripts/surfaces/_schema/report-page', 'switch-on card is one of task-278 to task-284', 'o6 is the laneway suite option section', 'RS-15: report-schema'],
  'task-561': ['The signed field table is the latest mock field table', 'RS-14: report-schema'],
};

type Card = { id: string; file: string; labels: string[]; description: string; acceptance: string };
const squash = (t: string): string => t.replace(/\s+/g, ' ');

/** One card file read into its id, labels, Description and Acceptance Criteria (the backlog CLI's own markers and headings). */
export const readCard = (file: string, text: string): Card => {
  const fm = /^---\n([\s\S]*?)\n---/.exec(text)?.[1] ?? '';
  const id = (/^id:\s*(\S+)/m.exec(fm)?.[1] ?? '').toLowerCase();
  const lab = /^labels:\n((?:\s+-\s.*\n?)*)/m.exec(fm)?.[1] ?? '';
  const labels = lab.split('\n').map((l) => l.replace(/^\s+-\s+/, '').replace(/^['"]|['"]$/g, '').trim()).filter((l) => l !== '');
  const description = /<!-- SECTION:DESCRIPTION:BEGIN -->([\s\S]*?)<!-- SECTION:DESCRIPTION:END -->/.exec(text)?.[1] ?? '';
  const acceptance = /\n## Acceptance Criteria\n([\s\S]*?)(?=\n## |$)/.exec(text)?.[1] ?? '';
  return { id, file, labels, description, acceptance };
};

const mdFiles = (dir: string): string[] => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => path.join(dir, f)) : []);
const walkMd = (dir: string): string[] => (fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walkMd(path.join(dir, e.name)) : e.name.endsWith('.md') ? [path.join(dir, e.name)] : [])) : []);

/** Every problem of the McAdopt cards and the standard's one copy under root, one named line each; [] when all hold. */
export const cardProblems = (root: string): string[] => {
  const out: string[] = [];
  const files = [...mdFiles(path.join(root, 'backlog/tasks')), ...mdFiles(path.join(root, 'backlog/archive/tasks')), ...mdFiles(path.join(root, 'backlog/completed'))];
  const cards = files.map((f) => readCard(path.relative(root, f), fs.readFileSync(f, 'utf8')));
  const adopt = cards.filter((c) => c.labels.includes('McAdopt'));
  for (const id of REQUIRED) {
    const c = cards.find((x) => x.id === id);
    if (c === undefined) out.push(`${id}: card not found`);
    else if (!c.labels.includes('McAdopt')) out.push(`${id}: not labelled McAdopt`);
  }
  for (const c of adopt) {
    const lines = c.description.split('\n').map((l) => l.replace(/\s+$/, ''));
    if (!lines.includes(STANDARD_LINE)) out.push(lines.some((l) => l.includes(STANDARD_LINE)) ? `${c.id}: the Standard line is not alone on a line` : `${c.id}: no Standard line`);
    for (let k = 1; k <= 7; k += 1) if (!new RegExp(`^- \\[[ x]\\] #\\d+ M${k}:`, 'm').test(c.acceptance)) out.push(`${c.id}: no M${k} acceptance line`);
    const body = squash(c.description);
    for (const s of STEMS[c.id] ?? []) if (!body.includes(squash(s))) out.push(`${c.id}: forward-name sentence missing: ${s}`);
  }
  if (!fs.existsSync(path.join(root, STANDARD))) out.push(`${STANDARD}: the standard file is missing`);
  for (const f of walkMd(path.join(root, 'docs'))) {
    const rel = path.relative(root, f).split(path.sep).join('/');
    if (rel === STANDARD || rel.startsWith('docs/reports/')) continue;
    const t = fs.readFileSync(f, 'utf8');
    if (COPY_MARKERS.some((m) => t.includes(m))) out.push(`${rel}: a second copy of the McAdopt standard`);
  }
  return out;
};

describe('the McAdopt card test (MF-147 C4; RR-1281; plan section 9)', () => {
  it('on the board: every McAdopt card names the standard alone on a line, carries M1 to M7 and its forward names; one copy of the standard', () => {
    expect(cardProblems(ROOT)).toEqual([]);
  });
  it('the board holds task-559 to task-569 labelled McAdopt, read from the card files', () => {
    const ids = mdFiles(path.join(ROOT, 'backlog/tasks')).map((f) => readCard(f, fs.readFileSync(f, 'utf8'))).filter((c) => c.labels.includes('McAdopt')).map((c) => c.id);
    for (const id of REQUIRED) expect(ids).toContain(id);
  });
  it('a planted board with five faults gives each its named line', () => {
    const d = fs.mkdtempSync(path.join(os.tmpdir(), 'mcadopt-cards-'));
    try {
      fs.mkdirSync(path.join(d, 'backlog/tasks'), { recursive: true });
      fs.mkdirSync(path.join(d, 'docs/specs/02-web-admin'), { recursive: true });
      fs.mkdirSync(path.join(d, 'docs/specs/03-mobile'), { recursive: true });
      const std = fs.readFileSync(path.join(ROOT, STANDARD), 'utf8');
      fs.writeFileSync(path.join(d, STANDARD), std);
      const src = mdFiles(path.join(ROOT, 'backlog/tasks'));
      for (const id of REQUIRED) {
        const f = src.find((p) => path.basename(p).startsWith(`${id} - `));
        if (f === undefined) throw new Error(`${id} card missing on the board`);
        let t = fs.readFileSync(f, 'utf8');
        if (id === 'task-560') t = t.replace(`\n${STANDARD_LINE}`, '\nNo standard named here.');
        if (id === 'task-561') t = t.replace(`\n${STANDARD_LINE}`, `\nSee ${STANDARD_LINE}`);
        if (id === 'task-562') t = t.replace(/^(- \[[ x]\] #\d+) M4:/m, '$1 Q4:');
        if (id === 'task-559') t = t.replace('This card is ADOPT.COMPARE', 'This card is the comparison card');
        fs.writeFileSync(path.join(d, 'backlog/tasks', path.basename(f)), t);
      }
      fs.writeFileSync(path.join(d, 'docs/specs/03-mobile/copy.md'), std);
      expect(cardProblems(d).sort()).toEqual([
        'docs/specs/03-mobile/copy.md: a second copy of the McAdopt standard',
        'task-559: forward-name sentence missing: This card is ADOPT.COMPARE',
        'task-560: no Standard line',
        'task-561: the Standard line is not alone on a line',
        'task-562: no M4 acceptance line',
      ]);
    } finally {
      fs.rmSync(d, { recursive: true, force: true });
    }
  });
});
