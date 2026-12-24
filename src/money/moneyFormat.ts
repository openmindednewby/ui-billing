export interface MoneyFormatOptions {
  readonly currency: string;
  readonly decimals?: number;
}

/** Turns a decimal amount string into display text; never goes through a float. */
export type MoneyFormatter = (amount: string, options: MoneyFormatOptions) => string;

export const DEFAULT_MONEY_DECIMALS = 2;
const GROUP_SIZE = 3;
const DECIMAL_PATTERN = /^-?\d+(\.\d+)?$/;

export function isNegativeAmount(amount: string): boolean {
  return amount.trim().startsWith('-') && /[1-9]/.test(amount);
}

function groupDigits(digits: string): string {
  const groups: string[] = [];
  for (let end = digits.length; end > 0; end -= GROUP_SIZE) {
    groups.unshift(digits.slice(Math.max(0, end - GROUP_SIZE), end));
  }
  return groups.join(',');
}

function padFraction(fraction: string, decimals: number): string {
  return fraction.length >= decimals ? fraction : fraction.padEnd(decimals, '0');
}

/** Default formatter behind the seam: groups thousands and pads places from the string itself. */
export const formatMoneyText: MoneyFormatter = (amount, options) => {
  const trimmed = amount.trim();
  if (!DECIMAL_PATTERN.test(trimmed)) return trimmed;
  const decimals = options.decimals ?? DEFAULT_MONEY_DECIMALS;
  const sign = isNegativeAmount(trimmed) ? '-' : '';
  const unsigned = trimmed.replace('-', '');
  const [whole = '0', fraction = ''] = unsigned.split('.');
  const wholeText = groupDigits(whole.replace(/^0+(?=\d)/, ''));
  const fractionText = decimals > 0 || fraction.length > 0 ? `.${padFraction(fraction, decimals)}` : '';
  return `${sign}${wholeText}${fractionText} ${options.currency}`;
};
