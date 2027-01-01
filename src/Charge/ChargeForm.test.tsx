import { Text } from 'react-native';

import { fireEvent, screen } from '@testing-library/react';

import { DESKTOP, showAt } from '../__testing__/showAt';
import { FIELDS, FORM_LABELS } from './chargeFormFixture';
import { ChargeForm } from './ChargeForm';
import { ChargeKind } from './ChargeKind';
import type { ChargeErrors } from './chargeTypes';

const onSave = jest.fn();
const onChange = jest.fn();

const form = (errors: ChargeErrors = {}, saving = false, kind = ChargeKind.Once): React.ReactElement => (
  <ChargeForm fields={{ ...FIELDS, values: { ...FIELDS.values, kind }, errors, onChange }} labels={FORM_LABELS} saving={saving} saveTestID="save" onCancel={jest.fn()} onSave={onSave} />
);

describe('ChargeForm', () => {
  beforeEach(() => jest.clearAllMocks());

  it('when it opens, starts in the name', () => {
    showAt(DESKTOP, form());

    expect(screen.getByTestId('f-name')).toHaveFocus();
  });

  it.each(['f-name', 'f-amount'])('with Enter in %s, saves once', (testID) => {
    showAt(DESKTOP, form());

    fireEvent.keyDown(screen.getByTestId(testID), { key: 'Enter' });

    expect(onSave).toHaveBeenCalledTimes(1);
  });

  it('when a save comes back with wrong fields, moves to the first of them only then', () => {
    const { rerender } = showAt(DESKTOP, form());
    fireEvent.click(screen.getByTestId('save'));

    rerender(form({}, true));
    const during = document.activeElement;
    rerender(form({ amount: 'Wrong amount', firstMonth: 'Wrong month' }));

    expect(during).not.toBe(screen.getByTestId('f-amount'));
    expect(screen.getByTestId('f-amount')).toHaveFocus();
  });

  it('after a second save that changes nothing, leaves the cursor where the person types next', () => {
    const wrong = form({ name: 'Wrong name', amount: 'Wrong amount' });
    const { rerender } = showAt(DESKTOP, wrong);
    fireEvent.click(screen.getByTestId('save'));
    fireEvent.click(screen.getByTestId('save'));
    screen.getByTestId('f-amount').focus();

    rerender(form({ name: 'Wrong name' }));

    expect(screen.getByTestId('f-amount')).toHaveFocus();
  });

  it('when a save is refused without a wrong field, moves back to Save', () => {
    const { rerender } = showAt(DESKTOP, form());
    fireEvent.click(screen.getByTestId('save'));

    rerender(form({}, true));
    rerender(form());

    expect(screen.getByTestId('save')).toHaveFocus();
  });

  it('with an error that appears while typing, leaves the focus alone', () => {
    const { rerender } = showAt(DESKTOP, form());

    rerender(form({ amount: 'Wrong amount' }));

    expect(screen.getByTestId('f-name')).toHaveFocus();
  });

  it('after a save without an answer, locks every field and sends the same again only from Check again', () => {
    const labels = { check: 'Check again', checkHint: 'Sends it again', list: 'Show the list', listHint: 'Opens it' };
    showAt(DESKTOP, <ChargeForm fields={{ ...FIELDS, firstMonthFix: <Text>Use February</Text>, onChange }} labels={FORM_LABELS} saving={false} saveTestID="save" unclear={{ labels, onShowList: jest.fn() }} onCancel={jest.fn()} onSave={onSave} />);

    fireEvent.click(screen.getByText('Every month'));
    fireEvent.click(screen.getByTestId('charge-form-check'));

    expect(onSave).toHaveBeenCalledTimes(1);
    expect(onChange).not.toHaveBeenCalled();
    expect(['f-name', 'f-amount'].map((testID) => screen.getByTestId(testID).hasAttribute('readonly'))).toEqual([true, true]);
    expect([screen.queryByTestId('save'), screen.queryByTestId('charge-form-cancel'), screen.queryByText('Use February')]).toEqual([null, null, null]);
  });

  it('while saving, locks the fields and does not save again', () => {
    showAt(DESKTOP, form({}, true));

    fireEvent.keyDown(screen.getByTestId('f-name'), { key: 'Enter' });

    expect(onSave).not.toHaveBeenCalled();
    expect(['f-name', 'f-amount'].map((testID) => screen.getByTestId(testID).hasAttribute('readonly'))).toEqual([true, true]);
  });

  it.each([[ChargeKind.Once, 0], [ChargeKind.Monthly, 1]])('for a charge billed %s, shows the last month %i times', (kind, count) => {
    showAt(DESKTOP, form({}, false, kind));

    expect(screen.queryAllByTestId('f-last')).toHaveLength(count);
  });
});
