import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing, radius } from '@/constants/spacing';
import HotelCard from '@/components/traveler/HotelCard';
import FilterPills from '@/components/traveler/FilterPills';
import { searchHotels } from '@/api/hotels';
import { amenityFilters } from '@/data/mockHotels';
import { Hotel } from '@/types';

export default function SearchHotelsScreen() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [hotels, setHotels] = useState<Hotel[]>([]);

  useEffect(() => { searchHotels(query, selected).then(setHotels); }, [query, selected]);

  const toggle = (val: string) => setSelected((s) => (s.includes(val) ? s.filter((v) => v !== val) : [...s, val]));

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={17} color={colors.textMuted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search by city, country, or hotel name"
          placeholderTextColor={colors.textLight}
          style={styles.searchInput}
        />
      </View>

      <FilterPills options={amenityFilters} selected={selected} onToggle={toggle} />

      <Text style={styles.count}>{hotels.length} hotels match your search.</Text>

      <View style={styles.grid}>
        {hotels.map((h) => <HotelCard key={h.id} hotel={h} />)}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: radius.pill, paddingHorizontal: spacing.lg, paddingVertical: 12, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.md, gap: 8 },
  searchInput: { flex: 1, fontSize: 15, color: colors.text },
  count: { ...typography.bodyMuted, fontSize: 13, marginBottom: spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.lg },
});