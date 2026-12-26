import { isPaymentDraftReady, isPositiveAmount } from './paymentDraft';

const TODAY = '2026-12-26';
const READY = { paidOn: TODAY, amount: '12.50', reference: 'TRX-1' };

describe('isPositiveAmount', () => {
  it('with a negative amount, returns false', () => {
    const amount = '-5.00';

    const result = isPositiveAmount(amount);

    expect(result).toBe(false);
  });

  it('with zero, returns false', () => {
    const amount = '0.00';

    const result = isPositiveAmount(amount);

    expect(result).toBe(false);
  });
});

describe('isPaymentDraftReady', () => {
  it('with a positive amount, a reference and today, returns true', () => {
    const draft = READY;

    const result = isPaymentDraftReady(draft, TODAY, 2);

    expect(result).toBe(true);
  });

  it('with a paid-on day after today, returns false', () => {
    const draft = { ...READY, paidOn: '2026-12-27' };

    const result = isPaymentDraftReady(draft, TODAY, 2);

    expect(result).toBe(false);
  });

  it('with a blank reference, returns false', () => {
    const draft = { ...READY, reference: '  ' };

    const result = isPaymentDraftReady(draft, TODAY, 2);

    expect(result).toBe(false);
  });

  it('with more decimals than allowed, returns false', () => {
    const draft = { ...READY, amount: '12.505' };

    const result = isPaymentDraftReady(draft, TODAY, 2);

    expect(result).toBe(false);
  });
});
