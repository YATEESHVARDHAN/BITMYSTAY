import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import PartnerStatCard from '@/components/partner/PartnerStatCard';
import RevenueChart from '@/components/partner/RevenueChart';
import OpportunityCard from '@/components/partner/OpportunityCard';
import Card from '@/components/common/Card';
import { Text } from 'react-native';
import { typography } from '@/constants/typography';
import { getPartnerStats, getRevenueSeries, PartnerStats } from '@/api/partner';

export default function PartnerDashboardScreen() {
  const router = useRouter();
  const [stats, setStats] = useState<PartnerStats | null>(null);
  const [revenue, setRevenue] = useState<number[]>([]);

  useEffect(() => {
    getPartnerStats().then(setStats);
    getRevenueSeries().then(setRevenue);
  }, []);

  if (!stats) return <View style={styles.container} />;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <View style={styles.statsRow}>
        <PartnerStatCard label="Open bids" value={stats.openBids} delta="+12% wk" icon="pricetag-outline" />
        <PartnerStatCard label="Acceptance rate" value={`${stats.acceptanceRate}%`} delta="+4 pts" icon="trending-up-outline" />
        <PartnerStatCard label="Bid revenue" value={`$${stats.bidRevenue}`} delta="MTD" icon="cash-outline" />
        <PartnerStatCard label="Occupancy" value={`${stats.occupancy}%`} delta="this month" icon="bed-outline" />
      </View>

      <View style={styles.midRow}>
        <Card style={{ flex: 2, minWidth: 300 }}>
          <View style={styles.chartHeader}>
            <Text style={typography.h4}>Revenue (14 days)</Text>
            <Text style={styles.detailsLink}>Details →</Text>
          </View>
          <Text style={styles.chartSub}>Accepted bid revenue, daily.</Text>
          <RevenueChart data={revenue} />
        </Card>
        <OpportunityCard openBids={stats.openBids} timeToAccept="6h" onReview={() => router.push('/bids')} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginBottom: spacing.lg },
  midRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  detailsLink: { color: colors.coral, fontWeight: '600', fontSize: 13 },
  chartSub: { color: colors.textMuted, fontSize: 13, marginBottom: spacing.lg },
});