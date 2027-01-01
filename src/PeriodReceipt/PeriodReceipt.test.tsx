import { render, screen, within } from '@testing-library/react';

import { PeriodReceipt } from './PeriodReceipt';
import type { ChargePeriod } from './periodReceiptTypes';

const PHONE = 360;
const DESKTOP = 1280;
const barLabel = ({ day, count }: { day: string; count: number }): string => `${day}: ${String(count)}`;
const first: ChargePeriod = {
  key: 'first',
  title: 'First month',
  note: 'Whole month',
  subtotal: '2202.00',
  lines: [
    { key: 'fee', label: 'Fee', detail: '2,200.00 a month', amount: '2200.00' },
    { key: 'events', label: 'Events', detail: '1 at 2.00', amount: '2.00' },
  ],
  graph: { title: 'By day', counts: [{ day: '1', count: 0 }, { day: '2', count: 1 }], barLabel },
};
const second: ChargePeriod = { key: 'second', title: 'Second month', subtotal: '10.00', lines: [], graph: { title: 'None yet', counts: [], barLabel } };

function show(width: number): void {
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: width });
  Object.defineProperty(document.documentElement, 'clientWidth', { configurable: true, value: width });
  window.dispatchEvent(new Event('resize'));
  render(<PeriodReceipt currency="EUR" periods={[first, second]} title="Receipt" total="2212.00" totalLabel="Total" />);
}

describe('PeriodReceipt', () => {
  it('with two periods, shows each with its own lines and sum, then the total', () => {
    show(DESKTOP);

    const one = within(screen.getByTestId('period-first'));
    const two = within(screen.getByTestId('period-second'));

    expect(one.getByTestId('period-first-line-events')).toHaveTextContent('Events1 at 2.002.00 EUR');
    expect(one.getByTestId('period-first-subtotal')).toHaveTextContent('2,202.00 EUR');
    expect(two.getByTestId('period-second-subtotal')).toHaveTextContent('10.00 EUR');
    expect(screen.getByTestId('receipt-total')).toHaveTextContent('Total2,212.00 EUR');
  });

  it('with a day without counts, keeps its place in the graph as a line of one pixel', () => {
    show(DESKTOP);

    const heights = ['1: 0', '2: 1'].map((label) => screen.getByLabelText(label).style.height);

    expect(heights).toEqual(['1px', '32px']);
  });

  it('with no counts at all, shows only the words of the graph', () => {
    show(DESKTOP);

    const graph = screen.getByTestId('period-second-graph');

    expect(graph).toHaveTextContent('None yet');
    expect(graph.children).toHaveLength(0);
  });

  it.each([
    ['on a phone, puts the count below the name', PHONE, 'column'],
    ['on a desktop, puts the count beside the name', DESKTOP, 'row'],
  ])('%s', (_what, width, direction) => {
    show(width);

    const names = screen.getByText('2,200.00 a month').parentElement;

    expect(getComputedStyle(names as HTMLElement).flexDirection).toBe(direction);
  });

  it('on a desktop, gives the name half of the row and every amount the same least width, so the counts line up', () => {
    show(DESKTOP);

    const rows = ['fee', 'events'].map((key) => screen.getByTestId(`period-first-line-${key}`));
    const widths = rows.map((row) => {
      const [names, amount] = Array.from(row.children);
      return [...Array.from(names.children).map((part) => getComputedStyle(part).flexGrow), getComputedStyle(amount).minWidth];
    });

    expect(widths).toEqual([['1', '1', '120px'], ['1', '1', '120px']]);
  });
});
