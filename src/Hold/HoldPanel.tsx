import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@dloizides/ui-buttons';
import { ConfirmDialog } from '@dloizides/ui-feedback';
import { FormField } from '@dloizides/ui-forms';

import { GAP_SM } from '../theme/billingMetrics';
import { HoldAction } from './HoldAction';
import type { HoldActionsAllowed, HoldPanelLabels, HoldPanelTestIDs } from './holdTypes';
import { useHoldConfirm } from './useHoldConfirm';

export interface HoldPanelProps {
  readonly facts: React.ReactNode;
  readonly active: boolean;
  readonly canManage: boolean;
  readonly allowed: HoldActionsAllowed;
  readonly reason: string;
  readonly onReasonChange: (reason: string) => void;
  readonly postponeField?: React.ReactNode;
  readonly labels: HoldPanelLabels;
  readonly testIDs?: HoldPanelTestIDs;
  readonly onConfirm: (action: HoldAction) => Promise<unknown>;
}

const DEFAULT_IDS: HoldPanelTestIDs = { reason: 'hold-reason', hold: 'hold-place', lift: 'hold-lift', postpone: 'hold-postpone' };

const styles = StyleSheet.create({
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP_SM },
  panel: { gap: GAP_SM },
});

/** Hold, lift and postpone an account, each with a reason and a confirm; read-only callers see the facts slot only. */
export function HoldPanel({ facts, active, canManage, allowed, reason, onReasonChange, postponeField, labels, testIDs = DEFAULT_IDS, onConfirm }: HoldPanelProps): React.ReactElement {
  const { pending, busy, ask, cancel, confirm } = useHoldConfirm(onConfirm);
  const shown = pending ?? HoldAction.Hold;
  const primary = active ? HoldAction.Lift : HoldAction.Postpone;
  return (
    <View style={styles.panel}>
      {facts}
      {!canManage ? null : (
        <>
          <FormField accessibilityHint={labels.reasonHint} label={labels.reason} testID={testIDs.reason} value={reason} onChangeText={onReasonChange} onSubmitEditing={() => ask(primary, allowed[primary])} />
          {active ? null : postponeField}
          <View style={styles.actions}>
            {active ? (
              <Button accessibilityHint={labels.liftHint} accessibilityLabel={labels.lift} disabled={!allowed.lift} label={labels.lift} testID={testIDs.lift} variant="primary" onPress={() => ask(HoldAction.Lift, allowed.lift)} />
            ) : (
              <>
                <Button accessibilityHint={labels.postponeHint} accessibilityLabel={labels.postpone} disabled={!allowed.postpone} label={labels.postpone} testID={testIDs.postpone} variant="primary" onPress={() => ask(HoldAction.Postpone, allowed.postpone)} />
                <Button accessibilityHint={labels.holdHint} accessibilityLabel={labels.hold} disabled={!allowed.hold} label={labels.hold} testID={testIDs.hold} variant="danger" onPress={() => ask(HoldAction.Hold, allowed.hold)} />
              </>
            )}
          </View>
        </>
      )}
      <ConfirmDialog
        cancelLabel={labels.cancel}
        confirmLabel={labels.confirmAction[shown]}
        destructive={pending === HoldAction.Hold}
        loading={busy}
        message={labels.confirmMessage}
        title={labels.confirmTitle[shown]}
        visible={pending !== undefined}
        onCancel={cancel}
        onConfirm={confirm}
      />
    </View>
  );
}
