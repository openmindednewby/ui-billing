import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AmountRow } from '../InvoiceDetail/AmountRow';
import { useBillingPalette } from '../theme/useBillingPalette';
import { GAP_LG, GAP_SM, HAIRLINE, RADIUS, TITLE_SIZE } from '../theme/billingMetrics';
import type { DailyCount } from './barHeights';
import { DailyCountBars } from './DailyCountBars';

export interface UsageLine {
  readonly key: string;
  readonly label: string;
  readonly detail: string;
  readonly amount: string;
}

export interface UsageGraph {
  readonly lineKey: string;
  readonly title: string;
  readonly counts: readonly DailyCount[];
  readonly barLabel: (entry: DailyCount) => string;
}

export interface UsageReceiptProps {
  readonly title: string;
  readonly lines: readonly UsageLine[];
  readonly totalLabel: string;
  readonly total: string;
  readonly currency: string;
  readonly graph?: UsageGraph;
  readonly testID?: string;
}

const styles = StyleSheet.create({
  card: { width: '100%', borderWidth: HAIRLINE, borderRadius: RADIUS, padding: GAP_LG, gap: GAP_SM },
  title: { fontSize: TITLE_SIZE, fontWeight: '700' },
  total: { borderTopWidth: HAIRLINE, paddingTop: GAP_SM },
});

/** This period's charge as a receipt (line, count x price, amount, total) with an optional short graph under one line. */
export function UsageReceipt({ title, lines, totalLabel, total, currency, graph, testID }: UsageReceiptProps): React.ReactElement {
  const palette = useBillingPalette();
  return (
    <View style={[styles.card, { borderColor: palette.border, backgroundColor: palette.surface }]} testID={testID}>
      <Text accessibilityRole="header" style={[styles.title, { color: palette.text }]}>{title}</Text>
      {lines.map((line) => (
        <View key={line.key}>
          <AmountRow amount={line.amount} currency={currency} detail={line.detail} label={line.label} testID={`usage-line-${line.key}`} />
          {graph !== undefined && graph.lineKey === line.key ? (
            <DailyCountBars barLabel={graph.barLabel} counts={graph.counts} testID="usage-graph" title={graph.title} />
          ) : null}
        </View>
      ))}
      <View style={[styles.total, { borderTopColor: palette.border }]}>
        <AmountRow emphasis amount={total} currency={currency} label={totalLabel} testID="usage-total" />
      </View>
    </View>
  );
}
