import React, { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Field, FormField, FormStack, MoneyField, MonthField, SegmentedChoice } from '@dloizides/ui-forms';

import { useBillingPalette } from '../theme/useBillingPalette';
import { GAP_MD, GAP_SM, SMALL_SIZE } from '../theme/billingMetrics';
import { ChargeKind } from './ChargeKind';
import type { ChargeErrors, ChargeFieldLabels, ChargeFieldTestIDs, ChargeValues } from './chargeTypes';

export interface ChargeFieldsProps {
  readonly values: ChargeValues;
  readonly errors: ChargeErrors;
  readonly labels: ChargeFieldLabels;
  readonly testIDs: ChargeFieldTestIDs;
  readonly latestMonth?: string;
  readonly locked?: boolean;
  readonly nameNote?: React.ReactNode;
  readonly firstMonthFix?: React.ReactNode;
  readonly onChange: (values: Partial<ChargeValues>) => void;
  readonly onSubmit?: () => void;
}

const AMOUNT_PLACEHOLDER = '0.00';

const styles = StyleSheet.create({
  fixed: { gap: GAP_SM, alignItems: 'flex-start' },
  full: { width: '100%' },
  count: { position: 'absolute', top: 0, right: 0, fontSize: SMALL_SIZE },
});

/** The fields of a charge: name with its length, amount, how often and its months; without kind labels only name, amount and month. */
export function ChargeFields({ values, errors, labels, testIDs, latestMonth, locked = false, nameNote, firstMonthFix, onChange, onSubmit }: ChargeFieldsProps): React.ReactElement {
  const palette = useBillingPalette();
  const setName = useCallback((name: string) => onChange({ name }), [onChange]);
  const setAmount = useCallback((amount: string) => onChange({ amount }), [onChange]);
  const setKind = useCallback((kind: ChargeKind) => onChange({ kind }), [onChange]);
  const setFirst = useCallback((firstMonth: string) => onChange({ firstMonth }), [onChange]);
  const setLast = useCallback((lastMonth: string) => onChange({ lastMonth }), [onChange]);
  const { kind } = labels;
  return (
    <FormStack gap={GAP_MD}>
      <View>
        <FormField accessibilityHint={labels.nameHint} autoComplete="off" editable={!locked} error={errors.name} label={labels.name} testID={testIDs.name} value={values.name} onChangeText={setName} onSubmitEditing={onSubmit} />
        <Text style={[styles.count, { color: palette.textSecondary }]}>{labels.nameCount}</Text>
      </View>
      {nameNote}
      <Field error={errors.amount} label={labels.amount}>
        {({ hasError }) => (
          <MoneyField accessibilityHint={labels.amountHint} accessibilityLabel={labels.amount} editable={!locked} hasError={hasError} placeholder={AMOUNT_PLACEHOLDER} testID={testIDs.amount} value={values.amount} onChange={setAmount} onSubmitEditing={onSubmit} />
        )}
      </Field>
      {kind === undefined ? null : (
        <Field label={kind.label}>
          <SegmentedChoice
            disabled={locked}
            label={kind.label}
            optionAccessibilityHint={kind.hint}
            options={[{ value: ChargeKind.Once, label: kind.once }, { value: ChargeKind.Monthly, label: kind.monthly }]}
            testID={testIDs.kind}
            value={values.kind}
            onChange={setKind}
          />
        </Field>
      )}
      <View style={styles.fixed}>
        <View style={styles.full}>
          <MonthField accessibilityHint={labels.firstMonthHint} disabled={locked} error={errors.firstMonth} label={labels.firstMonth} max={latestMonth} testID={testIDs.firstMonth} value={values.firstMonth} onChange={setFirst} />
        </View>
        {locked ? null : firstMonthFix}
      </View>
      {kind !== undefined && values.kind === ChargeKind.Monthly ? (
        <MonthField accessibilityHint={kind.lastMonthHint} disabled={locked} emptyChoice={kind.noEnd} error={errors.lastMonth} label={kind.lastMonth} testID={testIDs.lastMonth} value={values.lastMonth} onChange={setLast} />
      ) : null}
    </FormStack>
  );
}
