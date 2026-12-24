import { formatMoneyText, isNegativeAmount } from './moneyFormat';

describe('formatMoneyText', () => {
  it('with a thousands amount, groups digits and pads to two places', () => {
    const amount = '1234567.5';

    const text = formatMoneyText(amount, { currency: 'EUR' });

    expect(text).toBe('1,234,567.50 EUR');
  });

  it('with a four-place unit price, keeps all four places', () => {
    const amount = '0.125';

    const text = formatMoneyText(amount, { currency: 'EUR', decimals: 4 });

    expect(text).toBe('0.1250 EUR');
  });

  it('with a negative credit amount, keeps the minus sign', () => {
    const amount = '-40.00';

    const text = formatMoneyText(amount, { currency: 'EUR' });

    expect(text).toBe('-40.00 EUR');
  });

  it('with more places than asked, never drops a digit', () => {
    const amount = '10.12345';

    const text = formatMoneyText(amount, { currency: 'EUR' });

    expect(text).toBe('10.12345 EUR');
  });

  it('with text that is not a decimal, returns it unchanged', () => {
    const amount = 'n/a';

    const text = formatMoneyText(amount, { currency: 'EUR' });

    expect(text).toBe('n/a');
  });
});

describe('isNegativeAmount', () => {
  it('with minus zero, is not negative', () => {
    const amount = '-0.00';

    const negative = isNegativeAmount(amount);

    expect(negative).toBe(false);
  });

  it('with a minus amount, is negative', () => {
    const amount = '-3.10';

    const negative = isNegativeAmount(amount);

    expect(negative).toBe(true);
  });
});
