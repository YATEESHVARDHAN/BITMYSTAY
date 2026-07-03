import { NavItem } from '@/types';

export const travelerNav: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', href: '/dashboard', icon: 'grid-outline', section: 'Browse' },
  { key: 'search', label: 'Search hotels', href: '/search-hotels', icon: 'search-outline', section: 'Browse' },
  { key: 'my-bids', label: 'My bids', href: '/my-bids', icon: 'pricetag-outline', section: 'Bids & bookings' },
  { key: 'booking-history', label: 'Booking history', href: '/booking-history', icon: 'document-text-outline', section: 'Bids & bookings' },
  { key: 'wishlist', label: 'Wishlist', href: '/wishlist', icon: 'heart-outline', section: 'Bids & bookings' },
  { key: 'rewards', label: 'Rewards', href: '/rewards', icon: 'gift-outline', section: 'Rewards' },
  { key: 'wallet', label: 'Wallet', href: '/wallet', icon: 'wallet-outline', section: 'Rewards' },
  { key: 'notifications', label: 'Notifications', href: '/notifications', icon: 'notifications-outline', section: 'Inbox' },
  { key: 'messages', label: 'Messages', href: '/messages', icon: 'chatbubble-outline', section: 'Inbox' },
  { key: 'profile', label: 'Profile', href: '/profile', icon: 'person-outline', section: 'Account' },
  { key: 'account-settings', label: 'Account settings', href: '/account-settings', icon: 'settings-outline', section: 'Account' },
  { key: 'support', label: 'Support', href: '/support', icon: 'help-circle-outline', section: 'Account' },
];

export const travelerTabs: NavItem[] = [
  { key: 'dashboard', label: 'Home', href: '/dashboard', icon: 'grid-outline' },
  { key: 'search', label: 'Search', href: '/search-hotels', icon: 'search-outline' },
  { key: 'my-bids', label: 'Bids', href: '/my-bids', icon: 'pricetag-outline' },
  { key: 'wishlist', label: 'Wishlist', href: '/wishlist', icon: 'heart-outline' },
  { key: 'more', label: 'More', href: '/more', icon: 'menu-outline' },
];

export const partnerNav: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', href: '/partner/dashboard', icon: 'grid-outline', section: 'Overview' },
  { key: 'bids', label: 'Bids', href: '/partner/bids', icon: 'pricetag-outline', section: 'Overview' },
  { key: 'bookings', label: 'Bookings', href: '/partner/bookings', icon: 'document-text-outline', section: 'Overview' },
  { key: 'room-inventory', label: 'Room inventory', href: '/partner/room-inventory', icon: 'bed-outline', section: 'Operations' },
  { key: 'pricing-rules', label: 'Pricing rules', href: '/partner/pricing-rules', icon: 'pricetags-outline', section: 'Operations' },
  { key: 'revenue', label: 'Revenue', href: '/partner/revenue', icon: 'trending-up-outline', section: 'Performance' },
  { key: 'analytics', label: 'Analytics', href: '/partner/analytics', icon: 'bar-chart-outline', section: 'Performance' },
  { key: 'reviews', label: 'Reviews', href: '/partner/reviews', icon: 'star-outline', section: 'Performance' },
  { key: 'payments', label: 'Payments', href: '/partner/payments', icon: 'card-outline', section: 'Finance' },
  { key: 'profile', label: 'Profile', href: '/partner/profile', icon: 'briefcase-outline', section: 'Account' },
  { key: 'account-settings', label: 'Account settings', href: '/partner/account-settings', icon: 'settings-outline', section: 'Account' },
  { key: 'support', label: 'Support', href: '/partner/support', icon: 'help-circle-outline', section: 'Account' },
];

export const partnerTabs: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', href: '/partner/dashboard', icon: 'grid-outline' },
  { key: 'bids', label: 'Bids', href: '/partner/bids', icon: 'pricetag-outline' },
  { key: 'bookings', label: 'Bookings', href: '/partner/bookings', icon: 'document-text-outline' },
  { key: 'analytics', label: 'Analytics', href: '/partner/analytics', icon: 'bar-chart-outline' },
  { key: 'more', label: 'More', href: '/partner/more', icon: 'menu-outline' },
];