import { act, renderHook } from '@testing-library/react';

import { HoldAction } from './HoldAction';
import { useHoldConfirm } from './useHoldConfirm';

describe('useHoldConfirm', () => {
  it('with a disallowed action asked, keeps the dialog closed', () => {
    const { result } = renderHook(() => useHoldConfirm(jest.fn(async () => undefined)));

    act(() => result.current.ask(HoldAction.Hold, false));

    expect(result.current.pending).toBeUndefined();
  });

  it('with an allowed action confirmed, runs it once with that action and closes', async () => {
    const onConfirm = jest.fn(async (_action: HoldAction) => undefined);
    const { result } = renderHook(() => useHoldConfirm(onConfirm));
    act(() => result.current.ask(HoldAction.Lift, true));

    await act(async () => result.current.confirm());

    expect({ calls: onConfirm.mock.calls, pending: result.current.pending, busy: result.current.busy }).toEqual({ calls: [[HoldAction.Lift]], pending: undefined, busy: false });
  });

  it('with a failing action, stays open and passes the error on', async () => {
    const { result } = renderHook(() => useHoldConfirm(jest.fn(async () => Promise.reject(new Error('refused')))));
    act(() => result.current.ask(HoldAction.Hold, true));

    const caught = await act(async () => result.current.confirm().catch((error: unknown) => error));

    expect({ pending: result.current.pending, error: caught instanceof Error ? caught.message : '' }).toEqual({ pending: HoldAction.Hold, error: 'refused' });
  });

  it('with cancel pressed, closes without running the action', () => {
    const onConfirm = jest.fn(async () => undefined);
    const { result } = renderHook(() => useHoldConfirm(onConfirm));
    act(() => result.current.ask(HoldAction.Postpone, true));

    act(() => result.current.cancel());

    expect({ calls: onConfirm.mock.calls.length, pending: result.current.pending }).toEqual({ calls: 0, pending: undefined });
  });
});
