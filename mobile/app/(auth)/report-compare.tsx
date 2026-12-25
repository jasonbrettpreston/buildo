// SPEC LINK: docs/specs/03-mobile/98_mobile_testing_protocol.md section 4 dated note 2026-12-22 (MF-147, task-559: the browser measurement route);
//            docs/specs/02-web-admin/mcadopt-standard.md (the mock as the standard); plan PLAN-559-v2 section 5.
//
// MF-147 · task-559: the dev-only harness route the comparison tool draws in a browser. It mounts the existing ReportPageHost with a captured test
// page that the measure spec sets on globalThis before load (Spec 90 section 5: no window or document read). The body and the host require sit only
// inside the positive __DEV__ branch, which Metro and Hermes constant-fold, so a production bundle keeps only the redirect to sign-in.
//
// task-574 (MF-161, plan A15, A18; grounder ruling GROUNDER-HARNESS-5): the input may carry override {corner, lane, storeys}, the lot the comparison pairs
// (src/tests/fixtures/report-lots/six-lots.json). It is taken out before the host's props and read only inside __DEV__: corner and lane go to the checked
// view's lot (the loader), the three values to the page view's scenes where scenes exist (card 575 reads them); the applied values are shown on screen.
// Nothing carrying it (no checked view and no page) throws. The text rows keep the captured page's values (choice d).
//
// task-565 (MF-153 C6; PLAN-565-v3 section 8): dev-only shell inputs, each read only inside __DEV__ and taken out before the host's props where the host has
// no prop of that name. address and units pass through as host props (the address the measure reads from the mock, so one address is fed to both sides;
// units through the host fallback, T-H6). track {tracked, toast?} becomes the host's track prop with no-op presses (the route stays stateless, lock 5, so a
// shown toast is an input, not a press). story is the host's loading story with a no-op onFailed; frozenAt (the measure's frozen clock) is its startAt.
// inset draws the host between the mock's status strip and bottom tabs (44 and 83, SIZING.frame, M:1604), the room the mock's app frame leaves.
// openSettings is taken out here and acted on by the measure spec, which presses the gear (the host owns the sheet's open state).
//
// task-578 (MF-165 P8): option, the option the measure compares. The one-option page draws only the shown option, and the shown option starts at the first
// option the page draws in summary order (shownOptionOf), so that option's summary part is moved first and its section ahead of the other option sections:
// the host then draws the page it draws when that option is shown (the page order follows the shown option, never the section order). An option the page does not carry changes nothing.
import * as React from 'react';
import { Text, View } from 'react-native';
import { Redirect } from 'expo-router';

declare global {
  // The measure spec's input: the test page's fields under the host's own prop names (view, lifecycle, screen, checked, lineElapsedMs, address,
  // content). Set only by the spec with page.addInitScript; absent everywhere else.
  // eslint-disable-next-line no-var
  var __REPORT_COMPARE__: Record<string, unknown> | undefined;
}

const NOOP = (): void => undefined;

export default function ReportCompare(): React.ReactElement {
  if (__DEV__) {
    const { ReportPageHost } = require('@/components/surfaces/ReportPageHost') as typeof import('@/components/surfaces/ReportPageHost');
    type Props = React.ComponentProps<typeof ReportPageHost>;
    type Override = { corner: boolean; lane: boolean; storeys: number };
    type Scene = { corner: boolean; lane: boolean; storeys: number | null; roof: string | null };
    type ShellIn = { track?: { tracked: boolean | null; toast?: { kind: 'tracked' | 'track_failed' | 'untrack_failed'; key: string } | null }; story?: Omit<NonNullable<Props['story']>, 'onFailed' | 'startAt'>; frozenAt?: number; inset?: boolean; openSettings?: boolean };
    const { SIZING } = require('@/lib/reportSizing') as typeof import('@/lib/reportSizing');
    const { option: at, override, track: trackIn, story: storyIn, frozenAt, inset, openSettings: _openSettings, ...f } = (globalThis.__REPORT_COMPARE__ ?? {}) as Omit<Partial<Props>, 'track' | 'story'> & { override?: Override; option?: string } & ShellIn;
    const track: Props['track'] = trackIn === undefined ? undefined : { state: { tracked: trackIn.tracked, busy: false }, onTrack: NOOP, onUntrack: NOOP, toast: trackIn.toast ?? null, onToastDone: NOOP };
    const story: Props['story'] = storyIn === undefined ? undefined : { ...storyIn, startAt: frozenAt ?? 0, onFailed: NOOP };
    const frame = inset === true ? { flex: 1, paddingTop: SIZING.frame.statusH, paddingBottom: SIZING.frame.tabsH } : { flex: 1 };
    let view = f.view ?? null, checked = f.checked, shown: string | null = null;
    if (view !== null && at !== undefined && view.sections.some((s) => s.id === at && s.kind === 'option')) {
      const lead = view.sections.filter((s) => s.id === at), rest = view.sections.filter((s) => s.id !== at);
      const first = rest.findIndex((s) => s.kind === 'option');
      const sections = first < 0 ? [...rest, ...lead] : [...rest.slice(0, first), ...lead, ...rest.slice(first)];
      view = { ...view, sections: sections.map((s) => (s.kind === 'summary' ? { ...s, parts: [...s.parts.filter((q) => q.option === at), ...s.parts.filter((q) => q.option !== at)] } : s)) };
    }
    if (override !== undefined) {
      const page = view as (NonNullable<Props['view']> & { scenes?: Record<string, Scene> }) | null;   // the page view (the server page, ReportPageViewSchema)
      if (!checked && page === null) throw new Error('report-compare: an override was requested and neither a checked view nor a page carries it');
      if (checked) checked = { ...checked, lot: { corner: override.corner, lane: override.lane } };
      if (page !== null && page.scenes !== undefined) {
        const scenes = Object.fromEntries(Object.entries(page.scenes).map(([o, s]) => [o, { ...s, corner: override.corner, lane: override.lane, storeys: override.storeys }]));
        view = { ...page, scenes } as Props['view'];
      }
      shown = `override: corner ${String(override.corner)}, lane ${String(override.lane)}, storeys ${override.storeys} (storeys read by card 575)${page !== null && page.scenes === undefined ? '; scenes: none in this page (read by card 575)' : ''}`;
    }
    return (
      <View style={frame}>
      <ReportPageHost
        {...f}
        {...(track === undefined ? {} : { track })}
        {...(story === undefined ? {} : { story })}
        checked={checked}
        view={view}
        lifecycle={f.lifecycle ?? 'loading'}
        content={f.content ?? {}}
        onRetry={NOOP}
        onBack={NOOP}
        onOpen={NOOP}
      />
      {/* task-565 C8 (grounder ruling G-M2-SHELL-REMAINDER item 1): the override line sits out of flow in the tab strip, so the host slot stays the
          mock's 717 (in flow it took 34 px and the card measured 355 against 389). */}
      {shown !== null ? <Text testID="report-compare-override" style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>{shown}</Text> : null}
      </View>
    );
  }
  return <Redirect href="/(auth)/sign-in" />;
}
