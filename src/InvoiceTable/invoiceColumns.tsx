import { CellText, type DataTableColumn } from '@dloizides/ui-tables';

import { MoneyCell } from '../MoneyCell/MoneyCell';
import { InvoiceStatusBadge } from '../status/InvoiceStatusBadge';
import type { InvoiceRow, InvoiceTableLabels } from './invoiceTypes';

type MoneyKey = 'net' | 'vat' | 'total' | 'open';

const MONEY_KEYS: readonly MoneyKey[] = ['net', 'vat', 'total', 'open'];

function moneyColumn(key: MoneyKey, header: string): DataTableColumn<InvoiceRow> {
  return {
    key,
    header,
    numeric: true,
    render: (row) => <MoneyCell amount={row[key]} currency={row.currency} testID={`invoice-${row.id}-${key}`} />,
  };
}

/** Invoice columns: number, period, net, VAT, total, open, status; an optional leading column comes first. */
export function buildInvoiceColumns(
  labels: InvoiceTableLabels,
  leadingColumn?: DataTableColumn<InvoiceRow>,
): ReadonlyArray<DataTableColumn<InvoiceRow>> {
  const columns: Array<DataTableColumn<InvoiceRow>> = [
    { key: 'number', header: labels.number, render: (row) => <CellText>{row.number}</CellText> },
    { key: 'period', header: labels.period, render: (row) => <CellText>{row.period}</CellText> },
    ...MONEY_KEYS.map((key) => moneyColumn(key, labels[key])),
    {
      key: 'status',
      header: labels.status,
      render: (row) => <InvoiceStatusBadge labels={labels.statusLabels} status={row.status} testID={`invoice-${row.id}-status`} />,
    },
  ];
  return leadingColumn === undefined ? columns : [leadingColumn, ...columns];
}
