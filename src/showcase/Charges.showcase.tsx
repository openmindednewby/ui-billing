import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BillPreview } from '../Charge/BillPreview';
import { ChargeForm } from '../Charge/ChargeForm';
import { ChargeKind } from '../Charge/ChargeKind';
import { ChargeList } from '../Charge/ChargeList';
import { ChargeState } from '../Charge/ChargeState';
import type { ChargeListRow, ChargeValues } from '../Charge/chargeTypes';
import { CreditNoteForm } from '../Payment/CreditNoteForm';
import { GAP_LG } from '../theme/billingMetrics';

const KEY = 'showcase.charges';
const LONGEST_NAME = 'Custom monthly report for the finance team, sent as one file';
const noop = (): void => undefined;
const details = <Text>{`${KEY}.addedBy`}</Text>;
const styles = StyleSheet.create({ stack: { gap: GAP_LG, width: '100%' } });

const ROWS: ChargeListRow[] = [
  { key: 'visit', name: `${KEY}.visit`, when: `${KEY}.once`, state: ChargeState.Active, amount: '300.00', details },
  { key: 'report', name: LONGEST_NAME, when: `${KEY}.monthly`, state: ChargeState.Active, amount: '120.00', details },
  { key: 'training', name: `${KEY}.training`, when: `${KEY}.later`, state: ChargeState.Planned, amount: '400.00', details },
  { key: 'import', name: `${KEY}.import`, when: `${KEY}.past`, state: ChargeState.Invoiced, amount: '250.00' },
  { key: 'support', name: `${KEY}.support`, when: `${KEY}.past`, state: ChargeState.Ended, amount: '90.00' },
];

const LIST_LABELS = {
  title: `${KEY}.title`, finished: `${KEY}.finished`, rowHint: `${KEY}.rowHint`,
  states: { planned: `${KEY}.planned`, active: `${KEY}.active`, ended: `${KEY}.ended`, invoiced: `${KEY}.invoiced` },
};
const FIELD_LABELS = {
  name: `${KEY}.name`, nameHint: `${KEY}.nameHint`, nameCount: `${KEY}.nameCount`, amount: `${KEY}.amount`, amountHint: `${KEY}.amountHint`, firstMonth: `${KEY}.month`, firstMonthHint: `${KEY}.monthHint`,
  kind: { label: `${KEY}.kind`, hint: `${KEY}.kindHint`, once: `${KEY}.once`, monthly: `${KEY}.monthly`, lastMonth: `${KEY}.lastMonth`, lastMonthHint: `${KEY}.lastMonthHint`, noEnd: `${KEY}.noEnd` },
};
const FIELD_IDS = { name: 'showcase-charge-name', amount: 'showcase-charge-amount', kind: 'showcase-charge-kind', firstMonth: 'showcase-charge-first', lastMonth: 'showcase-charge-last' };
const FORM_LABELS = { title: `${KEY}.add`, save: `${KEY}.save`, saveHint: `${KEY}.saveHint`, cancel: `${KEY}.cancel`, cancelHint: `${KEY}.cancelHint` };
const START: ChargeValues = { name: `${KEY}.visit`, amount: '300.00', kind: ChargeKind.Monthly, firstMonth: '2027-01', lastMonth: '' };

/** Showcase story: a list with every state and a name of 60 characters, then the form with its bill and one wrong field. */
export const ChargesShowcase = (): React.ReactElement => {
  const [values, setValues] = useState(START);
  const preview = (
    <BillPreview
      added={{ label: `${KEY}.new`, amount: '300.00' }}
      before={{ label: `${KEY}.now`, amount: '2570.00' }}
      currency="EUR"
      lines={[{ key: 'fee', label: `${KEY}.fee`, amount: '2450.00' }, { key: 'report', label: LONGEST_NAME, amount: '120.00' }]}
      title={`${KEY}.bill`}
      total={{ label: `${KEY}.total`, amount: '2870.00' }}
    />
  );
  return (
    <View style={styles.stack} testID="showcase-charges">
      <ChargeForm
        fields={{ values, errors: { lastMonth: `${KEY}.lastError` }, labels: FIELD_LABELS, testIDs: FIELD_IDS, onChange: (next) => setValues((before) => ({ ...before, ...next })) }}
        labels={FORM_LABELS}
        preview={preview}
        saving={false}
        onCancel={noop}
        onSave={noop}
      />
      <ChargeList currency="EUR" labels={LIST_LABELS} rows={ROWS} testID="showcase-charge-list" />
    </View>
  );
};

/** Showcase story: a credit note for chosen lines, each with its amount. */
export const CreditByLineShowcase = (): React.ReactElement => (
  <CreditNoteForm
    byLine={{
      labels: { scope: `${KEY}.scope`, scopeHint: `${KEY}.scopeHint`, all: `${KEY}.all`, some: `${KEY}.some`, lineHint: `${KEY}.lineHint`, amount: `${KEY}.credit`, amountHint: `${KEY}.creditHint`, amountMissing: `${KEY}.amountMissing` },
      initialAmounts: { report: '120.00' },
      lines: [
        { key: 'fee', label: `${KEY}.fee`, detail: `${KEY}.billed`, most: '2000.00', tooMuch: `${KEY}.tooMuch` },
        { key: 'report', label: LONGEST_NAME, detail: `${KEY}.billed`, most: '120.00', tooMuch: `${KEY}.tooMuch` },
      ],
      summary: () => `${KEY}.summary`,
    }}
    labels={{ reason: `${KEY}.reason`, reasonHint: `${KEY}.reasonHint`, issue: `${KEY}.issue`, issueHint: `${KEY}.issueHint` }}
    onIssue={async () => Promise.resolve()}
  />
);
