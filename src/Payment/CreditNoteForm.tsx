import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@dloizides/ui-buttons';
import { FormField } from '@dloizides/ui-forms';

import { useBusyAction } from '../Hold/useBusyAction';
import { GAP_SM } from '../theme/billingMetrics';
import type { CreditNoteFormLabels, CreditNoteFormTestIDs } from './paymentTypes';

export interface CreditNoteFormProps {
  readonly labels: CreditNoteFormLabels;
  readonly testIDs?: CreditNoteFormTestIDs;
  readonly onIssue: (reason: string) => Promise<unknown>;
}

const DEFAULT_IDS: CreditNoteFormTestIDs = { form: 'credit-note-form', reason: 'credit-note-reason', issue: 'credit-note-issue' };

const styles = StyleSheet.create({ form: { gap: GAP_SM, width: '100%' } });

/** Issue a credit note with a reason; the issue button stays off until a reason is typed. */
export function CreditNoteForm({ labels, testIDs = DEFAULT_IDS, onIssue }: CreditNoteFormProps): React.ReactElement {
  const [reason, setReason] = useState('');
  const { busy, run } = useBusyAction();
  const ready = reason.trim() !== '';
  const issue = async (): Promise<void> => (ready ? run(async () => onIssue(reason)) : undefined);
  return (
    <View style={styles.form} testID={testIDs.form}>
      <FormField accessibilityHint={labels.reasonHint} label={labels.reason} testID={testIDs.reason} value={reason} onChangeText={setReason} onSubmitEditing={() => void issue()} />
      <Button accessibilityHint={labels.issueHint} accessibilityLabel={labels.issue} disabled={!ready} label={labels.issue} loading={busy} testID={testIDs.issue} variant="danger" onPress={issue} />
    </View>
  );
}
