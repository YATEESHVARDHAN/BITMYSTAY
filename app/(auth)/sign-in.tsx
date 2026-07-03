import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing, radius } from '@/constants/spacing';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import { useAuth } from '@/hooks/useAuth';
import { UserRole } from '@/types';

export default function SignInScreen() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('traveler');
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
  setLoading(true);
  try {
    await signIn(email, password, role);
    router.replace(role === 'partner' ? '/partner/dashboard' : '/dashboard');
  } finally {
    setLoading(false);
  }
};
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.brand}>bid<Text style={{ color: colors.coral }}>my</Text>stay</Text>
      <Text style={styles.heading}>Welcome back</Text>
      <Text style={styles.sub}>Sign in to manage your bids and bookings.</Text>

      <View style={styles.roleRow}>
        <Pressable onPress={() => setRole('traveler')} style={[styles.roleBtn, role === 'traveler' && styles.roleBtnActive]}>
          <Text style={[styles.roleText, role === 'traveler' && styles.roleTextActive]}>I'm traveling</Text>
        </Pressable>
        <Pressable onPress={() => setRole('partner')} style={[styles.roleBtn, role === 'partner' && styles.roleBtnActive]}>
          <Text style={[styles.roleText, role === 'partner' && styles.roleTextActive]}>I run a hotel</Text>
        </Pressable>
      </View>

      <Input label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="you@example.com" />
      <Input label="Password" value={password} onChangeText={setPassword} secureTextEntry placeholder="••••••••" />

      <Button label="Sign in" onPress={handleSignIn} loading={loading} fullWidth style={{ marginTop: spacing.sm }} />

      <Pressable onPress={() => router.push('/sign-up')} style={{ marginTop: spacing.xl, alignSelf: 'center' }}>
        <Text style={styles.link}>Don't have an account? <Text style={{ color: colors.coral, fontWeight: '600' }}>Create one</Text></Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: colors.background, padding: spacing.xl, justifyContent: 'center', maxWidth: 420, alignSelf: 'center', width: '100%' },
  brand: { ...typography.h3, textAlign: 'center', marginBottom: spacing.xl },
  heading: { ...typography.h2, marginBottom: spacing.xs },
  sub: { ...typography.bodyMuted, marginBottom: spacing.xl },
  roleRow: { flexDirection: 'row', backgroundColor: colors.chip, borderRadius: radius.pill, padding: 4, marginBottom: spacing.xl },
  roleBtn: { flex: 1, paddingVertical: 10, borderRadius: radius.pill, alignItems: 'center' },
  roleBtnActive: { backgroundColor: colors.white },
  roleText: { ...typography.small, fontWeight: '600', color: colors.textMuted },
  roleTextActive: { color: colors.text },
  link: { ...typography.bodyMuted },
});