import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useBillingPalette } from '../theme/useBillingPalette';
import { GAP_SM, SMALL_SIZE } from '../theme/billingMetrics';
import { barHeights, type DailyCount } from './barHeights';

export interface DailyCountBarsProps {
  readonly title: string;
  readonly counts: readonly DailyCount[];
  readonly barLabel: (entry: DailyCount) => string;
  readonly height?: number;
  readonly zeroLine?: boolean;
  readonly testID?: string;
}

const DEFAULT_HEIGHT = 32;
const BAR_GAP = 2;
const LINE_PX = 1;

const styles = StyleSheet.create({
  title: { fontSize: SMALL_SIZE, marginBottom: GAP_SM },
  plot: { flexDirection: 'row', alignItems: 'flex-end', gap: BAR_GAP },
  bar: { flex: 1, borderTopLeftRadius: BAR_GAP, borderTopRightRadius: BAR_GAP },
});

/** A short still bar graph of counts per day; each bar carries its own accessible label; `zeroLine` marks an empty day. */
export function DailyCountBars({ title, counts, barLabel, height = DEFAULT_HEIGHT, zeroLine = false, testID }: DailyCountBarsProps): React.ReactElement {
  const palette = useBillingPalette();
  const heights = useMemo(() => barHeights(counts, height), [counts, height]);
  return (
    <View testID={testID}>
      <Text style={[styles.title, { color: palette.textSecondary }]}>{title}</Text>
      <View style={[styles.plot, { height }]}>
        {counts.map((entry, index) => (
          <View
            key={entry.day}
            accessibilityLabel={barLabel(entry)}
            accessible
            style={[styles.bar, zeroLine && entry.count === 0 ? { height: LINE_PX, backgroundColor: palette.border } : { height: heights[index] ?? 0, backgroundColor: palette.bar }]}
          />
        ))}
      </View>
    </View>
  );
}
