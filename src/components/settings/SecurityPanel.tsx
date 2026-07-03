import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { typography } from '@/constants/typography';
import { spacing, radius } from '@/constants/spacing';
import { colors } from '@/constants/colors';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import EmptyState from '@/components/common/EmptyState';

export default function SecurityPanel() {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');

  return (
    <View style={{ gap: spacing.lg }}>
      <Card>
        <Text style={typography.h4}>Password</Text>
        <Text style={styles.desc}>Choose a strong password and update it often.</Text>
        <View style={styles.row}>
          <Input label="Current password" value={current} onChangeText={setCurrent} secureTextEntry containerStyle={{ flex: 1, marginRight: spacing.sm }} />
          <Input label="New password" value={next} onChangeText={setNext} secureTextEntry containerStyle={{ flex: 1 }} />
        </View>
        <Button label="Update password" onPress={() => {}} variant="outline" />
      </Card>

      <Card>
        <Text style={typography.h4}>Two-factor authentication</Text>
        <Text style={styles.desc}>Add a code from your phone to every sign in.</Text>
        <View style={styles.twoFaRow}>
          <Text style={{ fontWeight: '600' }}>Authenticator app</Text>
          <Button label="Set up" size="sm" variant="outline" onPress={() => {}} />
        </View>
      </Card>

      <Card>
        <Text style={typography.h4}>Active sessions</Text>
        <Text style={styles.desc}>Devices currently signed in.</Text>
        <EmptyState icon="key-outline" title="No other active sessions" description="Sign in from another device to see it here." />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  desc: { ...typography.bodyMuted, fontSize: 13, marginTop: 4, marginBottom: spacing.lg },
  row: { flexDirection: 'row' },
  twoFaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: spacing.md },
});