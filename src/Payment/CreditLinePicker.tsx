import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';

import { CheckOption, Field, MoneyField } from '@dloizides/ui-forms';

import { useBillingPalette } from '../theme/useBillingPalette';
import { GAP_SM, HAIRLINE } from '../theme/billingMetrics';
import { type CreditAmounts, type CreditLine, isCreditAmount, toggledAmounts } from './creditLineDraft';
import type { CreditLineLabels } from './paymentTypes';

export interface CreditLinePickerProps {
  readonly lines: readonly CreditLine[];
  readonly amounts: CreditAmounts;
  readonly labels: CreditLineLabels;
  readonly testID?: string;
  readonly onChange: (amounts: CreditAmounts) => void;
  readonly onSubmit?: () => void;
}

const ROW_PAD = 6;

const styles = StyleSheet.create({ row: { borderTopWidth: HAIRLINE, paddingVertical: ROW_PAD, gap: GAP_SM } });

type CreditLineRowProps = Omit<CreditLinePickerProps, 'lines' | 'testID'> & { readonly line: CreditLine; readonly testID: string };

function CreditLineRow({ line, amounts, labels, testID, onChange, onSubmit }: CreditLineRowProps): React.ReactElement {
  const palette = useBillingPalette();
  const amount = amounts[line.key];
  const toggle = useCallback((chosen: boolean) => onChange(toggledAmounts(amounts, line, chosen)), [amounts, line, onChange]);
  const setAmount = useCallback((next: string) => onChange({ ...amounts, [line.key]: next }), [amounts, line.key, onChange]);
  return (
    <View style={[styles.row, { borderTopColor: palette.border }]}>
      <CheckOption accessibilityHint={labels.lineHint} checked={amount !== undefined} hint={line.detail} label={line.label} testID={testID} onToggle={toggle} />
      {amount === undefined ? null : (
        <Field error={isCreditAmount(amount, line) ? undefined : line.tooMuch} label={labels.amount} spacing="gap">
          {({ hasError }) => (
            <MoneyField accessibilityHint={labels.amountHint} accessibilityLabel={`${labels.amount}, ${line.label}`} hasError={hasError} testID={`${testID}-amount`} value={amount} onChange={setAmount} onSubmitEditing={onSubmit} />
          )}
        </Field>
      )}
    </View>
  );
}

/** The lines of an invoice to choose from, each chosen one with how much of it is given back. */
export function CreditLinePicker({ lines, testID = 'credit-lines', ...rest }: CreditLinePickerProps): React.ReactElement {
  return <View testID={testID}>{lines.map((line) => <CreditLineRow key={line.key} {...rest} line={line} testID={`${testID}-${line.key}`} />)}</View>;
}
