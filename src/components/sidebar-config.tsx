import {
  LayoutDashboard, Search, Gavel, Heart, BookMarked, Gift, Wallet, Bell, MessageSquare,
  User as UserIcon, Settings, LifeBuoy, BedDouble, BarChart3, Star, CreditCard, Tag, TrendingUp, Briefcase,
} from "lucide-react";
import type { NavGroup } from "@/components/app-shell";

export const guestNav: NavGroup[] = [
  { label: "Browse", items: [
    { title: "Dashboard", url: "/app", icon: LayoutDashboard },
    { title: "Search hotels", url: "/app/search", icon: Search },
  ]},
  { label: "Bids & bookings", items: [
    { title: "My bids", url: "/app/bids", icon: Gavel },
    { title: "Booking history", url: "/app/bookings", icon: BookMarked },
    { title: "Wishlist", url: "/app/wishlist", icon: Heart },
  ]},
  { label: "Rewards", items: [
    { title: "Rewards", url: "/app/rewards", icon: Gift },
    { title: "Wallet", url: "/app/wallet", icon: Wallet },
  ]},
  { label: "Inbox", items: [
    { title: "Notifications", url: "/app/notifications", icon: Bell },
    { title: "Messages", url: "/app/messages", icon: MessageSquare },
  ]},
  { label: "Account", items: [
    { title: "Profile", url: "/app/profile", icon: UserIcon },
    { title: "Account settings", url: "/app/settings", icon: Settings },
    { title: "Support", url: "/app/support", icon: LifeBuoy },
  ]},
];

export const partnerNav: NavGroup[] = [
  { label: "Overview", items: [
    { title: "Dashboard", url: "/partner", icon: LayoutDashboard },
    { title: "Bids", url: "/partner/bids", icon: Gavel },
    { title: "Bookings", url: "/partner/bookings", icon: BookMarked },
  ]},
  { label: "Operations", items: [
    { title: "Room inventory", url: "/partner/inventory", icon: BedDouble },
    { title: "Pricing rules", url: "/partner/pricing", icon: Tag },
  ]},
  { label: "Performance", items: [
    { title: "Revenue", url: "/partner/revenue", icon: TrendingUp },
    { title: "Analytics", url: "/partner/analytics", icon: BarChart3 },
    { title: "Reviews", url: "/partner/reviews", icon: Star },
  ]},
  { label: "Finance", items: [
    { title: "Payments", url: "/partner/payments", icon: CreditCard },
  ]},
  { label: "Account", items: [
    { title: "Profile", url: "/partner/profile", icon: Briefcase },
    { title: "Account settings", url: "/partner/settings", icon: Settings },
    { title: "Support", url: "/partner/support", icon: LifeBuoy },
  ]},
];
