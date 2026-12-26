import type { AccountBillingState } from '../status/AccountBillingState';
import type { HoldAction } from './HoldAction';

export interface HoldFactsData {
  readonly state: AccountBillingState;
  readonly stateLabel: string;
  readonly since?: string;
  readonly overdueLabel?: string;
  readonly overdueAmount?: string;
  readonly roadLines?: readonly string[];
  readonly postponed?: string;
  readonly reason?: string;
}

export interface HoldActionsAllowed {
  readonly hold: boolean;
  readonly lift: boolean;
  readonly postpone: boolean;
}

export interface HoldPanelLabels {
  readonly reason: string;
  readonly reasonHint: string;
  readonly hold: string;
  readonly holdHint: string;
  readonly lift: string;
  readonly liftHint: string;
  readonly postpone: string;
  readonly postponeHint: string;
  readonly cancel: string;
  readonly confirmTitle: Readonly<Record<HoldAction, string>>;
  readonly confirmAction: Readonly<Record<HoldAction, string>>;
  readonly confirmMessage: string;
}

export interface HoldPanelTestIDs {
  readonly reason: string;
  readonly hold: string;
  readonly lift: string;
  readonly postpone: string;
}
