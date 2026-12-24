export const PRICE_DECIMALS = 4;

export interface PriceLine {
  readonly key: string;
  readonly label: string;
  readonly current: string;
}

export interface PriceDraft {
  readonly prices: Readonly<Record<string, string | undefined>>;
  readonly effectiveDay: string;
}

/** True when the text is a non-negative decimal with at most `places` digits after the point. */
export function isDecimalText(text: string, places: number): boolean {
  return new RegExp(`^\\d+(\\.\\d{1,${String(places)}})?$`).test(text.trim());
}

function normalise(text: string): string {
  const [whole = '0', fraction = ''] = text.trim().split('.');
  return `${whole.replace(/^0+(?=\d)/, '')}.${fraction.replace(/0+$/, '')}`;
}

/** True when the new text names the same price as the current one (no arithmetic, string compare). */
export function isSamePrice(current: string, next: string): boolean {
  return next.trim() === '' || normalise(current) === normalise(next);
}

/** Keys whose new price is not valid decimal text; empty means unchanged and is valid. */
export function invalidPriceKeys(draft: PriceDraft, places: number = PRICE_DECIMALS): string[] {
  return Object.entries(draft.prices)
    .filter(([, value]) => value !== undefined && value.trim() !== '' && !isDecimalText(value, places))
    .map(([key]) => key);
}

/** The draft is ready when a day is set, every price is valid and at least one changes. */
export function isDraftReady(lines: readonly PriceLine[], draft: PriceDraft): boolean {
  if (draft.effectiveDay.trim() === '' || invalidPriceKeys(draft).length > 0) return false;
  return lines.some((line) => !isSamePrice(line.current, draft.prices[line.key] ?? ''));
}
