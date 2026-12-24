import type React from 'react';

export interface ChargeTotal {
  readonly key: string;
  readonly label: string;
  readonly countText: string;
  readonly amount: string;
}

export interface ChargeEvent {
  readonly id: string;
  readonly time: string;
  readonly title: string;
  readonly detail?: string;
  readonly amount: string;
  readonly trailing?: React.ReactNode;
}

export interface ChargeDay {
  readonly key: string;
  readonly label: string;
  readonly events: readonly ChargeEvent[];
}
