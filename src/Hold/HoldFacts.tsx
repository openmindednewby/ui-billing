import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { MoneyCell } from '../MoneyCell/MoneyCell';
import { AccountStateBadge } from '../status/AccountStateBadge';
import { GAP_SM, TITLE_SIZE } from '../theme/billingMetrics';
import { useBillingPalette } from '../theme/useBillingPalette';
import type { HoldFactsData } from './holdTypes';

export interface HoldFactsProps {
  readonly title: string;
  readonly facts: HoldFactsData;
  readonly currency: string;
  readonly testID?: string;
  readonly roadTestID?: string;
}

const styles = StyleSheet.create({
  panel: { gap: GAP_SM },
  row: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: GAP_SM },
  title: { fontSize: TITLE_SIZE, fontWeight: '700' },
});

/** Account hold state: badge, since, overdue total, the road to the block, postponed day and reason. */
export function HoldFacts({ title, facts, currency, testID, roadTestID }: HoldFactsProps): React.ReactElement {
  const palette = useBillingPalette();
  const text = { color: palette.text };
  const road = facts.roadLines ?? [];
  return (
    <View style={styles.panel} testID={testID}>
      <Text accessibilityRole="header" style={[styles.title, text]}>{title}</Text>
      <View style={styles.row}>
        <AccountStateBadge label={facts.stateLabel} state={facts.state} />
        {facts.since === undefined ? null : <Text style={text}>{facts.since}</Text>}
      </View>
      {facts.overdueAmount === undefined ? null : (
        <View style={styles.row}>
          <Text style={text}>{facts.overdueLabel ?? ''}</Text>
          <MoneyCell emphasis amount={facts.overdueAmount} currency={currency} />
        </View>
      )}
      {road.length === 0 ? null : (
        <View testID={roadTestID}>
          {road.map((line) => <Text key={line} style={text}>{line}</Text>)}
        </View>
      )}
      {facts.postponed === undefined ? null : <Text style={text}>{facts.postponed}</Text>}
      {facts.reason === undefined ? null : <Text style={text}>{facts.reason}</Text>}
    </View>
  );
}
