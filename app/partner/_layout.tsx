import React from 'react';
import RoleLayout from '@/components/common/RoleLayout';
import { partnerNav, partnerTabs } from '@/constants/navItems';

export default function PartnerLayout() {
  const moreItems = partnerNav.filter((n) => !partnerTabs.find((t) => t.key === n.key));
  return (
    <RoleLayout webNavItems={partnerNav} mobileTabs={partnerTabs} mobileMoreItems={moreItems} title="Partner dashboard" />
  );
}