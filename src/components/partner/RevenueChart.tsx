import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';

export default function RevenueChart({ data }: { data: number[] }) {
  const max = Math.max(...data, 1);
  return (
    <View style={styles.chart}>
      {data.map((v, i) => (
        <View key={i} style={[styles.bar, { height: `${(v / max) * 100}%` }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  chart: { flexDirection: 'row', alignItems: 'flex-end', height: 140, gap: 4 },
  bar: { flex: 1, backgroundColor: '#FBC7C0', borderRadius: 3, minHeight: 4 },
});