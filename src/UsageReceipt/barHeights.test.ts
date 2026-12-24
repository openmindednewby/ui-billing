import { barHeights } from './barHeights';

describe('barHeights', () => {
  it('with counts, scales the peak to the full height', () => {
    const counts = [{ day: '1', count: 2 }, { day: '2', count: 4 }];

    const heights = barHeights(counts, 40);

    expect(heights).toEqual([20, 40]);
  });

  it('with all zero counts, returns zero heights', () => {
    const counts = [{ day: '1', count: 0 }];

    const heights = barHeights(counts, 40);

    expect(heights).toEqual([0]);
  });

  it('with a tiny count beside a large one, keeps at least one px', () => {
    const counts = [{ day: '1', count: 1 }, { day: '2', count: 1000 }];

    const heights = barHeights(counts, 40);

    expect(heights[0]).toBe(1);
  });
});
