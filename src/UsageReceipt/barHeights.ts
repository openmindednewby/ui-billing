export interface DailyCount {
  readonly day: string;
  readonly count: number;
}

/** Bar heights in px scaled to the largest count; a non-zero count is never below one px. */
export function barHeights(counts: readonly DailyCount[], maxHeight: number): number[] {
  const peak = counts.reduce((max, entry) => Math.max(max, entry.count), 0);
  if (peak <= 0) return counts.map(() => 0);
  return counts.map((entry) => (entry.count <= 0 ? 0 : Math.max(1, Math.round((entry.count / peak) * maxHeight))));
}
