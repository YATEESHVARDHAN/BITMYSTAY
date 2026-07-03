import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { colors } from '@/constants/colors';
import { radius, spacing } from '@/constants/spacing';

interface CardProps { children: React.ReactNode; style?: StyleProp<ViewStyle>; padded?: boolean; }

export default function Card({ children, style, padded = true }: CardProps) {
  return <View style={[styles.card, padded && { padding: spacing.xl }, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: radius.lg, shadowColor: colors.shadow, shadowOpacity: 1, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
});