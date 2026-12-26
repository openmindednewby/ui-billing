import { useCallback, useRef, useState } from 'react';

export interface BusyAction {
  readonly busy: boolean;
  readonly run: (work: () => Promise<unknown>) => Promise<void>;
}

/** Runs one piece of async work at a time and reports busy while it runs. */
export function useBusyAction(): BusyAction {
  const [busy, setBusy] = useState(false);
  const running = useRef(false);
  const run = useCallback(async (work: () => Promise<unknown>) => {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    try {
      await work();
    } finally {
      running.current = false;
      setBusy(false);
    }
  }, []);
  return { busy, run };
}
