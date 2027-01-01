import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useBillingPalette } from '../theme/useBillingPalette';
import { BODY_SIZE, GAP_LG, GAP_SM, HAIRLINE, MIN_HIT_PX, RADIUS, TITLE_SIZE } from '../theme/billingMetrics';
import { ChargeRow } from './ChargeRow';
import { ChargeState } from './ChargeState';
import type { ChargeListLabels, ChargeListRow } from './chargeTypes';

export interface ChargeListProps {
  readonly rows: readonly ChargeListRow[];
  readonly currency: string;
  readonly labels: ChargeListLabels;
  readonly action?: React.ReactNode;
  readonly placeholder?: React.ReactNode;
  readonly testID?: string;
}

const styles = StyleSheet.create({
  card: { width: '100%', borderWidth: HAIRLINE, borderRadius: RADIUS, padding: GAP_LG, gap: GAP_SM },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: GAP_SM, minHeight: MIN_HIT_PX },
  title: { flexShrink: 1, fontSize: TITLE_SIZE, fontWeight: '700' },
  finished: { fontSize: BODY_SIZE, fontWeight: '600', paddingBottom: GAP_SM },
});

const isOpenCharge = ({ state }: ChargeListRow): boolean => state === ChargeState.Active || state === ChargeState.Planned;

/** Charges as receipt rows, the open ones first and the finished ones below; a placeholder stands in while there are no rows. */
export function ChargeList({ rows, currency, labels, action, placeholder, testID = 'charge-list' }: ChargeListProps): React.ReactElement {
  const palette = useBillingPalette();
  const [openKey, setOpenKey] = useState<string | undefined>(undefined);
  const toggle = useCallback((key: string) => setOpenKey((before) => (before === key ? undefined : key)), []);
  const rowOf = (row: ChargeListRow): React.ReactElement => (
    <ChargeRow key={row.key} currency={currency} labels={labels} open={openKey === row.key} row={row} testID={`${testID}-row-${row.key}`} onToggle={toggle} />
  );
  const finished = rows.filter((row) => !isOpenCharge(row));
  return (
    <View style={[styles.card, { borderColor: palette.border, backgroundColor: palette.surface }]} testID={testID}>
      <View style={styles.head}>
        <Text accessibilityRole="header" style={[styles.title, { color: palette.text }]}>{labels.title}</Text>
        {action}
      </View>
      {placeholder ?? (
        <>
          <View testID={`${testID}-open`}>{rows.filter(isOpenCharge).map(rowOf)}</View>
          {finished.length === 0 ? null : (
            <View testID={`${testID}-finished`}>
              <Text style={[styles.finished, { color: palette.textSecondary }]}>{labels.finished}</Text>
              {finished.map(rowOf)}
            </View>
          )}
        </>
      )}
    </View>
  );
}
