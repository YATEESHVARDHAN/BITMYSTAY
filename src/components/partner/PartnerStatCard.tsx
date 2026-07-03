import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing } from '@/constants/spacing';
import Card from '@/components/common/Card';

interface Props { label: string; value: string | number; delta?: string; icon: keyof typeof Ionicons.glyphMap; }

export default function PartnerStatCard({ label, value, delta, icon }: Props) {
  return (
    <Card style={styles.card}>
      <View style={styles.iconWrap}><Ionicons name={icon} size={16} color={colors.coral} /></View>
      <Text style={styles.label}>{label.toUpperCase()}</Text>
      <Text style={styles.value}>{value}</Text>
      {delta ? <Text style={styles.delta}>{delta}</Text> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minWidth: 150 },
  iconWrap: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#FDE7E4', alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm },
  label: { ...typography.label },
  value: { ...typography.h2, marginTop: 4 },
  delta: { color: colors.success, fontSize: 12, fontWeight: '600', marginTop: 4 },
});