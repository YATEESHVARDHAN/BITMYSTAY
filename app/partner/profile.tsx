import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing } from '@/constants/spacing';
import Card from '@/components/common/Card';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';

export default function HotelProfileScreen() {
  const [name, setName] = useState('');
  const [type, setType] = useState('Boutique');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [gst, setGst] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <Card style={{ maxWidth: 620, marginBottom: spacing.lg }}>
        <Text style={typography.h4}>Hotel information</Text>
        <Text style={styles.desc}>Shown to guests on your listing.</Text>
        <Input label="Hotel name" value={name} onChangeText={setName} />
        <View style={styles.row}>
          <Input label="Hotel type" value={type} onChangeText={setType} containerStyle={{ flex: 1, marginRight: spacing.sm }} />
          <Input label="Contact phone" value={phone} onChangeText={setPhone} containerStyle={{ flex: 1 }} keyboardType="phone-pad" />
        </View>
        <View style={styles.row}>
          <Input label="Contact email" value={email} onChangeText={setEmail} containerStyle={{ flex: 1, marginRight: spacing.sm }} keyboardType="email-address" />
          <Input label="GST / tax #" value={gst} onChangeText={setGst} containerStyle={{ flex: 1 }} />
        </View>
        <View style={styles.row}>
          <Input label="City" value={city} onChangeText={setCity} containerStyle={{ flex: 1, marginRight: spacing.sm }} />
          <Input label="Country" value={country} onChangeText={setCountry} containerStyle={{ flex: 1 }} />
        </View>
        <Input label="Address" value={address} onChangeText={setAddress} />
        <Input label="Description" value={description} onChangeText={setDescription} multiline numberOfLines={4} />
        <Button label="Save hotel profile" loading={saving} onPress={() => setSaving(false)} />
      </Card>

      <Card style={{ maxWidth: 620, marginBottom: spacing.lg }}>
        <Text style={typography.h4}>Business information</Text>
        <Text style={styles.desc}>Bank account, payment methods, and tax details. Coming soon.</Text>
      </Card>
      <Card style={{ maxWidth: 620 }}>
        <Text style={typography.h4}>Staff management</Text>
        <Text style={styles.desc}>Invite team members with roles and permissions. Coming soon.</Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  desc: { ...typography.bodyMuted, fontSize: 13, marginTop: 4, marginBottom: spacing.lg },
  row: { flexDirection: 'row' },
});