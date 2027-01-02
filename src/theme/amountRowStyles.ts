import { StyleSheet } from 'react-native';

import { GAP_SM } from './billingMetrics';

const LABEL_MIN_WIDTH = 88;

export const amountRowStyles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', alignContent: 'center', columnGap: GAP_SM },
  label: { flexGrow: 1, flexShrink: 1, flexBasis: LABEL_MIN_WIDTH, minWidth: 0 },
  amount: { flexShrink: 0, marginLeft: 'auto' },
});
