import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { typography } from '@/constants/typography';
import { spacing } from '@/constants/spacing';
import EmptyState from '@/components/common/EmptyState';

export default function PaymentPanel() {
  return (
    <View>
      <Text style={typography.h4}>Payment methods</Text>
      <Text style={styles.desc}>Cards and billing details used for accepted bids.</Text>
      <EmptyState icon="card-outline" title="No payment methods yet" description="Add a card when your first bid gets accepted." actionLabel="Notify me when ready" />
    </View>
  );
}

const styles = StyleSheet.create({
  desc: { ...typography.bodyMuted, fontSize: 13, marginTop: 4, marginBottom: spacing.lg },
});