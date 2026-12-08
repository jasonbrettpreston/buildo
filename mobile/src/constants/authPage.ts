// SPEC LINK: docs/specs/00-architecture/117_maxbld_brand.md §6 and §7 (Daylight tokens), docs/specs/03-mobile/93_mobile_auth.md §4 (dated note
//            2026-11-30), task-479 (PLAN-479-phone-now commits 4 and 5; RR-0582, MORNING-DECISIONS.md:3006 "They should follow or be exactly the same
//            are the MAxBLD Small Pages"; RR-0583, :3010 "MAX BLD logo and tagline line need to be in the same place - modularize the build").
//
// One class table for the MaxBLD auth family (Log in, Create account, Confirm and the shared auth parts), drawn from Small Pages v8 login.html and
// create-account.html value by value (the line cites are the mock's). Every colour is a Daylight report-* key of mobile/tailwind.config.js; the
// hexes below are the twins the native props need (placeholderTextColor, ActivityIndicator, the sheet background, the native shadow list).
// A file of its own (named reason): reportPage.ts holds the report-* strings but is pinned by the report, wall and opening goldens and touched by
// cards 9 and 480, so the few strings needed are written here, not imported. Import-free, as shelf.ts. The parts are plain React Native views (no
// vendored library part), so no dark: twin is needed: the app is light only (app.json userInterfaceStyle light, RR-0546).
export const AUTH_HEX = {
  /** BLD of the wordmark (mock --amber-wm #b45309, login.html:42, :85). The twin of task-474's report-wordmark key, which is not on this base. */
  wordmark: '#b45309',
  /** Placeholder text (.in::placeholder --soft, :109). */
  placeholder: '#655f55',
  /** Caret and selection (body caret-color --amber-t, :52). */
  caret: '#9a4a07',
  /** A busy spinner on a white button (--soft). */
  spinner: '#655f55',
  /** The phone sheet ground and its handle (--card, --s-outer-b). */
  sheet: '#ffffff',
  sheetHandle: '#e9e3d8',
  /** A link underline (.link text-decoration-color --field-b, :141; iOS only, departure D4). */
  underline: '#8a8172',
  /** A text button's underline (.btn.g text-decoration-color --soft, :129; iOS only). */
  underlineSoft: '#655f55',
  /** The unticked terms box edge, measured on the mock's own 390 px shot (create-account.png, the native checkbox the mock draws). */
  checkEdge: '#767676',
  /** The tick on the ticked terms box (white on ink). */
  tick: '#ffffff',
  /** The account-linking sheet's mark (--amber-t). */
  mark: '#9a4a07',
  /** task-476: the banner's warning triangle (report-no, the twin of the web banner's report-no ink). */
  warn: '#b3261e',
  /** task-476: the ok-mark's tick (report-ok, the twin of the web ok-mark's text-report-ok). */
  ok: '#1a7340',
} as const;

/** The mock's shadow lists (React Native 0.88 boxShadow takes the whole CSS list). */
export const AUTH_SHADOW = {
  /** .btn.p (:127): two layers. */
  primary: '0 1px 2px rgba(70,50,20,0.12), 0 6px 16px rgba(217,119,6,0.2)',
  /** .btn.s, --sh-1 (:44, :128). */
  secondary: '0 1px 2px rgba(70,50,20,0.06), 0 1px 1px rgba(70,50,20,0.03)',
} as const;

/** .screen.auth (:62-63): 48 above the lockup (under the safe area), 16 at the sides, 32 below, 24 between groups; top aligned, no centring. */
export const AUTH_SCREEN_STYLE = { flexGrow: 1, paddingTop: 48, paddingHorizontal: 16, paddingBottom: 32, gap: 24 } as const;

export const AUTH_PAGE = {
  /** The page ground (--page). */
  screen: 'flex-1 bg-report-page',
  /** .wm (:84-86): the lockup on the left axis, 4 between the wordmark and the tagline. */
  lockup: 'items-start gap-[4px]',
  wordmark: 'text-[24px] leading-[28px] font-extrabold tracking-[-0.72px] text-report-ink',
  /** BLD sits in a <b> inside the 800 wordmark, so the mock draws it at 900. */
  wordmarkBld: 'font-black',
  tagline: 'text-[12px] leading-[16px] font-semibold tracking-[1.68px] uppercase text-report-muted',
  /** h1 (:72). */
  title: 'text-[22px] leading-[28px] font-bold tracking-[-0.22px] text-report-ink',
  /** .head (:68): the title and its lead, 8 apart. */
  head: 'gap-[8px]',
  /** A value inside the lead (the typed address): the lead's own colour; the mock's dashed field underline is reviewer notation (FE-05), not drawn. */
  leadValue: 'text-report-muted',
  /** .lead (:78). */
  lead: 'text-[16px] leading-[24px] text-report-muted',
  /** .form (:105) and .field (:106). */
  form: 'gap-[16px]',
  field: 'gap-[8px]',
  label: 'text-[14px] leading-[20px] font-semibold text-report-muted',
  /** .in (:108): white, 1 px --field-b, radius 12, 12/16; content 24 high, so the box is 50 (min-height 48 with the borders and padding). */
  box: 'min-h-[50px] flex-row items-center rounded-[12px] bg-report-card border border-report-field px-[16px] py-[12px]',
  /** Focused (D6): a 2 px --amber-t border on the box itself; the padding drops 1 so nothing moves. */
  boxFocus: 'min-h-[50px] flex-row items-center rounded-[12px] bg-report-card border-2 border-report-amber-ink px-[15px] py-[11px]',
  /** .in.bad (:110). */
  boxBad: 'min-h-[50px] flex-row items-center rounded-[12px] bg-report-card border border-report-no px-[16px] py-[12px]',
  input: 'flex-1 h-[24px] p-0 text-[16px] text-report-ink',
  /** .in > .link (:134): Show in a 44 slot, pulled into the box's padding. */
  show: 'min-h-[44px] -my-[12px] ml-[8px] justify-center',
  showText: 'text-[14px] leading-[20px] font-semibold text-report-ink underline',
  /** .hint (:79). */
  hint: 'text-[13px] leading-[18px] text-report-soft',
  /** .err (:81): left, under its box. */
  error: 'text-[14px] leading-[20px] text-report-no',
  /** .row-r (:169): pulled up and down 8 around the 44 px link. */
  forgotRow: '-my-[8px] flex-row',
  link: 'min-h-[44px] justify-center',
  linkText: 'text-[14px] leading-[20px] font-semibold text-report-ink underline',
  /** .btn.p (:126-127, :132). */
  primary: 'min-h-[48px] w-full items-center justify-center rounded-[12px] bg-report-amber px-[16px]',
  primaryText: 'text-[16px] leading-[24px] font-bold text-report-ink',
  /** .btn.s (:128). */
  secondary: 'min-h-[48px] w-full flex-row items-center justify-center rounded-[12px] bg-report-button border border-report-button-border px-[16px]',
  secondaryText: 'text-[16px] leading-[24px] font-semibold text-report-ink',
  /** .btn:disabled (:135). */
  disabled: 'min-h-[48px] w-full items-center justify-center rounded-[12px] bg-report-stage border border-report-line px-[16px]',
  disabledText: 'text-[16px] leading-[24px] font-semibold text-report-soft',
  /** .btn.g (:129, :131): a text button on the left axis, 44 high, 600 16/24 ink, underlined in --soft (D4). */
  textButton: 'min-h-[44px] self-start justify-center',
  textButtonText: 'text-[16px] leading-[24px] font-semibold text-report-ink underline',
  /** The terms row (create-account.html:269; login.html:117-121): 44 high, a 22 px box with the ink accent, 12 apart, 14/20 in --t2. */
  termsRow: 'min-h-[44px] flex-row items-center gap-[12px]',
  /** The unticked box as the mock renders it at 390 (the native checkbox: 1 px AUTH_HEX.checkEdge, radius 2); ticked: ink with a white tick. */
  termsMark: 'h-[22px] w-[22px] items-center justify-center rounded-[2px] border bg-report-card',
  termsMarkOn: 'h-[22px] w-[22px] items-center justify-center rounded-[2px] border border-report-ink bg-report-ink',
  termsText: 'flex-1 text-[14px] leading-[20px] text-report-muted',
  termsLink: 'font-semibold text-report-ink underline',
  /** task-476 (MF-105; login.html state 4 .banner :222; fold 19: the mock fill #fbeceb is report-no-fill, its border report-no-ring): the Confirm your
   *  email first banner above the boxes, the triangle first, 12/16 inside, 14/20 ink; the sentence and its inline Resend link wrap together. */
  banner: 'flex-row items-start gap-[12px] rounded-[12px] border border-report-no-ring bg-report-no-fill px-[16px] py-[12px]',
  bannerIcon: 'pt-[12px]',
  bannerBody: 'flex-1 flex-row flex-wrap items-center gap-x-[4px]',
  bannerText: 'text-[14px] leading-[20px] text-report-ink',
  /** The Resend link after a send (.btn:disabled tone on a link): the label is unchanged, no digits. */
  linkHeld: 'min-h-[44px] justify-center opacity-60',
  /** task-476 (create-account.html state 4 :225 .ok; fold 19: the mock fill #e3f0e7 is report-ok-fill): the 48 round ok-mark with the tick. */
  okMark: 'h-[48px] w-[48px] items-center justify-center rounded-full bg-report-ok-fill',
  /** .btns (:138). */
  buttons: 'gap-[12px]',
  /** .or (:170-171). */
  orRow: 'flex-row items-center gap-[12px]',
  orLine: 'h-px flex-1 bg-report-line',
  orText: 'text-[13px] leading-[18px] text-report-soft',
  /** .links (:167-168): the sentence and its link, 8 apart. */
  links: 'flex-row flex-wrap items-center gap-x-[8px]',
  linksText: 'text-[14px] leading-[20px] text-report-muted',
  /** .foot (:172-174): 8 more above, three 44 px links 16 apart, then © MaxBLD. */
  foot: 'mt-[8px] items-start',
  footLinks: 'flex-row flex-wrap gap-x-[16px]',
  footLink: 'min-h-[44px] justify-center',
  footLinkText: 'text-[13px] leading-[18px] text-report-muted',
  footCopy: 'text-[13px] leading-[18px] text-report-soft',
  /** The phone sheet (gated off, D15): title, lead and the code row on white. */
  sheetTitle: 'text-[18px] leading-[24px] font-bold text-report-ink mb-[8px]',
  sheetLead: 'text-[14px] leading-[20px] text-report-muted mb-[24px]',
  sheetError: 'text-[14px] leading-[20px] text-report-no mt-[8px]',
  sheetQuiet: 'text-[13px] leading-[18px] text-report-soft',
} as const;

/** task-512 (PLAN-512-v4 C1; RR-0785 items 1-2, MORNING-DECISIONS.md:4117; RR-0575 (1), :2971 "make the MaxBLD bigger and tighten the spacing with LOT
 *  Intelligence"; RR-0583, :3010, applied by reading to the phone as above): the Opening page lockup (Small Pages v8 opening.html), read by
 *  OpeningBinding.tsx. The Opening column is the parcel-tool pages' column (parcelSearch.ts PARCEL_SEARCH_LAYOUT.column, 'w-full px-4', no gap), so
 *  each line carries its own top margin, as L.semiHeading's mt-6 did. The new margins are px classes: NativeWind's rem is 14 here
 *  (react-native-css-interop parseDeclaration.js inlineRem default 14; no override in metro.config.js or global.css), so mt-1 would be 3.5. */
export const OPENING_LOCKUP = {
  /** Every state but loading: Log in's small lockup (.wm, opening.html:84-86, :299), 24/28 at mt-6 below the column top as before (21 px at NativeWind's rem of 14, kept by deviation 1), the tagline 4 below. */
  wordmark: `mt-6 w-full ${AUTH_PAGE.wordmark}`,
  tagline: `mt-[4px] w-full ${AUTH_PAGE.tagline}`,
  /** Loading (.wm.big, opening.html:87): 44/50 800 at -0.03em, centred (:64, :263-264). task-523 C2 (dated 2026-12-07; RR-0896 item 2 "Should Exactly
   *  match" the splash): mt-[36px] equals the status block below (16 + 20), so the wordmark sits on the window centre as the native splash draws it; it
   *  holds only while the status line keeps its 20 pt line (the mock's hold class keeps that space, opening.html:88). Prior: no top margin. */
  wordmarkBig: 'w-full text-center mt-[36px] text-[44px] leading-[50px] font-extrabold tracking-[-1.32px] text-report-ink',
  /** Lot Intelligence 12/16 600 at 0.16em (1.92 px) in capitals, 2 below the wordmark (Small Pages v7 .wm.big gap 2px, .t 12/16; RR-0896 item 1).
   *  task-523 C2; prior value kept as text: 'mt-[12px] text-[14px] leading-[20px] ... tracking-[2.24px]'. */
  taglineBig: 'w-full text-center mt-[2px] text-[12px] leading-[16px] font-semibold tracking-[1.92px] uppercase text-report-muted',
  /** Connecting… 13/20, 16 below the tagline (opening.html:65, :89 .lead.conn; RR-0901 "reduce the font size of connecting"). task-523 C2; prior
   *  'mt-[16px] text-base font-normal text-report-muted'. */
  status: 'mt-[16px] text-[13px] leading-[20px] font-normal text-report-muted',
  /** BLD of the wordmark: the mock draws it in a <b> at 900 in --amber-wm (report-wordmark #b45309, mobile/tailwind.config.js). */
  tail: 'font-black text-report-wordmark',
  /** The loading column: the parcel-tool column (PARCEL_SEARCH_LAYOUT.column) with its children centred. */
  columnCentre: 'w-full px-4 items-center',
} as const;

/** The words the three pages share (login.html:263, :273). */
export const AUTH_COPY = {
  wordmarkMax: 'Max',
  wordmarkBld: 'BLD',
  tagline: 'Lot Intelligence',
  footer: [
    { label: 'Terms of Service', page: 'terms' },
    { label: 'Privacy Policy', page: 'privacy' },
    { label: 'Help & Support', page: 'help' },
  ],
  copyright: '© MaxBLD',
} as const;
