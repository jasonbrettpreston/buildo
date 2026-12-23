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
import * as React from 'react';
import { Text } from 'react-native';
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
    const { override, ...f } = (globalThis.__REPORT_COMPARE__ ?? {}) as Partial<Props> & { override?: Override };
    let view = f.view ?? null, checked = f.checked, shown: string | null = null;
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
      <>
      <ReportPageHost
        {...f}
        checked={checked}
        view={view}
        lifecycle={f.lifecycle ?? 'loading'}
        content={f.content ?? {}}
        onRetry={NOOP}
        onBack={NOOP}
        onOpen={NOOP}
      />
      {shown !== null ? <Text testID="report-compare-override">{shown}</Text> : null}
      </>
    );
  }
  return <Redirect href="/(auth)/sign-in" />;
}
