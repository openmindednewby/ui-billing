import React from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { INLINE_FIELD_ROW_MIN_WIDTH } from '@dloizides/ui-forms';

import { MoneyCell } from '../MoneyCell/MoneyCell';
import { amountRowStyles } from '../theme/amountRowStyles';
import { useBillingPalette } from '../theme/useBillingPalette';
import { BODY_SIZE, GAP_LG, GAP_MD, HAIRLINE, RADIUS } from '../theme/billingMetrics';

export interface BillPreviewLine {
  readonly key: string;
  readonly label: string;
  readonly amount: string;
}

export interface BillPreviewProps {
  readonly title: string;
  readonly currency: string;
  readonly lines: readonly BillPreviewLine[];
  readonly before: Omit<BillPreviewLine, 'key'>;
  readonly added: Omit<BillPreviewLine, 'key'>;
  readonly total: Omit<BillPreviewLine, 'key'>;
  readonly note?: string;
  readonly testID?: string;
}

const ROW_PX = 22;
const ROW_GAP = 4;
const MARK_PAD_H = 6;
const MARK_PAD_V = 2;

const styles = StyleSheet.create({
  box: { borderWidth: HAIRLINE, borderRadius: RADIUS, paddingVertical: GAP_MD, paddingHorizontal: GAP_MD, gap: ROW_GAP },
  wideBox: { paddingVertical: GAP_LG },
  row: { minHeight: ROW_PX },
  plain: { fontSize: BODY_SIZE },
  strong: { fontWeight: '700' },
  marked: { borderRadius: ROW_GAP, paddingHorizontal: MARK_PAD_H, paddingVertical: MARK_PAD_V, marginHorizontal: -MARK_PAD_H },
  total: { borderTopWidth: HAIRLINE, paddingTop: ROW_GAP },
});

interface PreviewRowProps {
  readonly line: Omit<BillPreviewLine, 'key'>;
  readonly currency: string;
  readonly strong?: boolean;
  readonly testID?: string;
}

function PreviewRow({ line, currency, strong = false, testID }: PreviewRowProps): React.ReactElement {
  const palette = useBillingPalette();
  return (
    <View style={[amountRowStyles.row, styles.row]} testID={testID}>
      <Text style={[amountRowStyles.label, styles.plain, strong ? styles.strong : null, { color: palette.text }]}>{line.label}</Text>
      <View style={amountRowStyles.amount}>
        <MoneyCell amount={line.amount} currency={currency} strong={strong} />
      </View>
    </View>
  );
}

/** A bill with one new line marked and the new total; a phone shows the sum so far in place of every line. */
export function BillPreview({ title, currency, lines, before, added, total, note, testID = 'bill-preview' }: BillPreviewProps): React.ReactElement {
  const palette = useBillingPalette();
  const wide = useWindowDimensions().width >= INLINE_FIELD_ROW_MIN_WIDTH;
  return (
    <View aria-live="polite" style={[styles.box, wide ? styles.wideBox : null, { borderColor: palette.border, backgroundColor: palette.page }]} testID={testID}>
      {wide ? <Text style={[styles.plain, styles.strong, { color: palette.textSecondary }]}>{title}</Text> : null}
      {wide ? lines.map(({ key, ...line }) => <PreviewRow key={key} currency={currency} line={line} testID={`${testID}-line-${key}`} />) : <PreviewRow currency={currency} line={before} testID={`${testID}-before`} />}
      <View style={[styles.marked, { backgroundColor: palette.marked }]}>
        <PreviewRow strong currency={currency} line={added} testID={`${testID}-added`} />
      </View>
      <View style={[styles.total, { borderTopColor: palette.border }]}>
        <PreviewRow strong currency={currency} line={total} testID={`${testID}-total`} />
      </View>
      {note === undefined ? null : <Text style={[styles.plain, { color: palette.textSecondary }]}>{note}</Text>}
    </View>
  );
}
