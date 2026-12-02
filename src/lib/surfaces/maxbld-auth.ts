// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.3 (`web_login`: new MaxBLD strings from content), 11b.7 W2.
//
// MF-46 · the MaxBLD strings of the shared web sign-in screen, read from the one content file beside the web_login descriptor (the
// maxbld-web.ts pattern: the mount files import this @/lib/ module, never scripts/ themselves). Keys are typed from the file, so a
// missing key is a type error, not a blank on screen.
import content from '../../../scripts/surfaces/platform_shared/F16/surfaces/web_login.content.json';

export type AuthKey = Exclude<keyof typeof content, '$comment'>;
export type AuthText = Readonly<Record<AuthKey, string>>;

/**
 * task-476 (MF-105; RR-0661 Q8 "one shared setting"; Spec 93:295 "Resend disabled for 30s after initial send"): the seconds Resend is held
 * after each send, web and phone; docs/specs/_contracts.json auth.email_resend_wait_sec (pinned by src/tests/contracts.infra.test.ts).
 */
export const RESEND_WAIT_S = 30;

/** Every MaxBLD auth string by key (the file's $comment is not a string the screen shows). */
export const AUTH_TEXT: AuthText = Object.fromEntries(Object.entries(content).filter(([k]) => k !== '$comment')) as AuthText;

/** The sign-in route modes of the shared form (LoginVariant['mode'] in src/components/auth/LoginForm.tsx). */
export type AuthMode = 'login' | 'signup' | 'reset' | 'set';
/** task-476: the drawn email states a route opens on (Small Pages v8 login.html state 4, create-account.html states 4 and 5, reset-password.html state 5). */
export type AuthInitial = 'confirmed' | 'expired' | 'unconfirmed';

const INITIAL_BY_MODE: Readonly<Record<AuthMode, readonly AuthInitial[]>> = {
  login: ['unconfirmed'],
  signup: ['confirmed', 'expired'],
  reset: ['expired'],
  set: [],
};

/**
 * task-476 (PLAN-476-v1 commit 2, fold 16): the one closed parser of the `state` route param. A value the mode does not draw, a list or no value
 * opens the form; "confirmed" opens Email confirmed only with a session (a crafted link without one shows the form).
 */
export function initialAuthState(mode: AuthMode, raw: string | string[] | undefined, signedIn: boolean): AuthInitial | undefined {
  if (typeof raw !== 'string') return undefined;
  const state = INITIAL_BY_MODE[mode].find((s) => s === raw);
  if (state === undefined || (state === 'confirmed' && !signedIn)) return undefined;
  return state;
}

/** task-476 (RR-0662 item 2): Email confirmed's Continue goes to the plans page through the terms step, until the RR-0594 server check exists. */
export const CONFIRMED_CONTINUE_TARGET = '/terms-accept?redirect=/subscribe';
