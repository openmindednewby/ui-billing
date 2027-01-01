import type { DailyCount } from '../UsageReceipt/barHeights';
import type { UsageLine } from '../UsageReceipt/UsageReceipt';

/** Counts per day under a period; without counts only the title is shown. */
export interface PeriodGraph {
  readonly title: string;
  readonly counts: readonly DailyCount[];
  readonly barLabel: (entry: DailyCount) => string;
  readonly isLoading?: boolean;
}

/** One period of a charge: its lines and what they add up to. */
export interface ChargePeriod {
  readonly key: string;
  readonly title: string;
  readonly note?: string;
  readonly subtotal: string;
  readonly lines: readonly UsageLine[];
  readonly graph?: PeriodGraph;
  readonly graphAfterLine?: string;
}
