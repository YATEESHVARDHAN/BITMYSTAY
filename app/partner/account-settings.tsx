import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing } from '@/constants/spacing';
import Card from '@/components/common/Card';
import PersonalPanel from '@/components/settings/PersonalPanel';
import PreferencesPanel from '@/components/settings/PreferencesPanel';
import SecurityPanel from '@/components/settings/SecurityPanel';
import PaymentPanel from '@/components/settings/PaymentPanel';
import PrivacyPanel from '@/components/settings/PrivacyPanel';
import NotificationsPanel from '@/components/settings/NotificationsPanel';
import SupportPanel from '@/components/settings/SupportPanel';

const TABS = [
  { key: 'personal', label: 'Personal', Panel: PersonalPanel },
  { key: 'preferences', label: 'Preferences', Panel: PreferencesPanel },
  { key: 'security', label: 'Security', Panel: SecurityPanel },
  { key: 'payment', label: 'Payment', Panel: PaymentPanel },
  { key: 'privacy', label: 'Privacy', Panel: PrivacyPanel },
  { key: 'notifications', label: 'Notifications', Panel: NotificationsPanel },
  { key: 'support', label: 'Support', Panel: SupportPanel },
];

export default function PartnerAccountSettingsScreen() {
  const [active, setActive] = useState('personal');
  const { width } = useWindowDimensions();
  const isWide = width > 700;
  const ActivePanel = TABS.find((t) => t.key === active)!.Panel;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <View style={[styles.layout, !isWide && { flexDirection: 'column' }]}>
        <Card padded={false} style={[styles.tabsCard, isWide ? { width: 180 } : { marginBottom: spacing.lg }]}>
          {TABS.map((t) => (
            <Pressable key={t.key} onPress={() => setActive(t.key)} style={[styles.tabRow, active === t.key && styles.tabRowActive]}>
              <Text style={[styles.tabLabel, active === t.key && styles.tabLabelActive]}>{t.label}</Text>
            </Pressable>
          ))}
        </Card>
        <Card style={{ flex: 1 }}><ActivePanel /></Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  layout: { flexDirection: 'row', gap: spacing.lg },
  tabsCard: { paddingVertical: spacing.sm },
  tabRow: { paddingVertical: 10, paddingHorizontal: spacing.lg },
  tabRowActive: { backgroundColor: colors.chip },
  tabLabel: { ...typography.bodyMuted, fontSize: 14 },
  tabLabelActive: { color: colors.text, fontWeight: '600' },
});