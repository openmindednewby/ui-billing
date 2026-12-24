import { InvoiceStatus } from '../status/InvoiceStatus';
import { buildInvoiceColumns } from './invoiceColumns';
import type { InvoiceTableLabels } from './invoiceTypes';

const labels: InvoiceTableLabels = {
  number: 'No.',
  period: 'Period',
  net: 'Net',
  vat: 'Tax',
  total: 'Total',
  open: 'Open',
  status: 'State',
  empty: 'None',
  statusLabels: {
    [InvoiceStatus.Draft]: 'a',
    [InvoiceStatus.Issued]: 'b',
    [InvoiceStatus.Sent]: 'c',
    [InvoiceStatus.SendFailed]: 'd',
    [InvoiceStatus.PartPaid]: 'e',
    [InvoiceStatus.Paid]: 'f',
    [InvoiceStatus.Overdue]: 'g',
    [InvoiceStatus.Credited]: 'h',
  },
  rowLabel: (row) => row.number,
};

describe('buildInvoiceColumns', () => {
  it('with no leading column, returns the seven invoice columns in order', () => {
    const leading = undefined;

    const columns = buildInvoiceColumns(labels, leading);

    expect(columns.map((c) => c.key)).toEqual(['number', 'period', 'net', 'vat', 'total', 'open', 'status']);
  });

  it('with a leading column, puts it first', () => {
    const leading = { key: 'owner', header: 'Owner', render: () => null };

    const columns = buildInvoiceColumns(labels, leading);

    expect(columns[0]?.key).toBe('owner');
  });

  it('with the money columns, marks them numeric', () => {
    const leading = undefined;

    const columns = buildInvoiceColumns(labels, leading);

    expect(columns.filter((c) => c.numeric === true).map((c) => c.key)).toEqual(['net', 'vat', 'total', 'open']);
  });
});
