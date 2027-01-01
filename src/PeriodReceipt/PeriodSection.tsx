import React, { Fragment } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { MoneyCell } from '../MoneyCell/MoneyCell';
import { amountRowStyles } from '../theme/amountRowStyles';
import { useBillingPalette } from '../theme/useBillingPalette';
import { BODY_SIZE, GAP_SM, SMALL_SIZE } from '../theme/billingMetrics';
import { DailyCountBars } from '../UsageReceipt/DailyCountBars';
import type { ChargePeriod, PeriodGraph } from './periodReceiptTypes';
import { ReceiptLine } from './ReceiptLine';

export interface PeriodSectionProps {
  readonly period: ChargePeriod;
  readonly currency: string;
  readonly wide: boolean;
}

const styles = StyleSheet.create({
  head: { alignItems: 'flex-start' },
  wideName: { flexDirection: 'row', columnGap: GAP_SM },
  title: { fontSize: BODY_SIZE, fontWeight: '700' },
  note: { fontSize: BODY_SIZE },
  graph: { fontSize: SMALL_SIZE },
});

function GraphPart({ graph, testID }: { readonly graph: PeriodGraph; readonly testID: string }): React.ReactElement {
  const palette = useBillingPalette();
  if (graph.counts.length === 0 && graph.isLoading !== true) return <Text style={[styles.graph, { color: palette.textSecondary }]} testID={testID}>{graph.title}</Text>;
  return <DailyCountBars zeroLine barLabel={graph.barLabel} counts={graph.counts} testID={testID} title={graph.title} />;
}

/** One period of a receipt: its name and sum, then every line, with its graph under the line it names. */
export function PeriodSection({ period, currency, wide }: PeriodSectionProps): React.ReactElement {
  const palette = useBillingPalette();
  const graph = period.graph === undefined ? null : <GraphPart graph={period.graph} testID={`period-${period.key}-graph`} />;
  const hasGraphLine = period.lines.some(({ key }) => key === period.graphAfterLine);
  return (
    <View testID={`period-${period.key}`}>
      <View style={[amountRowStyles.row, styles.head]}>
        <View style={[amountRowStyles.label, wide ? styles.wideName : null]}>
          <Text accessibilityRole="header" style={[styles.title, { color: palette.text }]}>{period.title}</Text>
          {period.note === undefined ? null : <Text style={[styles.note, { color: palette.textSecondary }]}>{period.note}</Text>}
        </View>
        <View style={amountRowStyles.amount}>
          <MoneyCell strong amount={period.subtotal} currency={currency} testID={`period-${period.key}-subtotal`} />
        </View>
      </View>
      {period.lines.map((line) => (
        <Fragment key={line.key}>
          <ReceiptLine currency={currency} line={line} testID={`period-${period.key}-line-${line.key}`} wide={wide} />
          {line.key === period.graphAfterLine ? graph : null}
        </Fragment>
      ))}
      {hasGraphLine ? null : graph}
    </View>
  );
}
