import { render, screen } from '@testing-library/react';

import { ChargeForm } from '../Charge/ChargeForm';
import { BillPreview } from '../Charge/BillPreview';
import { ChargeList } from '../Charge/ChargeList';
import { ChargeKind } from '../Charge/ChargeKind';
import { ChargeState } from '../Charge/ChargeState';
import { AmountRow } from '../InvoiceDetail/AmountRow';
import { PeriodReceipt } from '../PeriodReceipt/PeriodReceipt';
import { MoneyCell } from './MoneyCell';

const PHONE = 360;
const LARGEST = '999999.99';
const SHOWN = '999,999.99 EUR';
const line = { label: 'Report', amount: LARGEST };
const states = { [ChargeState.Planned]: 'Planned', [ChargeState.Active]: 'Active', [ChargeState.Ended]: 'Ended', [ChargeState.Invoiced]: 'Invoiced' };
const PARTS: ReadonlyArray<[string, React.ReactElement]> = [
  ['the charge list', <ChargeList currency="EUR" labels={{ title: 'Charges', finished: 'Finished', rowHint: 'Opens', states }} rows={[{ key: 'a', name: 'Report', when: 'Once', state: ChargeState.Active, amount: LARGEST }]} testID="list" />],
  ['the bill of the form', <BillPreview added={line} before={line} currency="EUR" lines={[]} title="Bill" total={line} />],
  ['the receipt', <PeriodReceipt currency="EUR" periods={[{ key: 'a', title: 'May', subtotal: LARGEST, lines: [{ key: 'x', detail: 'Once', ...line }] }]} title="Receipt" total={LARGEST} totalLabel="Total" />],
  ['an amount row', <AmountRow emphasis amount={LARGEST} currency="EUR" label="Total" />],
];

function rowOf(node: HTMLElement): CSSStyleDeclaration {
  let row = node.parentElement as HTMLElement;
  while (getComputedStyle(row).flexDirection !== 'row') row = row.parentElement as HTMLElement;
  return getComputedStyle(row);
}

describe('amounts on a narrow card', () => {
  beforeEach(() => {
    Object.defineProperty(document.documentElement, 'clientWidth', { configurable: true, value: PHONE });
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: PHONE });
    window.dispatchEvent(new Event('resize'));
  });

  it('with the largest amount, never shortens it or breaks it', () => {
    render(<MoneyCell amount={LARGEST} currency="EUR" />);

    const { textOverflow, whiteSpace, flexShrink } = getComputedStyle(screen.getByText(SHOWN));

    expect([textOverflow === 'ellipsis', whiteSpace, flexShrink]).toEqual([false, 'nowrap', '0']);
  });

  it('on its own, stands where its parent puts it', () => {
    render(<MoneyCell emphasis amount={LARGEST} currency="EUR" />);

    const { marginLeft } = getComputedStyle(screen.getByText(SHOWN));

    expect(marginLeft).not.toBe('auto');
  });

  it.each(PARTS)('in %s, keeps every amount at the right edge', (_where, part) => {
    render(part);

    const margins = screen.getAllByText(SHOWN).map((amount) => getComputedStyle(amount.parentElement as HTMLElement).marginLeft);

    expect(new Set(margins)).toEqual(new Set(['auto']));
  });

  it.each(PARTS)('in %s, lets every amount move to its own line', (_where, part) => {
    render(part);

    const wraps = screen.getAllByText(SHOWN).map((amount) => rowOf(amount).flexWrap);

    expect(new Set(wraps)).toEqual(new Set(['wrap']));
  });

  it.each(PARTS)('in %s, stands in the middle of a row that is taller than its text', (_where, part) => {
    render(part);

    const places = screen.getAllByText(SHOWN).map((amount) => rowOf(amount).alignContent);

    expect(new Set(places)).toEqual(new Set(['center']));
  });

  it('in the form of a charge, lets its two buttons stand below each other', () => {
    const testIDs = { name: 'n', amount: 'a', kind: 'k', firstMonth: 'f', lastMonth: 'l' };
    const labels = { name: 'Name', nameHint: 'n', nameCount: '1', amount: 'Amount', amountHint: 'a', firstMonth: 'Month', firstMonthHint: 'm' };
    render(
      <ChargeForm
        fields={{ values: { name: '', amount: '', kind: ChargeKind.Once, firstMonth: '', lastMonth: '' }, errors: {}, labels, testIDs, onChange: jest.fn() }}
        labels={{ title: 'Add', save: 'Save', saveHint: 's', cancel: 'Cancel', cancelHint: 'c' }}
        saving={false}
        onCancel={jest.fn()}
        onSave={jest.fn()}
      />,
    );

    const { flexWrap } = getComputedStyle(screen.getByTestId('charge-save').parentElement?.parentElement as HTMLElement);

    expect(flexWrap).toBe('wrap');
  });
});
