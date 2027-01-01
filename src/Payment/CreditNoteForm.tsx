import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@dloizides/ui-buttons';
import { Field, FormField, SegmentedChoice } from '@dloizides/ui-forms';

import { useBusyAction } from '../Hold/useBusyAction';
import { UnclearSaveActions, type UnclearSave } from '../UnclearSave/UnclearSaveActions';
import { useBillingPalette } from '../theme/useBillingPalette';
import { BODY_SIZE, GAP_MD, GAP_SM } from '../theme/billingMetrics';
import { areCreditAmountsReady, offeredAmounts, type CreditAmounts, type CreditLine } from './creditLineDraft';
import { CreditLinePicker } from './CreditLinePicker';
import { CreditScope } from './CreditScope';
import type { CreditLineLabels, CreditNoteFormLabels, CreditNoteFormTestIDs } from './paymentTypes';

export interface CreditNoteLinesInput {
  readonly lines: readonly CreditLine[];
  readonly labels: CreditLineLabels;
  readonly initialAmounts?: CreditAmounts;
  readonly summary: (amounts: CreditAmounts | undefined) => string;
}

export interface CreditNoteFormProps {
  readonly labels: CreditNoteFormLabels;
  readonly testIDs?: CreditNoteFormTestIDs;
  readonly byLine?: CreditNoteLinesInput;
  readonly unclear?: UnclearSave;
  readonly onIssue: (reason: string, amounts?: CreditAmounts) => Promise<unknown>;
}

const DEFAULT_IDS: CreditNoteFormTestIDs = { form: 'credit-note-form', reason: 'credit-note-reason', issue: 'credit-note-issue' };

const styles = StyleSheet.create({
  form: { gap: GAP_SM, width: '100%' },
  byLine: { gap: GAP_MD },
  summary: { fontSize: BODY_SIZE },
});

/** A credit note with a reason, for all or for chosen lines; `unclear` locks it until the last try is known. */
export function CreditNoteForm({ labels, testIDs = DEFAULT_IDS, byLine, unclear, onIssue }: CreditNoteFormProps): React.ReactElement {
  const palette = useBillingPalette();
  const [reason, setReason] = useState('');
  const [scope, setScope] = useState(byLine?.initialAmounts === undefined ? CreditScope.All : CreditScope.Lines);
  const [chosen, setChosen] = useState<CreditAmounts>(byLine?.initialAmounts ?? {});
  const { busy, run } = useBusyAction();
  const locked = unclear !== undefined;
  const amounts = scope === CreditScope.Lines && byLine !== undefined ? offeredAmounts(chosen, byLine.lines) : undefined;
  const isChoiceReady = amounts === undefined || byLine === undefined || areCreditAmountsReady(amounts, byLine.lines);
  const ready = reason.trim() !== '' && isChoiceReady;
  const issue = async (): Promise<void> => (ready ? run(async () => (amounts === undefined ? onIssue(reason) : onIssue(reason, amounts))) : undefined);
  const submit = (): void => void issue();
  return (
    <View style={[styles.form, byLine === undefined ? null : styles.byLine]} testID={testIDs.form}>
      {byLine === undefined ? null : (
        <Field label={byLine.labels.scope} spacing="gap">
          <SegmentedChoice
            disabled={locked}
            label={byLine.labels.scope}
            optionAccessibilityHint={byLine.labels.scopeHint}
            options={[{ value: CreditScope.All, label: byLine.labels.all }, { value: CreditScope.Lines, label: byLine.labels.some }]}
            testID={`${testIDs.form}-scope`}
            value={scope}
            onChange={setScope}
          />
        </Field>
      )}
      {byLine === undefined || amounts === undefined ? null : <CreditLinePicker amounts={amounts} labels={byLine.labels} lines={byLine.lines} locked={locked} testID={`${testIDs.form}-line`} onChange={setChosen} onSubmit={submit} />}
      <FormField accessibilityHint={labels.reasonHint} editable={!locked} label={labels.reason} testID={testIDs.reason} value={reason} onChangeText={setReason} onSubmitEditing={submit} />
      {byLine === undefined || !isChoiceReady ? null : <Text style={[styles.summary, { color: palette.textSecondary }]} testID={`${testIDs.form}-summary`}>{byLine.summary(amounts)}</Text>}
      {unclear === undefined ? <Button accessibilityHint={labels.issueHint} accessibilityLabel={labels.issue} disabled={!ready} label={labels.issue} loading={busy} testID={testIDs.issue} variant="danger" onPress={issue} /> : <UnclearSaveActions {...unclear} checking={busy} testID={testIDs.form} onCheck={submit} />}
    </View>
  );
}
