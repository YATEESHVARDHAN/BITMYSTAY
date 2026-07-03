import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing } from '@/constants/spacing';
import HotelCard from '@/components/traveler/HotelCard';
import FilterPills from '@/components/traveler/FilterPills';
import { getHotels } from '@/api/hotels';
import { amenityFilters } from '@/data/mockHotels';
import { Hotel } from '@/types';

export default function BrowseScreen() {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  useEffect(() => { getHotels().then(setHotels); }, []);
  const toggle = (v: string) => setSelected((s) => (s.includes(v) ? s.filter((x) => x !== v) : [...s, v]));
  const filtered = hotels.filter((h) => selected.every((a) => h.amenities.includes(a)));

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <Text style={typography.h2}>Browse all stays</Text>
      <FilterPills options={amenityFilters} selected={selected} onToggle={toggle} />
      <Text style={styles.count}>{filtered.length} hotels match your search.</Text>
      <View style={styles.grid}>
        {filtered.map((h) => <HotelCard key={h.id} hotel={h} />)}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  count: { ...typography.bodyMuted, fontSize: 13, marginBottom: spacing.md, marginTop: spacing.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.lg },
});