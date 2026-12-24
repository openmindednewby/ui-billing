import type { InvoiceStatus, InvoiceStatusLabels } from '../status/InvoiceStatus';

export interface InvoiceRow {
  readonly id: string;
  readonly number: string;
  readonly period: string;
  readonly currency: string;
  readonly net: string;
  readonly vat: string;
  readonly total: string;
  readonly open: string;
  readonly status: InvoiceStatus;
}

export interface InvoiceTableLabels {
  readonly number: string;
  readonly period: string;
  readonly net: string;
  readonly vat: string;
  readonly total: string;
  readonly open: string;
  readonly status: string;
  readonly empty: string;
  readonly statusLabels: InvoiceStatusLabels;
  readonly rowLabel: (row: InvoiceRow) => string;
}
