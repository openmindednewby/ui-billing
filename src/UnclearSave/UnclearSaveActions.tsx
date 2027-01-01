import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@dloizides/ui-buttons';

import { focusByTestID } from '../focus/focusByTestID';
import { GAP_MD } from '../theme/billingMetrics';

export interface UnclearSaveLabels {
  readonly check: string;
  readonly checkHint: string;
  readonly list: string;
  readonly listHint: string;
}

export interface UnclearSave {
  readonly labels: UnclearSaveLabels;
  readonly note?: React.ReactNode;
  readonly onShowList: () => void;
}

export interface UnclearSaveActionsProps extends UnclearSave {
  readonly checking: boolean;
  readonly testID: string;
  readonly onCheck: () => void;
}

const styles = StyleSheet.create({ actions: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP_MD } });

/** The only two ways on after a save without an answer: send the same again, or look at the list. */
export function UnclearSaveActions({ labels, note, checking, testID, onCheck, onShowList }: UnclearSaveActionsProps): React.ReactElement {
  const checkID = `${testID}-check`;
  useEffect(() => {
    if (!checking) focusByTestID(checkID);
  }, [checkID, checking]);
  return (
    <>
      {note}
      <View style={styles.actions}>
        <Button accessibilityHint={labels.checkHint} accessibilityLabel={labels.check} label={labels.check} loading={checking} testID={checkID} onPress={onCheck} />
        <Button accessibilityHint={labels.listHint} accessibilityLabel={labels.list} disabled={checking} label={labels.list} testID={`${testID}-list`} variant="secondary" onPress={onShowList} />
      </View>
    </>
  );
}
