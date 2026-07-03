import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { typography } from '@/constants/typography';
import { spacing } from '@/constants/spacing';
import { colors } from '@/constants/colors';

export default function PersonalPanel() {
  return (
    <View>
      <Text style={typography.h4}>Personal information</Text>
      <Text style={styles.desc}>All details from signup, editable any time.</Text>
      <Text style={styles.body}>Manage from the Profile page — first name, last name, phone, date of birth, gender, country, address, and avatar.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  desc: { ...typography.bodyMuted, fontSize: 13, marginTop: 4, marginBottom: spacing.lg },
  body: { ...typography.body, fontSize: 14, color: colors.textMuted },
});