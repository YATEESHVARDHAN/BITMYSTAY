import React from 'react';
import { Platform } from 'react-native';
import { Slot } from 'expo-router';
import WebSidebarLayout from './WebSidebarLayout';
import MobileTabBar from './MobileTabBar';
import Header from './Header';
import { NavItem } from '@/types';
import { View } from 'react-native';

interface Props {
  webNavItems: NavItem[];
  mobileTabs: NavItem[];
  mobileMoreItems: NavItem[];
  title: string;
}

export default function RoleLayout({ webNavItems, mobileTabs, mobileMoreItems, title }: Props) {
  if (Platform.OS === 'web') {
    return (
      <WebSidebarLayout navItems={webNavItems}>
        <Header title={title} />
        <Slot />
      </WebSidebarLayout>
    );
  }
  return (
    <View style={{ flex: 1 }}>
      <Header title={title} />
      <View style={{ flex: 1 }}>
        <Slot />
      </View>
      <MobileTabBar tabs={mobileTabs} moreItems={mobileMoreItems} />
    </View>
  );
}