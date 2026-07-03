import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing } from '@/constants/spacing';
import Avatar from './Avatar';
import { useAuth } from '@/hooks/useAuth';

export default function Header({ title, onMenuPress }: { title: string; onMenuPress?: () => void }) {
  const { user } = useAuth();
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {onMenuPress ? (
          <Pressable onPress={onMenuPress} style={{ marginRight: spacing.md }}>
            <Ionicons name="menu-outline" size={22} color={colors.text} />
          </Pressable>
        ) : null}
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.right}>
        <Ionicons name="notifications-outline" size={20} color={colors.text} style={{ marginRight: spacing.lg }} />
        <Avatar firstName={user?.firstName} lastName={user?.lastName} size={30} />
        <Text style={styles.username}>{user?.firstName?.toLowerCase()}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.xl, paddingVertical: spacing.lg, borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: colors.white },
  left: { flexDirection: 'row', alignItems: 'center' },
  title: { ...typography.h4, fontSize: 16 },
  right: { flexDirection: 'row', alignItems: 'center' },
  username: { ...typography.small, marginLeft: 8, color: colors.text },
});