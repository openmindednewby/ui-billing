import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@dloizides/ui-buttons';

import { GAP_SM } from '../theme/billingMetrics';
import { type ExportOption, useExportMenu } from './useExportMenu';

export interface ExportMenuProps {
  readonly label: string;
  readonly hint: string;
  readonly options: readonly ExportOption[];
  readonly testID?: string;
}

const styles = StyleSheet.create({
  list: { gap: GAP_SM, marginTop: GAP_SM },
});

/** One button that opens two to four export formats; each format shows its own loading state. */
export function ExportMenu({ label, hint, options, testID = 'export-menu' }: ExportMenuProps): React.ReactElement {
  const { open, toggle, choose } = useExportMenu();
  return (
    <View testID={testID}>
      <Button accessibilityHint={hint} accessibilityLabel={label} label={label} testID={`${testID}-toggle`} variant="outline" onPress={toggle} />
      {open ? (
        <View accessibilityRole="menu" style={styles.list}>
          {options.map((option) => (
            <Button
              key={option.key}
              autoLoading
              accessibilityHint={option.hint}
              accessibilityLabel={option.label}
              label={option.label}
              testID={`${testID}-${option.key}`}
              variant="ghost"
              onPress={() => choose(option)}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}
