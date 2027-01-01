import { centsOf } from '../money/cents';

export interface CreditLine {
  readonly key: string;
  readonly label: string;
  readonly detail: string;
  readonly most: string;
  readonly tooMuch: string;
}

export type CreditAmounts = Readonly<Record<string, string>>;

/** True for an amount above zero and at most what is left of the line, to the cent. */
export function isCreditAmount(amount: string, { most }: Pick<CreditLine, 'most'>): boolean {
  const cents = centsOf(amount);
  const limit = centsOf(most);
  return cents !== undefined && limit !== undefined && cents > BigInt(0) && cents <= limit;
}

/** The chosen amounts of the lines that are still offered; a line that is gone takes its amount with it. */
export function offeredAmounts(amounts: CreditAmounts, lines: readonly CreditLine[]): CreditAmounts {
  const offered = new Set(lines.map(({ key }) => key));
  return Object.fromEntries(Object.entries(amounts).filter(([key]) => offered.has(key)));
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
