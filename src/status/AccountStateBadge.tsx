import React from 'react';

import { StatusBadge } from '@dloizides/ui-layout';

import { type AccountBillingState, accountStateTone } from './AccountBillingState';

export interface AccountStateBadgeProps {
  readonly state: AccountBillingState;
  readonly label: string;
  readonly testID?: string;
}

/** The label is built by the host, for example "Blocks in 5 days". */
export function AccountStateBadge({ state, label, testID }: AccountStateBadgeProps): React.ReactElement {
  return <StatusBadge label={label} testID={testID} tone={accountStateTone(state)} toneGlyph />;
}
