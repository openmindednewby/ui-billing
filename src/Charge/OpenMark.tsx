import React from 'react';
import { StyleSheet, View } from 'react-native';

export interface OpenMarkProps {
  readonly open: boolean;
  readonly color: string;
}

const BOX = 16;
const HALF = 5;
const TALL = 6;

const styles = StyleSheet.create({
  box: { width: BOX, height: BOX, alignItems: 'center', justifyContent: 'center' },
  triangle: { width: 0, height: 0, borderLeftWidth: HALF, borderRightWidth: HALF, borderLeftColor: 'transparent', borderRightColor: 'transparent' },
});

/** The drawn triangle of a row that opens in place: down when closed, up when open. */
export function OpenMark({ open, color }: OpenMarkProps): React.ReactElement {
  const pointing = open ? { borderBottomWidth: TALL, borderBottomColor: color } : { borderTopWidth: TALL, borderTopColor: color };
  return <View aria-hidden style={styles.box}><View style={[styles.triangle, pointing]} /></View>;
}
