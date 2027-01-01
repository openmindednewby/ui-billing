import { isPositiveAmount } from './paymentDraft';

export interface CreditLine {
  readonly key: string;
  readonly label: string;
  readonly detail: string;
  readonly most: string;
  readonly tooMuch: string;
}

export type CreditAmounts = Readonly<Record<string, string>>;

export function isCreditAmount(amount: string, { most }: Pick<CreditLine, 'most'>): boolean {
  return isPositiveAmount(amount) && Number(amount) <= Number(most);
}

/** The amounts with a line chosen, at the most that can be credited, or taken out again. */
export function toggledAmounts(amounts: CreditAmounts, { key, most }: CreditLine, chosen: boolean): CreditAmounts {
  const others = Object.fromEntries(Object.entries(amounts).filter(([other]) => other !== key));
  return chosen ? { ...others, [key]: most } : others;
}

/** Whether at least one line is chosen and every chosen amount can be credited. */
export function areCreditAmountsReady(amounts: CreditAmounts, lines: readonly CreditLine[]): boolean {
  const chosen = lines.flatMap((line) => {
    const amount = amounts[line.key];
    return amount === undefined ? [] : [isCreditAmount(amount, line)];
  });
  return chosen.length > 0 && chosen.every(Boolean);
}
