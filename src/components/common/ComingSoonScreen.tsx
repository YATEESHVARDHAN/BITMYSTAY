import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import EmptyState from './EmptyState';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
}

export default function ComingSoonScreen({ icon, title, description }: Props) {
  return (
    <View style={styles.container}>
      <EmptyState icon={icon} title={title} description={description} actionLabel="Notify me when ready" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.xl, justifyContent: 'center', alignItems: 'center' },
});