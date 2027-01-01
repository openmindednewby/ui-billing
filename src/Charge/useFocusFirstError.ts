import { useCallback, useEffect, useRef, useState } from 'react';

import { focusByTestID } from '../focus/focusByTestID';
import type { ChargeErrors, ChargeFieldTestIDs } from './chargeTypes';

const FIELDS: readonly (keyof ChargeErrors)[] = ['name', 'amount', 'firstMonth', 'lastMonth'];

/** Each save moves once to the first wrong field, at once or when its answer is in. */
export function useFocusFirstError(errors: ChargeErrors, testIDs: ChargeFieldTestIDs, saving: boolean, saveTestID?: string): () => void {
  const [asked, setAsked] = useState(0);
  const before = useRef({ asked, saving });
  useEffect(() => {
    const isAnswered = before.current.saving;
    const isNew = before.current.asked !== asked || isAnswered;
    before.current = { asked, saving };
    if (saving || !isNew) return;
    const first = FIELDS.find((field) => errors[field] !== undefined);
    if (first !== undefined) focusByTestID(testIDs[first]);
    else if (isAnswered && saveTestID !== undefined) focusByTestID(saveTestID);
  }, [asked, errors, saving, saveTestID, testIDs]);
  return useCallback(() => setAsked((count) => count + 1), []);
}
