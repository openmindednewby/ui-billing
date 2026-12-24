import { BadgeTone } from '@dloizides/ui-layout';

export const enum AccountBillingState {
  Active = 'active',
  BlocksSoon = 'blocksSoon',
  OnHold = 'onHold',
}

const ACCOUNT_TONES: Readonly<Record<AccountBillingState, BadgeTone>> = {
  [AccountBillingState.Active]: BadgeTone.Success,
  [AccountBillingState.BlocksSoon]: BadgeTone.Warning,
  [AccountBillingState.OnHold]: BadgeTone.Danger,
};

export function accountStateTone(state: AccountBillingState): BadgeTone {
  return ACCOUNT_TONES[state];
}
