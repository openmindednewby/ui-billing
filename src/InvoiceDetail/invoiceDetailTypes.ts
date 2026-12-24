import type { InvoiceStatus, InvoiceStatusLabels } from '../status/InvoiceStatus';

export interface InvoiceLine {
  readonly key: string;
  readonly description: string;
  readonly quantityText: string;
  readonly amount: string;
}

export interface InvoiceTotals {
  readonly net: string;
  readonly vat: string;
  readonly total: string;
  readonly open: string;
}

export interface InvoiceHistoryEvent {
  readonly id: string;
  readonly when: string;
  readonly text: string;
  readonly amount?: string;
}

export interface InvoiceSummary {
  readonly number: string;
  readonly subtitle: string;
  readonly status: InvoiceStatus;
  readonly currency: string;
  readonly lines: readonly InvoiceLine[];
  readonly totals: InvoiceTotals;
}

export interface InvoiceDetailLabels {
  readonly lines: string;
  readonly history: string;
  readonly net: string;
  readonly vat: string;
  readonly total: string;
  readonly open: string;
  readonly noHistory: string;
  readonly openLineHint: string;
  readonly statusLabels: InvoiceStatusLabels;
}
