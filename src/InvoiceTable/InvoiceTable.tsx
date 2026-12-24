import React, { useMemo } from 'react';

import { DataTable, type DataTableColumn } from '@dloizides/ui-tables';

import { buildInvoiceColumns } from './invoiceColumns';
import type { InvoiceRow, InvoiceTableLabels } from './invoiceTypes';

export interface InvoiceTableProps {
  readonly rows: readonly InvoiceRow[];
  readonly labels: InvoiceTableLabels;
  readonly onOpenInvoice: (row: InvoiceRow) => void;
  readonly leadingColumn?: DataTableColumn<InvoiceRow>;
  readonly loading?: boolean;
  readonly testID?: string;
}

const keyOf = (row: InvoiceRow): string => row.id;

/** Invoices and credit notes; every row opens its invoice. */
export function InvoiceTable({ rows, labels, onOpenInvoice, leadingColumn, loading, testID }: InvoiceTableProps): React.ReactElement {
  const columns = useMemo(() => buildInvoiceColumns(labels, leadingColumn), [labels, leadingColumn]);
  return (
    <DataTable
      columns={columns}
      emptyLabel={labels.empty}
      getRowAccessibilityLabel={labels.rowLabel}
      keyExtractor={keyOf}
      loading={loading}
      rows={rows}
      testID={testID}
      onRowPress={onOpenInvoice}
    />
  );
}
