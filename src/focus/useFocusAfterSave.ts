import { useEffect, useRef } from 'react';

import { focusByTestID } from './focusByTestID';

/** Once a save has ended and its form is still open, moves back to the button that started it. */
export function useFocusAfterSave(saving: boolean, locked: boolean, saveTestID: string): void {
  const wasSaving = useRef(saving);
  useEffect(() => {
    const hasEnded = wasSaving.current && !saving;
    wasSaving.current = saving;
    if (hasEnded && !locked) focusByTestID(saveTestID);
  }, [locked, saveTestID, saving]);
}
