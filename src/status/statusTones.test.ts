import { BadgeTone } from '@dloizides/ui-layout';

import { AccountBillingState, accountStateTone } from './AccountBillingState';
import { InvoiceStatus, invoiceStatusTone } from './InvoiceStatus';

describe('invoiceStatusTone', () => {
  it.each([
    [InvoiceStatus.Draft, BadgeTone.Neutral],
    [InvoiceStatus.Issued, BadgeTone.Info],
    [InvoiceStatus.Sent, BadgeTone.Info],
    [InvoiceStatus.SendFailed, BadgeTone.Danger],
    [InvoiceStatus.PartPaid, BadgeTone.Warning],
    [InvoiceStatus.Paid, BadgeTone.Success],
    [InvoiceStatus.Overdue, BadgeTone.Danger],
    [InvoiceStatus.Credited, BadgeTone.Neutral],
  ])('with status %s, returns tone %s', (status, expected) => {
    const subject = status;

    const tone = invoiceStatusTone(subject);

    expect(tone).toBe(expected);
  });
});

describe('accountStateTone', () => {
  it.each([
    [AccountBillingState.Active, BadgeTone.Success],
    [AccountBillingState.BlocksSoon, BadgeTone.Warning],
    [AccountBillingState.OnHold, BadgeTone.Danger],
  ])('with state %s, returns tone %s', (state, expected) => {
    const subject = state;

    const tone = accountStateTone(subject);

    expect(tone).toBe(expected);
  });
});
