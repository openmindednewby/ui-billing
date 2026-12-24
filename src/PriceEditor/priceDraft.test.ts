import { invalidPriceKeys, isDecimalText, isDraftReady, isSamePrice } from './priceDraft';

const lines = [
  { key: 'seat', label: 'Seat', current: '5.0000' },
  { key: 'item', label: 'Item', current: '0.5000' },
];

describe('isDecimalText', () => {
  it('with four places, accepts the price', () => {
    const text = '0.1250';

    const ok = isDecimalText(text, 4);

    expect(ok).toBe(true);
  });

  it('with five places, rejects the price', () => {
    const text = '0.12505';

    const ok = isDecimalText(text, 4);

    expect(ok).toBe(false);
  });

  it('with a minus sign, rejects the price', () => {
    const text = '-1';

    const ok = isDecimalText(text, 4);

    expect(ok).toBe(false);
  });
});

describe('isSamePrice', () => {
  it('with trailing zeros only, is the same price', () => {
    const next = '5';

    const same = isSamePrice('5.0000', next);

    expect(same).toBe(true);
  });

  it('with a different value, is not the same price', () => {
    const next = '5.25';

    const same = isSamePrice('5.0000', next);

    expect(same).toBe(false);
  });
});

describe('invalidPriceKeys', () => {
  it('with one bad entry and one empty, returns only the bad key', () => {
    const draft = { prices: { seat: 'abc', item: '' }, effectiveDay: '2027-01-01' };

    const keys = invalidPriceKeys(draft);

    expect(keys).toEqual(['seat']);
  });
});

describe('isDraftReady', () => {
  it('with a changed valid price and a day, is ready', () => {
    const draft = { prices: { item: '0.6' }, effectiveDay: '2027-01-01' };

    const ready = isDraftReady(lines, draft);

    expect(ready).toBe(true);
  });

  it('with no day, is not ready', () => {
    const draft = { prices: { item: '0.6' }, effectiveDay: '' };

    const ready = isDraftReady(lines, draft);

    expect(ready).toBe(false);
  });

  it('with no price changed, is not ready', () => {
    const draft = { prices: { item: '0.50' }, effectiveDay: '2027-01-01' };

    const ready = isDraftReady(lines, draft);

    expect(ready).toBe(false);
  });
});
