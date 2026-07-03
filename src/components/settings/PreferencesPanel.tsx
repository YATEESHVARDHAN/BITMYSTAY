import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { typography } from '@/constants/typography';
import { spacing } from '@/constants/spacing';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';

export default function PreferencesPanel() {
  const [language, setLanguage] = useState('English');
  const [currency, setCurrency] = useState('USD');
  const [timezone, setTimezone] = useState('UTC');
  const [theme, setTheme] = useState('System');

  return (
    <View>
      <Text style={typography.h4}>Account preferences</Text>
      <Text style={styles.desc}>Language, currency, time zone, theme.</Text>
      <View style={styles.row}>
        <Input label="Language" value={language} onChangeText={setLanguage} containerStyle={{ flex: 1, marginRight: spacing.sm }} />
        <Input label="Currency" value={currency} onChangeText={setCurrency} containerStyle={{ flex: 1 }} />
      </View>
      <View style={styles.row}>
        <Input label="Time zone" value={timezone} onChangeText={setTimezone} containerStyle={{ flex: 1, marginRight: spacing.sm }} />
        <Input label="Theme" value={theme} onChangeText={setTheme} containerStyle={{ flex: 1 }} />
      </View>
      <Button label="Save preferences" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  desc: { ...typography.bodyMuted, fontSize: 13, marginTop: 4, marginBottom: spacing.lg },
  row: { flexDirection: 'row' },
});