import React, { useEffect } from 'react';
import { Stack, useRouter, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { AuthProvider } from '@/context/AuthContext';
import { useAuth } from '@/hooks/useAuth';

const PUBLIC_PREFIXES = ['/', '/browse', '/hotel', '/sign-in', '/sign-up'];

function RootNavigation() {
  const { user, isLoading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;
    const isPublic = PUBLIC_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/') || (p === '/' && pathname === ''));
    const isAuthScreen = pathname === '/sign-in' || pathname === '/sign-up';

    if (!user && !isPublic) {
      router.replace('/sign-in');
    } else if (user && isAuthScreen) {
      router.replace(user.role === 'partner' ? '/partner/dashboard' : '/dashboard');
    }
  }, [user, isLoading, pathname]);

  return <Stack screenOptions={{ headerShown: false }} />;
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider>
          <StatusBar style="dark" />
          <RootNavigation />
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}