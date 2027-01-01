import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@dloizides/ui-buttons';
import { DateField } from '@dloizides/ui-forms';

import { useBillingPalette } from '../theme/useBillingPalette';
import { CONTENT_MAX_WIDTH, GAP_LG, HAIRLINE, RADIUS, TITLE_SIZE } from '../theme/billingMetrics';
import type { PriceDraft, PriceLine } from './priceDraft';
import type { PriceEditorLabels } from './priceEditorTypes';
import { PriceRow } from './PriceRow';
import { usePriceDraft } from './usePriceDraft';

export interface PriceEditorProps {
  readonly lines: readonly PriceLine[];
  readonly currency: string;
  readonly labels: PriceEditorLabels;
  readonly initialDay: string;
  readonly onSubmit: (draft: PriceDraft) => Promise<unknown>;
  readonly renderPreview?: (draft: PriceDraft) => React.ReactNode;
  readonly testID?: string;
}

const styles = StyleSheet.create({
  card: { width: '100%', maxWidth: CONTENT_MAX_WIDTH, alignSelf: 'center', borderWidth: HAIRLINE, borderRadius: RADIUS, padding: GAP_LG, gap: GAP_LG },
  title: { fontSize: TITLE_SIZE, fontWeight: '700' },
});

/** Before and after receipt: current and new price per line, the effective day, then a preview slot. */
export function PriceEditor({ lines, currency, labels, initialDay, onSubmit, renderPreview, testID }: PriceEditorProps): React.ReactElement {
  const palette = useBillingPalette();
  const [isDayRefused, setIsDayRefused] = useState(false);
  const { draft, ready: isComplete, setPrice, setEffectiveDay } = usePriceDraft(lines, initialDay);
  const ready = isComplete && !isDayRefused;
  const submit = useCallback(async () => (ready ? onSubmit(draft) : undefined), [ready, onSubmit, draft]);
  const submitFromKey = useCallback(() => void submit(), [submit]);
  return (
    <View style={[styles.card, { borderColor: palette.border, backgroundColor: palette.surface }]} testID={testID}>
      <Text accessibilityRole="header" style={[styles.title, { color: palette.text }]}>{labels.title}</Text>
      {lines.map((line) => (
        <PriceRow
          key={line.key}
          currency={currency}
          labels={labels}
          line={line}
          value={draft.prices[line.key] ?? ''}
          onChange={setPrice}
          onSubmit={submitFromKey}
        />
      ))}
      <DateField
        accessibilityHint={labels.effectiveDayHint}
        label={labels.effectiveDay}
        testID="price-effective-day"
        value={draft.effectiveDay}
        onChange={setEffectiveDay}
        onIncompleteChange={setIsDayRefused}
        onSubmit={submitFromKey}
      />
      {renderPreview?.(draft)}
      <Button autoLoading accessibilityHint={labels.submitHint} accessibilityLabel={labels.submit} disabled={!ready} label={labels.submit} testID="price-submit" onPress={submit} />
    </View>
  );
}
