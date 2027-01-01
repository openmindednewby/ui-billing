import React, { useCallback } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { MoneyCell } from '../MoneyCell/MoneyCell';
import { useBillingPalette } from '../theme/useBillingPalette';
import { BODY_SIZE, GAP_SM, HAIRLINE, MIN_HIT_PX, WIDE_FORM_PX } from '../theme/billingMetrics';
import type { ChargeListLabels, ChargeListRow } from './chargeTypes';
import { ChargeStateBadge } from './ChargeStateBadge';
import { OpenMark } from './OpenMark';

export interface ChargeRowProps {
  readonly row: ChargeListRow;
  readonly currency: string;
  readonly labels: ChargeListLabels;
  readonly open: boolean;
  readonly onToggle: (key: string) => void;
  readonly testID: string;
}

const AMOUNT_WIDTH = 110;
const LINE_GAP = 2;

const styles = StyleSheet.create({
  row: { borderTopWidth: HAIRLINE, paddingVertical: GAP_SM },
  head: { flexDirection: 'row', alignItems: 'center', gap: GAP_SM, minHeight: MIN_HIT_PX },
  grow: { flex: 1, minWidth: 0, gap: LINE_GAP },
  under: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: GAP_SM },
  amount: { width: AMOUNT_WIDTH },
  text: { fontSize: BODY_SIZE },
  details: { gap: GAP_SM, paddingTop: GAP_SM },
});

/** One charge: name, when it is billed, state and amount; with details it opens in place. */
export function ChargeRow({ row, currency, labels, open, onToggle, testID }: ChargeRowProps): React.ReactElement {
  const palette = useBillingPalette();
  const wide = useWindowDimensions().width >= WIDE_FORM_PX;
  const toggle = useCallback(() => onToggle(row.key), [onToggle, row.key]);
  const state = <ChargeStateBadge labels={labels.states} state={row.state} testID={`${testID}-state`} />;
  const amount = <MoneyCell amount={row.amount} currency={currency} testID={`${testID}-amount`} />;
  const names = (
    <View style={styles.grow}>
      <Text style={[styles.text, { color: palette.text }]}>{row.name}</Text>
      <Text style={[styles.text, { color: palette.textSecondary }]}>{row.when}</Text>
      {wide ? null : <View style={styles.under}>{state}{amount}</View>}
    </View>
  );
  const facts = <>{names}{wide ? state : null}{wide ? <View style={styles.amount}>{amount}</View> : null}</>;
  return (
    <View style={[styles.row, { borderTopColor: palette.border }]} testID={testID}>
      {row.details === undefined ? <View style={styles.head}>{facts}</View> : (
        <Pressable accessibilityHint={labels.rowHint} accessibilityLabel={`${row.name}, ${labels.states[row.state]}`} accessibilityRole="button" aria-expanded={open} style={styles.head} testID={`${testID}-toggle`} onPress={toggle}>
          {facts}
          <OpenMark color={palette.textSecondary} open={open} />
        </Pressable>
      )}
      {open && row.details !== undefined ? <View style={styles.details} testID={`${testID}-details`}>{row.details}</View> : null}
    </View>
  );
}
