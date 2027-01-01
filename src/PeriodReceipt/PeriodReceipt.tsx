import React, { useLayoutEffect, useRef, useState } from 'react';
import { type LayoutChangeEvent, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { AmountRow } from '../InvoiceDetail/AmountRow';
import { useBillingPalette } from '../theme/useBillingPalette';
import { GAP_LG, GAP_SM, HAIRLINE, RADIUS, TITLE_SIZE } from '../theme/billingMetrics';
import { drawnWidth } from './drawnWidth';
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

const TWO_COLUMNS_FROM = 920;

const styles = StyleSheet.create({
  card: { width: '100%', borderWidth: HAIRLINE, borderRadius: RADIUS, padding: GAP_LG, gap: GAP_SM },
  title: { fontSize: TITLE_SIZE, fontWeight: '700' },
  ruled: { borderTopWidth: HAIRLINE, paddingTop: GAP_SM },
});

/** A charge over one or more periods as one receipt: each period with its lines and sum, then the total. */
export function PeriodReceipt({ title, periods, totalLabel, total, currency, testID }: PeriodReceiptProps): React.ReactElement {
  const palette = useBillingPalette();
  const screenWidth = useWindowDimensions().width;
  const [cardWidth, setCardWidth] = useState<number | undefined>(undefined);
  const card = useRef<View>(null);
  useLayoutEffect(() => {
    const width = drawnWidth(card.current);
    if (width > 0) setCardWidth(width);
  }, []);
  const wide = (cardWidth ?? screenWidth) >= TWO_COLUMNS_FROM;
  const measure = ({ nativeEvent }: LayoutChangeEvent): void => setCardWidth(nativeEvent.layout.width);
  const rule = [styles.ruled, { borderTopColor: palette.border }];
  return (
    <View ref={card} style={[styles.card, { borderColor: palette.border, backgroundColor: palette.surface }]} testID={testID} onLayout={measure}>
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
