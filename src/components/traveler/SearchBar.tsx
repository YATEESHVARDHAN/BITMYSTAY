import React from 'react';
import { View, Text, TextInput, StyleSheet, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';
import { spacing, radius } from '@/constants/spacing';
import Button from '@/components/common/Button';

interface Props { onSearch: () => void; }

export default function SearchBar({ onSearch }: Props) {
  const { width } = useWindowDimensions();
  const isWide = width > 700;
  return (
    <View style={[styles.bar, !isWide && { flexDirection: 'column', alignItems: 'stretch' }]}>
      <View style={[styles.field, { flex: 1.4 }]}>
        <Ionicons name="search-outline" size={16} color={colors.textMuted} />
        <View style={{ marginLeft: 8 }}>
          <Text style={styles.label}>WHERE</Text>
          <TextInput placeholder="City, region, or hotel" placeholderTextColor={colors.textLight} style={styles.input} />
        </View>
      </View>
      <View style={styles.field}>
        <Ionicons name="calendar-outline" size={16} color={colors.textMuted} />
        <View style={{ marginLeft: 8 }}>
          <Text style={styles.label}>WHEN</Text>
          <Text style={styles.input}>Jul 12 — Jul 15</Text>
        </View>
      </View>
      <View style={styles.field}>
        <Ionicons name="people-outline" size={16} color={colors.textMuted} />
        <View style={{ marginLeft: 8 }}>
          <Text style={styles.label}>GUESTS</Text>
          <Text style={styles.input}>2 guests, 1 room</Text>
        </View>
      </View>
      <Button label="Bid My Stay" onPress={onSearch} style={!isWide ? { marginTop: spacing.sm } : {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: radius.pill, padding: spacing.sm, gap: spacing.sm, borderWidth: 1, borderColor: colors.border },
  field: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, paddingVertical: 6, flex: 1 },
  label: { fontSize: 10, fontWeight: '700', color: colors.textMuted, letterSpacing: 0.5 },
  input: { fontSize: 14, color: colors.text, marginTop: 2 },
});