// src/components/traveler/StatCard.tsx
import React from 'react';
import { Text } from 'react-native';
import { typography } from '@/constants/typography';
import Card from '@/components/common/Card';

interface Props { label: string; value: string | number; }

export default function StatCard({ label, value }: Props) {
  return (
    <Card style={{ flex: 1, minWidth: 140 }}>
      <Text style={typography.label}>{label.toUpperCase()}</Text>
      <Text style={[typography.h2, { marginTop: 6 }]}>{value}</Text>
    </Card>
  );
}