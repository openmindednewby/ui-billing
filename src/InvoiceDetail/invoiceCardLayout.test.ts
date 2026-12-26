import { invoiceCardLayout } from './invoiceCardLayout';

describe('invoiceCardLayout', () => {
  it('stacked on a narrow page, takes its content height instead of a flex share', () => {
    const wide = false;

    const style = invoiceCardLayout(wide);

    expect(style.flex).toBeUndefined();
  });

  it('side by side on a wide page, shares the row width', () => {
    const wide = true;

    const style = invoiceCardLayout(wide);

    expect(style).toEqual({ flex: 1, minWidth: 0 });
  });
});
