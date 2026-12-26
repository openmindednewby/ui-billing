import { isDecimalText } from '../PriceEditor/priceDraft';

export interface PaymentDraft {
  readonly paidOn: string;
  readonly amount: string;
  readonly reference: string;
}

/** True when the amount text is above zero. */
export function isPositiveAmount(amount: string): boolean {
  return !amount.trim().startsWith('-') && /[1-9]/.test(amount);
}

/** A payment is ready with a positive decimal amount, a reference and a paid-on day not after today. */
export function isPaymentDraftReady(draft: PaymentDraft, today: string, decimals: number): boolean {
  const amountOk = isDecimalText(draft.amount, decimals) && isPositiveAmount(draft.amount);
  return amountOk && draft.reference.trim() !== '' && draft.paidOn !== '' && draft.paidOn <= today;
}
