import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@dloizides/ui-buttons';
import { DateField, Field, FormField, MoneyField } from '@dloizides/ui-forms';

import { useFocusAfterSave } from '../focus/useFocusAfterSave';
import { useBusyAction } from '../Hold/useBusyAction';
import { DEFAULT_MONEY_DECIMALS } from '../money/moneyFormat';
import { GAP_SM } from '../theme/billingMetrics';
import { UnclearSaveActions, type UnclearSave } from '../UnclearSave/UnclearSaveActions';
import { isPaymentDraftReady } from './paymentDraft';
import type { PaymentDraft } from './paymentDraft';
import type { PaymentFormLabels, PaymentFormTestIDs } from './paymentTypes';

export interface PaymentFormProps {
  readonly initial: PaymentDraft;
  readonly today: string;
  readonly decimals?: number;
  readonly labels: PaymentFormLabels;
  readonly testIDs?: PaymentFormTestIDs;
  readonly unclear?: UnclearSave;
  readonly onSave: (draft: PaymentDraft) => Promise<unknown>;
}

const DEFAULT_IDS: PaymentFormTestIDs = { form: 'payment-form', paidOn: 'payment-paid-on', amount: 'payment-amount', reference: 'payment-reference', save: 'payment-save' };

const styles = StyleSheet.create({ form: { gap: GAP_SM, width: '100%' } });

/** Record a payment: day, amount and reference; `unclear` locks it until the last try is known. */
export function PaymentForm({ initial, today, decimals = DEFAULT_MONEY_DECIMALS, labels, testIDs = DEFAULT_IDS, unclear, onSave }: PaymentFormProps): React.ReactElement {
  const [draft, setDraft] = useState<PaymentDraft>(initial);
  const { busy, run } = useBusyAction();
  const locked = unclear !== undefined || busy;
  useFocusAfterSave(busy, unclear !== undefined, testIDs.save);
  const [isDayRefused, setIsDayRefused] = useState(false);
  const ready = !isDayRefused && isPaymentDraftReady(draft, today, decimals);
  const save = async (): Promise<void> => (ready ? run(async () => onSave(draft)) : undefined);
  return (
    <View style={styles.form} testID={testIDs.form}>
      <DateField accessibilityHint={labels.paidOnHint} disabled={locked} label={labels.paidOn} testID={testIDs.paidOn} value={draft.paidOn} onChange={(paidOn) => setDraft({ ...draft, paidOn })} onIncompleteChange={setIsDayRefused} />
      <Field label={labels.amount}>
        <MoneyField accessibilityHint={labels.amountHint} accessibilityLabel={labels.amount} editable={!locked} testID={testIDs.amount} value={draft.amount} onChange={(amount) => setDraft({ ...draft, amount })} />
      </Field>
      <FormField accessibilityHint={labels.referenceHint} editable={!locked} label={labels.reference} testID={testIDs.reference} value={draft.reference} onChangeText={(reference) => setDraft({ ...draft, reference })} onSubmitEditing={() => void save()} />
      {unclear === undefined ? <Button accessibilityHint={labels.saveHint} accessibilityLabel={labels.save} disabled={!ready} label={labels.save} loading={busy} testID={testIDs.save} variant="primary" onPress={save} /> : <UnclearSaveActions {...unclear} checking={busy} testID={testIDs.form} onCheck={() => void save()} />}
    </View>
  );
}
