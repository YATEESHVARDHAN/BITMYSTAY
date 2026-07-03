import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, UserRole } from '@/types';
import { mockTraveler, mockPartner } from '@/data/mockUser';

interface AuthContextValue {
  user: User | null; isLoading: boolean;
  signIn: (email: string, password: string, role: UserRole) => Promise<void>;
  signUp: (data: Partial<User> & { password: string }) => Promise<void>;
  signOut: () => Promise<void>;
  updateUser: (data: Partial<User>) => Promise<void>;
}
const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const STORAGE_KEY = 'bidmystay_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setUser(JSON.parse(raw));
      } finally { setIsLoading(false); }
    })();
  }, []);

  const persist = async (u: User | null) => {
    setUser(u);
    if (u) await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else await AsyncStorage.removeItem(STORAGE_KEY);
  };

  const signIn = async (email: string, _password: string, role: UserRole) => {
    const base = role === 'partner' ? mockPartner : mockTraveler;
    await persist({ ...base, email });
  };

  const signUp = async (data: Partial<User> & { password: string }) => {
    const { password, ...rest } = data;
    await persist({
      id: `u_${Date.now()}`, firstName: rest.firstName || '', lastName: rest.lastName || '',
      email: rest.email || '', role: rest.role || 'traveler', rewardsPoints: 0,
    });
  };

  const signOut = async () => { await persist(null); };
  const updateUser = async (data: Partial<User>) => { if (user) await persist({ ...user, ...data }); };

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used within AuthProvider');
  return ctx;
}