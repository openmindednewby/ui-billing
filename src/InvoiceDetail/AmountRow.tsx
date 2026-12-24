import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { MoneyCell } from '../MoneyCell/MoneyCell';
import { useBillingPalette } from '../theme/useBillingPalette';
import { BODY_SIZE, GAP_SM, MIN_HIT_PX } from '../theme/billingMetrics';

export interface AmountRowProps {
  readonly label: string;
  readonly detail?: string;
  readonly amount: string;
  readonly currency: string;
  readonly emphasis?: boolean;
  readonly testID?: string;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', minHeight: MIN_HIT_PX, gap: GAP_SM },
  text: { flex: 1, minWidth: 0 },
  label: { fontSize: BODY_SIZE },
});

/** One label, an optional detail line and a right-aligned amount. */
export function AmountRow({ label, detail, amount, currency, emphasis, testID }: AmountRowProps): React.ReactElement {
  const palette = useBillingPalette();
  return (
    <View style={styles.row} testID={testID}>
      <View style={styles.text}>
        <Text style={[styles.label, { color: palette.text }]}>{label}</Text>
        {detail !== undefined ? <Text style={[styles.label, { color: palette.textSecondary }]}>{detail}</Text> : null}
      </View>
      <MoneyCell amount={amount} currency={currency} emphasis={emphasis} />
    </View>
  );
}
