import React from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { LAYOUT_COLLAPSE_BREAKPOINT } from '@dloizides/ui-layout';

import { InvoiceStatusBadge } from '../status/InvoiceStatusBadge';
import { useBillingPalette } from '../theme/useBillingPalette';
import { BODY_SIZE, CONTENT_MAX_WIDTH, GAP_LG, GAP_SM, HAIRLINE, RADIUS, TITLE_SIZE } from '../theme/billingMetrics';
import { AmountRow } from './AmountRow';
import { InvoiceHistory } from './InvoiceHistory';
import { invoiceCardLayout } from './invoiceCardLayout';
import type { InvoiceDetailLabels, InvoiceHistoryEvent, InvoiceLine, InvoiceSummary } from './invoiceDetailTypes';

export interface InvoiceDetailProps {
  readonly invoice: InvoiceSummary;
  readonly history: readonly InvoiceHistoryEvent[];
  readonly labels: InvoiceDetailLabels;
  readonly onOpenLine?: (line: InvoiceLine) => void;
  readonly actions?: React.ReactNode;
  readonly testID?: string;
}

const styles = StyleSheet.create({
  frame: { width: '100%', maxWidth: CONTENT_MAX_WIDTH, alignSelf: 'center', gap: GAP_LG },
  wide: { flexDirection: 'row', alignItems: 'flex-start' },
  card: { borderWidth: HAIRLINE, borderRadius: RADIUS, padding: GAP_LG, gap: GAP_SM },
  head: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: GAP_SM },
  number: { fontSize: TITLE_SIZE, fontWeight: '700' },
  sub: { fontSize: BODY_SIZE },
  section: { fontSize: BODY_SIZE, fontWeight: '700', marginTop: GAP_SM },
  totals: { borderTopWidth: HAIRLINE, marginTop: GAP_SM, paddingTop: GAP_SM },
});

/** One invoice beside its history (sent, paid, credited); side by side from the collapse breakpoint up. */
export function InvoiceDetail({ invoice, history, labels, onOpenLine, actions, testID }: InvoiceDetailProps): React.ReactElement {
  const palette = useBillingPalette();
  const { width } = useWindowDimensions();
  const wide = width >= LAYOUT_COLLAPSE_BREAKPOINT;
  const card = [styles.card, invoiceCardLayout(wide), { borderColor: palette.border, backgroundColor: palette.surface }];
  const { currency, totals } = invoice;
  return (
    <View style={[styles.frame, wide ? styles.wide : null]} testID={testID}>
      <View style={card}>
        <View style={styles.head}>
          <Text accessibilityRole="header" style={[styles.number, { color: palette.text }]}>{invoice.number}</Text>
          <InvoiceStatusBadge labels={labels.statusLabels} status={invoice.status} />
        </View>
        <Text style={[styles.sub, { color: palette.textSecondary }]}>{invoice.subtitle}</Text>
        {actions}
        <Text style={[styles.section, { color: palette.text }]}>{labels.lines}</Text>
        {invoice.lines.map((line) => (
          <Pressable
            key={line.key}
            accessibilityHint={labels.openLineHint}
            accessibilityLabel={line.description}
            accessibilityRole="button"
            disabled={onOpenLine === undefined}
            testID={`invoice-line-${line.key}`}
            onPress={() => onOpenLine?.(line)}
          >
            <AmountRow amount={line.amount} currency={currency} detail={line.quantityText} label={line.description} />
          </Pressable>
        ))}
        <View style={[styles.totals, { borderTopColor: palette.border }]}>
          <AmountRow amount={totals.net} currency={currency} label={labels.net} />
          <AmountRow amount={totals.vat} currency={currency} label={labels.vat} />
          <AmountRow amount={totals.total} currency={currency} label={labels.total} />
          <AmountRow emphasis amount={totals.open} currency={currency} label={labels.open} testID="invoice-open" />
        </View>
      </View>
      <View style={card}>
        <InvoiceHistory currency={currency} emptyLabel={labels.noHistory} events={history} title={labels.history} />
      </View>
    </View>
  );
}
