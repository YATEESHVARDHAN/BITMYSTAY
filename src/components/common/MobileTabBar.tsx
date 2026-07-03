import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Modal, ScrollView } from 'react-native';
import { usePathname, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { NavItem } from '@/types';

interface Props { tabs: NavItem[]; moreItems: NavItem[]; }

export default function MobileTabBar({ tabs, moreItems }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <>
      <View style={styles.bar}>
        {tabs.map((tab) => {
          const active = tab.key === 'more' ? moreOpen : pathname === tab.href;
          const onPress = () => (tab.key === 'more' ? setMoreOpen(true) : router.push(tab.href as any));
          return (
            <Pressable key={tab.key} onPress={onPress} style={styles.tab}>
              <Ionicons name={tab.icon as any} size={21} color={active ? colors.coral : colors.textMuted} />
              <Text style={[styles.label, { color: active ? colors.coral : colors.textMuted }]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <Modal visible={moreOpen} animationType="slide" transparent onRequestClose={() => setMoreOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setMoreOpen(false)} />
        <View style={styles.sheet}>
          <View style={styles.sheetHandle} />
          <ScrollView>
            {moreItems.map((item) => (
              <Pressable
                key={item.key}
                style={styles.moreRow}
                onPress={() => { setMoreOpen(false); router.push(item.href as any); }}
              >
                <Ionicons name={item.icon as any} size={19} color={colors.text} />
                <Text style={styles.moreLabel}>{item.label}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.white, paddingTop: 8, paddingBottom: 20 },
  tab: { flex: 1, alignItems: 'center', gap: 3 },
  label: { fontSize: 11, fontWeight: '600' },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)' },
  sheet: { backgroundColor: colors.white, borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.xxl, maxHeight: '70%' },
  sheetHandle: { width: 40, height: 4, borderRadius: 2, backgroundColor: colors.border, alignSelf: 'center', marginBottom: spacing.lg },
  moreRow: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.borderLight },
  moreLabel: { fontSize: 15, color: colors.text, fontWeight: '500' },
});