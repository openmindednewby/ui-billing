import { useCallback, useState } from 'react';

export interface ExportOption {
  readonly key: string;
  readonly label: string;
  readonly hint: string;
  readonly run: () => Promise<unknown> | void;
}

export interface ExportMenuState {
  readonly open: boolean;
  readonly toggle: () => void;
  readonly choose: (option: ExportOption) => Promise<void>;
}

/** Open/close state for the export menu; choosing runs the option, then closes. */
export function useExportMenu(): ExportMenuState {
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((prev) => !prev), []);
  const choose = useCallback(async (option: ExportOption) => {
    try {
      await option.run();
    } finally {
      setOpen(false);
    }
  }, []);
  return { open, toggle, choose };
}
