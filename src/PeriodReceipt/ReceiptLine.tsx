import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { MoneyCell } from '../MoneyCell/MoneyCell';
import { amountRowStyles } from '../theme/amountRowStyles';
import { useBillingPalette } from '../theme/useBillingPalette';
import { AMOUNT_MIN_WIDTH, BODY_SIZE, GAP_LG } from '../theme/billingMetrics';
import type { UsageLine } from '../UsageReceipt/UsageReceipt';

export interface ReceiptLineProps {
  readonly line: UsageLine;
  readonly currency: string;
  readonly wide: boolean;
  readonly testID?: string;
}

const WIDE_ROW_PX = 28;
const STACKED_ROW_PX = 40;

const styles = StyleSheet.create({
  row: { minHeight: STACKED_ROW_PX },
  wideRow: { minHeight: WIDE_ROW_PX, columnGap: GAP_LG },
  sideBySide: { flexDirection: 'row', alignItems: 'center', gap: GAP_LG },
  text: { fontSize: BODY_SIZE },
  half: { flex: 1, minWidth: 0 },
  wideAmount: { minWidth: AMOUNT_MIN_WIDTH, alignItems: 'flex-end' },
});

/** One line of a receipt: name, how it was counted and amount; name and count share the row on a wide screen. */
export function ReceiptLine({ line, currency, wide, testID }: ReceiptLineProps): React.ReactElement {
  const palette = useBillingPalette();
  return (
    <View style={[amountRowStyles.row, styles.row, wide ? styles.wideRow : null]} testID={testID}>
      <View style={[amountRowStyles.label, wide ? styles.sideBySide : null]}>
        <Text style={[styles.text, wide ? styles.half : null, { color: palette.text }]}>{line.label}</Text>
        <Text style={[styles.text, wide ? styles.half : null, { color: palette.textSecondary }]}>{line.detail}</Text>
      </View>
      <View style={[amountRowStyles.amount, wide ? styles.wideAmount : null]}>
        <MoneyCell amount={line.amount} currency={currency} />
      </View>
    </View>
  );
}
