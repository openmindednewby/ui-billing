import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BadgeTone, StatusBadge } from '@dloizides/ui-layout';

import { useBillingPalette } from '../theme/useBillingPalette';
import { HAIRLINE, SMALL_SIZE } from '../theme/billingMetrics';
import { ChargeState, type ChargeStateLabels } from './ChargeState';

export interface ChargeStateBadgeProps {
  readonly state: ChargeState;
  readonly labels: ChargeStateLabels;
  readonly testID?: string;
}

const PILL_RADIUS = 999;
const TONES: Readonly<Record<Exclude<ChargeState, ChargeState.Planned>, BadgeTone>> = {
  [ChargeState.Active]: BadgeTone.Success,
  [ChargeState.Ended]: BadgeTone.Neutral,
  [ChargeState.Invoiced]: BadgeTone.Info,
};

const styles = StyleSheet.create({
  outline: { alignSelf: 'flex-start', borderWidth: HAIRLINE, borderRadius: PILL_RADIUS },
  glyph: { fontSize: SMALL_SIZE, fontWeight: '600' },
});

/** Where a charge stands; a planned one is only outlined, because nothing is billed for it yet. */
export function ChargeStateBadge({ state, labels, testID }: ChargeStateBadgeProps): React.ReactElement {
  const palette = useBillingPalette();
  if (state !== ChargeState.Planned) return <StatusBadge label={labels[state]} testID={testID} tone={TONES[state]} toneGlyph />;
  return (
    <View style={[styles.outline, { borderColor: palette.text }]}>
      <StatusBadge backgroundColor={palette.page} color={palette.text} icon={<Text style={[styles.glyph, { color: palette.text }]}>→</Text>} label={labels[state]} testID={testID} />
    </View>
  );
}
