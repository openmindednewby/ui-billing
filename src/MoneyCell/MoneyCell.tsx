import React from 'react';
import { StyleSheet, Text } from 'react-native';

import { useMoneyFormatter } from '../money/BillingFormatProvider';
import { useBillingPalette } from '../theme/useBillingPalette';
import { BODY_SIZE, TABULAR, TOTAL_SIZE } from '../theme/billingMetrics';

export interface MoneyCellProps {
  readonly amount: string;
  readonly currency: string;
  readonly decimals?: number;
  readonly emphasis?: boolean;
  readonly testID?: string;
}

const styles = StyleSheet.create({
  cell: { fontSize: BODY_SIZE, textAlign: 'right', fontVariant: TABULAR },
  strong: { fontSize: TOTAL_SIZE, fontWeight: '700' },
});

/** Right-aligned amount with tabular figures; a credit keeps its minus sign. */
export function MoneyCell({ amount, currency, decimals, emphasis = false, testID }: MoneyCellProps): React.ReactElement {
  const format = useMoneyFormatter();
  const palette = useBillingPalette();
  return (
    <Text numberOfLines={1} style={[styles.cell, emphasis ? styles.strong : null, { color: palette.text }]} testID={testID}>
      {format(amount, { currency, decimals })}
    </Text>
  );
}
