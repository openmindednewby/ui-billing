import React from 'react';

import { StatusBadge } from '@dloizides/ui-layout';

import { type InvoiceStatus, type InvoiceStatusLabels, invoiceStatusTone } from './InvoiceStatus';

export interface InvoiceStatusBadgeProps {
  readonly status: InvoiceStatus;
  readonly labels: InvoiceStatusLabels;
  readonly testID?: string;
}

export function InvoiceStatusBadge({ status, labels, testID }: InvoiceStatusBadgeProps): React.ReactElement {
  return <StatusBadge label={labels[status]} testID={testID} tone={invoiceStatusTone(status)} toneGlyph />;
}
