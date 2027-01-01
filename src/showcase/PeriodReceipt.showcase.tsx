import React from 'react';

import { PeriodReceipt } from '../PeriodReceipt/PeriodReceipt';
import type { ChargePeriod } from '../PeriodReceipt/periodReceiptTypes';
import type { DailyCount } from '../UsageReceipt/barHeights';

const DAYS = 31;
const BUSY_DAY = 23;
const LONGEST_NAME = 'Custom monthly report for the finance team, sent as one file';
const counts: DailyCount[] = Array.from({ length: DAYS }, (_, index) => ({ day: String(index + 1), count: index + 1 === BUSY_DAY ? 2 : 0 }));
const barLabel = (entry: DailyCount): string => `${entry.day}: ${String(entry.count)}`;

const PERIODS: ChargePeriod[] = [
  {
    key: 'first',
    title: 'showcase.periodReceipt.first',
    note: 'showcase.periodReceipt.whole',
    subtotal: '3704.00',
    lines: [
      { key: 'setup', label: 'showcase.periodReceipt.setup', detail: 'showcase.periodReceipt.once', amount: '1500.00' },
      { key: 'events', label: 'showcase.periodReceipt.events', detail: 'showcase.periodReceipt.eventsDetail', amount: '4.00' },
      { key: 'fee', label: 'showcase.periodReceipt.fee', detail: 'showcase.periodReceipt.feeDetail', amount: '2200.00' },
    ],
    graph: { title: 'showcase.periodReceipt.graph', counts, barLabel },
    graphAfterLine: 'events',
  },
  {
    key: 'second',
    title: 'showcase.periodReceipt.second',
    note: 'showcase.periodReceipt.soFar',
    subtotal: '2500.00',
    lines: [
      { key: 'fee', label: 'showcase.periodReceipt.fee', detail: 'showcase.periodReceipt.feeDetail', amount: '2200.00' },
      { key: 'extra', label: LONGEST_NAME, detail: 'showcase.periodReceipt.once', amount: '300.00' },
    ],
    graph: { title: 'showcase.periodReceipt.none', counts: [], barLabel },
  },
];

/** Showcase story: a charge over two periods, one with a graph and one without counts but with a name of 60 characters. */
export const PeriodReceiptShowcase = (): React.ReactElement => (
  <PeriodReceipt currency="EUR" periods={PERIODS} testID="showcase-period-receipt" title="showcase.periodReceipt.title" total="6204.00" totalLabel="showcase.periodReceipt.total" />
);
