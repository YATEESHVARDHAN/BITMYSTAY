import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { radius, spacing } from '@/constants/spacing';
import Button from './Button';

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap; title: string; description?: string;
  actionLabel?: string; onAction?: () => void;
}

export default function EmptyState({ icon = 'sparkles-outline', title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}><Ionicons name={icon} size={24} color={colors.coral} /></View>
      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
      {actionLabel ? <Button label={actionLabel} onPress={onAction} variant="outline" style={{ marginTop: spacing.lg }} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { borderWidth: 1, borderColor: colors.border, borderStyle: 'dashed', borderRadius: radius.lg, paddingVertical: spacing.xxxl, paddingHorizontal: spacing.xl, alignItems: 'center', justifyContent: 'center' },
  iconWrap: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FDE7E4', alignItems: 'center', justifyContent: 'center', marginBottom: spacing.lg },
  title: { ...typography.h4, marginBottom: spacing.xs, textAlign: 'center' },
  description: { ...typography.bodyMuted, textAlign: 'center', maxWidth: 340 },
});