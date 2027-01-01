import type { ReactNode } from 'react';

import type { ChargeKind } from './ChargeKind';
import type { ChargeState, ChargeStateLabels } from './ChargeState';

export interface ChargeListRow {
  readonly key: string;
  readonly name: string;
  readonly when: string;
  readonly state: ChargeState;
  readonly amount: string;
  readonly details?: ReactNode;
}

export interface ChargeListLabels {
  readonly title: string;
  readonly finished: string;
  readonly rowHint: string;
  readonly states: ChargeStateLabels;
}

export interface ChargeValues {
  readonly name: string;
  readonly amount: string;
  readonly kind: ChargeKind;
  readonly firstMonth: string;
  readonly lastMonth: string;
}

export interface ChargeErrors {
  readonly name?: string;
  readonly amount?: string;
  readonly firstMonth?: string;
  readonly lastMonth?: string;
}

export interface ChargeFieldLabels {
  readonly name: string;
  readonly nameHint: string;
  readonly nameCount: string;
  readonly amount: string;
  readonly amountHint: string;
  readonly firstMonth: string;
  readonly firstMonthHint: string;
  readonly kind?: ChargeKindLabels;
}

export interface ChargeKindLabels {
  readonly label: string;
  readonly hint: string;
  readonly once: string;
  readonly monthly: string;
  readonly lastMonth: string;
  readonly lastMonthHint: string;
  readonly noEnd: string;
}

export interface ChargeFieldTestIDs {
  readonly name: string;
  readonly amount: string;
  readonly kind: string;
  readonly firstMonth: string;
  readonly lastMonth: string;
}

export interface ChargeFormLabels {
  readonly title: string;
  readonly save: string;
  readonly saveHint: string;
  readonly cancel: string;
  readonly cancelHint: string;
}
