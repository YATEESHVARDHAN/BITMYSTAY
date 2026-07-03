import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing, radius } from '@/constants/spacing';
import EmptyState from '@/components/common/EmptyState';

const TABS = ['Open', 'Counter offers', 'Accepted', 'Rejected', 'Closed', 'Missed'];

export default function BidManagementScreen() {
  const [tab, setTab] = useState('Open');
  const [query, setQuery] = useState('');

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <View style={styles.searchRow}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={16} color={colors.textMuted} />
          <TextInput value={query} onChangeText={setQuery} placeholder="Search by hotel or guest..." placeholderTextColor={colors.textLight} style={styles.searchInput} />
        </View>
        <Text style={styles.count}>0 of 0 bids</Text>
      </View>

      <View style={styles.tabsRow}>
        {TABS.map((t) => (
          <Pressable key={t} onPress={() => setTab(t)} style={[styles.tabPill, tab === t && styles.tabPillActive]}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t}</Text>
          </Pressable>
        ))}
      </View>

      <EmptyState icon="pricetag-outline" title={`No ${tab.toLowerCase()} bids`} description="They'll appear here the moment a guest submits one." />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  searchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.lg, flexWrap: 'wrap', gap: spacing.sm },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: radius.pill, paddingHorizontal: spacing.lg, paddingVertical: 10, borderWidth: 1, borderColor: colors.border, gap: 8, flex: 1, minWidth: 220 },
  searchInput: { flex: 1, fontSize: 14, color: colors.text },
  count: { ...typography.bodyMuted, fontSize: 13 },
  tabsRow: { flexDirection: 'row', flexWrap: 'wrap', backgroundColor: colors.chip, borderRadius: radius.pill, padding: 4, marginBottom: spacing.xl, alignSelf: 'flex-start' },
  tabPill: { paddingHorizontal: spacing.lg, paddingVertical: 8, borderRadius: radius.pill },
  tabPillActive: { backgroundColor: colors.white },
  tabText: { ...typography.small, fontWeight: '600', color: colors.textMuted },
  tabTextActive: { color: colors.text },
});