import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';

interface AvatarProps { firstName?: string; lastName?: string; size?: number; }

export default function Avatar({ firstName = '', lastName = '', size = 32 }: AvatarProps) {
  const initials = `${firstName[0] || ''}${lastName[0] || ''}`.toUpperCase();
  return (
    <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={[styles.text, { fontSize: size * 0.38 }]}>{initials || 'U'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { backgroundColor: '#FADCD9', alignItems: 'center', justifyContent: 'center' },
  text: { color: colors.coralDark, fontWeight: '700' },
});