import { useCallback, useState } from 'react';

import type { HoldAction } from './HoldAction';
import { useBusyAction } from './useBusyAction';

export interface HoldConfirmState {
  readonly pending: HoldAction | undefined;
  readonly busy: boolean;
  readonly ask: (action: HoldAction, allowed: boolean) => void;
  readonly cancel: () => void;
  readonly confirm: () => Promise<void>;
}

/** The pending hold action behind the confirm dialog; confirm runs it once and closes. */
export function useHoldConfirm(onConfirm: (action: HoldAction) => Promise<unknown>): HoldConfirmState {
  const [pending, setPending] = useState<HoldAction | undefined>(undefined);
  const { busy, run } = useBusyAction();
  const ask = useCallback((action: HoldAction, allowed: boolean) => (allowed ? setPending(action) : undefined), []);
  const cancel = useCallback(() => setPending(undefined), []);
  const confirm = useCallback(async () => {
    if (pending === undefined) return;
    const action = pending;
    await run(async () => {
      await onConfirm(action);
      setPending(undefined);
    });
  }, [pending, run, onConfirm]);
  return { pending, busy, ask, cancel, confirm };
}
