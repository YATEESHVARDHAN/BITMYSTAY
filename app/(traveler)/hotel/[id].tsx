import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing, radius } from '@/constants/spacing';
import Card from '@/components/common/Card';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import StarRating from '@/components/common/StarRating';
import Pill from '@/components/common/Pill';
import { getHotelById } from '@/api/hotels';
import { placeBid } from '@/api/bids';
import { Hotel } from '@/types';

export default function HotelDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => { if (id) getHotelById(id).then((h) => setHotel(h || null)); }, [id]);

  const handleBid = async () => {
  if (!hotel || !amount) return;
  if (!user) {
    router.push({ pathname: '/sign-up', params: { redirect: `/hotel/${hotel.id}`, pendingAmount: amount, pendingNote: note } });
    return;
  }
  setSubmitting(true);
  try {
    await placeBid({ hotelId: hotel.id, hotelName: hotel.name, amount: Number(amount), note });
    setSubmitted(true);
  } finally { setSubmitting(false); }
};

  if (!hotel) return <View style={styles.container} />;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <Image source={{ uri: hotel.imageUrl }} style={styles.hero} />
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={typography.h2}>{hotel.name}</Text>
          <Text style={styles.tagline}>{hotel.tagline}</Text>
          <Text style={styles.location}>{hotel.location}</Text>
        </View>
        <StarRating rating={hotel.rating} />
      </View>

      <View style={styles.pillRow}>
        {hotel.amenities.map((a) => <Pill key={a} label={a} />)}
      </View>

      <Card style={{ marginTop: spacing.xl, maxWidth: 480 }}>
        <Text style={typography.h4}>Place your bid</Text>
        <Text style={styles.desc}>Listed at ${hotel.listedPrice}/night · Hotels typically accept bids from ${hotel.bidFrom}.</Text>
        {submitted ? (
          <Text style={styles.success}>Your bid was sent. You'll hear back within 48 hours.</Text>
        ) : (
          <>
            <Input label="Your price per night ($)" value={amount} onChangeText={setAmount} keyboardType="numeric" />
            <Input label="Note to hotel (optional)" value={note} onChangeText={setNote} multiline numberOfLines={3} placeholder="Explain why you're traveling..." />
            <Button label="Submit bid" onPress={handleBid} loading={submitting} fullWidth />
          </>
        )}
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  hero: { width: '100%', height: 260, borderRadius: radius.lg, marginBottom: spacing.lg },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  tagline: { ...typography.bodyMuted, marginTop: 4 },
  location: { ...typography.small, marginTop: 4 },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.md },
  desc: { ...typography.bodyMuted, fontSize: 13, marginVertical: spacing.md },
  success: { color: colors.success, fontWeight: '600', paddingVertical: spacing.lg },
});