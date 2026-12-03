// SPEC LINK: task-493 D5 (F6; RR-0710, RR-0712 item 6, RR-0716 the 200,000 ceiling): scripts/deepseek-review.js refuses an unruled raise of its size bound before any network call.
// Spawns the tool with a dummy key and a review file that does not exist, so no call is made: a refused bound exits 2, an accepted one reaches the file error (exit 1).
import { describe, expect, it } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { ROOT, run, tmp } from './helpers';

const TOOL = path.join(ROOT, 'scripts/deepseek-review.js');
const go = (extra: string[], env: Record<string, string> = {}) => run('node', [TOOL, 'review', path.join(tmp('dsb'), 'missing.md'), ...extra], { cwd: tmp('dsbcwd'), env: { DEEPSEEK_API_KEY: 'dummy', DEEPSEEK_REVIEW_MAX_CHARS: '', DEEPSEEK_REVIEW_RULING: '', ...env } });

describe('task-493 DR: the size bound of the review tool', () => {
  it('DR1: an ambient 130000 with no ruling id exits 2 naming the flag', () => {
    const r = go([], { DEEPSEEK_REVIEW_MAX_CHARS: '130000' });
    expect(r.status, r.stderr).toBe(2);
    expect(r.stderr).toMatch(/--max-chars N --ruling RR-NNNN/);
  });
  it('DR2: --max-chars 130000 --ruling RR-0712 prints the Size bound line and reaches the file error', () => {
    const r = go(['--max-chars', '130000', '--ruling', 'RR-0712']);
    expect(r.status, r.stderr).toBe(1);
    expect(r.stderr).toMatch(/^Size bound: 130000 \(RR-0712\)$/m);
  });
  it('DR3: 250000 exits 2 (above the 200000 ceiling); 200000 with a ruling id is accepted', () => {
    const r = go(['--max-chars', '250000', '--ruling', 'RR-0712']);
    expect(r.status, r.stderr).toBe(2);
    expect(r.stderr).toMatch(/200000/);
    const ok = go(['--max-chars', '200000', '--ruling', 'RR-0716']);
    expect(ok.status, ok.stderr).toBe(1);
    expect(ok.stderr).toMatch(/^Size bound: 200000 \(RR-0716\)$/m);
  });
  it('DR4: a malformed ruling id exits 2; a non-integer bound exits 2', () => {
    expect(go(['--max-chars', '130000', '--ruling', 'RR-12']).status).toBe(2);
    expect(go(['--max-chars', '13e4', '--ruling', 'RR-0712']).status).toBe(2);
  });
  it('DR5 (round 1 fix, out-code-review-p1#1): an ambient 50000 with no ruling prints the lowered bound and refuses a larger prompt before any call', () => {
    const big = path.join(tmp('dsbig'), 'big.md');
    fs.writeFileSync(big, 'x'.repeat(60000));
    const r = run('node', [TOOL, 'review', big], { cwd: tmp('dsbcwd'), env: { DEEPSEEK_API_KEY: 'dummy', DEEPSEEK_REVIEW_MAX_CHARS: '50000', DEEPSEEK_REVIEW_RULING: '' } });
    expect(r.status, r.stderr).toBe(1);
    expect(r.stderr).toMatch(/^Size bound: 50000 \(lowered\)$/m);
    expect(r.stderr).toMatch(/over the 50000 bound/);
  });
  it('control: no flag and no ambient value keep the default 120000 silently and reach the file error', () => {
    const r = go([]);
    expect(r.status, r.stderr).toBe(1);
    expect(r.stderr).not.toMatch(/Size bound/);
  });
});
