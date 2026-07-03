import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { typography } from '@/constants/typography';
import { spacing } from '@/constants/spacing';
import EmptyState from '@/components/common/EmptyState';

export default function SupportPanel() {
  return (
    <View>
      <Text style={typography.h4}>Support</Text>
      <Text style={styles.desc}>Reach our travel concierge any time, day or night.</Text>
      <EmptyState icon="help-circle-outline" title="Support" description="Live chat and ticketing land here." actionLabel="Notify me when ready" />
    </View>
  );
}

const styles = StyleSheet.create({
  desc: { ...typography.bodyMuted, fontSize: 13, marginTop: 4, marginBottom: spacing.lg },
});