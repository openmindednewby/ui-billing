import { useCallback, useMemo, useState } from 'react';

import { isDraftReady, type PriceDraft, type PriceLine } from './priceDraft';

export interface PriceDraftState {
  readonly draft: PriceDraft;
  readonly ready: boolean;
  readonly setPrice: (key: string, value: string) => void;
  readonly setEffectiveDay: (day: string) => void;
}

export function usePriceDraft(lines: readonly PriceLine[], initialDay: string): PriceDraftState {
  const [prices, setPrices] = useState<Readonly<Record<string, string | undefined>>>({});
  const [effectiveDay, setEffectiveDay] = useState(initialDay);
  const setPrice = useCallback((key: string, value: string) => setPrices((prev) => ({ ...prev, [key]: value })), []);
  const draft = useMemo<PriceDraft>(() => ({ prices, effectiveDay }), [prices, effectiveDay]);
  const ready = useMemo(() => isDraftReady(lines, draft), [lines, draft]);
  return { draft, ready, setPrice, setEffectiveDay };
}
