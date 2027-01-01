export const enum ChargeState {
  Planned = 'planned',
  Active = 'active',
  Ended = 'ended',
  Invoiced = 'invoiced',
}

export type ChargeStateLabels = Readonly<Record<ChargeState, string>>;
