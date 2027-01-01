import React from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { LAYOUT_COLLAPSE_BREAKPOINT } from '@dloizides/ui-layout';

import { AmountRow } from '../InvoiceDetail/AmountRow';
import { useBillingPalette } from '../theme/useBillingPalette';
import { GAP_LG, GAP_SM, HAIRLINE, RADIUS, TITLE_SIZE } from '../theme/billingMetrics';
import type { ChargePeriod } from './periodReceiptTypes';
import { PeriodSection } from './PeriodSection';

export interface PeriodReceiptProps {
  readonly title: string;
  readonly periods: readonly ChargePeriod[];
  readonly totalLabel: string;
  readonly total: string;
  readonly currency: string;
  readonly testID?: string;
}

const styles = StyleSheet.create({
  card: { width: '100%', borderWidth: HAIRLINE, borderRadius: RADIUS, padding: GAP_LG, gap: GAP_SM },
  title: { fontSize: TITLE_SIZE, fontWeight: '700' },
  ruled: { borderTopWidth: HAIRLINE, paddingTop: GAP_SM },
});

/** A charge over one or more periods as one receipt: each period with its lines and sum, then the total. */
export function PeriodReceipt({ title, periods, totalLabel, total, currency, testID }: PeriodReceiptProps): React.ReactElement {
  const palette = useBillingPalette();
  const wide = useWindowDimensions().width >= LAYOUT_COLLAPSE_BREAKPOINT;
  const rule = [styles.ruled, { borderTopColor: palette.border }];
  return (
    <View style={[styles.card, { borderColor: palette.border, backgroundColor: palette.surface }]} testID={testID}>
      <Text accessibilityRole="header" style={[styles.title, { color: palette.text }]}>{title}</Text>
      {periods.map((period, index) => (
        <View key={period.key} style={index === 0 ? null : rule}>
          <PeriodSection currency={currency} period={period} wide={wide} />
        </View>
      ))}
      <View style={rule}>
        <AmountRow emphasis amount={total} currency={currency} label={totalLabel} testID="receipt-total" />
      </View>
    </View>
  );
}
