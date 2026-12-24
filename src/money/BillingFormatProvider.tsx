import React, { createContext, useContext } from 'react';

import { formatMoneyText, type MoneyFormatter } from './moneyFormat';

const BillingFormatContext = createContext<MoneyFormatter>(formatMoneyText);

export interface BillingFormatProviderProps {
  readonly formatMoney: MoneyFormatter;
  readonly children: React.ReactNode;
}

/** Lets the host pass its own money formatter (for example `formatMoney` from `@dloizides/utils`). */
export function BillingFormatProvider({ formatMoney, children }: BillingFormatProviderProps): React.ReactElement {
  return <BillingFormatContext.Provider value={formatMoney}>{children}</BillingFormatContext.Provider>;
}

export function useMoneyFormatter(): MoneyFormatter {
  return useContext(BillingFormatContext);
}
