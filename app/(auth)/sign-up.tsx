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
import { useLocalSearchParams } from 'expo-router';

export default function SignUpScreen() {
  const router = useRouter();
  const { signUp } = useAuth();
  const [role, setRole] = useState<UserRole>('traveler');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

 const { redirect } = useLocalSearchParams<{ redirect?: string }>();

const handleSignUp = async () => {
  setLoading(true);
  try {
    await signUp({ firstName, lastName, email, password, role });
    router.replace(redirect ? (redirect as any) : (role === 'partner' ? '/partner/dashboard' : '/dashboard'));
  } finally {
    setLoading(false);
  }
};

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.brand}>bid<Text style={{ color: colors.coral }}>my</Text>stay</Text>
      <Text style={styles.heading}>Create your account</Text>
      <Text style={styles.sub}>Name your price. Stay where you've been dreaming.</Text>

      <View style={styles.roleRow}>
        <Pressable onPress={() => setRole('traveler')} style={[styles.roleBtn, role === 'traveler' && styles.roleBtnActive]}>
          <Text style={[styles.roleText, role === 'traveler' && styles.roleTextActive]}>I'm traveling</Text>
        </Pressable>
        <Pressable onPress={() => setRole('partner')} style={[styles.roleBtn, role === 'partner' && styles.roleBtnActive]}>
          <Text style={[styles.roleText, role === 'partner' && styles.roleTextActive]}>I run a hotel</Text>
        </Pressable>
      </View>

      <View style={styles.row}>
        <Input label="First name" value={firstName} onChangeText={setFirstName} containerStyle={{ flex: 1, marginRight: spacing.sm }} />
        <Input label="Last name" value={lastName} onChangeText={setLastName} containerStyle={{ flex: 1 }} />
      </View>
      <Input label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <Input label="Password" value={password} onChangeText={setPassword} secureTextEntry />

      <Button label="Create account" onPress={handleSignUp} loading={loading} fullWidth style={{ marginTop: spacing.sm }} />

      <Pressable onPress={() => router.push('/sign-in')} style={{ marginTop: spacing.xl, alignSelf: 'center' }}>
        <Text style={styles.link}>Already have an account? <Text style={{ color: colors.coral, fontWeight: '600' }}>Sign in</Text></Text>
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
  row: { flexDirection: 'row' },
  link: { ...typography.bodyMuted },
});