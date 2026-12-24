import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { MoneyCell } from '../MoneyCell/MoneyCell';
import { useBillingPalette } from '../theme/useBillingPalette';
import { BODY_SIZE, CONTENT_MAX_WIDTH, GAP_LG, GAP_MD, GAP_SM, MIN_HIT_PX, SMALL_SIZE, TABULAR, TITLE_SIZE } from '../theme/billingMetrics';
import type { ChargeDay, ChargeEvent, ChargeTotal } from './chargeTypes';
import { TotalsStrip } from './TotalsStrip';

export interface ChargeTimelineProps {
  readonly totals: readonly ChargeTotal[];
  readonly days: readonly ChargeDay[];
  readonly currency: string;
  readonly emptyLabel: string;
  readonly openEventHint: string;
  readonly onOpenEvent: (event: ChargeEvent) => void;
  readonly testID?: string;
}

const TIME_COLUMN_WIDTH = 48;

const styles = StyleSheet.create({
  frame: { width: '100%', maxWidth: CONTENT_MAX_WIDTH, alignSelf: 'center', gap: GAP_LG },
  day: { fontSize: TITLE_SIZE, fontWeight: '700', marginBottom: GAP_SM },
  row: { flexDirection: 'row', alignItems: 'center', gap: GAP_MD, minHeight: MIN_HIT_PX, paddingVertical: GAP_SM },
  time: { fontSize: SMALL_SIZE, minWidth: TIME_COLUMN_WIDTH, fontVariant: TABULAR },
  body: { flex: 1, minWidth: 0 },
  text: { fontSize: BODY_SIZE },
});

/** Totals strip on top, then charges grouped by day; every row opens its record. */
export function ChargeTimeline({ totals, days, currency, emptyLabel, openEventHint, onOpenEvent, testID }: ChargeTimelineProps): React.ReactElement {
  const palette = useBillingPalette();
  return (
    <View style={styles.frame} testID={testID}>
      <TotalsStrip currency={currency} totals={totals} />
      {days.length === 0 ? <Text style={[styles.text, { color: palette.textSecondary }]}>{emptyLabel}</Text> : null}
      {days.map((day) => (
        <View key={day.key} testID={`charge-day-${day.key}`}>
          <Text accessibilityRole="header" style={[styles.day, { color: palette.text }]}>{day.label}</Text>
          {day.events.map((event) => (
            <Pressable
              key={event.id}
              accessibilityHint={openEventHint}
              accessibilityLabel={event.title}
              accessibilityRole="button"
              style={({ pressed }) => [styles.row, pressed ? { backgroundColor: palette.pressed } : null]}
              testID={`charge-event-${event.id}`}
              onPress={() => onOpenEvent(event)}
            >
              <Text style={[styles.time, { color: palette.textSecondary }]}>{event.time}</Text>
              <View style={styles.body}>
                <Text numberOfLines={1} style={[styles.text, { color: palette.text }]}>{event.title}</Text>
                {event.detail !== undefined ? (
                  <Text numberOfLines={1} style={[styles.text, { color: palette.textSecondary }]}>{event.detail}</Text>
                ) : null}
              </View>
              {event.trailing}
              <MoneyCell amount={event.amount} currency={currency} />
            </Pressable>
          ))}
        </View>
      ))}
    </View>
  );
}
