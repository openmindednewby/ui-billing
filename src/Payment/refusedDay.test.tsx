import type { ReactElement } from 'react';

import { act, fireEvent, render, screen } from '@testing-library/react';

import { PaymentForm } from './PaymentForm';
import { PriceEditor } from '../PriceEditor/PriceEditor';

const onSave = jest.fn(async () => Promise.resolve());
const PAYMENT = { paidOn: 'Paid on', paidOnHint: 'The day', amount: 'Amount', amountHint: 'How much', reference: 'Reference', referenceHint: 'On the transfer', save: 'Save', saveHint: 'Saves it' };
const PRICES = { title: 'Prices', current: 'Now', next: 'New', same: 'Same', changed: 'Changed', invalid: 'Wrong', effectiveDay: 'From', effectiveDayHint: 'The day', priceHint: 'The price', submit: 'Save', submitHint: 'Saves it' };
const payment = <PaymentForm initial={{ paidOn: '2027-01-10', amount: '50.00', reference: 'R1' }} labels={PAYMENT} today="2027-01-15" onSave={onSave} />;
const prices = <PriceEditor currency="EUR" initialDay="2027-01-20" labels={PRICES} lines={[{ key: 'fee', label: 'Fee', current: '10.00' }]} onSubmit={onSave} />;
const FORMS: [string, ReactElement, string, string][] = [['a payment', payment, 'payment-paid-on', 'payment-save'], ['a price change', prices, 'price-effective-day', 'price-submit']];

const typeDay = (testID: string, value: string): boolean => fireEvent.change(screen.getByTestId(testID), { target: { value } });
const press = async (testID: string): Promise<void> => act(async () => void fireEvent.click(screen.getByTestId(testID)));

describe('a form whose day on the screen is refused', () => {
  beforeEach(() => jest.clearAllMocks());

  it.each(FORMS)('for %s, saves nothing until the day is put right, and then that day', async (what, form, day, save) => {
    render(form);
    if (what === 'a price change') fireEvent.change(screen.getByLabelText(/Fee/), { target: { value: '12.00' } });
    typeDay(day, '05/01/202');
    await press(save);
    const before = onSave.mock.calls.length;
    typeDay(day, '05/01/2027');

    await press(save);

    expect(before).toBe(0);
    expect(onSave.mock.calls).toEqual([[expect.objectContaining({ [what === 'a payment' ? 'paidOn' : 'effectiveDay']: '2027-01-05' })]]);
  });
});
