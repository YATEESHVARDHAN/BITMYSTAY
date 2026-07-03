import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing, radius } from '@/constants/spacing';
import { Hotel } from '@/types';
import StarRating from '@/components/common/StarRating';
import { Ionicons } from '@expo/vector-icons';

export default function HotelCard({ hotel }: { hotel: Hotel }) {
  const router = useRouter();
  return (
    <Pressable style={styles.card} onPress={() => router.push(`/hotel/${hotel.id}` as any)}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: hotel.imageUrl }} style={styles.image} />
        <View style={styles.categoryBadge}><Text style={styles.categoryText}>{hotel.category}</Text></View>
        <View style={styles.bidBadge}><Text style={styles.bidText}>Bid from ${hotel.bidFrom}</Text></View>
      </View>
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.name} numberOfLines={1}>{hotel.name}</Text>
          <StarRating rating={hotel.rating} />
        </View>
        <Text style={styles.tagline} numberOfLines={1}>{hotel.tagline}</Text>
        <View style={styles.locRow}>
          <Ionicons name="location-outline" size={12} color={colors.textMuted} />
          <Text style={styles.location}>{hotel.location}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.strike}>${hotel.listedPrice}</Text>
          <Text style={styles.perNight}>listed/night</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: radius.lg, overflow: 'hidden', marginBottom: spacing.lg, flex: 1, minWidth: 260, maxWidth: 340 },
  imageWrap: { height: 160, backgroundColor: '#111', position: 'relative' },
  image: { width: '100%', height: '100%' },
  categoryBadge: { position: 'absolute', top: 10, left: 10, backgroundColor: 'rgba(255,255,255,0.9)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.pill },
  categoryText: { fontSize: 11, fontWeight: '600', color: colors.text },
  bidBadge: { position: 'absolute', top: 10, right: 10, backgroundColor: colors.coral, paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.pill },
  bidText: { fontSize: 11, fontWeight: '700', color: colors.white },
  body: { padding: spacing.lg },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { ...typography.h4, fontSize: 15, flex: 1, marginRight: 6 },
  tagline: { ...typography.bodyMuted, fontSize: 13, marginTop: 2 },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 },
  location: { ...typography.small, fontSize: 12 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.sm },
  strike: { textDecorationLine: 'line-through', color: colors.textLight, fontSize: 13 },
  perNight: { fontSize: 12, color: colors.textMuted },
});