import { centsOf } from './cents';

describe('centsOf', () => {
  it.each([['300.01', '30001'], ['300.1', '30010'], ['300', '30000'], ['300.0000', '30000'], ['90071992547409.93', '9007199254740993']])('for %s, gives %s cents', (amount, expected) => {
    expect(String(centsOf(amount))).toBe(expected);
  });

  it.each(['', '.', '1.', '1.001', '-1.00', '1e3', 'abc'])('for "%s", gives nothing', (amount) => {
    expect(centsOf(amount)).toBeUndefined();
  });
});
