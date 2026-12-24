import { BadgeTone } from '@dloizides/ui-layout';

export const enum InvoiceStatus {
  Draft = 'draft',
  Issued = 'issued',
  Sent = 'sent',
  SendFailed = 'sendFailed',
  PartPaid = 'partPaid',
  Paid = 'paid',
  Overdue = 'overdue',
  Credited = 'credited',
}

const INVOICE_TONES: Readonly<Record<InvoiceStatus, BadgeTone>> = {
  [InvoiceStatus.Draft]: BadgeTone.Neutral,
  [InvoiceStatus.Issued]: BadgeTone.Info,
  [InvoiceStatus.Sent]: BadgeTone.Info,
  [InvoiceStatus.SendFailed]: BadgeTone.Danger,
  [InvoiceStatus.PartPaid]: BadgeTone.Warning,
  [InvoiceStatus.Paid]: BadgeTone.Success,
  [InvoiceStatus.Overdue]: BadgeTone.Danger,
  [InvoiceStatus.Credited]: BadgeTone.Neutral,
};

export function invoiceStatusTone(status: InvoiceStatus): BadgeTone {
  return INVOICE_TONES[status];
}

export type InvoiceStatusLabels = Readonly<Record<InvoiceStatus, string>>;
