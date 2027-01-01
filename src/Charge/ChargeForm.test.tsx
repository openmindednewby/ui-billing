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

  it('with an error that appears while typing, leaves the focus alone', () => {
    const { rerender } = showAt(DESKTOP, form());

    rerender(form({ amount: 'Wrong amount' }));

    expect(screen.getByTestId('f-name')).toHaveFocus();
  });

  it('while saving, does not save again', () => {
    showAt(DESKTOP, form({}, true));

    fireEvent.keyDown(screen.getByTestId('f-name'), { key: 'Enter' });

    expect(onSave).not.toHaveBeenCalled();
  });

  it.each([[ChargeKind.Once, 0], [ChargeKind.Monthly, 1]])('for a charge billed %s, shows the last month %i times', (kind, count) => {
    showAt(DESKTOP, form({}, false, kind));

    expect(screen.queryAllByTestId('f-last')).toHaveLength(count);
  });
});
