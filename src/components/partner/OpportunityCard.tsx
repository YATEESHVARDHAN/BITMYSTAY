import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';

interface Props { openBids: number; timeToAccept: string; onReview: () => void; }

export default function OpportunityCard({ openBids, timeToAccept, onReview }: Props) {
  return (
    <Card style={styles.card}>
      <Text style={styles.title}>Tonight's opportunity</Text>
      <Text style={styles.text}>You have {openBids} open bids waiting for a response. Average time-to-accept is {timeToAccept}.</Text>
      <Button label="Review bids" variant="secondary" size="sm" onPress={onReview} style={{ marginTop: spacing.md, backgroundColor: colors.white }} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minWidth: 220, backgroundColor: colors.navy },
  title: { color: colors.white, fontWeight: '700', fontSize: 15, marginBottom: 6 },
  text: { color: 'rgba(255,255,255,0.75)', fontSize: 13 },
});