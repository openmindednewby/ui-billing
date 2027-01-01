import { useMemo } from 'react';

import { useUi } from '@dloizides/ui-feedback';
import { segmentTone } from '@dloizides/ui-forms';

export interface BillingPalette {
  readonly surface: string;
  readonly border: string;
  readonly text: string;
  readonly textSecondary: string;
  readonly danger: string;
  readonly bar: string;
  readonly pressed: string;
  readonly page: string;
  readonly marked: string;
}

export function useBillingPalette(): BillingPalette {
  const { theme } = useUi();
  const { colors, palette, semantic } = theme;
  return useMemo<BillingPalette>(
    () => ({
      surface: colors.surface,
      border: colors.border,
      text: colors.text,
      textSecondary: colors.textSecondary,
      danger: semantic.error['500'],
      bar: palette.primary['500'],
      pressed: colors.surfaceElevated,
      page: colors.background,
      marked: segmentTone(theme, true).fill,
    }),
    [colors, palette, semantic, theme],
  );
}
