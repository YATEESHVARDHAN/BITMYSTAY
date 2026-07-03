import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import Pill from '@/components/common/Pill';

interface Props { options: string[]; selected: string[]; onToggle: (val: string) => void; }

export default function FilterPills({ options, selected, onToggle }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>
      <View style={styles.row}>
        {options.map((opt) => (
          <Pill key={opt} label={opt} active={selected.includes(opt)} onPress={() => onToggle(opt)} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { marginBottom: 12 },
  row: { flexDirection: 'row' },
});