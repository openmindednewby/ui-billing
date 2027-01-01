import { screen } from '@testing-library/react';

import { DESKTOP, PHONE, showAt } from '../__testing__/showAt';
import { BillPreview } from './BillPreview';

const show = (width: number): void => void showAt(
  width,
  <BillPreview added={{ label: 'New: Setup work', amount: '300.00' }} before={{ label: 'Bill now', amount: '2570.00' }} currency="EUR" lines={[{ key: 'fee', label: 'Fee', amount: '2000.00' }]} testID="bill" title="January" total={{ label: 'New total', amount: '2870.00' }} />,
);

describe('BillPreview', () => {
  it.each([
    [DESKTOP, 'JanuaryFee2,000.00 EURNew: Setup work300.00 EURNew total2,870.00 EUR'],
    [PHONE, 'Bill now2,570.00 EURNew: Setup work300.00 EURNew total2,870.00 EUR'],
  ])('at %i, reads %s', (width, expected) => {
    show(width);

    expect(screen.getByTestId('bill')).toHaveTextContent(expected);
  });
});
