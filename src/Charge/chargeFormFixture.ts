import type { ChargeFieldsProps } from './ChargeFields';
import { ChargeKind } from './ChargeKind';
import type { ChargeFormLabels } from './chargeTypes';

export const FORM_LABELS: ChargeFormLabels = { title: 'Add', save: 'Save', saveHint: 'Saves it', cancel: 'Cancel', cancelHint: 'Closes it' };

export const FIELDS: Omit<ChargeFieldsProps, 'onChange' | 'onSubmit'> = {
  values: { name: 'Setup work', amount: '300.00', kind: ChargeKind.Once, firstMonth: '2027-01', lastMonth: '' },
  errors: {},
  labels: {
    name: 'Name', nameHint: 'The name', nameCount: '10 of 60', amount: 'Amount', amountHint: 'The price', firstMonth: 'Month', firstMonthHint: 'The first bill',
    kind: { label: 'How often', hint: 'Once or monthly', once: 'Once', monthly: 'Every month', lastMonth: 'Last month', lastMonthHint: 'The last bill', noEnd: 'No end' },
  },
  testIDs: { name: 'f-name', amount: 'f-amount', kind: 'f-kind', firstMonth: 'f-first', lastMonth: 'f-last' },
};
