import React, { useCallback, useEffect } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { Button } from '@dloizides/ui-buttons';
import { INLINE_FIELD_ROW_MIN_WIDTH } from '@dloizides/ui-forms';

import { focusByTestID } from '../focus/focusByTestID';
import { UnclearSaveActions, type UnclearSave } from '../UnclearSave/UnclearSaveActions';
import { useBillingPalette } from '../theme/useBillingPalette';
import { CONTENT_MAX_WIDTH, GAP_LG, GAP_MD, HAIRLINE, RADIUS, TITLE_SIZE } from '../theme/billingMetrics';
import { ChargeFields, type ChargeFieldsProps } from './ChargeFields';
import type { ChargeFormLabels } from './chargeTypes';
import { useFocusFirstError } from './useFocusFirstError';

export interface ChargeFormProps {
  readonly fields: Omit<ChargeFieldsProps, 'locked' | 'onSubmit'>;
  readonly labels: ChargeFormLabels;
  readonly saving: boolean;
  readonly preview?: React.ReactNode;
  readonly failure?: React.ReactNode;
  readonly unclear?: UnclearSave;
  readonly saveTestID?: string;
  readonly testID?: string;
  readonly onSave: () => void;
  readonly onCancel: () => void;
}

const COLUMN_GAP = 24;

const BUTTON_MIN_WIDTH = 108;

const styles = StyleSheet.create({
  card: { width: '100%', maxWidth: CONTENT_MAX_WIDTH, alignSelf: 'center', borderWidth: HAIRLINE, borderRadius: RADIUS, padding: GAP_LG, gap: GAP_MD },
  title: { fontSize: TITLE_SIZE, fontWeight: '700' },
  body: { gap: GAP_MD },
  wideBody: { flexDirection: 'row', alignItems: 'flex-start', gap: COLUMN_GAP },
  column: { flex: 1, minWidth: 0 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP_MD },
  action: { flexGrow: 1, flexShrink: 1, flexBasis: BUTTON_MIN_WIDTH },
  wideActions: { justifyContent: 'flex-end' },
});

/** The form of a new charge with its bill beside it; `unclear` locks it until the last save is known. */
export function ChargeForm({ fields, labels, saving, preview, failure, unclear, saveTestID = 'charge-save', testID = 'charge-form', onSave, onCancel }: ChargeFormProps): React.ReactElement {
  const palette = useBillingPalette();
  const wide = useWindowDimensions().width >= INLINE_FIELD_ROW_MIN_WIDTH;
  const askFocus = useFocusFirstError(fields.errors, fields.testIDs, saving, saveTestID);
  const { name } = fields.testIDs;
  useEffect(() => focusByTestID(name), [name]);
  const save = useCallback(() => {
    if (saving) return;
    askFocus();
    onSave();
  }, [askFocus, onSave, saving]);
  const column = wide ? styles.column : null;
  const buttons = (
    <View style={[styles.actions, wide ? styles.wideActions : null]}>
      <View style={column === null ? styles.action : null}>
        <Button accessibilityHint={labels.cancelHint} accessibilityLabel={labels.cancel} disabled={saving} fullWidth={!wide} label={labels.cancel} testID={`${testID}-cancel`} variant="secondary" onPress={onCancel} />
      </View>
      <View style={column === null ? styles.action : null}>
        <Button accessibilityHint={labels.saveHint} accessibilityLabel={labels.save} fullWidth={!wide} label={labels.save} loading={saving} testID={saveTestID} onPress={save} />
      </View>
    </View>
  );
  return (
    <View style={[styles.card, { borderColor: palette.border, backgroundColor: palette.surface }]} testID={testID}>
      <Text accessibilityRole="header" style={[styles.title, { color: palette.text }]}>{labels.title}</Text>
      <View style={wide ? styles.wideBody : styles.body}>
        <View style={column}><ChargeFields {...fields} locked={unclear !== undefined || saving} onSubmit={save} /></View>
        {preview === undefined ? null : <View style={column}>{preview}</View>}
      </View>
      {failure}
      {unclear === undefined ? buttons : <UnclearSaveActions {...unclear} checking={saving} testID={testID} onCheck={save} />}
    </View>
  );
}
