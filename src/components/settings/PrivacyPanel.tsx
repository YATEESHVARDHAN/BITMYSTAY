import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { typography } from '@/constants/typography';
import { spacing } from '@/constants/spacing';
import EmptyState from '@/components/common/EmptyState';

export default function PrivacyPanel() {
  return (
    <View>
      <Text style={typography.h4}>Privacy</Text>
      <Text style={styles.desc}>Control what's shared and how your data is used.</Text>
      <EmptyState icon="lock-closed-outline" title="Privacy controls" description="Data export, deletion requests, and sharing preferences land here." actionLabel="Notify me when ready" />
    </View>
  );
}

const styles = StyleSheet.create({
  desc: { ...typography.bodyMuted, fontSize: 13, marginTop: 4, marginBottom: spacing.lg },
});