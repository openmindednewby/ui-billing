import { act, renderHook } from '@testing-library/react';

import { useExportMenu } from './useExportMenu';

describe('useExportMenu', () => {
  it('with toggle pressed, opens the menu', () => {
    const { result } = renderHook(() => useExportMenu());

    act(() => result.current.toggle());

    expect(result.current.open).toBe(true);
  });

  it('with an option chosen, runs it once and closes', async () => {
    const run = jest.fn(async () => undefined);
    const { result } = renderHook(() => useExportMenu());
    act(() => result.current.toggle());

    await act(async () => result.current.choose({ key: 'csv', label: 'CSV', hint: 'h', run }));

    expect({ calls: run.mock.calls.length, open: result.current.open }).toEqual({ calls: 1, open: false });
  });

  it('with a failing option, still closes and passes the error on', async () => {
    const run = jest.fn(async () => Promise.reject(new Error('boom')));
    const { result } = renderHook(() => useExportMenu());
    act(() => result.current.toggle());

    const caught = await act(async () => result.current.choose({ key: 'pdf', label: 'PDF', hint: 'h', run }).catch((error: unknown) => error));

    expect({ open: result.current.open, error: caught instanceof Error ? caught.message : '' }).toEqual({ open: false, error: 'boom' });
  });
});
