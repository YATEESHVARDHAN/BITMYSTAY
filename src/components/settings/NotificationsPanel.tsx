import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { typography } from '@/constants/typography';
import { spacing } from '@/constants/spacing';
import EmptyState from '@/components/common/EmptyState';

export default function NotificationsPanel() {
  return (
    <View>
      <Text style={typography.h4}>Notification settings</Text>
      <Text style={styles.desc}>Choose what you get notified about, and where.</Text>
      <EmptyState icon="notifications-outline" title="Notification preferences" description="Email, push and SMS toggles land here." actionLabel="Notify me when ready" />
    </View>
  );
}

const styles = StyleSheet.create({
  desc: { ...typography.bodyMuted, fontSize: 13, marginTop: 4, marginBottom: spacing.lg },
});