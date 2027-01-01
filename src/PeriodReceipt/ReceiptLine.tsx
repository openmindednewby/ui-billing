import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { MoneyCell } from '../MoneyCell/MoneyCell';
import { useBillingPalette } from '../theme/useBillingPalette';
import { BODY_SIZE, GAP_LG, GAP_SM } from '../theme/billingMetrics';
import type { UsageLine } from '../UsageReceipt/UsageReceipt';

export interface ReceiptLineProps {
  readonly line: UsageLine;
  readonly currency: string;
  readonly wide: boolean;
  readonly testID?: string;
}

const LABEL_WIDTH = 140;
const WIDE_ROW_PX = 28;
const STACKED_ROW_PX = 40;

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', minHeight: STACKED_ROW_PX, gap: GAP_SM },
  wideRow: { minHeight: WIDE_ROW_PX, gap: GAP_LG },
  stacked: { flex: 1, minWidth: 0 },
  sideBySide: { flexDirection: 'row', alignItems: 'center', gap: GAP_LG },
  text: { fontSize: BODY_SIZE },
  label: { width: LABEL_WIDTH },
  detail: { flex: 1, minWidth: 0 },
});

/** One line of a receipt: name, how it was counted and amount; name and count share the row on a wide screen. */
export function ReceiptLine({ line, currency, wide, testID }: ReceiptLineProps): React.ReactElement {
  const palette = useBillingPalette();
  return (
    <View style={[styles.row, wide ? styles.wideRow : null]} testID={testID}>
      <View style={[styles.stacked, wide ? styles.sideBySide : null]}>
        <Text style={[styles.text, wide ? styles.label : null, { color: palette.text }]}>{line.label}</Text>
        <Text style={[styles.text, wide ? styles.detail : null, { color: palette.textSecondary }]}>{line.detail}</Text>
      </View>
      <MoneyCell amount={line.amount} currency={currency} />
    </View>
  );
}
