// SPEC LINK: docs/specs/03-mobile/96_mobile_subscription.md §10 (the 30-day window); docs/specs/03-mobile/95_mobile_user_profiles.md §6.4.
//
// task-474 (MF-100 · McWeb card 9; PLAN-474-v1 T9): below 30 days a keep is permitted, at 30 days and above the window has passed; both boundaries
// included. The predicate is the one the keep path uses (src/lib/auth/account-deletion.ts windowExpired over daysElapsedSince).
import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { daysElapsedSince, DELETION_WINDOW_DAYS, windowExpired } from '@/lib/auth/account-deletion';

const DAY = 86_400_000;
describe('the keep window (property)', () => {
  it('a keep is permitted strictly below 30 days and refused at 30 days and above', () => {
    fc.assert(fc.property(fc.integer({ min: 0, max: 120 * DAY }), fc.integer({ min: 0, max: 4_000_000_000_000 }), (elapsedMs, deletedMs) => {
      const d = daysElapsedSince(new Date(deletedMs), deletedMs + elapsedMs);
      expect(windowExpired(d)).toBe(elapsedMs >= DELETION_WINDOW_DAYS * DAY);
    }));
  });
  it('the boundaries: 30 days less one millisecond is open; exactly 30 days is closed', () => {
    expect(windowExpired(daysElapsedSince(new Date(0), DELETION_WINDOW_DAYS * DAY - 1))).toBe(false);
    expect(windowExpired(daysElapsedSince(new Date(0), DELETION_WINDOW_DAYS * DAY))).toBe(true);
  });
});
