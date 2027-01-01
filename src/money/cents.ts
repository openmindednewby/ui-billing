const MONEY = /^(\d+)(?:\.(\d{1,2})0*)?$/;
const PLACES = 2;

/** An amount without a sign as whole cents, or undefined when it is no amount with at most two decimals. */
export function centsOf(amount: string): bigint | undefined {
  const parts = MONEY.exec(amount.trim());
  if (parts === null) return undefined;
  const [, whole = '', fraction = ''] = parts;
  return BigInt(`${whole}${fraction.padEnd(PLACES, '0')}`);
}
