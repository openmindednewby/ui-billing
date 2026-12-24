import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { FormField } from '@dloizides/ui-forms';

import { MoneyCell } from '../MoneyCell/MoneyCell';
import { useBillingPalette } from '../theme/useBillingPalette';
import { BODY_SIZE, GAP_MD, GAP_SM, MIN_HIT_PX } from '../theme/billingMetrics';
import type { PriceEditorLabels } from './priceEditorTypes';
import { isDecimalText, isSamePrice, PRICE_DECIMALS, type PriceLine } from './priceDraft';

export interface PriceRowProps {
  readonly line: PriceLine;
  readonly value: string;
  readonly currency: string;
  readonly labels: PriceEditorLabels;
  readonly onChange: (key: string, value: string) => void;
  readonly onSubmit: () => void;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', gap: GAP_MD, minHeight: MIN_HIT_PX },
  name: { flexBasis: 140, flexGrow: 1, gap: GAP_SM },
  text: { fontSize: BODY_SIZE },
  field: { flexBasis: 140, flexGrow: 1 },
});

/** Old price beside the new one; the change reads as text, never colour alone. */
export function PriceRow({ line, value, currency, labels, onChange, onSubmit }: PriceRowProps): React.ReactElement {
  const palette = useBillingPalette();
  const bad = value.trim() !== '' && !isDecimalText(value, PRICE_DECIMALS);
  const change = isSamePrice(line.current, value) ? labels.same : labels.changed;
  return (
    <View style={styles.row} testID={`price-row-${line.key}`}>
      <View style={styles.name}>
        <Text style={[styles.text, { color: palette.text }]}>{line.label}</Text>
        <Text style={[styles.text, { color: palette.textSecondary }]}>{labels.current}</Text>
        <MoneyCell amount={line.current} currency={currency} decimals={PRICE_DECIMALS} />
      </View>
      <View style={styles.field}>
        <FormField
          accessibilityHint={labels.priceHint}
          error={bad ? labels.invalid : undefined}
          keyboardType="decimal-pad"
          label={`${labels.next} ${line.label}`}
          placeholder={line.current}
          testID={`price-input-${line.key}`}
          value={value}
          onChangeText={(text) => onChange(line.key, text)}
          onSubmitEditing={onSubmit}
        />
        <Text style={[styles.text, { color: palette.textSecondary }]} testID={`price-change-${line.key}`}>{change}</Text>
      </View>
    </View>
  );
}
