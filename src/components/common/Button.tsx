import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator, ViewStyle, StyleProp } from 'react-native';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { radius } from '@/constants/spacing';

interface ButtonProps {
  label: string; onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean; disabled?: boolean;
  style?: StyleProp<ViewStyle>; fullWidth?: boolean;
}

export default function Button({ label, onPress, variant = 'primary', size = 'md', loading, disabled, style, fullWidth }: ButtonProps) {
  const bg = variant === 'primary' ? colors.coral : variant === 'dark' ? colors.navy : variant === 'secondary' ? colors.chip : 'transparent';
  const textColor = variant === 'outline' ? colors.text : '#FFFFFF';
  const borderColor = variant === 'outline' ? colors.border : 'transparent';
  const paddingV = size === 'sm' ? 8 : size === 'lg' ? 16 : 12;
  const paddingH = size === 'sm' ? 14 : size === 'lg' ? 24 : 18;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: bg, borderColor, borderWidth: variant === 'outline' ? 1 : 0,
          paddingVertical: paddingV, paddingHorizontal: paddingH,
          opacity: pressed ? 0.85 : disabled ? 0.5 : 1,
          alignSelf: fullWidth ? 'stretch' : 'flex-start' },
        style,
      ]}
    >
      {loading ? <ActivityIndicator color={textColor} size="small" /> :
        <Text style={[typography.button, { color: textColor, fontSize: size === 'sm' ? 13 : 15 }]}>{label}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
});