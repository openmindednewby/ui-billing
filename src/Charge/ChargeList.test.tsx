import { Text } from 'react-native';

import { fireEvent, screen, within } from '@testing-library/react';

import { DESKTOP, PHONE, showAt } from '../__testing__/showAt';
import { ChargeList } from './ChargeList';
import { ChargeState } from './ChargeState';
import type { ChargeListLabels, ChargeListRow } from './chargeTypes';

const LABELS: ChargeListLabels = { title: 'Charges', finished: 'Finished', rowHint: 'Opens it', states: { planned: 'Planned', active: 'Active', ended: 'Ended', invoiced: 'Invoiced' } };
const row = (key: string, state: ChargeState, details?: string): ChargeListRow => ({ key, name: `Charge ${key}`, when: 'Once', state, amount: '300.00', details: details === undefined ? undefined : <Text>{details}</Text> });
const ROWS = [row('a', ChargeState.Ended), row('b', ChargeState.Active, 'details b'), row('c', ChargeState.Planned, 'details c'), row('d', ChargeState.Invoiced)];

const show = (rows: ChargeListRow[], width = DESKTOP): void => void showAt(width, <ChargeList currency="EUR" labels={LABELS} rows={rows} testID="list" />);
const names = (testID: string): (string | null)[] => within(screen.getByTestId(testID)).queryAllByText(/^Charge /).map((node) => node.textContent);

describe('ChargeList', () => {
  it('with mixed states, puts active and planned first and the finished ones below', () => {
    show(ROWS);

    expect([names('list-open'), names('list-finished')]).toEqual([['Charge b', 'Charge c'], ['Charge a', 'Charge d']]);
  });

  it('with only open charges, has no finished group', () => {
    show([ROWS[1]]);

    expect(screen.queryByTestId('list-finished')).toBeNull();
  });

  it('when a second row is pressed, opens it and closes the first', () => {
    show(ROWS);

    fireEvent.click(screen.getByTestId('list-row-b-toggle'));
    fireEvent.click(screen.getByTestId('list-row-c-toggle'));

    expect(screen.getByTestId('list-row-c-details')).toHaveTextContent('details c');
    expect(screen.queryByTestId('list-row-b-details')).toBeNull();
    expect(screen.getByTestId('list-row-c-toggle')).toHaveAttribute('aria-expanded', 'true');
  });

  it('with a row that opens, tells a screen reader the whole row', () => {
    show([ROWS[1]]);

    expect(screen.getByRole('button')).toHaveAccessibleName('Charge b, Once, Active, 300.00 EUR');
  });

  it('with a row without details, gives nothing to press', () => {
    show([ROWS[0]]);

    expect(screen.queryAllByRole('button')).toHaveLength(0);
  });

  it.each([PHONE, DESKTOP])('at %i, shows the state and amount of a row once', (width) => {
    show([ROWS[1]], width);

    expect(screen.getAllByText('Active')).toHaveLength(1);
    expect(screen.getAllByText('300.00 EUR')).toHaveLength(1);
  });

  it('at 1280, sets the state at the middle of its row like the amount', () => {
    show([ROWS[1]]);

    const head = screen.getByTestId('list-row-b-toggle');
    const cell = Array.from(head.children).find((child) => child.contains(screen.getByTestId('list-row-b-state')));

    expect(cell).not.toBe(screen.getByTestId('list-row-b-state'));
    expect(getComputedStyle(head).alignItems).toBe('center');
  });

  it('with a placeholder, shows it in place of the rows', () => {
    showAt(DESKTOP, <ChargeList currency="EUR" labels={LABELS} placeholder={<Text>Nothing yet</Text>} rows={ROWS} testID="list" />);

    expect(screen.getByTestId('list')).toHaveTextContent('ChargesNothing yet');
  });
});
