import { act, fireEvent, render, screen } from '@testing-library/react';

import type { UnclearSave } from '../UnclearSave/UnclearSaveActions';
import { PaymentForm } from './PaymentForm';

const LABELS = { paidOn: 'Paid on', paidOnHint: 'The day', amount: 'Amount', amountHint: 'How much', reference: 'Reference', referenceHint: 'On the transfer', save: 'Save', saveHint: 'Saves it' };
const UNCLEAR: UnclearSave = { labels: { check: 'Check again', checkHint: 'Sends it again', list: 'Show the list', listHint: 'Opens it' }, onShowList: jest.fn() };
const PAYMENT = { paidOn: '2027-01-10', amount: '50.00', reference: 'R1' };
const onSave = jest.fn(async () => Promise.resolve());

const form = (unclear?: UnclearSave): React.ReactElement => <PaymentForm initial={PAYMENT} labels={LABELS} today="2027-01-15" unclear={unclear} onSave={onSave} />;
const press = async (testID: string): Promise<void> => act(async () => void fireEvent.click(screen.getByTestId(testID)));

describe('PaymentForm', () => {
  it('after a try without an answer, locks the values and only sends the same again', async () => {
    const { rerender } = render(form());
    await press('payment-save');
    rerender(form(UNCLEAR));

    await press('payment-form-check');

    expect(onSave.mock.calls).toEqual([[PAYMENT], [PAYMENT]]);
    expect(screen.queryByTestId('payment-save')).toBeNull();
    expect(screen.getByTestId('payment-paid-on')).toBeDisabled();
    expect(['payment-amount', 'payment-reference'].map((testID) => screen.getByTestId(testID).hasAttribute('readonly'))).toEqual([true, true]);
  });

  it('while a save is running, takes no other values and Enter sends nothing', async () => {
    let answer = (): void => undefined;
    onSave.mockClear();
    onSave.mockImplementationOnce(async () => new Promise<void>((resolve) => { answer = resolve; }));
    render(form());
    await press('payment-save');
    const isLocked = ['payment-amount', 'payment-reference'].map((testID) => screen.getByTestId(testID).hasAttribute('readonly'));
    fireEvent.keyDown(screen.getByTestId('payment-reference'), { key: 'Enter' });

    await act(async () => answer());

    expect(isLocked).toEqual([true, true]);
    expect(onSave).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('payment-reference')).not.toHaveAttribute('readonly');
  });

  it('when the lock appears while the save still ends, moves to Check again once it can be pressed', async () => {
    let end = (): void => undefined;
    onSave.mockImplementationOnce(async () => new Promise<void>((resolve) => { end = resolve; }));
    const { rerender } = render(form());
    await press('payment-save');
    rerender(form(UNCLEAR));

    await act(async () => end());

    expect(screen.getByTestId('payment-form-check')).toHaveFocus();
  });

  it('with its three fields, shows a label above each, the amount too', () => {
    render(form());

    expect(['Paid on', 'Amount', 'Reference'].map((label) => screen.queryAllByText(label).length)).toEqual([1, 1, 1]);
  });

  it('when a payment is refused, moves back to Save', async () => {
    let refuse = (): void => undefined;
    onSave.mockImplementationOnce(async () => new Promise<void>((resolve) => { refuse = resolve; }));
    render(form());
    await press('payment-save');

    await act(async () => refuse());

    expect(screen.getByTestId('payment-save')).toHaveFocus();
  });
});
