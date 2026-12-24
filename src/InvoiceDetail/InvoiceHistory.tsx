import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { MoneyCell } from '../MoneyCell/MoneyCell';
import { useBillingPalette } from '../theme/useBillingPalette';
import { BODY_SIZE, GAP_SM, MIN_HIT_PX, SMALL_SIZE, TITLE_SIZE } from '../theme/billingMetrics';
import type { InvoiceHistoryEvent } from './invoiceDetailTypes';

export interface InvoiceHistoryProps {
  readonly title: string;
  readonly emptyLabel: string;
  readonly events: readonly InvoiceHistoryEvent[];
  readonly currency: string;
}

const styles = StyleSheet.create({
  title: { fontSize: TITLE_SIZE, fontWeight: '700', marginBottom: GAP_SM },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: MIN_HIT_PX, gap: GAP_SM },
  body: { flex: 1, minWidth: 0 },
  when: { fontSize: SMALL_SIZE },
  text: { fontSize: BODY_SIZE },
});

export function InvoiceHistory({ title, emptyLabel, events, currency }: InvoiceHistoryProps): React.ReactElement {
  const palette = useBillingPalette();
  return (
    <View>
      <Text accessibilityRole="header" style={[styles.title, { color: palette.text }]}>{title}</Text>
      {events.length === 0 ? <Text style={[styles.text, { color: palette.textSecondary }]}>{emptyLabel}</Text> : null}
      {events.map((event) => (
        <View key={event.id} style={styles.row} testID={`invoice-history-${event.id}`}>
          <View style={styles.body}>
            <Text style={[styles.when, { color: palette.textSecondary }]}>{event.when}</Text>
            <Text style={[styles.text, { color: palette.text }]}>{event.text}</Text>
          </View>
          {event.amount !== undefined ? <MoneyCell amount={event.amount} currency={currency} /> : null}
        </View>
      ))}
    </View>
  );
}
