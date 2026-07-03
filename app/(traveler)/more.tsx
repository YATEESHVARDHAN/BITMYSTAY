import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing } from '@/constants/spacing';
import { travelerNav } from '@/constants/navItems';
import { useAuth } from '@/hooks/useAuth';

export default function TravelerMoreScreen() {
  const router = useRouter();
  const { signOut } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <Text style={typography.h3}>More</Text>
      <View style={{ marginTop: spacing.lg }}>
        {travelerNav.map((item) => (
          <Pressable key={item.key} style={styles.row} onPress={() => router.push(item.href as any)}>
            <Ionicons name={item.icon as any} size={19} color={colors.text} />
            <Text style={styles.label}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textLight} style={{ marginLeft: 'auto' }} />
          </Pressable>
        ))}
        <Pressable style={styles.row} onPress={signOut}>
          <Ionicons name="log-out-outline" size={19} color={colors.coral} />
          <Text style={[styles.label, { color: colors.coral }]}>Sign out</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.borderLight },
  label: { fontSize: 15, color: colors.text, fontWeight: '500' },
});