import { act, renderHook } from '@testing-library/react';

import { usePriceDraft } from './usePriceDraft';

const lines = [{ key: 'item', label: 'Item', current: '0.5000' }];

describe('usePriceDraft', () => {
  it('with a new price typed, becomes ready', () => {
    const { result } = renderHook(() => usePriceDraft(lines, '2027-01-01'));

    act(() => result.current.setPrice('item', '0.75'));

    expect(result.current.ready).toBe(true);
  });

  it('with the day cleared, stops being ready', () => {
    const { result } = renderHook(() => usePriceDraft(lines, '2027-01-01'));
    act(() => result.current.setPrice('item', '0.75'));

    act(() => result.current.setEffectiveDay(''));

    expect(result.current.ready).toBe(false);
  });
});
