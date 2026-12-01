// SPEC LINK: docs/specs/00-architecture/13_authentication.md §3.3; plan ~/Buildo-scratch/mcfrontend/MF-46/plan.v1.md fold 6 (set-new-password
//            accepts only a session from the recovery link); MF-46 OUTPUT security F3 (within the link lifetime).
//
// MF-46 follow-up · the recovery-session check, out of the 'use server' module src/lib/supabase/maxbld-actions.ts (McTest 2026-11-12: a server-action
// module may export only async functions; a constant and a sync helper there made every page loading the sign-in form fail). Pure; no I/O.

/**
 * How long after the recovery link a session may set a password: the configured link lifetime, supabase/config.toml `otp_expiry = 3600`
 * (OUTPUT security F3; plan v1 fold 6). A session started from a recovery link cannot change the password days later through this screen.
 */
export const RECOVERY_WINDOW_S = 3600;

// task-476 (MF-105 · sign-in email states; PLAN-476-v1 commit 1 and fold 11; RR-0661 Q1; dated 2026-12-01): where each MaxBLD email link opens,
// and the drawn Link expired page for a link that cannot sign in (Small Pages v8 create-account.html state 5, reset-password.html state 5). Pure
// constants, out of the 'use server' module (src/tests/use-server-exports.logic.test.ts).

/** The confirm link (sign-up and Resend) opens Email confirmed. */
export const CONFIRM_LINK_TARGET = '/signup?state=confirmed';
/** The target of confirm emails sent before task-476 (success still lands there; only its failure is read as Link expired). */
export const LEGACY_CONFIRM_LINK_TARGET = '/terms-accept';
/** The reset link opens Set a new password. */
export const RESET_LINK_TARGET = '/set-password';
export const CONFIRM_EXPIRED_TARGET = '/signup?state=expired';
export const RESET_EXPIRED_TARGET = '/reset-password?state=expired';

/**
 * The Link expired page for an email link that cannot sign in, or null. `redirect` is the value AFTER the shared guard (safeRedirectPath), and
 * only an exact match counts (fold 11): a crafted query, another path or a Google target (which carries ?redirect=) is never read as expired.
 */
export function expiredLinkTarget(redirect: string): string | null {
  if (redirect === CONFIRM_LINK_TARGET || redirect === LEGACY_CONFIRM_LINK_TARGET) return CONFIRM_EXPIRED_TARGET;
  if (redirect === RESET_LINK_TARGET) return RESET_EXPIRED_TARGET;
  return null;
}

/** True when the session came from a recovery link (GoTrue sets `amr` method `recovery`, models.Recovery) within the window. */
export function fromRecovery(claims: Record<string, unknown> | undefined, nowS: number = Math.floor(Date.now() / 1000)): boolean {
  const amr = claims?.amr;
  return (
    Array.isArray(amr) &&
    amr.some((m) => {
      if (typeof m !== 'object' || m === null) return false;
      const { method, timestamp } = m as { method?: unknown; timestamp?: unknown };
      return method === 'recovery' && typeof timestamp === 'number' && nowS - timestamp >= 0 && nowS - timestamp <= RECOVERY_WINDOW_S;
    })
  );
}
