import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { usePathname, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing, radius } from '@/constants/spacing';
import { NavItem } from '@/types';
import { useAuth } from '@/hooks/useAuth';
import Avatar from './Avatar';

interface Props { navItems: NavItem[]; children: React.ReactNode; brand?: string; }

export default function WebSidebarLayout({ navItems, children, brand = 'bidmystay' }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  const sections = Array.from(new Set(navItems.map((n) => n.section || '')));

  return (
    <View style={styles.root}>
      <View style={styles.sidebar}>
        <View style={styles.brandRow}>
          <View style={styles.logoDot} />
          <Text style={styles.brand}>
            bid<Text style={{ color: colors.coral }}>my</Text>stay
          </Text>
        </View>
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          {sections.map((section) => (
            <View key={section || 'none'} style={{ marginBottom: spacing.lg }}>
              {section ? <Text style={styles.sectionLabel}>{section}</Text> : null}
              {navItems.filter((n) => (n.section || '') === section).map((item) => {
                const active = pathname === item.href;
                return (
                  <Pressable key={item.key} onPress={() => router.push(item.href as any)} style={[styles.navItem, active && styles.navItemActive]}>
                    <Ionicons name={item.icon as any} size={17} color={active ? colors.coral : colors.textMuted} />
                    <Text style={[styles.navLabel, active && { color: colors.text, fontWeight: '600' }]}>{item.label}</Text>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </ScrollView>
        <Pressable onPress={signOut} style={styles.signOut}>
          <Ionicons name="log-out-outline" size={16} color={colors.coral} />
          <Text style={styles.signOutText}>Sign out</Text>
        </Pressable>
      </View>
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, flexDirection: 'row', backgroundColor: colors.background, minHeight: '100%' as any },
  sidebar: { width: 240, backgroundColor: colors.white, borderRightWidth: 1, borderRightColor: colors.border, paddingVertical: spacing.xl, paddingHorizontal: spacing.lg },
  brandRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xl, paddingHorizontal: spacing.sm },
  logoDot: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#FDE7E4', marginRight: 8 },
  brand: { ...typography.h4, fontSize: 17 },
  sectionLabel: { ...typography.label, marginLeft: spacing.sm, marginBottom: spacing.xs, textTransform: 'uppercase' },
  navItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 9, paddingHorizontal: spacing.sm, borderRadius: radius.sm, gap: 10 },
  navItemActive: { backgroundColor: colors.chip },
  navLabel: { ...typography.bodyMuted, fontSize: 14 },
  signOut: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: spacing.sm, paddingTop: spacing.md },
  signOutText: { color: colors.coral, fontWeight: '600', fontSize: 13 },
  content: { flex: 1, backgroundColor: colors.background },
});