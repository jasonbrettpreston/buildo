// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-33 (one render smoke per archetype per platform; the mobile case runs in
//            mobile jest and stays prose-only in the FE-33 note until MF-25), FE-31; docs/specs/03-mobile/98_mobile_testing_protocol.md 98:79 dated
//            note 2026-11-10 (H9: a render smoke is not a snapshot); docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.2.
//
// MF-35 · the mobile render smoke (plan v3 §9). Every golden situation renders through SurfaceRenderer without throwing, finds its test ids and
// labels, keeps the legacy host props (rows 1-4: keyboardShouldPersistTaps, the safe-area top edge, the 448 column, the shelf padding), renders
// "0s" for RateLimitError(0) (RG-12), keeps Retry inside the error notice (RG-16) and calls each action with exactly its arguments (RG-8).
// Notices are found by testID: the RNR Alert is a plain View with role="alert" that RNTL does not find by role (spike log §6).
require('react-native-css-interop/test');
import * as React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { StyleSheet } from 'react-native';
import { fireEvent, render, screen, within } from '@testing-library/react-native';
import { resolveValue, SurfaceRenderer, type SurfaceActions, type SurfaceTree } from '@/components/surfaces/SurfaceRenderer';
import { SEARCH_SLICE, searchData, searchProps } from '@/components/surfaces/SearchBinding';
import { SEARCH_MAX_WIDTH, SEARCH_BOTTOM_PADDING } from '@/constants/parcelSearch';
import { Text as VText } from '@/vendor/rnr/components/ui/text';
import type { SearchSituation } from '@/lib/parcelSearchMatch';
import situations from './fixtures/parcelSearch.situations.json';

jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View, useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }) };
});

const S = situations as unknown as Record<string, SearchSituation>;
const actions = (): jest.Mocked<SurfaceActions> => ({
  change_input: jest.fn(), set_input: jest.fn(), retry: jest.fn(), select: jest.fn(), push: jest.fn(), back: jest.fn(),
  // MF-46 follow-up (dated 2026-11-12): the search host passes open_help ("Report incorrect address match" on the address list).
  open_help: jest.fn(),
  // task-465 (RR-0483): the search field's Enter key (onSubmitEditing) fires submit.
  submit: jest.fn(),
});
const show = (k: string, a = actions()) => {
  const s = S[k] as SearchSituation;
  render(<SurfaceRenderer tree={searchProps(s) as SurfaceTree} content={SEARCH_SLICE.content} data={searchData(s)} actions={a} />);
  return a;
};
// task-456 X2 (mcfixreborn-g3 GROUNDER-A.md:102): reports_left joins the rendered situations (the A.6 line was a props golden only).
// task-465: suggest (the typing state, the drop-down rows) joins them.
const GOLDEN_SITUATIONS = ['static', 'loading', 'redirect', 'ambiguous', 'suggest', 'miss', 'empty', 'schema_drift', 'rate_limited', 'unauthorized', 'error', 'reports_left'];

describe('MF-46 follow-up: "Report incorrect address match" (OUTPUT regression F1)', () => {
  it('the address list carries the report link; a press calls open_help with the topic and the typed address', () => {
    const a = show('ambiguous');
    fireEvent.press(screen.getByTestId('parcel-search-report'));
    expect(a.open_help).toHaveBeenCalledWith('wrong-lot', (S.ambiguous as SearchSituation).input); // task-450 AC6 (B.7): the topic "Wrong address or lot"
  });
  it('RED: a host that does not pass open_help cannot render the address list (the unknown-action fence)', () => {
    const { open_help: _unused, ...rest } = actions();
    expect(() => show('ambiguous', rest as jest.Mocked<SurfaceActions>)).toThrow('SurfaceRenderer: unknown action "open_help"');
  });
});

describe('mobile render smoke (FE-33 mobile case)', () => {
  it.each(GOLDEN_SITUATIONS)('%s renders non-empty with the header and the field, and no account button (A.13)', (k) => {
    show(k);
    expect(screen.getByTestId('parcel-search-input')).toBeTruthy();
    expect(screen.getByText('BLD')).toBeTruthy();
    expect(screen.getByText('Lot Intelligence')).toBeTruthy();
    expect(screen.queryByLabelText('Account')).toBeNull();
    expect(screen.queryByTestId('parcel-search-account')).toBeNull();
  });
  it('reports_left: the line renders "6 of 10 reports left until 9 Dec 2026"', () => {
    show('reports_left');
    expect(within(screen.getByTestId('parcel-search-reports-left')).getByText('6 of 10 reports left until 9 Dec 2026')).toBeTruthy();
  });
  it('host props: keyboardShouldPersistTaps, the shelf padding, the top safe-area edge, the 448 column (rows 1-4)', () => {
    show('static');
    const root = screen.getByTestId('parcel-search-screen');
    expect(root.props.edges).toEqual({ top: 'additive' });
    expect(screen.UNSAFE_getByProps({ keyboardShouldPersistTaps: 'handled' }).props.contentContainerStyle).toEqual({ paddingBottom: SEARCH_BOTTOM_PADDING, alignItems: 'center' });
    expect(SEARCH_BOTTOM_PADDING).toBe(106);
    expect(StyleSheet.flatten(screen.getByTestId('parcel-search-column').props.style)).toMatchObject({ maxWidth: SEARCH_MAX_WIDTH });
    const input = screen.getByTestId('parcel-search-input');
    expect([input.props.returnKeyType, input.props.autoCapitalize, input.props.autoCorrect]).toEqual(['search', 'none', false]);
    expect(input.props.accessibilityLabel).toBe('Search a Toronto address');
    // Dated 2026-11-25 (task-465 O14, RR-0495; prior line kept as text: the idle page showed parcel-search-prompt): the prompt line is dropped.
    expect(screen.queryByTestId('parcel-search-prompt')).toBeNull();
  });
  it('the chips carry the legacy role, label and testID and set the input', () => {
    const a = show('static');
    fireEvent.press(screen.getByTestId('parcel-search-suggestion-26 Hurlingham Cres'));
    expect(a.set_input).toHaveBeenCalledWith('26 Hurlingham Cres');
    expect(screen.getByLabelText('Search Bathurst St')).toBeTruthy();
  });
  // Dated 2026-11-24 (task-450 L3; prior title kept: "RateLimitError(0): "0s" and the error notice with Retry, both (RG-12, MF35-DF1)"): MF35-DF1 is closed.
  it('RateLimitError(0): "0s" only, one message, no error notice and no Retry (MF35-DF1 closed, task-450)', () => {
    show('rate_limited_zero');
    expect(within(screen.getByTestId('parcel-search-ratelimit')).getByText('Too many searches. Try again in 0s.')).toBeTruthy();
    expect(screen.queryByTestId('parcel-search-error')).toBeNull();
    expect(screen.queryByLabelText('Retry the search')).toBeNull();
  });
  it('Retry inside the error notice is called with no argument', () => {
    const a = show('error');
    fireEvent.press(within(screen.getByTestId('parcel-search-error')).getByLabelText('Retry the search'));
    expect(a.retry).toHaveBeenCalledWith();
  });
  it('schema drift: its own text and no Retry; 403: the entitlement text, never the miss copy', () => {
    show('schema_drift');
    expect(within(screen.getByTestId('parcel-search-error')).queryByLabelText('Retry the search')).toBeNull();
    expect(screen.queryByTestId('parcel-search-empty')).toBeNull();
    screen.unmount();
    show('unauthorized');
    expect(screen.getByTestId('parcel-search-entitlement')).toBeTruthy();
    expect(screen.queryByTestId('parcel-search-empty')).toBeNull();
  });
  // Dated 2026-11-25 (task-465 McFixV2.1, RR-0487; prior title kept: "the address list: radio cards, the checked card, the amber word, the label
  // fallback; a tap selects, SELECT pushes"): the rows are plain taps under the box; no radio, no checked card, no count badge, no Select.
  it('the drop-down rows: ten rows, the label fallback, the refine line; a tap pushes the lot of that row; no radio and no Select', () => {
    const a = show('suggest');
    expect(screen.queryAllByRole('radio')).toHaveLength(0);
    expect(within(screen.getByTestId('parcel-search-drop')).getAllByLabelText(/Bathurst St|100114/)).toHaveLength(10);
    expect(screen.getByLabelText('100114')).toBeTruthy();
    expect(screen.queryByText('candidates', { exact: false })).toBeNull();
    expect(screen.queryByTestId('parcel-search-select')).toBeNull();
    fireEvent.press(screen.getByTestId('parcel-candidate-100100'));
    expect(a.push).toHaveBeenCalledWith('/(app)/parcel-tool/100100?addr=100%20Bathurst%20St'); // task-480 commit 4 (item 11): the lot route carries addr, the address as typed or tapped; prior pin without it
    expect(a.select).not.toHaveBeenCalled();
    expect(screen.getByTestId('parcel-search-refine')).toBeTruthy();
  });
  it('task-465: Enter in the field (onSubmitEditing) calls submit with no argument; the miss line reads "No lot found for ..." with its hint', () => {
    const a = show('miss');
    fireEvent(screen.getByTestId('parcel-search-input'), 'submitEditing');
    expect(a.submit).toHaveBeenCalledWith();
    expect(screen.getByText('No lot found for zzzz qqqq')).toBeTruthy();
    expect(screen.getByText('Check the house number and street name.')).toBeTruthy();
  });
  it('typing calls change_input with the text; there is no account button (A.13)', () => {
    const a = show('static');
    expect(screen.queryByTestId('parcel-search-account')).toBeNull();
    fireEvent.changeText(screen.getByTestId('parcel-search-input'), '26 Hu');
    expect(a.change_input).toHaveBeenCalledWith('26 Hu');
  });
  it('OUTPUT fold LOW: an unresolved contract or derived ref throws (nothing is skipped silently); null is allowed; template vars are own keys only', () => {
    const ctx = { content: { 'x.t': 'a {toString} b {n}' }, data: { contract: { c: { v: null } }, derived: { n: 0 } }, actions: actions() };
    expect(() => resolveValue({ contract: 'c.gone' }, ctx)).toThrow('unresolved ref {"contract":"c.gone"}');
    expect(() => resolveValue({ derived: 'recent.7' }, ctx)).toThrow('unresolved ref {"derived":"recent.7"}');
    expect(resolveValue({ contract: 'c.v' }, ctx)).toBeNull();
    expect(resolveValue({ text: { content: 'x.t' }, vars: { n: { derived: 'n' } } }, ctx)).toBe('a {toString} b 0');
  });
  // task-271 (PLAN-271-v2 M8, T5; RR-0525): the four Account and front-door actions; each calls its host function once; a host without one throws.
  it('task-271: sign_out, delete_account, keep_account and open_page each call their host function once', () => {
    const data = searchData(S.static as SearchSituation);
    const a = { ...actions(), sign_out: jest.fn(), delete_account: jest.fn(), keep_account: jest.fn(), open_page: jest.fn() };
    const btn = (id: string, onPress: Record<string, unknown>) => ({ component: 'Button', props: { key: id, testID: id, onPress }, children: [] });
    render(<SurfaceRenderer tree={{ component: 'View', props: {}, children: [
      btn('so', { action: 'sign_out' }), btn('da', { action: 'delete_account' }), btn('ka', { action: 'keep_account' }), btn('op', { action: 'open_page', page: 'terms' }),
    ] } as SurfaceTree} content={SEARCH_SLICE.content} data={data} actions={a} />);
    for (const id of ['so', 'da', 'ka', 'op']) fireEvent.press(screen.getByTestId(id));
    expect([a.sign_out.mock.calls.length, a.delete_account.mock.calls.length, a.keep_account.mock.calls.length]).toEqual([1, 1, 1]);
    expect(a.open_page.mock.calls).toEqual([['terms']]);
  });
  it('task-271 RED: a tree naming a new action the host did not pass throws; a page outside the list throws', () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const data = searchData(S.static as SearchSituation);
    const r = (onPress: Record<string, unknown>, a: SurfaceActions) => () =>
      render(<SurfaceRenderer tree={{ component: 'Button', props: { onPress }, children: [] }} content={SEARCH_SLICE.content} data={data} actions={a} />);
    for (const name of ['sign_out', 'delete_account', 'keep_account', 'open_page']) expect(r({ action: name, page: 'help' }, actions())).toThrow(`unknown action "${name}"`);
    expect(r({ action: 'open_page', page: 'blog' }, { ...actions(), open_page: jest.fn() })).toThrow('unknown page "blog"');
  });
  // task-269 (PLAN-269-v6 M3; RR-0535): the four Tracked Lots and report actions; remove_lot resolves its parcelId ref; the two new icons render.
  it('task-269: toggle_manage, remove_lot, dismiss_notice and save_lot each call their host function once; ChevronRight and Trash2 render', () => {
    const data = { ...searchData(S.static as SearchSituation), contract: { contract_parcels_tracked: { lots: [{ parcelId: 'P-17' }] } } };
    const a = { ...actions(), toggle_manage: jest.fn(), remove_lot: jest.fn(), dismiss_notice: jest.fn(), save_lot: jest.fn() };
    const btn = (id: string, onPress: Record<string, unknown>) => ({ component: 'Button', props: { key: id, testID: id, onPress }, children: [] });
    render(<SurfaceRenderer tree={{ component: 'View', props: {}, children: [
      btn('tm', { action: 'toggle_manage' }), btn('rl', { action: 'remove_lot', parcelId: { contract: 'contract_parcels_tracked.lots.0.parcelId' } }),
      btn('dn', { action: 'dismiss_notice' }), btn('sl', { action: 'save_lot' }),
      { component: 'Icon', props: { key: 'cr', icon: 'ChevronRight' }, children: [] }, { component: 'Icon', props: { key: 'tr', icon: 'Trash2' }, children: [] },
    ] } as SurfaceTree} content={SEARCH_SLICE.content} data={data} actions={a} />);
    for (const id of ['tm', 'rl', 'dn', 'sl']) fireEvent.press(screen.getByTestId(id));
    expect([a.toggle_manage.mock.calls.length, a.dismiss_notice.mock.calls.length, a.save_lot.mock.calls.length]).toEqual([1, 1, 1]);
    expect(a.remove_lot.mock.calls).toEqual([['P-17']]);
  });
  // task-480 commit 6 (dated 2026-12-01; item 5, RR-0575 "clock icon yes"): Clock joins the closed icon table; the static search page draws the titled
  // list of recent searches, each row a Clock, through the one renderer.
  it('task-480: the static search page renders its Clock icons and shows the Recent searches title and its clock rows', () => {
    const st = S.static as SearchSituation;
    render(<SurfaceRenderer tree={searchProps(st) as SurfaceTree} content={SEARCH_SLICE.content} data={searchData(st)} actions={actions()} />);
    expect(screen.getByTestId('parcel-search-recent-title').props.children).toEqual(['Recent searches']);
    for (const q of st.recent) expect(within(screen.getByTestId(`parcel-search-suggestion-${q}`)).getByText(q)).toBeTruthy();
  });
  it('task-269 RED: a tree naming a Tracked Lots action the host did not pass throws', () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const data = searchData(S.static as SearchSituation);
    for (const name of ['toggle_manage', 'remove_lot', 'dismiss_notice', 'save_lot']) {
      expect(() => render(<SurfaceRenderer tree={{ component: 'Button', props: { onPress: { action: name } }, children: [] }} content={SEARCH_SLICE.content} data={data} actions={actions()} />)).toThrow(`unknown action "${name}"`);
    }
  });
  // MF-106 (task-484 commit 5, fold 10): heart joins the closed action switch; it passes the option id; the Heart icon renders; a host that did not pass it throws.
  it('MF-106: heart calls its host function once with the option id; the Heart icon renders; without the host function it throws', () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const data = searchData(S.static as SearchSituation);
    const a = { ...actions(), heart: jest.fn() };
    render(<SurfaceRenderer tree={{ component: 'View', props: {}, children: [
      { component: 'Button', props: { key: 'h', testID: 'h', onPress: { action: 'heart', option: 'o3' } }, children: [] },
      { component: 'Icon', props: { key: 'hi', icon: 'Heart' }, children: [] },
    ] } as SurfaceTree} content={SEARCH_SLICE.content} data={data} actions={a} />);
    fireEvent.press(screen.getByTestId('h'));
    expect(a.heart.mock.calls).toEqual([['o3']]);
    expect(() => render(<SurfaceRenderer tree={{ component: 'Button', props: { onPress: { action: 'heart', option: 'o1' } }, children: [] }} content={SEARCH_SLICE.content} data={data} actions={actions()} />)).toThrow('unknown action "heart"');
  });
  // task-572 C6 (T29; PLAN-572-v2 2.5): skip joins the closed action switch, optional like heart: a host that draws no Skip need not pass it (a tree
  // without the pill renders with no skip action), and a tree naming it with no host function throws (the `in` guard).
  it('T29 skip calls its host function once; a tree without it renders with no skip action; naming it without the host function throws', () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const data = searchData(S.static as SearchSituation);
    const a = { ...actions(), skip: jest.fn() };
    render(<SurfaceRenderer tree={{ component: 'Button', props: { key: 's', testID: 's', onPress: { action: 'skip' } }, children: [] }} content={SEARCH_SLICE.content} data={data} actions={a} />);
    fireEvent.press(screen.getByTestId('s'));
    expect(a.skip).toHaveBeenCalledTimes(1);
    expect(() => render(<SurfaceRenderer tree={{ component: 'View', props: {}, children: [] }} content={SEARCH_SLICE.content} data={data} actions={actions()} />)).not.toThrow();
    expect(() => render(<SurfaceRenderer tree={{ component: 'Button', props: { onPress: { action: 'skip' } }, children: [] }} content={SEARCH_SLICE.content} data={data} actions={actions()} />)).toThrow('unknown action "skip"');
  });
  // task-565 (MF-153 C3, C4; plan 7 C4): undo_track, open_settings, close_settings and set_units join the closed action switch, optional like skip; set_units
  // passes the unit and refuses one outside the pair; the Settings icon renders; each, named with no host function, throws (the in guard).
  it('task-565: undo_track, open_settings, close_settings and set_units call their host functions; the Settings icon renders; an unknown unit throws', () => {
    const data = searchData(S.static as SearchSituation);
    const a = { ...actions(), undo_track: jest.fn(), open_settings: jest.fn(), close_settings: jest.fn(), set_units: jest.fn(), toggle_cost_note: jest.fn() };
    render(<SurfaceRenderer tree={{ component: 'View', props: {}, children: [
      { component: 'Button', props: { key: 'u', testID: 'u', onPress: { action: 'undo_track' } }, children: [] },
      { component: 'Button', props: { key: 'o', testID: 'o', onPress: { action: 'open_settings' } }, children: [] },
      { component: 'Button', props: { key: 'c', testID: 'c', onPress: { action: 'close_settings' } }, children: [] },
      { component: 'Button', props: { key: 'm', testID: 'm', onPress: { action: 'set_units', units: 'metric' } }, children: [] },
      { component: 'Button', props: { key: 'n', testID: 'n', onPress: { action: 'toggle_cost_note' } }, children: [] },
      { component: 'Icon', props: { key: 'g', testID: 'g', icon: 'Settings' }, children: [] },
    ] } as SurfaceTree} content={SEARCH_SLICE.content} data={data} actions={a} />);
    for (const id of ['u', 'o', 'c', 'm', 'n']) fireEvent.press(screen.getByTestId(id));
    expect([a.undo_track.mock.calls.length, a.open_settings.mock.calls.length, a.close_settings.mock.calls.length, a.set_units.mock.calls, a.toggle_cost_note.mock.calls.length]).toEqual([1, 1, 1, [['metric']], 1]); // task-565 C5: + toggle_cost_note
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(<SurfaceRenderer tree={{ component: 'Button', props: { onPress: { action: 'set_units', units: 'feet' } }, children: [] }} content={SEARCH_SLICE.content} data={data} actions={a} />)).toThrow('unknown units "feet"');
  });
  it('task-565 RED: a tree naming undo_track, open_settings, close_settings or set_units with no host function throws', () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const data = searchData(S.static as SearchSituation);
    for (const name of ['undo_track', 'open_settings', 'close_settings', 'set_units', 'toggle_cost_note']) {
      expect(() => render(<SurfaceRenderer tree={{ component: 'Button', props: { onPress: { action: name, units: 'metric' } }, children: [] }} content={SEARCH_SLICE.content} data={data} actions={actions()} />)).toThrow(`unknown action "${name}"`);
    }
  });
  it('task-492 SR1: an SvgXml node renders through COMPONENTS (the REPORT list gains react-native-svg\'s xml part, RR-0708 reading)', () => {
    const data = searchData(S.static as SearchSituation);
    render(<SurfaceRenderer tree={{ component: 'SvgXml', props: { key: 'x', testID: 'sr1-xml', xml: '<svg viewBox="0 0 10 10"><circle cx="5" cy="5" r="4"/></svg>', width: '100%', height: '100%' }, children: [] } as SurfaceTree} content={SEARCH_SLICE.content} data={data} actions={actions()} />);
    expect(screen.getByTestId('sr1-xml')).toBeTruthy();
  });
  it('task-485 (MF-130; RR-0922 (3)): an Image node renders through COMPONENTS from a derived link, and no mobile module imports Image from react-native', () => {
    const data = { ...searchData(S.static as SearchSituation), derived: { images: { o1: { src: 'https://store.test/o1.png', alt: 'Option 1' } } } };
    render(<SurfaceRenderer tree={{ component: 'Image', props: { key: 'i', testID: 'sr-img', source: { derived: 'images.o1.src' }, accessibilityLabel: { derived: 'images.o1.alt' }, contentFit: 'contain' }, children: [] } as SurfaceTree} content={SEARCH_SLICE.content} data={data} actions={actions()} />);
    expect(screen.getByTestId('sr-img').props.accessibilityLabel).toBe('Option 1');
    const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : /\.tsx?$/.test(e.name) ? [path.join(d, e.name)] : []));
    const rn = /import\s*\{[^}]*\bImage\b[^}]*\}\s*from\s*'react-native'/;
    const roots = ['src', 'app'].map((r) => path.resolve(__dirname, '..', r));
    expect(roots.flatMap(walk).filter((p) => rn.test(fs.readFileSync(p, 'utf8'))).map((p) => path.relative(path.resolve(__dirname, '..'), p))).toEqual([]);
  });
  // task-578 (MF-165 P4; Design rulings E8, H1): onScroll and onLayout carry strip_scroll and strip_layout; the host gets plain numbers; a ScrollView with
  // onScroll gets the event spacing from reportSizing; open_category carries its category; each, named with no host function, throws; old trees unchanged.
  it('task-578 P4: onScroll and onLayout reach the host as plain numbers; scrollEventThrottle only with onScroll; open_category; a host without them throws', () => {
    const { SCROLL_THROTTLE_MS } = require('@/lib/reportSizing') as typeof import('@/lib/reportSizing');
    const data = searchData(S.static as SearchSituation);
    const a = { ...actions(), strip_scroll: jest.fn(), strip_layout: jest.fn(), open_category: jest.fn() };
    render(<SurfaceRenderer tree={{ component: 'View', props: {}, children: [
      { component: 'ScrollView', props: { key: 's', testID: 's', horizontal: true, onScroll: { action: 'strip_scroll', id: 'cats' }, onLayout: { action: 'strip_layout', id: 'cats', value: 'view' } }, children: [] },
      { component: 'ScrollView', props: { key: 'p', testID: 'p' }, children: [] },
      { component: 'Button', props: { key: 'b', testID: 'b', onPress: { action: 'open_category', value: 'rent' } }, children: [] },
    ] } as SurfaceTree} content={SEARCH_SLICE.content} data={data} actions={a} />);
    fireEvent.scroll(screen.getByTestId('s'), { nativeEvent: { contentOffset: { x: 42.5, y: 0 } } });
    fireEvent(screen.getByTestId('s'), 'layout', { nativeEvent: { layout: { x: 3, y: 0, width: 360, height: 56 } } });
    fireEvent.press(screen.getByTestId('b'));
    expect([a.strip_scroll.mock.calls, a.strip_layout.mock.calls, a.open_category.mock.calls]).toEqual([[['cats', 42.5]], [['cats', 'view', 3, 360]], [['rent']]]);
    expect([screen.getByTestId('s').props.scrollEventThrottle, screen.getByTestId('p').props.scrollEventThrottle]).toEqual([SCROLL_THROTTLE_MS, undefined]);
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    // task-578 P5: + open_rail and rail_lock (the rail's live and locked presses)
    for (const [prop, name] of [['onScroll', 'strip_scroll'], ['onLayout', 'strip_layout'], ['onPress', 'open_category'], ['onPress', 'open_rail'], ['onPress', 'rail_lock']]) {
      expect(() => render(<SurfaceRenderer tree={{ component: 'ScrollView', props: { [prop as string]: { action: name } }, children: [] }} content={SEARCH_SLICE.content} data={data} actions={actions()} />)).toThrow(`unknown action "${name}"`);
    }
  });
  it('RED: an unmapped component, an unknown icon, an unknown content key, an unknown action all throw', () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const data = searchData(S.static as SearchSituation);
    const r = (tree: SurfaceTree) => () => render(<SurfaceRenderer tree={tree} content={SEARCH_SLICE.content} data={data} actions={actions()} />);
    expect(r({ component: 'Card', props: {}, children: [] })).toThrow('unmapped component "Card"');
    expect(r({ component: 'Icon', props: { icon: 'Map' }, children: [] })).toThrow('unknown icon "Map"');
    expect(r({ component: 'Text', props: {}, children: [{ content: 'search.gone' }] })).toThrow('unknown content key "search.gone"');
    expect(r({ component: 'Button', props: { onPress: { action: 'track' } }, children: [] })).toThrow('unknown action "track"');
  });
});

// task-512 C1 (PLAN-512-v4 C1; RR-0785 item 1, MORNING-DECISIONS.md:4117, the Opening wordmark is two-tone): a Text node carrying the data prop accentTail
// draws each brand word of its string children (the web split, StaticBinding.tsx BRAND_EDGE and BRAND_WORD) as the head, then a nested Text of the
// accentTail class holding the tail. The prop never reaches the component; a node without it renders as before; a string with no brand word is drawn as is.
describe('task-512 the accentTail split', () => {
  const data = () => searchData(S.static as SearchSituation);
  const texts = () => screen.UNSAFE_getAllByType(VText).map((t) => ({ className: t.props.className as unknown, accentTail: t.props.accentTail as unknown, children: t.props.children as unknown }));
  it('"MaxBLD" with accentTail x: an outer Text with "Max" and a nested Text of class x holding "BLD"; getByText finds the whole word', () => {
    render(<SurfaceRenderer tree={{ component: 'Text', props: { key: 'w', testID: 'w', className: 'big', accentTail: 'x' }, children: ['MaxBLD'] } as SurfaceTree} content={SEARCH_SLICE.content} data={data()} actions={actions()} />);
    const all = texts();
    expect(all.length).toBe(2);
    expect(all[0]!.className).toBe('big');
    expect(all[0]!.accentTail).toBeUndefined();
    expect(all[1]!.className).toBe('x');
    expect(all[1]!.children).toEqual(['BLD']);
    expect(screen.getByText('MaxBLD')).toBeTruthy();
    expect(screen.getByText('BLD')).toBeTruthy();
  });
  it('a content ref child is split the same way', () => {
    const content = { ...SEARCH_SLICE.content, 't512.word': 'MaxBLD' };
    render(<SurfaceRenderer tree={{ component: 'Text', props: { key: 'w', accentTail: 'x' }, children: [{ content: 't512.word' }] } as SurfaceTree} content={content} data={data()} actions={actions()} />);
    expect(texts().map((t) => t.className)).toEqual([undefined, 'x']);
    expect(screen.getByText('MaxBLD')).toBeTruthy();
  });
  it('without the prop the tree is unchanged: one Text holding "MaxBLD"', () => {
    render(<SurfaceRenderer tree={{ component: 'Text', props: { key: 'w', className: 'big' }, children: ['MaxBLD'] } as SurfaceTree} content={SEARCH_SLICE.content} data={data()} actions={actions()} />);
    expect(texts()).toEqual([{ className: 'big', accentTail: undefined, children: ['MaxBLD'] }]);
  });
  it('a string with no brand word is drawn as it is', () => {
    render(<SurfaceRenderer tree={{ component: 'Text', props: { key: 'w', accentTail: 'x' }, children: ['Lot Intelligence'] } as SurfaceTree} content={SEARCH_SLICE.content} data={data()} actions={actions()} />);
    expect(texts().map((t) => t.className)).toEqual([undefined]);
    expect(screen.getByText('Lot Intelligence')).toBeTruthy();
  });
  // task-512 output round 1 (grounder Godwit-Rule-O512: out-code-review-p3#1 MED, p3#2 LOW): the split has no lookbehind (the phone engine's support for
  // one cannot be shown in the repo), and two brand words in one text child give two tails with distinct keys; the pieces and their order are as before.
  it('two brand words in one child: each head stays, each tail is a nested Text, the keys differ, the text around them is kept', () => {
    const err = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    render(<SurfaceRenderer tree={{ component: 'Text', props: { key: 'w', accentTail: 'x' }, children: ['MaxBLD, then MaxBLD.'] } as SurfaceTree} content={SEARCH_SLICE.content} data={data()} actions={actions()} />);
    const outer = screen.UNSAFE_getAllByType(VText)[0]!;
    const kids = React.Children.toArray(outer.props.children as React.ReactNode).map((c) => (typeof c === 'string' ? c : `<${String((c as React.ReactElement<{ className?: string }>).props.className)}>`));
    expect(kids).toEqual(['Max', '<x>', ', then ', 'Max', '<x>', '.']);
    expect(texts().filter((t) => t.className === 'x').map((t) => t.children)).toEqual([['BLD'], ['BLD']]);
    expect(err.mock.calls.filter((c) => /same key/.test(String(c[0])))).toEqual([]);
    err.mockRestore();
  });
  it('the shared renderer carries no lookbehind in its source', () => {
    const src = jest.requireActual<typeof import('node:fs')>('node:fs').readFileSync(require.resolve('@/components/surfaces/SurfaceRenderer'), 'utf8');
    expect(src).not.toMatch(/\(\?<[=!]/);
  });
});
