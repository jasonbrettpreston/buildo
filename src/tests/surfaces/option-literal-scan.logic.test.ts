// SPEC LINK: docs/specs/02-web-admin/mcadopt-standard.md (MF-148, task-560, ADOPT.GEN-1: the standard is data; no option list lives in code);
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-18 (every displayed field binds to the table, never a literal), FE-15 (every lock
//            is red on a planted defect); plan PLAN-560-v2 section 3.8.
//
// MF-148 · task-560 C5: the option-literal scan. It reads every non-test .ts and .tsx file under src/lib, src/components, src/app and mobile/src and
// finds the quoted option ids 'o1' to 'o13' and the ad section ids 'ad_o1' to 'ad_o13' outside comment lines. Each line holding one or more is one
// entry, written as its literals joined by commas; the entries of a file are held sorted in BASELINE below. A new literal, a swapped one, a new file
// or a stale baseline entry fails. task-564 moves the option lists into page-table data and shrinks the baseline; tooling under scripts/ is out of
// scope. This card's own code adds no literal: core.ts reads the section's option key, project.ts and tracked.ts read ready from the table.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const TREES = ['src/lib', 'src/components', 'src/app', 'mobile/src'];
const LITERAL = /['"`]((?:ad_)?o(?:1[0-3]|[1-9]))['"`]/g;
const COMMENT_LINE = /^\s*(\/\/|\*|\/\*)/;
const isTest = (rel: string): boolean => /(^|\/)__tests__\//.test(rel) || /\.test\.tsx?$/.test(rel);

/** The entries of one file's text: each non-comment line with option literals, as its literals joined by commas, sorted. */
export const entriesOf = (text: string): string[] =>
  text.split('\n').filter((l) => !COMMENT_LINE.test(l)).map((l) => [...l.matchAll(LITERAL)].map((m) => m[1]).join(',')).filter((e) => e !== '').sort();

/** Every finding of a scan (files: repo-relative path to text) against a baseline; [] when they agree. */
export const scanFindings = (files: Record<string, string>, baseline: Record<string, string[]>): string[] => {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const [rel, text] of Object.entries(files)) {
    const got = entriesOf(text);
    if (got.length === 0) continue;
    seen.add(rel);
    const want = baseline[rel];
    if (!want) { out.push(`${rel}: option literal in a file not in the baseline (${got.join(' | ')})`); continue; }
    if (JSON.stringify(got) !== JSON.stringify([...want].sort())) out.push(`${rel}: option literals ${got.join(' | ')} differ from the baseline ${[...want].sort().join(' | ')}`);
  }
  for (const rel of Object.keys(baseline)) if (!seen.has(rel)) out.push(`${rel}: stale baseline entry (no option literal left)`);
  return out;
};

const walk = (dir: string): string[] => {
  const abs = path.join(ROOT, dir);
  if (!fs.existsSync(abs)) return [];
  return fs.readdirSync(abs, { withFileTypes: true }).flatMap((d) => {
    const rel = path.posix.join(dir, d.name);
    if (d.isDirectory()) return d.name === 'node_modules' ? [] : walk(rel);
    return /\.tsx?$/.test(d.name) && !isTest(rel) ? [rel] : [];
  });
};
const repoFiles = (): Record<string, string> => Object.fromEntries(TREES.flatMap(walk).map((rel) => [rel, fs.readFileSync(path.join(ROOT, rel), 'utf8')]));

// The baseline at task-560 (each entry is one line's literals). task-564 shrinks it as the lists move into page-table data.
// task-564 (MF-152 C2, dated 2026-12-23; PLAN-564-v2 section 7): the ReportBinding.tsx entry leaves (STORY_OPTION_IDS moved into the page table's loader
// rows); prior pin 'mobile/src/components/surfaces/ReportBinding.tsx': ['o1,o2,o3,o4,o5,o6,o7,o8'].
const BASELINE: Record<string, string[]> = {
  // task-574 C8 (MF-161, GROUNDER-STATION-9): the baseline shrinks by one entry: pictures.ts reads Expand Envelope from the page table's scene_facts
  // (C2) and the renovation sections from its option sections (C8); prior ['o10', 'o9,o10,o11,o12,o13'].
  'src/lib/report-projection/pictures.ts': ['o9,o10,o11,o12,o13'],
  'src/app/api/parcels/tracked/types.ts': ['o1'],
  'mobile/src/lib/trackedLots.ts': ['o1'],
};

describe('the option-literal scan (MF-148, task-560 C5)', () => {
  it('GREEN: the source trees hold exactly the baseline literals', () => {
    const files = repoFiles();
    expect(Object.keys(files).length).toBeGreaterThan(100);
    expect(scanFindings(files, BASELINE)).toEqual([]);
  });
  it('RED (planted): an option literal in a fresh file under src/lib fails', () => {
    const files = { ...repoFiles(), 'src/lib/planted/option.ts': "export const PLANTED = 'o3';\n" };
    expect(scanFindings(files, BASELINE)).toEqual(["src/lib/planted/option.ts: option literal in a file not in the baseline (o3)"]);
  });
  it('RED (planted): a swapped literal in a listed file, and an ad section id, fail', () => {
    const files = repoFiles();
    files['src/app/api/parcels/tracked/types.ts'] = files['src/app/api/parcels/tracked/types.ts']!.replace("'o1'", "'o2'"); // the GREEN case holds the key
    files['mobile/src/lib/trackedLots.ts'] += "\nexport const AD = 'ad_o2';\n";
    const f = scanFindings(files, BASELINE);
    expect(f).toHaveLength(2);
    expect(f[0]).toMatch(/^src\/app\/api\/parcels\/tracked\/types\.ts: option literals o2 differ/);
    expect(f[1]).toMatch(/^mobile\/src\/lib\/trackedLots\.ts: option literals ad_o2 \| o1 differ/);
  });
  it('RED (planted): a stale baseline entry fails; a comment line is skipped', () => {
    expect(scanFindings(repoFiles(), { ...BASELINE, 'src/lib/gone.ts': ['o4'] })).toEqual(['src/lib/gone.ts: stale baseline entry (no option literal left)']);
    expect(entriesOf("// 'o5' in a comment\n * 'o6' in a block\nconst x = 1;\n")).toEqual([]);
  });
});
