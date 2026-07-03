import React from 'react';
import { Redirect } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';

export { default } from './(traveler)/index';

export default function Index() {
  const { user, isLoading } = useAuth();
  if (isLoading) return null;
  if (!user) return <Redirect href="/sign-in" />;
  return <Redirect href={user.role === 'partner' ? '/partner/dashboard' : '/dashboard'} />;
}