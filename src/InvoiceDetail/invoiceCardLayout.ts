import type { ViewStyle } from 'react-native';

const SIDE_BY_SIDE: ViewStyle = { flex: 1, minWidth: 0 };
const STACKED: ViewStyle = { alignSelf: 'stretch' };

/** A card shares the row width when side by side; stacked it keeps its content height so nothing spills out. */
export function invoiceCardLayout(wide: boolean): ViewStyle {
  return wide ? SIDE_BY_SIDE : STACKED;
}
