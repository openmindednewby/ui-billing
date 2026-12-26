import { act, renderHook } from '@testing-library/react';

import { useBusyAction } from './useBusyAction';

describe('useBusyAction', () => {
  it('with two runs at the same time, runs the work once and ends not busy', async () => {
    const work = jest.fn(async () => Promise.resolve());
    const { result } = renderHook(() => useBusyAction());

    await act(async () => Promise.all([result.current.run(work), result.current.run(work)]));

    expect({ calls: work.mock.calls.length, busy: result.current.busy }).toEqual({ calls: 1, busy: false });
  });
});
