import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing, radius } from '@/constants/spacing';
import EmptyState from '@/components/common/EmptyState';

const TABS = ['Active', 'Counter offers', 'Accepted', 'Rejected', 'Closed'];

export default function MyBidsScreen() {
  const [tab, setTab] = useState('Active');
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <View style={styles.tabsRow}>
        {TABS.map((t) => (
          <Pressable key={t} onPress={() => setTab(t)} style={[styles.tabPill, tab === t && styles.tabPillActive]}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t}</Text>
          </Pressable>
        ))}
      </View>

      <EmptyState
        icon="pricetag-outline"
        title={`No ${tab.toLowerCase()} bids`}
        description="Find a hotel you love and place your first bid."
        actionLabel="Find a hotel"
        onAction={() => router.push('/search-hotels')}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  tabsRow: { flexDirection: 'row', flexWrap: 'wrap', backgroundColor: colors.chip, borderRadius: radius.pill, padding: 4, marginBottom: spacing.xl, alignSelf: 'flex-start' },
  tabPill: { paddingHorizontal: spacing.lg, paddingVertical: 8, borderRadius: radius.pill },
  tabPillActive: { backgroundColor: colors.white },
  tabText: { ...typography.small, fontWeight: '600', color: colors.textMuted },
  tabTextActive: { color: colors.text },
});