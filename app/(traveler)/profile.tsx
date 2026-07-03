import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing } from '@/constants/spacing';
import Card from '@/components/common/Card';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import Avatar from '@/components/common/Avatar';
import { useAuth } from '@/hooks/useAuth';

export default function ProfileScreen() {
  const { user, updateUser } = useAuth();
  const [mobile, setMobile] = useState(user?.mobile || '');
  const [dob, setDob] = useState(user?.dateOfBirth || '');
  const [gender, setGender] = useState(user?.gender || '');
  const [country, setCountry] = useState(user?.country || '');
  const [address, setAddress] = useState(user?.address || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try { await updateUser({ mobile, dateOfBirth: dob, gender, country, address }); }
    finally { setSaving(false); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <Card style={{ maxWidth: 620 }}>
        <View style={styles.headerRow}>
          <Avatar firstName={user?.firstName} lastName={user?.lastName} size={56} />
          <View style={{ marginLeft: spacing.md }}>
            <Text style={typography.h4}>{user?.firstName} {user?.lastName}</Text>
            <Text style={styles.email}>{user?.email}</Text>
          </View>
        </View>

        <View style={styles.row}>
          <Input label="First name" value={user?.firstName} editable={false} containerStyle={{ flex: 1, marginRight: spacing.sm }} />
          <Input label="Last name" value={user?.lastName} editable={false} containerStyle={{ flex: 1 }} />
        </View>
        <View style={styles.row}>
          <Input label="Mobile" value={mobile} onChangeText={setMobile} containerStyle={{ flex: 1, marginRight: spacing.sm }} keyboardType="phone-pad" />
          <Input label="Date of birth" value={dob} onChangeText={setDob} containerStyle={{ flex: 1 }} placeholder="dd-mm-yyyy" />
        </View>
        <View style={styles.row}>
          <Input label="Gender" value={gender} onChangeText={setGender} containerStyle={{ flex: 1, marginRight: spacing.sm }} />
          <Input label="Country" value={country} onChangeText={setCountry} containerStyle={{ flex: 1 }} />
        </View>
        <Input label="Address" value={address} onChangeText={setAddress} multiline numberOfLines={3} />

        <Button label="Save changes" onPress={handleSave} loading={saving} />
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xl },
  email: { ...typography.bodyMuted, fontSize: 13 },
  row: { flexDirection: 'row' },
});