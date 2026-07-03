import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';
import { radius, spacing } from '@/constants/spacing';

interface PillProps { label: string; active?: boolean; onPress?: () => void; variant?: 'light' | 'dark'; }

export default function Pill({ label, active, onPress, variant = 'light' }: PillProps) {
  const isDark = variant === 'dark';
  return (
    <Pressable onPress={onPress} style={[styles.pill, { backgroundColor: active ? (isDark ? colors.chipDark : colors.text) : colors.chip }]}>
      <Text style={[styles.text, { color: active ? colors.white : colors.text }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: { paddingHorizontal: spacing.lg, paddingVertical: 8, borderRadius: radius.pill, marginRight: spacing.sm, marginBottom: spacing.sm },
  text: { fontSize: 13, fontWeight: '500' },
});