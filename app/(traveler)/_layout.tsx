import React from 'react';
import RoleLayout from '@/components/common/RoleLayout';
import { travelerNav, travelerTabs } from '@/constants/navItems';

export default function TravelerLayout() {
  const moreItems = travelerNav.filter(
    (n) => !travelerTabs.find((t) => t.key === n.key)
  );
  return (
    <RoleLayout
      webNavItems={travelerNav}
      mobileTabs={travelerTabs}
      mobileMoreItems={moreItems}
      title="bidmystay"
    />
  );
}