import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { MoneyCell } from '../MoneyCell/MoneyCell';
import { useBillingPalette } from '../theme/useBillingPalette';
import { GAP_MD, GAP_SM, HAIRLINE, RADIUS, SMALL_SIZE } from '../theme/billingMetrics';
import type { ChargeTotal } from './chargeTypes';

export interface TotalsStripProps {
  readonly totals: readonly ChargeTotal[];
  readonly currency: string;
}

const styles = StyleSheet.create({
  strip: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP_SM },
  tile: { flexBasis: 140, flexGrow: 1, borderWidth: HAIRLINE, borderRadius: RADIUS, padding: GAP_MD, gap: GAP_SM },
  label: { fontSize: SMALL_SIZE },
});

/** Line totals as a read-only strip: label, count and amount per line. */
export function TotalsStrip({ totals, currency }: TotalsStripProps): React.ReactElement {
  const palette = useBillingPalette();
  return (
    <View style={styles.strip}>
      {totals.map((total) => (
        <View key={total.key} style={[styles.tile, { borderColor: palette.border }]} testID={`charge-total-${total.key}`}>
          <Text style={[styles.label, { color: palette.textSecondary }]}>{total.label}</Text>
          <Text style={[styles.label, { color: palette.text }]}>{total.countText}</Text>
          <MoneyCell amount={total.amount} currency={currency} />
        </View>
      ))}
    </View>
  );
}
