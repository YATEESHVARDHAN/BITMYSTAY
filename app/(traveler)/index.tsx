import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing } from '@/constants/spacing';
import SearchBar from '@/components/traveler/SearchBar';
import HotelCard from '@/components/traveler/HotelCard';
import FilterPills from '@/components/traveler/FilterPills';
import { getHotels } from '@/api/hotels';
import { amenityFilters } from '@/data/mockHotels';
import { Hotel } from '@/types';
import { useAuth } from '@/hooks/useAuth';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => { getHotels().then(setHotels); }, []);
  const toggle = (v: string) => setSelected((s) => (s.includes(v) ? s.filter((x) => x !== v) : [...s, v]));

  return (
    <ScrollView style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.brand}>bid<Text style={{ color: colors.coral }}>my</Text>stay</Text>
        <View style={styles.topActions}>
          {user ? (
            <Pressable onPress={() => router.push('/dashboard')}><Text style={styles.link}>Dashboard</Text></Pressable>
          ) : (
            <>
              <Pressable onPress={() => router.push('/sign-in')}><Text style={styles.link}>Sign in</Text></Pressable>
              <Pressable onPress={() => router.push('/sign-up')} style={styles.getStarted}><Text style={styles.getStartedText}>Get started</Text></Pressable>
            </>
          )}
        </View>
      </View>

      <View style={styles.hero}>
        <View style={styles.chip}><Text style={styles.chipText}>✨ Booking, reimagined as a conversation</Text></View>
        <Text style={styles.h1}>Stop paying the listed rate.</Text>
        <Text style={styles.heroSub}>Bid My Stay lets you privately offer your price on boutique hotels worldwide. Hotels accept, counter, or pass — you only pay if you both agree.</Text>
        <SearchBar onSearch={() => router.push('/browse')} />
        <FilterPills options={amenityFilters} selected={selected} onToggle={toggle} />
      </View>

      <View style={{ padding: spacing.xl }}>
        <Text style={typography.h2}>Trending stays this week</Text>
        <Text style={styles.sectionSub}>12 curated boutique hotels, all biddable.</Text>
        <View style={styles.grid}>
          {hotels.slice(0, 6).map((h) => <HotelCard key={h.id} hotel={h} />)}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.xl },
  brand: { ...typography.h3, fontSize: 20 },
  topActions: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  link: { ...typography.body, fontWeight: '600' },
  getStarted: { backgroundColor: colors.coral, paddingHorizontal: spacing.lg, paddingVertical: 10, borderRadius: 999 },
  getStartedText: { color: colors.white, fontWeight: '700' },
  hero: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, alignItems: 'center' },
  chip: { backgroundColor: colors.white, paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: 999, marginBottom: spacing.lg },
  chipText: { fontSize: 12, fontWeight: '600', color: colors.text },
  h1: { ...typography.h1, textAlign: 'center', marginBottom: spacing.md },
  heroSub: { ...typography.bodyMuted, textAlign: 'center', maxWidth: 560, marginBottom: spacing.xl },
  sectionSub: { ...typography.bodyMuted, marginBottom: spacing.lg },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.lg },
});