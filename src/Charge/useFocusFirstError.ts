import { useCallback, useEffect, useRef } from 'react';

import type { ChargeErrors, ChargeFieldTestIDs } from './chargeTypes';

const FIELDS: readonly (keyof ChargeErrors)[] = ['name', 'amount', 'firstMonth', 'lastMonth'];

export function focusByTestID(testID: string): void {
  if (typeof document === 'undefined') return;
  document.querySelector<HTMLElement>(`[data-testid="${testID}"]`)?.focus();
}

/** After a save was asked for, moves to the first field that is wrong once the answer is in; off the web it does nothing. */
export function useFocusFirstError(errors: ChargeErrors, testIDs: ChargeFieldTestIDs, saving: boolean): () => void {
  const isAsked = useRef(false);
  useEffect(() => {
    if (!isAsked.current || saving) return;
    isAsked.current = false;
    const first = FIELDS.find((field) => errors[field] !== undefined);
    if (first !== undefined) focusByTestID(testIDs[first]);
  });
  return useCallback(() => {
    isAsked.current = true;
  }, []);
}
