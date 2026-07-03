import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing, radius } from '@/constants/spacing';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import HotelCard from '@/components/traveler/HotelCard';
import { useAuth } from '@/hooks/useAuth';
import { getHotels } from '@/api/hotels';
import { Hotel } from '@/types';

export default function DashboardScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const [hotels, setHotels] = useState<Hotel[]>([]);

  useEffect(() => { getHotels().then((h) => setHotels(h.slice(0, 4))); }, []);

  const stats = [
    { label: 'Active bids', value: 0 },
    { label: 'Counter offers', value: 0 },
    { label: 'Upcoming bookings', value: 0 },
    { label: 'Rewards points', value: user?.rewardsPoints ?? 0 },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <View style={styles.statsRow}>
        {stats.map((s) => (
          <Card key={s.label} style={styles.statCard}>
            <Text style={styles.statLabel}>{s.label.toUpperCase()}</Text>
            <Text style={styles.statValue}>{s.value}</Text>
          </Card>
        ))}
      </View>

      <View style={styles.midRow}>
        <Card style={{ flex: 2 }}>
          <Text style={typography.h4}>Recent bids</Text>
          <Text style={styles.mutedSmall}>Your last 5 bids and their status.</Text>
          <View style={{ paddingVertical: spacing.xxl, alignItems: 'center' }}>
            <Text style={styles.mutedSmall}>No bids yet.</Text>
            <Button label="Find a hotel to bid on" variant="outline" size="sm" onPress={() => router.push('/search-hotels')} style={{ marginTop: spacing.md }} />
          </View>
        </Card>
        <Card style={[styles.opportunityCard, { flex: 1 }]}>
          <Text style={styles.oppTitle}>You save more when you bid early.</Text>
          <Text style={styles.oppText}>Hotels accept 67% more bids placed 14+ days in advance.</Text>
          <Button label="Start a new bid" variant="secondary" size="sm" onPress={() => router.push('/search-hotels')} style={{ marginTop: spacing.md }} />
        </Card>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={typography.h4}>Picked for you</Text>
      </View>
      <View style={styles.grid}>
        {hotels.map((h) => <HotelCard key={h.id} hotel={h} />)}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginBottom: spacing.lg },
  statCard: { flex: 1, minWidth: 140 },
  statLabel: { ...typography.label },
  statValue: { ...typography.h2, marginTop: 6 },
  midRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginBottom: spacing.xl },
  mutedSmall: { ...typography.bodyMuted, fontSize: 13 },
  opportunityCard: { backgroundColor: colors.coral, minWidth: 220 },
  oppTitle: { color: colors.white, fontWeight: '700', fontSize: 16, marginBottom: 6 },
  oppText: { color: 'rgba(255,255,255,0.9)', fontSize: 13 },
  sectionHeader: { marginBottom: spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.lg },
});