// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.3 (dated note 2026-11-12, MF-46: Help & Support contact), §11b.7 (dated
//            note 2026-11-11 item 3); ~/Buildo-scratch/mcfrontend/MF-46/plan.v1.md fold 8 (the prefill travels in the URL fragment).
//
// MF-46 follow-up (P35-D18 a) · the app's way to the MaxBLD Help & Support web page, with the topic and the query in the URL FRAGMENT, which the
// page reads on the client and never sends to a server.
// task-362 SRCH.LOTMAP-2 (small-pages-v8 search.html:235 "in-app browser sheet (B10): Help, Terms, Privacy open the web page with Done"): the page
// opens in the in-app browser sheet through expo-web-browser, the same call as useSubscribeCheckout.ts:61, instead of leaving the app through Linking.
// MAXBLD_HELP_URL is MAXBLD_ORIGIN + /help of src/lib/auth/host-policy.ts (the app cannot import outside mobile/);
// src/tests/surfaces/static-page.logic.test.ts T8 pins the two equal.
import * as WebBrowser from 'expo-web-browser';

export const MAXBLD_HELP_URL = 'https://maxbld.ca/help';
// task-271 (PLAN-271-v2 M8; RR-0525 "3 yes", MORNING-DECISIONS.md:2718): the Account page's Terms of Service and Privacy Policy links, MAXBLD_ORIGIN +
// /terms and /privacy (public rows of src/lib/auth/host-policy.ts), pinned equal by src/tests/surfaces/static-page.logic.test.ts T8.
export const MAXBLD_TERMS_URL = 'https://maxbld.ca/terms';
export const MAXBLD_PRIVACY_URL = 'https://maxbld.ca/privacy';

// task-479 (PLAN-479-phone-now commit 4; RR-0582, MORNING-DECISIONS.md:3006): Forgot password? on the Log in page (Small Pages v8 login.html:268)
// opens the web reset page, MAXBLD_ORIGIN + /reset-password (a public exact row of src/lib/auth/host-policy.ts, pinned by maxbldHelp.test.ts), in
// the same in-app browser sheet: a system sheet at a fixed address, not a WebView, so it shares no app session. Not a MaxbldPage: that closed list
// belongs to the static-page schema and is not touched.
export const MAXBLD_RESET_URL = 'https://maxbld.ca/reset-password';

/** task-271 M8: the closed list of web pages a button's page field may name (static-page.schema.json, the button row's page). */
export type MaxbldPage = 'help' | 'terms' | 'privacy';
export const MAXBLD_PAGE_URL: Readonly<Record<MaxbldPage, string>> = { help: MAXBLD_HELP_URL, terms: MAXBLD_TERMS_URL, privacy: MAXBLD_PRIVACY_URL };

/** The Help & Support URL for one topic and one value (both URI-encoded into the fragment). */
export const helpUrl = (topic: string, q: string): string => `${MAXBLD_HELP_URL}#topic=${encodeURIComponent(topic)}&q=${encodeURIComponent(q)}`;

/**
 * Opens the Help & Support page in the in-app browser sheet. Resolves when the person dismisses the sheet (iOS shows Done; an Android Custom Tab has
 * no Done button, the system back closes it). A rejecting openBrowserAsync is caught and logged with the topic only (never the typed address),
 * so the caller never sees a rejection.
 */
/**
 * task-271 M8: opens one of the MaxBLD web pages (Help & Support, Terms, Privacy) in the in-app browser sheet, with no fragment. A rejection is caught
 * and logged with the page name only, as openHelp.
 */
export const openMaxbldPage = async (page: MaxbldPage): Promise<void> => {
  try {
    await WebBrowser.openBrowserAsync(MAXBLD_PAGE_URL[page]);
  } catch {
    console.warn(`[maxbldHelp] could not open the ${page} page`);
  }
};

export const openHelp = async (topic: string, q: string): Promise<void> => {
  try {
    await WebBrowser.openBrowserAsync(helpUrl(topic, q));
  } catch {
    console.warn(`[maxbldHelp] could not open Help & Support (topic ${topic})`);
  }
};

/** task-479: opens the web reset-password page in the in-app browser sheet; a rejection is caught and logged, as openMaxbldPage. */
export const openResetPassword = async (): Promise<void> => {
  try {
    await WebBrowser.openBrowserAsync(MAXBLD_RESET_URL);
  } catch {
    console.warn('[maxbldHelp] could not open the reset password page');
  }
};
