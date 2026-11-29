// @vitest-environment jsdom
// SPEC LINK: docs/specs/02-web-admin/86_control_panel.md §5 Phases 3-6
//            docs/specs/01-pipeline/88_parcel_cost_model.md §2.3
//            docs/specs/01-pipeline/124_step_standard_policy.md (R-AU)
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import type { MarketplaceConfig, LogicVariableRow } from '@/lib/admin/control-panel';

// ─── Mock TanStack Query ───────────────────────────────────────────────────────
vi.mock('@tanstack/react-query', () => ({
  useQuery: vi.fn(),
  useMutation: vi.fn(() => ({
    mutate: vi.fn(),
    mutateAsync: vi.fn(),
    isPending: false,
    isError: false,
    error: null,
  })),
  QueryClientProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  QueryClient: class { },
}));

// ─── Mock Zustand store ────────────────────────────────────────────────────────
const makeDefaultStore = () => ({
  productionConfig: null as MarketplaceConfig | null,
  draftConfig: null as MarketplaceConfig | null,
  hasUnsavedChanges: false,
  setProductionConfig: vi.fn(),
  updateDraftLogicVar: vi.fn(),
  updateDraftTradeConfig: vi.fn(),
  updateDraftScopeCell: vi.fn(),
  updateDraftRate: vi.fn(),
  updateDraftLine: vi.fn(),
  resetDrafts: vi.fn(),
  commitDrafts: vi.fn(),
  computeDiff: vi.fn(() => ({})),
  resetStore: vi.fn(),
});

let mockStoreState = makeDefaultStore();

vi.mock('@/features/admin-controls/store/useAdminControlsStore', () => ({
  // Apply selector when called with one — matches real Zustand usage pattern
  useAdminControlsStore: vi.fn((selector?: (s: ReturnType<typeof makeDefaultStore>) => unknown) => {
    if (typeof selector === 'function') return selector(mockStoreState);
    return mockStoreState;
  }),
}));

// ─── DeltaGuardInput ──────────────────────────────────────────────────────────
describe('DeltaGuardInput — amber warning at >50% deviation', () => {
  beforeEach(() => {
    mockStoreState = makeDefaultStore();
  });

  it('renders without amber class at normal value', async () => {
    const { DeltaGuardInput } = await import('@/features/admin-controls/components/DeltaGuardInput');
    render(
      <DeltaGuardInput
        varKey="los_base_divisor"
        value={10000}
        onChange={vi.fn()}
      />,
    );
    const container = screen.getByTestId('delta-guard-container');
    expect(container).toBeDefined();
    expect(container.className).not.toMatch(/amber|yellow/);
  });

  it('applies amber indicator when value deviates > 50% from default', async () => {
    const { DeltaGuardInput } = await import('@/features/admin-controls/components/DeltaGuardInput');
    render(
      <DeltaGuardInput
        varKey="los_base_divisor"
        value={4000}  // 4000 vs 10000 default = 60% deviation
        onChange={vi.fn()}
      />,
    );
    const container = screen.getByTestId('delta-guard-container');
    expect(container.className).toMatch(/amber|yellow/);
  });
});

// ─── StickyActionBar ──────────────────────────────────────────────────────────
describe('StickyActionBar — visibility tied to hasUnsavedChanges', () => {
  beforeEach(() => {
    mockStoreState = makeDefaultStore();
  });

  it('is not rendered when hasUnsavedChanges is false', async () => {
    mockStoreState = { ...makeDefaultStore(), hasUnsavedChanges: false };
    const { StickyActionBar } = await import('@/features/admin-controls/components/StickyActionBar');
    const { container } = render(<StickyActionBar onDiscard={vi.fn()} onApply={vi.fn()} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders Discard and Apply buttons when dirty', async () => {
    mockStoreState = { ...makeDefaultStore(), hasUnsavedChanges: true };
    const { StickyActionBar } = await import('@/features/admin-controls/components/StickyActionBar');
    render(<StickyActionBar onDiscard={vi.fn()} onApply={vi.fn()} />);
    expect(screen.getByRole('button', { name: /Discard/i })).toBeDefined();
    expect(screen.getByRole('button', { name: /Apply/i })).toBeDefined();
  });

  it('calls onDiscard when Discard button is clicked', async () => {
    mockStoreState = { ...makeDefaultStore(), hasUnsavedChanges: true };
    const onDiscard = vi.fn();
    const { StickyActionBar } = await import('@/features/admin-controls/components/StickyActionBar');
    render(<StickyActionBar onDiscard={onDiscard} onApply={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: /Discard/i }));
    expect(onDiscard).toHaveBeenCalledOnce();
  });
});

// ─── ConfirmSyncModal ─────────────────────────────────────────────────────────
describe('ConfirmSyncModal — diff display', () => {
  it('renders Old → New values for each changed variable', async () => {
    const { ConfirmSyncModal } = await import('@/features/admin-controls/components/ConfirmSyncModal');
    const diff = {
      logicVariables: [{ key: 'los_base_divisor', value: 5000 }],
    };
    const productionConfig: MarketplaceConfig = {
      logicVariables: [
        { key: 'los_base_divisor', value: 10000, jsonValue: null, description: null, updatedAt: '' },
      ],
      tradeConfigs: [],
      scopeMatrix: [],
      // Batch-2 row 2.5 fixture-only (Spec 88 §2.3 / Spec 124 R-AU).
      pricingRates: [],
      pricingLines: [],
    };
    render(
      <ConfirmSyncModal
        open={true}
        diff={diff}
        productionConfig={productionConfig}
        onConfirm={vi.fn()}
        onCancel={vi.fn()}
      />,
    );
    expect(screen.getByText('los_base_divisor')).toBeDefined();
    expect(screen.getByText('10000')).toBeDefined();
    expect(screen.getByText('5000')).toBeDefined();
  });
});

// ─── GlobalConfigCard — single render path (WF2 ADMIN-1 ratchet batch 5) ──────
// F2 fence: GlobalConfigCard used to render lifecycle_seq_band_<N>_{min,max}
// through a SECOND, bespoke <section> in addition to the derived GROUPS path
// (both keyed off the same DB-loaded `variables` prop). Batch 5 deletes that
// bespoke section — GROUPS (generated from the seed's admin.group
// declarations, which now include a "Lifecycle Seq Bands" group covering all
// 220 keys) is the only render path left. The regression this fixture pins:
// a double-render (both paths active) would show two <label>s per key.
describe('GlobalConfigCard — lifecycle_seq_band_* renders through ONE path only', () => {
  beforeEach(() => {
    mockStoreState = makeDefaultStore();
  });

  it('each of the 220 seq-band keys renders exactly once (no double-render)', async () => {
    const { GlobalConfigCard, GROUPS } = await import('@/features/admin-controls/components/GlobalConfigCard');

    const seqBandKeys: string[] = [];
    for (let n = 1; n <= 110; n++) {
      seqBandKeys.push(`lifecycle_seq_band_${n}_min`, `lifecycle_seq_band_${n}_max`);
    }
    expect(seqBandKeys.length).toBe(220);

    // Every GROUPS key gets a row so the card renders its full real shape,
    // not just the seq-band family in isolation.
    const allGroupKeys = GROUPS.flatMap((g: { keys: string[] }) => g.keys).filter((k: string) => k !== 'income_premium_tiers');
    const variables: LogicVariableRow[] = allGroupKeys.map((key: string) => ({
      key,
      value: 1,
      jsonValue: null,
      description: null,
      updatedAt: '',
    }));

    const { container } = render(<GlobalConfigCard variables={variables} />);

    const labels = Array.from(container.querySelectorAll('label'));
    for (const key of seqBandKeys) {
      const matches = labels.filter((el) => new RegExp(`^${key}(\\s|$)`).test(el.textContent ?? ''));
      expect(matches.length, `"${key}" rendered ${matches.length} times, expected exactly 1`).toBe(1);
    }

    // Sanity: exactly 220 seq-band labels total — no extras from a leftover path.
    const seqBandLabelCount = labels.filter((el) => /^lifecycle_seq_band_\d+_(min|max)(\s|$)/.test(el.textContent ?? '')).length;
    expect(seqBandLabelCount).toBe(220);

    // The bespoke section's own aria-label must be gone entirely.
    expect(container.querySelector('[aria-label="Lifecycle Seq Bands"]')).toBeNull();
  });

  // F-2 (output-panel finding): the deleted bespoke section suppressed
  // itself with `seqBandSeqs.length > 0 && (...)` — GROUPS never carried
  // that guard, so a group with zero present rows rendered an empty
  // heading with no fields. Proves the restored group.keys.some(...) guard
  // actually suppresses the WHOLE section (heading included), not just the
  // field rows underneath it.
  it('a group with zero present rows renders no section/heading at all', async () => {
    const { GlobalConfigCard } = await import('@/features/admin-controls/components/GlobalConfigCard');

    // "Lifecycle Seq Bands" is a real GROUPS label with 220 keys; passing
    // ZERO of them (and nothing else) must suppress that group's entire
    // <section>, not just render an empty one.
    const { container } = render(<GlobalConfigCard variables={[]} />);

    expect(container.querySelectorAll('section').length).toBe(0);
    expect(screen.queryByText('Lifecycle Seq Bands')).toBeNull();
    expect(container.querySelectorAll('label').length).toBe(0);
  });
});

// ─── PricingCard — batch-2 row 2.5 E2 (Spec 88 §2.3 / Spec 124 R-AU) ──────────
// Every cell edit must route through the store mutators so the SINGLE apply
// flow observes it; the card owns no second apply surface.
describe('PricingCard — rates + lines grids', () => {
  beforeEach(() => {
    mockStoreState = makeDefaultStore();
  });

  const makeRates = () =>
    Array.from({ length: 12 }, (_, i) => ({
      archetype: `ARCH_${i}`,
      costPerSqm: 1000 + i,
      costAdjustmentFactor: 1.0,
      escalationIndexBase: 1.0,
      source: 'seed',
      asOfDate: '2026-01-01',
    }));

  const makeLines = () =>
    Array.from({ length: 13 }, (_, i) => ({
      id: `line_${i}`,
      archetype: `ARCH_${i}`,
      baseConfidence: 'high' as const,
      // Make ONE line a fit line so U4 can exercise both branches.
      fitPermittedValues: i === 0 ? ['as_of_right'] : null,
    }));

  // RED (before E2): no PricingCard module exists.
  it('U1 — renders 12 rate rows and 13 line rows', async () => {
    const { PricingCard } = await import('@/features/admin-controls/components/PricingCard');
    render(<PricingCard rates={makeRates()} lines={makeLines()} />);
    // Rate rows: one archetype cell per rate.
    expect(screen.getAllByText(/^ARCH_\d+$/).length).toBeGreaterThanOrEqual(12);
    // Line rows: one id cell per line (rendered in a <span class="font-mono">).
    const { container } = render(<PricingCard rates={makeRates()} lines={makeLines()} />);
    const lineIds = Array.from(container.querySelectorAll('tbody tr'))
      .flatMap((tr) => Array.from(tr.querySelectorAll('td span.font-mono')))
      .map((el) => el.textContent ?? '')
      .filter((t) => /^line_\d+$/.test(t));
    expect(new Set(lineIds).size).toBe(13);
  });

  // RED (before E2): no costPerSqm input exists.
  it('U2 — changing a costPerSqm input calls updateDraftRate(archetype, { costPerSqm })', async () => {
    const { PricingCard } = await import('@/features/admin-controls/components/PricingCard');
    render(<PricingCard rates={makeRates()} lines={makeLines()} />);
    // KIT-named archetype: use a distinct fixture whose first rate is KIT.
    const rates = makeRates();
    rates[0]!.archetype = 'KIT';
    const { container } = render(<PricingCard rates={rates} lines={makeLines()} />);
    const input = container.querySelector('input[aria-label="KIT $/m²"]') as HTMLInputElement;
    expect(input).not.toBeNull();
    fireEvent.change(input, { target: { value: '1300' } });
    expect(mockStoreState.updateDraftRate).toHaveBeenCalledWith('KIT', { costPerSqm: 1300 });
  });

  // RED (before E2): no archetype select exists on line rows.
  it('U3 — the archetype select offers exactly the fixture rate keys and routes changes', async () => {
    const { PricingCard } = await import('@/features/admin-controls/components/PricingCard');
    const rates = makeRates();
    const lines = makeLines();
    const { container } = render(<PricingCard rates={rates} lines={lines} />);
    const select = container.querySelector('select[aria-label="line_0 Archetype"]') as HTMLSelectElement;
    expect(select).not.toBeNull();
    const optionValues = Array.from(select.querySelectorAll('option')).map((o) => o.value);
    expect(optionValues.sort()).toEqual(rates.map((r) => r.archetype).sort());
    fireEvent.change(select, { target: { value: 'ARCH_5' } });
    expect(mockStoreState.updateDraftLine).toHaveBeenCalledWith('line_0', { archetype: 'ARCH_5' });
  });

  // RED (before E2): no fit-values cell exists.
  it('U4 — a null-fit line renders a read-only cell; a fit line renders an input that parses vocabulary', async () => {
    const { PricingCard } = await import('@/features/admin-controls/components/PricingCard');
    const { container } = render(<PricingCard rates={makeRates()} lines={makeLines()} />);
    // line_0 is the fit line → input present.
    const fitInput = container.querySelector('input[aria-label="line_0 Fit values"]') as HTMLInputElement;
    expect(fitInput).not.toBeNull();
    // line_1 is null-fit → no input, shows the em-dash read-only marker.
    expect(container.querySelector('input[aria-label="line_1 Fit values"]')).toBeNull();
    const readOnly = container.querySelector('[aria-label="line_1 Fit values"]');
    expect(readOnly?.textContent).toBe('—');
    // Editing the fit input parses trimmed, non-empty tokens only.
    fireEvent.change(fitInput, { target: { value: '  as_of_right , ,x  ' } });
    expect(mockStoreState.updateDraftLine).toHaveBeenCalledWith('line_0', {
      fitPermittedValues: ['as_of_right', 'x'],
    });
  });
});

// ─── Mobile viewport — touch target size ─────────────────────────────────────
describe('Touch target sizes — mobile (375px) compliance', () => {
  it('StickyActionBar buttons carry a sufficient height class (>= 44px)', async () => {
    mockStoreState = { ...makeDefaultStore(), hasUnsavedChanges: true };

    const { StickyActionBar } = await import('@/features/admin-controls/components/StickyActionBar');
    const { container } = render(<StickyActionBar onDiscard={vi.fn()} onApply={vi.fn()} />);
    const buttons = container.querySelectorAll('button');
    for (const button of Array.from(buttons)) {
      const classes = button.className;
      // Tailwind: h-11 = 44px, h-12 = 48px; py-3 on text-sm also gives ~44px.
      const hasSufficientHeight = /h-11|h-12|h-14|py-3|py-4/.test(classes);
      expect(hasSufficientHeight, `button "${button.textContent}" lacks 44px height class`).toBe(true);
    }
  });

  // task-71 T4 (MF-87): each text-setting input carries min-h-11 (44px, Spec 86:201).
  it('each MaxBLD Stripe text input carries min-h-11 (>= 44px)', async () => {
    mockStoreState = makeDefaultStore();
    const { GlobalConfigCard } = await import('@/features/admin-controls/components/GlobalConfigCard');
    const { container } = render(<GlobalConfigCard variables={TEXT_ROWS()} />);
    const inputs = container.querySelectorAll('input[type="text"]');
    expect(inputs.length).toBe(5);
    for (const input of Array.from(inputs)) expect(input.className).toMatch(/\bmin-h-11\b/);
  });
});

// ─── GlobalConfigCard — the MaxBLD Stripe text settings (task-71 T4, RR-0529 item 1) ──
// A second group drawn AFTER the GROUPS map from src/lib/admin/text-settings.json (the text keys are in no GROUPS entry,
// so a branch inside the group loop could never reach them). Fake ids only.
function TEXT_ROWS(): LogicVariableRow[] {
  return [
    { key: 'stripe_price_id_parcel_tool_basic', value: 0, jsonValue: 'price_test_b1', description: 'Basic price id', updatedAt: '' },
    { key: 'stripe_price_id_parcel_tool_pro', value: 0, jsonValue: '', description: 'Pro price id', updatedAt: '' },
    { key: 'stripe_portal_configuration_id_parcel_tool', value: 0, jsonValue: 'bpc_test1', description: 'Portal id', updatedAt: '' },
    { key: 'parcel_tool_price_display_basic', value: 0, jsonValue: '9.99', description: 'Basic amount', updatedAt: '' },
    { key: 'parcel_tool_price_display_pro', value: 0, jsonValue: '', description: 'Pro amount', updatedAt: '' },
  ];
}

describe('GlobalConfigCard — MaxBLD Stripe text settings', () => {
  beforeEach(() => {
    mockStoreState = makeDefaultStore();
  });

  // task-466 T3b (MF-86 D-3 c): the two plan amounts join the group with no UI change (the card draws every key of text-settings.json).
  it('draws five text inputs, aria-label the key, the key as the visible capitals label, the stored value', async () => {
    const { GlobalConfigCard } = await import('@/features/admin-controls/components/GlobalConfigCard');
    const { container } = render(<GlobalConfigCard variables={TEXT_ROWS()} />);
    expect(screen.getByText('MaxBLD Stripe')).toBeDefined();
    for (const row of TEXT_ROWS()) {
      const input = container.querySelector(`input[aria-label="${row.key}"]`) as HTMLInputElement;
      expect(input, row.key).not.toBeNull();
      expect(input.type).toBe('text');
      expect(input.value).toBe(row.jsonValue);
      const label = container.querySelector(`label[for="${input.id}"]`) as HTMLLabelElement;
      expect(label.textContent).toMatch(new RegExp(`^${row.key}`));
      expect(label.className).toMatch(/\buppercase\b/);
      expect(label.textContent).toContain(row.description!);
    }
  });

  it('the group comes after the GROUPS sections (not a branch of their loop)', async () => {
    const { GlobalConfigCard, GROUPS } = await import('@/features/admin-controls/components/GlobalConfigCard');
    const firstGroup = GROUPS[0]!;
    const rows: LogicVariableRow[] = [
      ...TEXT_ROWS(),
      ...firstGroup.keys.filter((k) => k !== 'income_premium_tiers').map((key) => ({ key, value: 1, jsonValue: null, description: null, updatedAt: '' })),
    ];
    const { container } = render(<GlobalConfigCard variables={rows} />);
    const groupHeading = screen.getByText(firstGroup.label);
    const textHeading = screen.getByText('MaxBLD Stripe');
    expect(groupHeading.compareDocumentPosition(textHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(textHeading.closest('section')).toBeNull();
    expect(container.querySelectorAll('input[type="text"]').length).toBe(5);
  });

  it('typing calls updateDraftLogicVar(key, null, text)', async () => {
    const { GlobalConfigCard } = await import('@/features/admin-controls/components/GlobalConfigCard');
    const { container } = render(<GlobalConfigCard variables={TEXT_ROWS()} />);
    const input = container.querySelector('input[aria-label="stripe_price_id_parcel_tool_pro"]') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'price_test_p1' } });
    expect(mockStoreState.updateDraftLogicVar).toHaveBeenCalledWith('stripe_price_id_parcel_tool_pro', null, 'price_test_p1');
  });

  it('a missing row shows one line naming the key and no input', async () => {
    const { GlobalConfigCard } = await import('@/features/admin-controls/components/GlobalConfigCard');
    const rows = TEXT_ROWS().filter((r) => r.key !== 'stripe_portal_configuration_id_parcel_tool');
    const { container } = render(<GlobalConfigCard variables={rows} />);
    expect(container.querySelector('input[aria-label="stripe_portal_configuration_id_parcel_tool"]')).toBeNull();
    const lines = screen.getAllByText(/stripe_portal_configuration_id_parcel_tool.*missing from this database/);
    expect(lines).toHaveLength(1);
    expect(container.querySelectorAll('input[type="text"]').length).toBe(4);
  });
});

describe('ConfirmSyncModal — a text setting shows its old and new string (task-71 T4)', () => {
  it('shows the stored string and the typed string, not 0 and a dash', async () => {
    const { ConfirmSyncModal } = await import('@/features/admin-controls/components/ConfirmSyncModal');
    const productionConfig: MarketplaceConfig = {
      logicVariables: [
        { key: 'stripe_price_id_parcel_tool_basic', value: 0, jsonValue: 'price_test_old1', description: null, updatedAt: '' },
      ],
      tradeConfigs: [],
      scopeMatrix: [],
      pricingRates: [],
      pricingLines: [],
    };
    render(
      <ConfirmSyncModal
        open={true}
        diff={{ logicVariables: [{ key: 'stripe_price_id_parcel_tool_basic', value: null, jsonValue: 'price_test_new1' }] }}
        productionConfig={productionConfig}
        onConfirm={vi.fn()}
        onCancel={vi.fn()}
      />,
    );
    expect(screen.getByText('price_test_old1')).toBeDefined();
    expect(screen.getByText('price_test_new1')).toBeDefined();
  });
});
